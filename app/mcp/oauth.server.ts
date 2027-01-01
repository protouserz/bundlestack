import prisma from "../db.server";
import { seedDefaultOfferIfNeeded } from "../models/onboarding.server";
import { unauthenticated } from "../shopify.server";
import {
  MCP_AUTH_CODE_TTL_MS,
  MCP_AUTH_REQUEST_TTL_MS,
  MCP_SCOPES,
  appBaseUrl,
  mcpResourceUrl,
} from "./config.server";
import {
  isAllowedRedirectUri,
  isValidShopDomain,
  normalizeShopDomain,
  randomToken,
  sha256Hex,
  verifyPkceS256,
  verifyShopifyOAuthHmac,
} from "./crypto.server";
import {
  issueOAuthTokens,
  refreshOAuthTokens,
  shopHasOfflineSession,
} from "./auth.server";
import { safeJsonParse } from "../utils/json.server";
import { shopAllowsMcp } from "./access.server";

type ShopifyTokenResponse = {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  refresh_token_expires_in?: number;
  scope?: string;
};

export function oauthAuthorizationServerMetadata(request: Request) {
  const base = appBaseUrl(request);
  return {
    issuer: base,
    authorization_endpoint: `${base}/mcp/oauth/authorize`,
    token_endpoint: `${base}/mcp/oauth/token`,
    registration_endpoint: `${base}/mcp/oauth/register`,
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "refresh_token"],
    code_challenge_methods_supported: ["S256"],
    token_endpoint_auth_methods_supported: ["none"],
    scopes_supported: MCP_SCOPES.split(" "),
  };
}

export function oauthProtectedResourceMetadata(request: Request) {
  const base = appBaseUrl(request);
  return {
    resource: mcpResourceUrl(request),
    authorization_servers: [base],
    bearer_methods_supported: ["header"],
    scopes_supported: MCP_SCOPES.split(" "),
  };
}

export async function registerMcpClient(body: unknown) {
  const input =
    body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const redirectUris = Array.isArray(input.redirect_uris)
    ? input.redirect_uris.filter(
        (uri): uri is string => typeof uri === "string",
      )
    : [];
  if (
    redirectUris.length === 0 ||
    redirectUris.some((uri) => !isAllowedRedirectUri(uri))
  ) {
    return {
      error: "invalid_client_metadata",
      error_description: "redirect_uris must be https or localhost http URLs",
    };
  }

  const clientId = `mcp_${randomToken(16)}`;
  const clientName =
    typeof input.client_name === "string" && input.client_name.trim()
      ? input.client_name.trim().slice(0, 120)
      : "MCP client";

  await prisma.mcpClient.create({
    data: {
      id: clientId,
      clientName,
      redirectUris: JSON.stringify(redirectUris),
    },
  });

  return {
    client_id: clientId,
    client_name: clientName,
    redirect_uris: redirectUris,
    token_endpoint_auth_method: "none",
    grant_types: ["authorization_code", "refresh_token"],
    response_types: ["code"],
  };
}

async function loadClient(clientId: string) {
  return prisma.mcpClient.findUnique({ where: { id: clientId } });
}

function clientAllowsRedirect(redirectUrisJson: string, redirectUri: string) {
  const uris = safeJsonParse<string[]>(redirectUrisJson, []);
  return uris.includes(redirectUri);
}

export async function beginMcpAuthorization(url: URL) {
  const clientId = url.searchParams.get("client_id") ?? "";
  const redirectUri = url.searchParams.get("redirect_uri") ?? "";
  const state = url.searchParams.get("state") ?? "";
  const codeChallenge = url.searchParams.get("code_challenge") ?? "";
  const method = url.searchParams.get("code_challenge_method") ?? "";
  const responseType = url.searchParams.get("response_type") ?? "";
  const resource = url.searchParams.get("resource") ?? "";

  const client = await loadClient(clientId);
  if (!client || !clientAllowsRedirect(client.redirectUris, redirectUri)) {
    return { error: "Unknown client or redirect URI" };
  }
  if (responseType !== "code" || method !== "S256" || !codeChallenge) {
    return {
      error: "Authorization requires response_type=code and PKCE S256",
      redirectUri,
      state,
    };
  }

  const shopifyState = randomToken(24);
  const request = await prisma.mcpAuthRequest.create({
    data: {
      clientId,
      redirectUri,
      state,
      codeChallenge,
      resource,
      shopifyState,
      expiresAt: new Date(Date.now() + MCP_AUTH_REQUEST_TTL_MS),
    },
  });

  return { request, clientName: client.clientName };
}

