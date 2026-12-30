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

type AgentMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type AgentDecision = {
  tool: string | null;
  arguments: Record<string, unknown>;
  reply: string;
};

const DEFAULT_TIMEOUT_MS = 180_000;
const EMPTY_RETRIES = 2;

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

function firstDefined(row: Record<string, unknown>, keys: string[]): unknown {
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

function toolErrorMessage(payload: unknown): string {
  if (isRecord(payload)) {
    const error = payload.error;
    if (typeof error === "string" && error.trim()) {
      return error.trim();
    }
    if (isRecord(error) && typeof error.message === "string") {
      return error.message.trim() || "AI agent request failed";
    }
  }
  return "AI agent request failed";
}

function buildToolCatalog(tools: AgentToolDefinition[]): string {
  return tools
    .map((tool) => {
      const schema = isRecord(tool.inputSchema) ? tool.inputSchema : {};
      const properties = isRecord(schema.properties) ? schema.properties : {};
      const required = Array.isArray(schema.required) ? schema.required : [];
      const requiredPart = required.length
        ? ` required=${JSON.stringify(required)}`
        : "";
      return `- ${tool.name}: ${tool.description} arguments=${JSON.stringify(
        properties,
      )}${requiredPart}`;
    })
    .join("\n");
}

function buildDecisionSchema(tools: AgentToolDefinition[]) {
  return {
    type: "object",
    properties: {
      tool: {
        type: "string",
        enum: [...tools.map((tool) => tool.name), "none"],
      },
      arguments: { type: "object" },
      reply: { type: "string" },
    },
    required: ["tool"],
  };
}

function parseDecision(content: string): AgentDecision | null {
  try {
    const parsed: unknown = JSON.parse(content);
    if (!isRecord(parsed)) return null;
    const rawTool = typeof parsed.tool === "string" ? parsed.tool.trim() : "";
    const tool = rawTool && rawTool !== "none" ? rawTool : null;
    return {
      tool,
      arguments: isRecord(parsed.arguments) ? parsed.arguments : {},
      reply: typeof parsed.reply === "string" ? parsed.reply.trim() : "",
    };
  } catch {
    return null;
  }
}

async function callStructuredModel(
  config: AgentConfig,
  fetchImpl: typeof fetch,
  body: Record<string, unknown>,
): Promise<string> {
  const response = await fetchImpl(`${config.baseUrl}/v1/structured/chat`, {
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
  const message =
    isRecord(parsed) && isRecord(parsed.message) ? parsed.message : null;
  if (!message) {
    throw new Error("AI agent returned no message");
  }
  return typeof message.content === "string" ? message.content.trim() : "";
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
  const toolNames = new Set(options.tools.map((tool) => tool.name));
  const format = buildDecisionSchema(options.tools);
  const toolCatalog = buildToolCatalog(options.tools);

  const systemPrompt = [
    "You are BundleStack's store assistant for Shopify merchants.",
    'Reply with one JSON object matching the schema: {"tool": string, "arguments": object, "reply": string}.',
    "Choose exactly one tool from the catalog, put its arguments in arguments, and wait for the tool result before choosing the next step.",
    'When the request is finished, set tool to "none" and put the final short answer for the merchant in reply.',
    "Rules:",
    "- Use tools for store data. Never invent offer IDs, product IDs, collection IDs, or discount values.",
    "- Offer, promotion, and coupon IDs are internal IDs returned by list_* tools, never titles or codes. If the merchant names one, call the matching list tool first and use an exact id from its result.",
    "- Call exactly one tool at a time and wait for its result before choosing the next tool.",
    "- For reads, call the list or get tool first.",
    '- Quantity tiers are objects like {"minQty":2,"discountType":"percentage","discountValue":10}.',
    "- Target with productIds or collectionIds, or allProducts: true, never both.",
    "- Write tools return a preview (needsConfirm) until the merchant confirms. When a write tool result has needsConfirm:true, never say it was created, updated, paused, or applied; show the preview and ask for approval. When writes are confirmed for the request, approved write tools apply.",
    "- If a tool returns ok:false, correct the call or tell the merchant what failed. Never claim success for a failed step.",
    "- Never claim a change was applied unless the tool result shows it was applied.",
    "- Keep the final reply short and clear about what you found or did.",
    "Available tools:",
    toolCatalog,
  ].join("\n");

  const confirmNote = confirm
    ? "The merchant has confirmed writes for this request, so approved write tools will apply."
    : "The merchant has not confirmed writes yet; write tools return a preview (needsConfirm) instead of applying.";

  const messages: AgentMessage[] = [
    { role: "system", content: systemPrompt },
    {
      role: "user",
      content: `${confirmNote}\nShop: ${shop}\nRequest: ${instruction}`,
    },
  ];
  const steps: AgentStep[] = [];
  let pendingConfirmation = false;
  let reply = "";

  const executeTool = async (
    toolName: string,
    modelArgs: Record<string, unknown>,
  ) => {
    const cleanArgs = normalizeModelToolArgs(modelArgs);
    delete cleanArgs.confirm;
    let outcome: {
      ok: boolean;
      result: unknown;
      arguments?: Record<string, unknown>;
    };
    try {
      outcome = await options.execute(toolName, cleanArgs, confirm);
    } catch (error) {
      outcome = {
        ok: false,
        result: {
          error: error instanceof Error ? error.message : "Tool failed",
        },
      };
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
      arguments: outcome.arguments ?? cleanArgs,
      ok: outcome.ok,
      result: outcome.result,
    });
    return outcome;
  };

  for (let iteration = 0; iteration < maxSteps; iteration += 1) {
    let content = "";
    for (let attempt = 0; attempt <= EMPTY_RETRIES && !content; attempt += 1) {
      content = await callStructuredModel(config, fetchImpl, {
        model: config.model,
        messages,
        format,
        options: { temperature: 0.1 },
      });
    }
    if (!content) {
      break;
    }

    const decision = parseDecision(content);
    if (!decision) {
      reply = content;
      break;
    }
    if (!decision.tool) {
      reply = decision.reply;
      break;
    }
    if (!toolNames.has(decision.tool)) {
      messages.push({ role: "assistant", content });
      messages.push({
        role: "user",
        content: `The tool "${decision.tool}" is not available. Choose one tool from the catalog or "none".`,
      });
      continue;
    }

    messages.push({ role: "assistant", content });
    const outcome = await executeTool(decision.tool, decision.arguments);
    messages.push({
      role: "user",
      content: `Tool ${decision.tool} result: ${JSON.stringify(outcome)}`,
    });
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
