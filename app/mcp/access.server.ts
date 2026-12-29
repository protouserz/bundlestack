import { isPaidPlan, type BillingPlan } from "../billing.plans";
import { resolveShopAccessPlan } from "../models/plan-access.server";

type BillingCheck = {
  check: () => Promise<{
    appSubscriptions: Array<{ name: string; status: string }>;
  }>;
};

/** MCP connections and tools are included with the Pro plan. */
export function planAllowsMcp(plan: BillingPlan): boolean {
  return isPaidPlan(plan);
}

export async function resolveMcpAccess(
  shop: string,
  billing?: BillingCheck,
): Promise<{ allowed: boolean; plan: BillingPlan }> {
  const plan = await resolveShopAccessPlan(shop, billing);
  return { allowed: planAllowsMcp(plan), plan };
}

export async function shopAllowsMcp(
  shop: string,
  billing?: BillingCheck,
): Promise<boolean> {
  return (await resolveMcpAccess(shop, billing)).allowed;
}