export function shopifyAuthorizeUrl(
  shop: string,
  shopifyState: string,
  request: Request,
) {
  const clientId = process.env.SHOPIFY_API_KEY || "";
  const scopes =
    process.env.SCOPES || "read_discounts,read_products,write_discounts";
  const redirectUri = `${appBaseUrl(request)}/mcp/oauth/shopify-callback`;
  const url = new URL(`https://${shop}/admin/oauth/authorize`);
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("scope", scopes);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("state", shopifyState);
  return url.toString();
}

export async function startShopifyLogin(
  authRequestId: string,
  shopRaw: string,
  request: Request,
) {
  const shop = normalizeShopDomain(shopRaw);
  if (!isValidShopDomain(shop)) {
    return { error: "Enter a valid myshopify.com shop domain" };
  }
  if (!(await shopAllowsMcp(shop))) {
    return {
      error: "BundleStack Pro plan is required to connect AI assistants.",
    };
  }

  const authRequest = await prisma.mcpAuthRequest.findUnique({
    where: { id: authRequestId },
  });
  if (!authRequest || authRequest.expiresAt.getTime() <= Date.now()) {
    return {
      error: "This connection request expired. Start again from your AI app.",
    };
  }

  await prisma.mcpAuthRequest.update({
    where: { id: authRequest.id },
    data: { shop },
  });

  return {
    redirectTo: shopifyAuthorizeUrl(shop, authRequest.shopifyState, request),
  };
}

async function persistOfflineSession(
  shop: string,
  token: ShopifyTokenResponse,
) {
  if (!token.access_token) {
    throw new Error("Shopify did not return an access token");
  }

  const expires =
    typeof token.expires_in === "number"
      ? new Date(Date.now() + token.expires_in * 1000)
      : null;
  const refreshTokenExpires =
    typeof token.refresh_token_expires_in === "number"
      ? new Date(Date.now() + token.refresh_token_expires_in * 1000)
      : null;

  await prisma.session.upsert({
    where: { id: `offline_${shop}` },
    create: {
      id: `offline_${shop}`,
      shop,
      state: "",
      isOnline: false,
      accessToken: token.access_token,
      scope: token.scope ?? process.env.SCOPES ?? "",
      expires,
      refreshToken: token.refresh_token ?? null,
      refreshTokenExpires,
    },
    update: {
      accessToken: token.access_token,
      scope: token.scope ?? process.env.SCOPES ?? "",
      expires,
      refreshToken: token.refresh_token ?? null,
      refreshTokenExpires,
    },
  });
}

