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
];

function jsonResponse(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("MCP agent", () => {
  it("reads config and reports missing tokens", () => {
    expect(agentConfigured({ ...config, apiToken: "" })).toBe(false);
    expect(getAgentConfig().model).toBeTruthy();
  });

  it("executes model tool calls and returns the final reply", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: {
                role: "assistant",
                content: "",
                tool_calls: [
                  {
                    id: "call_1",
                    type: "function",
                    function: { name: "list_offers", arguments: "{}" },
                  },
                ],
              },
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: {
                role: "assistant",
                content: "You have one active offer: Summer sale.",
              },
            },
          ],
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
    expect(firstCall[0]).toBe("https://ai.example.test/v1/chat/completions");
    const headers = firstCall[1]?.headers as Record<string, string>;
    expect(headers.Authorization).toBe("Bearer test-token");
  });

  it("forces confirmation gates and strips model-supplied confirm flags", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: {
                role: "assistant",
                content: "",
                tool_calls: [
                  {
                    id: "call_1",
                    type: "function",
                    function: {
                      name: "set_offer_status",
                      arguments:
                        '{"id":"offer-1","status":"paused","confirm":true}',
                    },
                  },
                ],
              },
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: {
                role: "assistant",
                content: "Preview ready. Confirm to pause the offer.",
              },
            },
          ],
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

  it("parses embedded JSON tool calls from smaller models", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: {
                role: "assistant",
                content: '{"name":"list_offers","arguments":{}}',
              },
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            { message: { role: "assistant", content: "No offers yet." } },
          ],
        }),
      );
    const execute = vi.fn().mockResolvedValue({ ok: true, result: [] });

    const result = await runAgentRequest("demo.myshopify.com", "list offers", {
      tools,
      execute,
      config,
      fetchImpl,
    });

    expect(result.reply).toBe("No offers yet.");
    expect(execute).toHaveBeenCalledWith("list_offers", {}, false);
  });

  it("runs only one tool call per model turn", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: {
                role: "assistant",
                content: "",
                tool_calls: [
                  {
                    id: "call_1",
                    type: "function",
                    function: { name: "list_offers", arguments: "{}" },
                  },
                  {
                    id: "call_2",
                    type: "function",
                    function: {
                      name: "set_offer_status",
                      arguments: '{"id":"guessed","status":"paused"}',
                    },
                  },
                ],
              },
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: { role: "assistant", content: "Preview ready." },
            },
          ],
        }),
      );
    const execute = vi.fn().mockResolvedValueOnce({
      ok: true,
      result: [{ id: "offer-1", status: "active" }],
    });

    const result = await runAgentRequest("demo.myshopify.com", "list offers", {
      tools,
      execute,
      config,
      fetchImpl,
    });

    expect(execute).toHaveBeenCalledTimes(1);
    expect(execute).toHaveBeenCalledWith("list_offers", {}, false);
    expect(result.steps).toHaveLength(1);
    const secondMessages = JSON.parse(
      String(fetchImpl.mock.calls[1]?.[1]?.body),
    ).messages as Array<{ role: string; tool_calls?: unknown[] }>;
    const assistantTurn = secondMessages.find(
      (message) => message.role === "assistant",
    );
    expect(assistantTurn?.tool_calls).toHaveLength(1);
  });

  it("retries empty model turns after a dropped tool call", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            { message: { role: "assistant", content: "" } },
          ],
        }),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: {
                role: "assistant",
                content: "",
                tool_calls: [
                  {
                    id: "call_1",
                    type: "function",
                    function: { name: "list_offers", arguments: "{}" },
                  },
                ],
              },
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            { message: { role: "assistant", content: "No offers yet." } },
          ],
        }),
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

  it("normalizes tier aliases and conflicting targeting from small models", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            {
              message: {
                role: "assistant",
                content: "",
                tool_calls: [
                  {
                    id: "call_1",
                    type: "function",
                    function: {
                      name: "create_quantity_offer",
                      arguments: JSON.stringify({
                        title: "AI Test",
                        allProducts: true,
                        productIds: ["gid://shopify/Product/1"],
                        status: "active",
                        tiers: [
                          {
                            buyQuantity: 2,
                            getDiscount: 0.1,
                            getQuantity: 1,
                          },
                          {
                            minQuantity: "3",
                            type: "percentage",
                            percent: "15%",
                          },
                        ],
                      }),
                    },
                  },
                ],
              },
            },
          ],
        }),
      )
      .mockResolvedValueOnce(
        jsonResponse({
          choices: [
            { message: { role: "assistant", content: "Offer created." } },
          ],
        }),
      );
    const execute = vi.fn().mockResolvedValue({
      ok: true,
      result: { id: "offer-1", title: "AI Test", status: "active" },
    });

    const result = await runAgentRequest(
      "demo.myshopify.com",
      "create the offer",
      {
        tools: [
          ...tools,
          {
            name: "create_quantity_offer",
            description: "Create offer",
            inputSchema: { type: "object", properties: {} },
          },
        ],
        execute,
        confirm: true,
        config,
        fetchImpl,
      },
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
