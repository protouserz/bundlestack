import { beforeEach, describe, expect, it, vi } from "vitest";

const prismaMock = vi.hoisted(() => ({
  promotionStat: { deleteMany: vi.fn() },
  offerStat: { deleteMany: vi.fn() },
}));

vi.mock("../db.server", () => ({ default: prismaMock }));

import {
  STAT_RETENTION_DAYS,
  pruneReportingStats,
  statRetentionCutoff,
} from "./reporting-retention.server";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("statRetentionCutoff", () => {
  it("returns the UTC day key 90 days before today", () => {
    expect(STAT_RETENTION_DAYS).toBe(90);
    expect(statRetentionCutoff(new Date("2027-04-10T23:45:00Z"))).toBe(
      "2027-01-10",
    );
  });

  it("clamps invalid retention windows to at least one day", () => {
    expect(statRetentionCutoff(new Date("2027-01-01T12:00:00Z"), 0)).toBe(
      "2026-12-31",
    );
  });
});

describe("pruneReportingStats", () => {
  it("deletes daily stat rows older than the retention cutoff", async () => {
    prismaMock.promotionStat.deleteMany.mockResolvedValue({ count: 7 });
    prismaMock.offerStat.deleteMany.mockResolvedValue({ count: 3 });

    const result = await pruneReportingStats(new Date("2027-04-10T12:00:00Z"));

    expect(result).toEqual({
      cutoff: "2027-01-10",
      retentionDays: 90,
      promotionStats: 7,
      offerStats: 3,
    });
    expect(prismaMock.promotionStat.deleteMany).toHaveBeenCalledWith({
      where: { date: { lt: "2027-01-10" } },
    });
    expect(prismaMock.offerStat.deleteMany).toHaveBeenCalledWith({
      where: { date: { lt: "2027-01-10" } },
    });
  });
});
