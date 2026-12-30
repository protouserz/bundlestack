import { isPaidPlan } from "../billing.plans";
import { resolveShopAccessPlan } from "../models/plan-access.server";

/** MCP connections and tools are included with the Pro plan. */
export function planAllowsMcp(plan) {
  return isPaidPlan(plan);
}

export async function resolveMcpAccess(shop, billing) {
  const plan = await resolveShopAccessPlan(shop, billing);

  return { allowed: planAllowsMcp(plan), plan };
}

export async function shopAllowsMcp(shop, billing) {
  return (await resolveMcpAccess(shop, billing)).allowed;
}
