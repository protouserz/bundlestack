import { mcpCorsHeaders, withMcpCors } from "../mcp/config.server";
import { oauthAuthorizationServerMetadata } from "../mcp/oauth.server";

export const loader = async ({ request }) => {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: mcpCorsHeaders() });
  }

  return withMcpCors(
    Response.json(oauthAuthorizationServerMetadata(request), {
      headers: { "Cache-Control": "no-store" },
    }),
  );
};