export async function completeShopifyCallback(url: URL, request: Request) {
  const params = url.searchParams;
  if (!verifyShopifyOAuthHmac(params, process.env.SHOPIFY_API_SECRET || "")) {
    return { error: "Invalid Shopify HMAC" };
  }

  const shop = params.get("shop") ?? "";
  const code = params.get("code") ?? "";
  const state = params.get("state") ?? "";
  if (!isValidShopDomain(shop) || !code || !state) {
    return { error: "Invalid Shopify callback" };
  }

  const authRequest = await prisma.mcpAuthRequest.findUnique({
    where: { shopifyState: state },
  });
  if (!authRequest || authRequest.expiresAt.getTime() <= Date.now()) {
    return {
      error: "This connection request expired. Start again from your AI app.",
    };
  }
  if (authRequest.shop && authRequest.shop !== shop) {
    return { error: "Shop does not match the connection request" };
  }

  const tokenResponse = await fetch(
    `https://${shop}/admin/oauth/access_token`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: new URLSearchParams({
        client_id: process.env.SHOPIFY_API_KEY || "",
        client_secret: process.env.SHOPIFY_API_SECRET || "",
        code,
        expiring: "1",
      }),
    },
  );
  if (!tokenResponse.ok) {
    return { error: "Shopify token exchange failed" };
  }

  const tokenJson = (await tokenResponse.json()) as ShopifyTokenResponse;
  await persistOfflineSession(shop, tokenJson);

  try {
    const { admin } = await unauthenticated.admin(shop);
    await seedDefaultOfferIfNeeded(shop, admin);
  } catch {
    // Session is stored; seeding can retry on the next admin open.
  }

  if (!(await shopHasOfflineSession(shop))) {
    return { error: "BundleStack is not installed on this shop" };
  }
  if (!(await shopAllowsMcp(shop))) {
    return {
      error: "BundleStack Pro plan is required to connect AI assistants.",
    };
  }

  const rawCode = randomToken(32);
  await prisma.mcpAuthCode.create({
    data: {
      codeHash: sha256Hex(rawCode),
      clientId: authRequest.clientId,
      shop,
      redirectUri: authRequest.redirectUri,
      codeChallenge: authRequest.codeChallenge,
      expiresAt: new Date(Date.now() + MCP_AUTH_CODE_TTL_MS),
    },
  });
  await prisma.mcpAuthRequest.delete({ where: { id: authRequest.id } });

  const redirect = new URL(authRequest.redirectUri);
  redirect.searchParams.set("code", rawCode);
  if (authRequest.state) {
    redirect.searchParams.set("state", authRequest.state);
  }
  return { redirectTo: redirect.toString(), shop, requestUrl: request.url };
}

export async function exchangeMcpToken(body: URLSearchParams) {
  const grantType = body.get("grant_type") ?? "";
  const clientId = body.get("client_id") ?? "";

  if (grantType === "refresh_token") {
    const refreshToken = body.get("refresh_token") ?? "";
    const tokens = await refreshOAuthTokens(refreshToken, clientId);
    if (!tokens) {
      return {
        status: 400,
        body: {
          error: "invalid_grant",
          error_description:
            "Refresh token is invalid or the shop no longer has the Pro plan",
        },
      };
    }
    return { status: 200, body: tokens };
  }

  if (grantType !== "authorization_code") {
    return {
      status: 400,
      body: { error: "unsupported_grant_type" },
    };
  }

  const code = body.get("code") ?? "";
  const redirectUri = body.get("redirect_uri") ?? "";
  const verifier = body.get("code_verifier") ?? "";
  const authCode = await prisma.mcpAuthCode.findUnique({
    where: { codeHash: sha256Hex(code) },
  });

  if (
    !authCode ||
    authCode.usedAt ||
    authCode.expiresAt.getTime() <= Date.now() ||
    authCode.clientId !== clientId ||
    authCode.redirectUri !== redirectUri ||
    !verifyPkceS256(verifier, authCode.codeChallenge)
  ) {
    return {
      status: 400,
      body: {
        error: "invalid_grant",
        error_description: "Authorization code is invalid",
      },
    };
  }

  await prisma.mcpAuthCode.update({
    where: { id: authCode.id },
    data: { usedAt: new Date() },
  });

  if (!(await shopHasOfflineSession(authCode.shop))) {
    return {
      status: 400,
      body: {
        error: "invalid_grant",
        error_description: "BundleStack is not installed on this shop",
      },
    };
  }
  if (!(await shopAllowsMcp(authCode.shop))) {
    return {
      status: 400,
      body: {
        error: "invalid_grant",
        error_description: "BundleStack Pro plan is required to use MCP",
      },
    };
  }

  const tokens = await issueOAuthTokens(authCode.shop, clientId);
  if (!tokens) {
    return {
      status: 400,
      body: {
        error: "invalid_grant",
        error_description: "BundleStack Pro plan is required to use MCP",
      },
    };
  }
  return { status: 200, body: tokens };
}

export async function readTokenRequest(
  request: Request,
): Promise<URLSearchParams> {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const json = (await request.json()) as Record<string, unknown>;
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(json)) {
      if (typeof value === "string") {
        params.set(key, value);
      }
    }
    return params;
  }
  return new URLSearchParams(await request.text());
}
