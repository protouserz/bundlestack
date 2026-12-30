export type AgentToolDefinition = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
};

export type AgentStep = {
  tool: string;
  arguments: Record<string, unknown>;
  ok: boolean;
  result: unknown;
};

export type AgentResult = {
  reply: string;
  steps: AgentStep[];
  pendingConfirmation: boolean;
};

export type AgentConfig = {
  baseUrl: string;
  apiToken: string;
  model: string;
  timeoutMs: number;
};

export type AgentExecuteTool = (
  name: string,
  args: Record<string, unknown>,
  confirm: boolean,
) => Promise<{
  ok: boolean;
  result: unknown;
  arguments?: Record<string, unknown>;
}>;

export type RunAgentOptions = {
  tools: AgentToolDefinition[];
  execute: AgentExecuteTool;
  confirm?: boolean;
  maxSteps?: number;
  config?: AgentConfig;
  fetchImpl?: typeof fetch;
};

type ModelToolCall = {
  id: string;
  type: "function";
  function: { name: string; arguments: string };
};

type ChatMessage =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string; tool_calls?: ModelToolCall[] }
  | {
      role: "tool";
      tool_call_id: string;
      name: string;
      content: string;
    };

type ModelMessage = {
  role?: string;
  content?: unknown;
  tool_calls?: unknown;
};

const DEFAULT_TIMEOUT_MS = 180_000;

export function getAgentConfig(): AgentConfig {
  const baseUrl = (process.env.AGENT_API_URL || "")
    .trim()
    .replace(/\/+$/, "");
  const apiToken = (process.env.AGENT_API_TOKEN || "").trim();
  const model = (process.env.AGENT_MODEL || "qwen2.5:3b").trim();
  const rawTimeout = Number(process.env.AGENT_TIMEOUT_MS || DEFAULT_TIMEOUT_MS);
  const timeoutMs =
    Number.isFinite(rawTimeout) && rawTimeout > 0
      ? rawTimeout
      : DEFAULT_TIMEOUT_MS;
  return { baseUrl, apiToken, model, timeoutMs };
}

