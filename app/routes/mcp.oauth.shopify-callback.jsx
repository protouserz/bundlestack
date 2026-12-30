import { completeShopifyCallback } from "../mcp/oauth.server";

export const loader = async ({ request }) => {
  const result = await completeShopifyCallback(new URL(request.url), request);

  if ("error" in result) {
    return new Response(result.error, { status: 400 });
  }

  return Response.redirect(result.redirectTo, 302);
};
