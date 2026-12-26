export const MCP_SCOPES = "offers.read offers.write";
export const MCP_PROTOCOL_VERSION = "2025-03-26";
export const MCP_ACCESS_TOKEN_TTL_SEC = 60 * 60;
export const MCP_REFRESH_TOKEN_TTL_SEC = 60 * 60 * 24 * 30;
export const MCP_AUTH_CODE_TTL_MS = 10 * 60 * 1000;
export const MCP_AUTH_REQUEST_TTL_MS = 15 * 60 * 1000;

export function appBaseUrl(request?: Request): string {
  const fromEnv = (process.env.SHOPIFY_APP_URL || "").replace(/\/$/, "");
  if (fromEnv) {
    return fromEnv;
  }
  if (request) {
    return new URL(request.url).origin;
  }
  return "https://bundlestack.jitechnologysolutions.com";
}

export function mcpResourceUrl(request?: Request): string {
  return `${appBaseUrl(request)}/mcp`;
}

export function mcpCorsHeaders(): HeadersInit {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
      "Authorization, Content-Type, Accept, MCP-Protocol-Version, Mcp-Session-Id",
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Max-Age": "86400",
  };
}

export function withMcpCors(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(mcpCorsHeaders())) {
    headers.set(key, value);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export function mcpUnauthorized(request: Request): Response {
  const metadata = `${appBaseUrl(request)}/.well-known/oauth-protected-resource`;
  return withMcpCors(
    Response.json(
      { error: "invalid_token", error_description: "Bearer token required" },
      {
        status: 401,
        headers: {
          "WWW-Authenticate": `Bearer realm="BundleStack", resource_metadata="${metadata}"`,
          "Cache-Control": "no-store",
        },
      },
    ),
  );
}
