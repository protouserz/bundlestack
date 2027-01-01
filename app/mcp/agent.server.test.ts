import { describe, expect, it, vi } from "vitest";
import {
  agentConfigured,
  getAgentConfig,
  runAgentRequest,
  type AgentConfig,
  type AgentToolDefinition,
} from "./agent.server";

const config: AgentConfig = {
  baseUrl: "https://ai.example.test",
  apiToken: "test-token",
  model: "qwen2.5:3b",
  timeoutMs: 5_000,
};

const tools: AgentToolDefinition[] = [
  {
    name: "list_offers",
    description: "List offers",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "set_offer_status",
    description: "Set offer status",
    inputSchema: {
      type: "object",
      properties: { id: { type: "string" }, status: { type: "string" } },
      required: ["id", "status"],
    },
  },
  {
    name: "create_quantity_offer",
    description: "Create quantity offer",
    inputSchema: { type: "object", properties: {} },
  },
];

function jsonResponse(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function structuredResponse(decision: Record<string, unknown>) {
  return jsonResponse({
    message: { role: "assistant", content: JSON.stringify(decision) },
  });
}

describe("MCP agent", () => {
  it("reads config and reports missing tokens", () => {
    expect(agentConfigured({ ...config, apiToken: "" })).toBe(false);
    expect(getAgentConfig().model).toBeTruthy();
  });

  it("uses structured decisions to run tools and return the final reply", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        structuredResponse({ tool: "list_offers", arguments: {} }),
      )
      .mockResolvedValueOnce(
        structuredResponse({
          tool: "none",
          reply: "You have one active offer: Summer sale.",
        }),
      );
    const execute = vi
      .fn()
      .mockResolvedValue({ ok: true, result: [{ id: "o1", status: "active" }] });

    const result = await runAgentRequest("demo.myshopify.com", "list my offers", {
      tools,
      execute,
      config,
      fetchImpl,
    });

    expect(result.reply).toBe("You have one active offer: Summer sale.");
    expect(result.steps).toHaveLength(1);
    expect(result.steps[0].tool).toBe("list_offers");
    expect(result.pendingConfirmation).toBe(false);
    expect(execute).toHaveBeenCalledWith("list_offers", {}, false);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
    const firstCall = fetchImpl.mock.calls[0];
    expect(firstCall[0]).toBe("https://ai.example.test/v1/structured/chat");
    const headers = firstCall[1]?.headers as Record<string, string>;
    expect(headers.Authorization).toBe("Bearer test-token");
    const body = JSON.parse(String(firstCall[1]?.body)) as {
      format: { properties: { tool: { enum: string[] } } };
      messages: Array<{ role: string; content: string }>;
    };
    expect(body.format.properties.tool.enum).toEqual(
      expect.arrayContaining(["list_offers", "set_offer_status", "none"]),
    );
    const userMessage = body.messages.find((message) => message.role === "user");
    expect(userMessage?.content).toContain("list my offers");
    expect(userMessage?.content).toContain("demo.myshopify.com");
  });

  it("forces confirmation gates and strips model-supplied confirm flags", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        structuredResponse({
          tool: "set_offer_status",
          arguments: { id: "offer-1", status: "paused", confirm: true },
        }),
      )
      .mockResolvedValueOnce(
        structuredResponse({
          tool: "none",
          reply: "Preview ready. Confirm to pause the offer.",
        }),
      );
    const execute = vi.fn().mockResolvedValue({
      ok: true,
      result: { needsConfirm: true, preview: { tool: "set_offer_status" } },
    });

    const result = await runAgentRequest(
      "demo.myshopify.com",
      "pause offer offer-1",
      { tools, execute, confirm: false, config, fetchImpl },
    );

    expect(execute).toHaveBeenCalledWith(
      "set_offer_status",
      { id: "offer-1", status: "paused" },
      false,
    );
    expect(result.pendingConfirmation).toBe(true);
    expect(result.steps[0].arguments).toEqual({
      id: "offer-1",
      status: "paused",
    });
  });

  it("normalizes tier aliases and conflicting targeting from small models", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        structuredResponse({
          tool: "create_quantity_offer",
          arguments: {
            title: "AI Test",
            allProducts: true,
            productIds: ["gid://shopify/Product/1"],
            status: "active",
            tiers: [
              { buyQuantity: 2, getDiscount: 0.1, getQuantity: 1 },
              { minQuantity: "3", type: "percentage", percent: "15%" },
            ],
          },
        }),
      )
      .mockResolvedValueOnce(
        structuredResponse({ tool: "none", reply: "Offer created." }),
      );
    const execute = vi.fn().mockResolvedValue({
      ok: true,
      result: { id: "offer-1", title: "AI Test", status: "active" },
    });

    const result = await runAgentRequest(
      "demo.myshopify.com",
      "create the offer",
      { tools, execute, confirm: true, config, fetchImpl },
    );

    expect(execute).toHaveBeenCalledWith(
      "create_quantity_offer",
      {
        title: "AI Test",
        productIds: ["gid://shopify/Product/1"],
        status: "active",
        tiers: [
          {
            minQty: 2,
            discountType: "percentage",
            discountValue: 10,
            getQty: 1,
          },
          {
            minQty: 3,
            discountType: "percentage",
            discountValue: 15,
          },
        ],
      },
      true,
    );
    expect(result.reply).toBe("Offer created.");
  });

  it("blocks repeated identical tool calls after a successful write", async () => {
    const createCall = () =>
      structuredResponse({
        tool: "create_quantity_offer",
        arguments: {
          title: "AI Test",
          productIds: ["gid://shopify/Product/1"],
          tiers: [{ minQty: 2, discountType: "percentage", discountValue: 10 }],
        },
      });
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(createCall())
      .mockResolvedValueOnce(createCall())
      .mockResolvedValueOnce(
        structuredResponse({ tool: "none", reply: "Created AI Test." }),
      );
    const execute = vi.fn().mockResolvedValue({
      ok: true,
      result: { id: "offer-1", title: "AI Test" },
    });

    const result = await runAgentRequest(
      "demo.myshopify.com",
      "create AI Test",
      { tools, execute, confirm: true, config, fetchImpl },
    );

    expect(execute).toHaveBeenCalledTimes(1);
    expect(result.steps).toHaveLength(1);
    expect(result.reply).toBe("Created AI Test.");
    const thirdBody = JSON.parse(
      String(fetchImpl.mock.calls[2]?.[1]?.body),
    ) as { messages: Array<{ role: string; content: string }> };
    expect(
      thirdBody.messages.some((message) =>
        message.content.includes("already attempted"),
      ),
    ).toBe(true);
  });

  it("retries empty model responses", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({ message: { role: "assistant", content: "" } }),
      )
      .mockResolvedValueOnce(
        structuredResponse({ tool: "list_offers", arguments: {} }),
      )
      .mockResolvedValueOnce(
        structuredResponse({ tool: "none", reply: "No offers yet." }),
      );
    const execute = vi.fn().mockResolvedValue({ ok: true, result: [] });

    const result = await runAgentRequest("demo.myshopify.com", "list offers", {
      tools,
      execute,
      config,
      fetchImpl,
    });

    expect(result.reply).toBe("No offers yet.");
    expect(result.steps).toHaveLength(1);
    expect(fetchImpl).toHaveBeenCalledTimes(3);
  });

  it("corrects unavailable tool choices and continues", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        structuredResponse({ tool: "assistant", arguments: {} }),
      )
      .mockResolvedValueOnce(
        structuredResponse({ tool: "list_offers", arguments: {} }),
      )
      .mockResolvedValueOnce(
        structuredResponse({ tool: "none", reply: "Found four offers." }),
      );
    const execute = vi.fn().mockResolvedValue({ ok: true, result: [] });

    const result = await runAgentRequest("demo.myshopify.com", "list offers", {
      tools,
      execute,
      config,
      fetchImpl,
    });

    expect(result.reply).toBe("Found four offers.");
    expect(execute).toHaveBeenCalledTimes(1);
    const secondBody = JSON.parse(
      String(fetchImpl.mock.calls[1]?.[1]?.body),
    ) as { messages: Array<{ role: string; content: string }> };
    expect(
      secondBody.messages.some((message) =>
        message.content.includes('"assistant" is not available'),
      ),
    ).toBe(true);
  });

  it("accepts plain text replies without a decision object", async () => {
    const fetchImpl = vi.fn<typeof fetch>().mockResolvedValueOnce(
      jsonResponse({
        message: { role: "assistant", content: "I need more details first." },
      }),
    );
    const execute = vi.fn();

    const result = await runAgentRequest("demo.myshopify.com", "help", {
      tools,
      execute,
      config,
      fetchImpl,
    });

    expect(result.reply).toBe("I need more details first.");
    expect(execute).not.toHaveBeenCalled();
  });

  it("surfaces model HTTP failures", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse(
          { error: { message: "Invalid or missing API token" } },
          401,
        ),
      );
    await expect(
      runAgentRequest("demo.myshopify.com", "list offers", {
        tools,
        execute: vi.fn(),
        config,
        fetchImpl,
      }),
    ).rejects.toThrow("AI agent request failed (401)");
  });

  it("rejects unconfigured or empty requests", async () => {
    await expect(
      runAgentRequest("demo.myshopify.com", "list offers", {
        tools,
        execute: vi.fn(),
        config: { ...config, apiToken: "" },
      }),
    ).rejects.toThrow("AI agent is not configured");
    await expect(
      runAgentRequest("demo.myshopify.com", "   ", {
        tools,
        execute: vi.fn(),
        config,
      }),
    ).rejects.toThrow("request is required");
  });
});
