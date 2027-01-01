import prisma from "../db.server";
import {
  MCP_ACCESS_TOKEN_TTL_SEC,
  MCP_REFRESH_TOKEN_TTL_SEC,
} from "./config.server";
import { randomToken, sha256Hex } from "./crypto.server";
import { shopAllowsMcp } from "./access.server";

export type McpAuthContext = {
  shop: string;
  tokenId: string;
  kind: string;
};

export async function shopHasOfflineSession(shop: string): Promise<boolean> {
  const session = await prisma.session.findFirst({
    where: { shop, isOnline: false },
    select: { id: true },
  });
  return Boolean(session);
}

export async function createPersonalMcpToken(shop: string, name: string) {
  if (!(await shopAllowsMcp(shop))) {
    throw new Error(
      "BundleStack Pro plan is required to connect AI assistants.",
    );
  }
  const raw = `bsmcp_${randomToken(32)}`;
  const token = await prisma.mcpToken.create({
    data: {
      shop,
      kind: "personal",
      name: name.trim() || "Connect page token",
      tokenHash: sha256Hex(raw),
    },
  });
  return { token, raw };
}

export async function issueOAuthTokens(shop: string, clientId: string) {
  if (!(await shopAllowsMcp(shop))) {
    return null;
  }
  const access = `bsmcp_${randomToken(32)}`;
  const refresh = `bsmcr_${randomToken(32)}`;
  const now = Date.now();
  await prisma.mcpToken.create({
    data: {
      shop,
      kind: "oauth",
      name: "OAuth connection",
      tokenHash: sha256Hex(access),
      refreshHash: sha256Hex(refresh),
      clientId,
      expiresAt: new Date(now + MCP_ACCESS_TOKEN_TTL_SEC * 1000),
      refreshExpiresAt: new Date(now + MCP_REFRESH_TOKEN_TTL_SEC * 1000),
    },
  });
  return {
    access_token: access,
    refresh_token: refresh,
    token_type: "Bearer",
    expires_in: MCP_ACCESS_TOKEN_TTL_SEC,
    scope: "offers.read offers.write",
  };
}

export async function refreshOAuthTokens(
  refreshToken: string,
  clientId: string,
) {
  const existing = await prisma.mcpToken.findFirst({
    where: {
      refreshHash: sha256Hex(refreshToken),
      clientId,
      kind: "oauth",
      revokedAt: null,
    },
  });
  if (!existing) {
    return null;
  }
  if (
    existing.refreshExpiresAt &&
    existing.refreshExpiresAt.getTime() <= Date.now()
  ) {
    return null;
  }
  if (!(await shopHasOfflineSession(existing.shop))) {
    return null;
  }
  if (!(await shopAllowsMcp(existing.shop))) {
    return null;
  }

  await prisma.mcpToken.update({
    where: { id: existing.id },
    data: { revokedAt: new Date() },
  });
  return issueOAuthTokens(existing.shop, clientId);
}

export async function authenticateMcpBearer(
  authorization: string | null,
): Promise<McpAuthContext | null> {
  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }
  const raw = authorization.slice("Bearer ".length).trim();
  if (!raw) {
    return null;
  }

  const token = await prisma.mcpToken.findUnique({
    where: { tokenHash: sha256Hex(raw) },
  });
  if (!token || token.revokedAt) {
    return null;
  }
  if (token.expiresAt && token.expiresAt.getTime() <= Date.now()) {
    return null;
  }
  if (!(await shopHasOfflineSession(token.shop))) {
    return null;
  }

  await prisma.mcpToken.update({
    where: { id: token.id },
    data: { lastUsedAt: new Date() },
  });

  return { shop: token.shop, tokenId: token.id, kind: token.kind };
}

export async function listShopMcpTokens(shop: string) {
  return prisma.mcpToken.findMany({
    where: { shop, revokedAt: null },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      kind: true,
      name: true,
      createdAt: true,
      lastUsedAt: true,
      expiresAt: true,
    },
  });
}

export async function revokeShopMcpToken(shop: string, id: string) {
  const existing = await prisma.mcpToken.findFirst({
    where: { shop, id, revokedAt: null },
  });
  if (!existing) {
    return false;
  }
  await prisma.mcpToken.update({
    where: { id },
    data: { revokedAt: new Date() },
  });
  return true;
}

export async function revokeAllShopMcpTokens(shop: string) {
  await prisma.mcpToken.updateMany({
    where: { shop, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}

export async function deleteShopMcpRecords(shop: string) {
  await prisma.mcpAuditLog.deleteMany({ where: { shop } });
  await prisma.mcpAuthCode.deleteMany({ where: { shop } });
  await prisma.mcpAuthRequest.deleteMany({ where: { shop } });
  await prisma.mcpToken.deleteMany({ where: { shop } });
}
