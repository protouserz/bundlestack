import {
  MCP_PROTOCOL_VERSION,
  mcpUnauthorized,
  withMcpCors,
} from "./config.server";
import { authenticateMcpBearer } from "./auth.server";
import { allowMcpRequest } from "./rate-limit.server";
import { shopAllowsMcp } from "./access.server";
import { callMcpTool, getMcpTools } from "./tools.server";

type JsonRpcRequest = {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: unknown;
};

function rpcResult(id: JsonRpcRequest["id"], result: unknown) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function rpcError(id: JsonRpcRequest["id"], code: number, message: string) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

function toolText(payload: unknown, isError = false) {
  return {
    content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
    isError,
  };
}

async function handleRpc(
  shop: string,
  message: JsonRpcRequest,
): Promise<Record<string, unknown> | null> {
  if (
    message.method === "notifications/initialized" ||
    message.id === undefined
  ) {
    if (!message.method || message.method.startsWith("notifications/")) {
      return null;
    }
  }

  switch (message.method) {
    case "initialize": {
      const tools = getMcpTools();
      const assistantNote = tools.some((tool) => tool.name === "assistant")
        ? " For plain-language requests, you can also call the assistant tool with the merchant's request."
        : "";
      return rpcResult(message.id, {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "BundleStack", version: "1.0.0" },
        instructions:
          `BundleStack tools manage quantity breaks, promotions, and coupons for the connected shop. Call the read and write tools directly for merchant requests.${assistantNote} Writes need confirm: true after the merchant agrees.`,
      });
    }
    case "ping":
      return rpcResult(message.id, {});
    case "tools/list":
      return rpcResult(message.id, { tools: getMcpTools() });
    case "tools/call": {
      const params =
        message.params && typeof message.params === "object"
          ? (message.params as { name?: string; arguments?: unknown })
          : {};
      if (!params.name) {
        return rpcError(message.id, -32602, "Tool name is required");
      }
      const called = await callMcpTool(
        shop,
        params.name,
        params.arguments ?? {},
      );
      return rpcResult(message.id, toolText(called.result, !called.ok));
    }
    default:
      return rpcError(
        message.id,
        -32601,
        `Method not found: ${message.method}`,
      );
  }
}

export async function handleMcpHttp(request: Request): Promise<Response> {
  if (request.method === "OPTIONS") {
    return withMcpCors(new Response(null, { status: 204 }));
  }
  if (request.method === "GET" || request.method === "DELETE") {
    return withMcpCors(
      new Response("Method Not Allowed", {
        status: 405,
        headers: { Allow: "POST, OPTIONS" },
      }),
    );
  }
  if (request.method !== "POST") {
    return withMcpCors(new Response("Method Not Allowed", { status: 405 }));
  }

  const auth = await authenticateMcpBearer(
    request.headers.get("authorization"),
  );
  if (!auth) {
    return mcpUnauthorized(request);
  }
  if (!(await allowMcpRequest(`${auth.shop}:${auth.tokenId}`))) {
    return withMcpCors(
      Response.json(
        { error: "rate_limited", error_description: "Too many MCP requests" },
        { status: 429, headers: { "Cache-Control": "no-store" } },
      ),
    );
  }
  if (!(await shopAllowsMcp(auth.shop))) {
    return withMcpCors(
      Response.json(
        {
          error: "pro_plan_required",
          error_description: "BundleStack Pro plan is required to use MCP.",
        },
        { status: 403, headers: { "Cache-Control": "no-store" } },
      ),
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return withMcpCors(
      Response.json(rpcError(null, -32700, "Parse error"), { status: 400 }),
    );
  }

  const messages = Array.isArray(payload) ? payload : [payload];
  const replies: Record<string, unknown>[] = [];
  for (const item of messages) {
    const reply = await handleRpc(auth.shop, (item ?? {}) as JsonRpcRequest);
    if (reply) {
      replies.push(reply);
    }
  }

  if (replies.length === 0) {
    return withMcpCors(new Response(null, { status: 202 }));
  }

  return withMcpCors(
    Response.json(Array.isArray(payload) ? replies : replies[0], {
      headers: { "Cache-Control": "no-store" },
    }),
  );
}
