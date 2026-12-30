import { mcpCorsHeaders, withMcpCors } from "../mcp/config.server";
import { registerMcpClient } from "../mcp/oauth.server";

export const loader = async ({ request }) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: mcpCorsHeaders() });
  }

  return withMcpCors(new Response("Method Not Allowed", { status: 405 }));
};

export const action = async ({ request }) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: mcpCorsHeaders() });
  }

  let body = {};

  try {
    body = await request.json();
  } catch {
    return withMcpCors(
      Response.json({ error: "invalid_client_metadata" }, { status: 400 }),
    );
  }

  const result = await registerMcpClient(body);
  const status = "error" in result ? 400 : 201;

  return withMcpCors(Response.json(result, { status }));
};
