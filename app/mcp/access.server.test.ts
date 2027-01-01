import { describe, expect, it } from "vitest";
import { planAllowsMcp } from "./access.server";

describe("MCP plan access", () => {
  it("includes MCP with the Pro and Scale plans only", () => {
    expect(planAllowsMcp("free")).toBe(false);
    expect(planAllowsMcp("starter" as never)).toBe(true);
    expect(planAllowsMcp("scale")).toBe(true);
    expect(planAllowsMcp("pro")).toBe(true);
  });
});
