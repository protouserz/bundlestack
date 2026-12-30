import { mcpCorsHeaders, withMcpCors } from "../mcp/config.server";
import { exchangeMcpToken, readTokenRequest } from "../mcp/oauth.server";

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

  const params = await readTokenRequest(request);
  const result = await exchangeMcpToken(params);

  return withMcpCors(
    Response.json(result.body, {
      status: result.status,
      headers: { "Cache-Control": "no-store" },
    }),
  );
};
