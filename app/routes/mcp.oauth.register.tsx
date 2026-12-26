import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { mcpCorsHeaders, withMcpCors } from "../mcp/config.server";
import { registerMcpClient } from "../mcp/oauth.server";

export const loader = async ({ request }: LoaderFunctionArgs) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: mcpCorsHeaders() });
  }
  return withMcpCors(new Response("Method Not Allowed", { status: 405 }));
};

export const action = async ({ request }: ActionFunctionArgs) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: mcpCorsHeaders() });
  }
  let body: unknown = {};
  try {
    body = await request.json();
  } catch {
    return withMcpCors(
      Response.json(
        { error: "invalid_client_metadata" },
        { status: 400 },
      ),
    );
  }
  const result = await registerMcpClient(body);
  const status = "error" in result ? 400 : 201;
  return withMcpCors(Response.json(result, { status }));
};
