import { describe, expect, it } from "vitest";
import { MCP_TOOLS, getMcpTools } from "./tools.server";
import { planAllowsMcp } from "./access.server";

describe("MCP tools", () => {
  it("exposes the sketched read and write tools", () => {
    const names = MCP_TOOLS.map((tool) => tool.name);
    expect(names).toEqual(
      expect.arrayContaining([
        "list_offers",
        "get_offer",
        "create_quantity_offer",
        "create_mix_match",
        "create_coupon",
        "store_health",
        "sync_status",
        "create_promotion",
        "assistant",
      ]),
    );
  });

  it("hides the assistant tool when the AI gateway is not configured", () => {
    const previousUrl = process.env.AGENT_API_URL;
    const previousToken = process.env.AGENT_API_TOKEN;
    try {
      delete process.env.AGENT_API_URL;
      delete process.env.AGENT_API_TOKEN;
      expect(getMcpTools().map((tool) => tool.name)).not.toContain("assistant");
      process.env.AGENT_API_URL = "http://ai-gateway:8080";
      process.env.AGENT_API_TOKEN = "test-token";
      expect(getMcpTools().map((tool) => tool.name)).toContain("assistant");
    } finally {
      if (previousUrl === undefined) delete process.env.AGENT_API_URL;
      else process.env.AGENT_API_URL = previousUrl;
      if (previousToken === undefined) delete process.env.AGENT_API_TOKEN;
      else process.env.AGENT_API_TOKEN = previousToken;
    }
  });

  it("requires the Pro or Scale plan for MCP", () => {
    expect(planAllowsMcp("free")).toBe(false);
    expect(planAllowsMcp("starter" as never)).toBe(true);
    expect(planAllowsMcp("pro")).toBe(true);
    expect(planAllowsMcp("scale")).toBe(true);
  });
});
