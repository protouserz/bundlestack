import prisma from "../db.server";

/** Analytics reports only read the most recent 30 days; keep 90 for rollups. */
export const STAT_RETENTION_DAYS = 90;

export function statRetentionCutoff(
  now = new Date(),
  retentionDays = STAT_RETENTION_DAYS,
): string {
  const days = Math.max(1, Math.floor(retentionDays));
  const day = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()),
  );
  day.setUTCDate(day.getUTCDate() - days);
  return day.toISOString().slice(0, 10);
}

export async function pruneReportingStats(
  now = new Date(),
  retentionDays = STAT_RETENTION_DAYS,
): Promise<{
  cutoff: string;
  retentionDays: number;
  promotionStats: number;
  offerStats: number;
}> {
  const cutoff = statRetentionCutoff(now, retentionDays);
  const [promotionResult, offerResult] = await Promise.all([
    prisma.promotionStat.deleteMany({ where: { date: { lt: cutoff } } }),
    prisma.offerStat.deleteMany({ where: { date: { lt: cutoff } } }),
  ]);
  return {
    cutoff,
    retentionDays,
    promotionStats: promotionResult.count,
    offerStats: offerResult.count,
  };
}