export function agentConfigured(config = getAgentConfig()): boolean {
  return Boolean(config.baseUrl && config.apiToken);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function normalizeToolCalls(message: ModelMessage): ModelToolCall[] {
  const raw = Array.isArray(message.tool_calls) ? message.tool_calls : [];
  const calls: ModelToolCall[] = [];
  raw.forEach((item, index) => {
    if (!isRecord(item)) return;
    const fn = isRecord(item.function) ? item.function : {};
    const name = typeof fn.name === "string" ? fn.name.trim() : "";
    if (!name) return;
    let args = "{}";
    if (typeof fn.arguments === "string" && fn.arguments.trim()) {
      args = fn.arguments;
    } else if (isRecord(fn.arguments)) {
      args = JSON.stringify(fn.arguments);
    }
    const id =
      typeof item.id === "string" && item.id.trim()
        ? item.id
        : `call_${index + 1}`;
    calls.push({
      id,
      type: "function",
      function: { name, arguments: args },
    });
  });
  return calls;
}

function parseEmbeddedToolCall(
  content: string,
): { name: string; arguments: Record<string, unknown> } | null {
  const text = content.trim();
  if (!text) return null;
  const candidates: string[] = [];
  const tagMatch = text.match(/<tool_call>\s*([\s\S]*?)\s*<\/tool_call>/);
  if (tagMatch) candidates.push(tagMatch[1]);
  if (text.startsWith("{") && text.endsWith("}")) candidates.push(text);
  for (const candidate of candidates) {
    try {
      const parsed: unknown = JSON.parse(candidate);
      if (!isRecord(parsed)) continue;
      const fn = isRecord(parsed.function) ? parsed.function : parsed;
      const name =
        typeof fn.name === "string"
          ? fn.name.trim()
          : typeof fn.tool === "string"
            ? fn.tool.trim()
            : "";
      let args: unknown = fn.arguments ?? fn.args ?? {};
      if (typeof args === "string") {
        try {
          args = JSON.parse(args);
        } catch {
          continue;
        }
      }
      if (name && isRecord(args)) {
        return { name, arguments: args };
      }
    } catch {
      // Not JSON; keep looking.
    }
  }
  return null;
}

function firstDefined(
  row: Record<string, unknown>,
  keys: string[],
): unknown {
  for (const key of keys) {
    const value = row[key];
    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }
  return undefined;
}

function toNumber(value: unknown): unknown {
  if (typeof value === "string") {
    const parsed = Number(value.replace("%", "").trim());
    return Number.isFinite(parsed) ? parsed : value;
  }
  return value;
}

function normalizeTier(value: unknown): unknown {
  if (!isRecord(value)) return value;
  const minQty = toNumber(
    firstDefined(value, [
      "minQty",
      "minQuantity",
      "quantity",
      "buyQuantity",
      "buyQty",
      "qty",
    ]),
  );
  let discountValue = toNumber(
    firstDefined(value, [
      "discountValue",
      "value",
      "percent",
      "percentage",
      "discount",
      "getDiscount",
      "discountPercent",
    ]),
  );
  const rawType = firstDefined(value, ["discountType", "type"]);
  let discountType =
    typeof rawType === "string" ? rawType.trim().toLowerCase() : "percentage";
  if (discountType === "amount" || discountType === "fixed_amount") {
    discountType = "fixed";
  }
  if (discountType !== "percentage" && discountType !== "fixed") {
    discountType = "percentage";
  }
  if (
    discountType === "percentage" &&
    typeof discountValue === "number" &&
    discountValue > 0 &&
    discountValue < 1
  ) {
    discountValue = Math.round(discountValue * 100 * 100) / 100;
  }
  const getQty = toNumber(firstDefined(value, ["getQty", "getQuantity"]));
  const label = firstDefined(value, ["label"]);
  return {
    minQty,
    discountType,
    discountValue,
    ...(getQty !== undefined ? { getQty } : {}),
    ...(typeof label === "string" ? { label } : {}),
  };
}

// Small models often rename tier keys or set allProducts alongside explicit
// productIds. Normalize those shapes for the agent path only.
function normalizeModelToolArgs(
  args: Record<string, unknown>,
): Record<string, unknown> {
  const out = { ...args };
  const hasTargets =
    (Array.isArray(out.productIds) && out.productIds.length > 0) ||
    (Array.isArray(out.collectionIds) && out.collectionIds.length > 0);
  if (hasTargets && out.allProducts === true) {
    delete out.allProducts;
  }
  if (Array.isArray(out.tiers)) {
    out.tiers = out.tiers.map(normalizeTier);
  }
  return out;
}

function parseToolArguments(
  raw: string,
): { args: Record<string, unknown> } | { error: string } {
  try {
    const parsed: unknown = JSON.parse(raw || "{}");
    if (isRecord(parsed)) {
      return { args: parsed };
    }
    return { error: "Tool arguments must be a JSON object" };
  } catch {
    return { error: "Tool arguments were not valid JSON" };
  }
}

function toolErrorMessage(payload: unknown): string {
  if (isRecord(payload)) {
    const error = payload.error;
    if (typeof error === "string" && error.trim()) {
      return error.trim();
    }
  }
  return "AI agent request failed";
}

async function callModel(
  config: AgentConfig,
  fetchImpl: typeof fetch,
  body: Record<string, unknown>,
): Promise<ModelMessage> {
  const response = await fetchImpl(`${config.baseUrl}/v1/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(config.timeoutMs),
  });
  const text = await response.text();
  let parsed: unknown = null;
  try {
    parsed = text ? JSON.parse(text) : null;
  } catch {
    parsed = null;
  }
  if (!response.ok) {
    throw new Error(
      `AI agent request failed (${response.status}): ${toolErrorMessage(parsed)}`,
    );
  }
  const choices =
    isRecord(parsed) && Array.isArray(parsed.choices) ? parsed.choices : [];
  const first = choices[0];
  const message = isRecord(first) && isRecord(first.message) ? first.message : null;
  if (!message) {
    throw new Error("AI agent returned no message");
  }
  return message as ModelMessage;
}

export async function runAgentRequest(
  shop: string,
  request: string,
  options: RunAgentOptions,
): Promise<AgentResult> {
  const config = options.config ?? getAgentConfig();
  if (!agentConfigured(config)) {
    throw new Error(
      "AI agent is not configured. Set AGENT_API_URL and AGENT_API_TOKEN.",
    );
  }
  const instruction = request.trim();
  if (!instruction) {
    throw new Error("request is required");
  }

  const fetchImpl = options.fetchImpl ?? fetch;
  const confirm = Boolean(options.confirm);
  const maxSteps = Math.max(1, options.maxSteps ?? 8);
  const toolDefs = options.tools.map((tool) => ({
    type: "function" as const,
    function: {
      name: tool.name,
      description: tool.description,
      parameters: tool.inputSchema,
    },
  }));

  const systemPrompt = [
    "You are BundleStack's store assistant for Shopify merchants.",
    "The merchant describes what they want done in plain language. Choose the right BundleStack tools and call them to carry it out.",
    "Rules:",
    "- Use tools for store data. Never invent offer IDs, product IDs, collection IDs, or discount values.",
    "- Offer, promotion, and coupon IDs are internal IDs returned by list_* tools, never titles or codes. If the merchant names one, call the matching list tool first and use an exact id from its result.",
    "- Call exactly one tool at a time and wait for its result before choosing the next tool.",
    "- For reads, call the list or get tool first.",
    "- Quantity tiers are objects like {\"minQty\":2,\"discountType\":\"percentage\",\"discountValue\":10}.",
    "- Target with productIds or collectionIds, or allProducts: true, never both.",
    "- Write tools return a preview (needsConfirm) until the merchant confirms. When a write tool result has needsConfirm:true, never say it was created, updated, paused, or applied; show the preview and ask for approval. When writes are confirmed for the request, approved write tools apply.",
    "- If a tool returns ok:false, correct the call or tell the merchant what failed. Never claim success for a failed step.",
    "- Never claim a change was applied unless the tool result shows it was applied.",
    "- Keep the final reply short and clear about what you found or did.",
  ].join("\n");
  const confirmNote = confirm
    ? "The merchant has confirmed writes for this request, so approved write tools will apply."
    : "The merchant has not confirmed writes yet; write tools return a preview (needsConfirm) instead of applying.";

  const messages: ChatMessage[] = [
    { role: "system", content: systemPrompt },
    {
      role: "user",
      content: `${confirmNote}\nShop: ${shop}\nRequest: ${instruction}`,
    },
  ];
  const steps: AgentStep[] = [];
  let pendingConfirmation = false;
  let reply = "";

  const runToolCall = async (
    toolName: string,
    rawArgs: string,
    callId: string,
  ) => {
    const parsed = parseToolArguments(rawArgs);
    let cleanArgs: Record<string, unknown> = {};
    let executedArgs: Record<string, unknown> = {};
    let outcome: { ok: boolean; result: unknown; arguments?: Record<string, unknown> };
    if ("error" in parsed) {
      outcome = { ok: false, result: { error: parsed.error } };
    } else {
      cleanArgs = normalizeModelToolArgs(parsed.args);
      delete cleanArgs.confirm;
      executedArgs = cleanArgs;
      try {
        outcome = await options.execute(toolName, cleanArgs, confirm);
        if (outcome.arguments) {
          executedArgs = outcome.arguments;
        }
      } catch (error) {
        outcome = {
          ok: false,
          result: {
            error: error instanceof Error ? error.message : "Tool failed",
          },
        };
      }
    }
    if (
      outcome.ok &&
      isRecord(outcome.result) &&
      outcome.result.needsConfirm === true
    ) {
      pendingConfirmation = true;
    }
    steps.push({
      tool: toolName,
      arguments: executedArgs,
      ok: outcome.ok,
      result: outcome.result,
    });
    messages.push({
      role: "tool",
      tool_call_id: callId,
      name: toolName,
      content: JSON.stringify(outcome),
    });
  };

  const maxEmptyRetries = 2;
  for (let iteration = 0; iteration < maxSteps; iteration += 1) {
    let content = "";
    let toolCalls: ModelToolCall[] = [];
    let embedded: ReturnType<typeof parseEmbeddedToolCall> = null;
    let answered = false;
    for (let attempt = 0; attempt <= maxEmptyRetries; attempt += 1) {
      const message = await callModel(config, fetchImpl, {
        model: config.model,
        messages,
        tools: toolDefs,
        tool_choice: "auto",
        temperature: 0.1,
        stream: false,
      });
      content =
        typeof message.content === "string" ? message.content.trim() : "";
      // Small models often batch dependent calls (for example list then update
      // by a guessed ID). Run one call per turn so each next call sees results.
      toolCalls = normalizeToolCalls(message).slice(0, 1);
      embedded =
        toolCalls.length === 0 && content
          ? parseEmbeddedToolCall(content)
          : null;
      if (content || toolCalls.length > 0 || embedded) {
        answered = true;
        break;
      }
      // An empty turn happens when the upstream server drops a malformed tool
      // call. Retrying the same turn usually returns a valid call.
    }
    if (!answered) {
      break;
    }

    if (toolCalls.length === 0) {
      if (embedded && iteration < maxSteps - 1) {
        const callId = `call_embedded_${iteration + 1}`;
        messages.push({
          role: "assistant",
          content: "",
          tool_calls: [
            {
              id: callId,
              type: "function",
              function: {
                name: embedded.name,
                arguments: JSON.stringify(embedded.arguments),
              },
            },
          ],
        });
        await runToolCall(
          embedded.name,
          JSON.stringify(embedded.arguments),
          callId,
        );
        continue;
      }
      reply = content;
      break;
    }

    messages.push({
      role: "assistant",
      content,
      tool_calls: toolCalls,
    });
    for (const call of toolCalls) {
      await runToolCall(call.function.name, call.function.arguments, call.id);
    }
  }

  if (!reply) {
    if (pendingConfirmation) {
      reply =
        "This change needs confirmation. Re-run the request with confirm: true to apply it.";
    } else if (steps.length > 0) {
      reply = `Completed ${steps.length} step${steps.length === 1 ? "" : "s"}: ${steps
        .map((step) => step.tool)
        .join(", ")}.`;
    } else {
      reply = "I could not complete that request.";
    }
  }

  return { reply, steps, pendingConfirmation };
}
