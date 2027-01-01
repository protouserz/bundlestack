import { timingSafeEqual } from "node:crypto";
import type { ActionFunctionArgs } from "react-router";
import { pruneReportingStats } from "../models/reporting-retention.server";

function authorized(request: Request): boolean {
  const secret = process.env.CRON_SECRET?.trim() ?? "";
  if (!secret) return false;
  const provided = request.headers.get("x-cron-secret") ?? "";
  const expected = Buffer.from(secret);
  const actual = Buffer.from(provided);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

function json(payload: unknown, status = 200) {
  return Response.json(payload, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

/** Protected cron endpoint for periodic data-retention maintenance. */
export const action = async ({ request }: ActionFunctionArgs) => {
  if (request.method !== "POST") {
    return json({ ok: false, error: "method_not_allowed" }, 405);
  }
  if (!process.env.CRON_SECRET?.trim()) {
    return json({ ok: false, error: "not_configured" }, 503);
  }
  if (!authorized(request)) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }
  try {
    const pruned = await pruneReportingStats();
    return json({ ok: true, pruned });
  } catch {
    return json({ ok: false, error: "maintenance_failed" }, 500);
  }
};

export const loader = async () => json({ ok: false, error: "method_not_allowed" }, 405);
