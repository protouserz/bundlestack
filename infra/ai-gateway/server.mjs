import http from "node:http";
import { createHash, timingSafeEqual } from "node:crypto";

const PORT = Number(process.env.PORT || 8080);
const API_TOKEN = (process.env.AGENT_API_TOKEN || "").trim();
const OLLAMA_URL = (process.env.OLLAMA_URL || "http://ai-ollama:11434").replace(
  /\/$/,
  "",
);
const DEFAULT_MODEL = (process.env.AGENT_MODEL || "qwen2.5:3b").trim();
const MAX_BODY_BYTES = Number(process.env.MAX_BODY_BYTES || 512 * 1024);
const UPSTREAM_TIMEOUT_MS = Number(process.env.UPSTREAM_TIMEOUT_MS || 180000);
const RATE_LIMIT_PER_MIN = Number(process.env.RATE_LIMIT_PER_MIN || 60);

if (!API_TOKEN) {
  console.error("AGENT_API_TOKEN is required");
  process.exit(1);
}

const rateBuckets = new Map();

function isRateLimited(clientKey, now = Date.now()) {
  const windowStart = now - 60_000;
  const recent = (rateBuckets.get(clientKey) || []).filter(
    (stamp) => stamp > windowStart,
  );
  if (recent.length >= RATE_LIMIT_PER_MIN) {
    rateBuckets.set(clientKey, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(clientKey, recent);
  return false;
}

function tokenMatches(provided) {
  if (!provided) return false;
  const given = createHash("sha256").update(provided).digest();
  const expected = createHash("sha256").update(API_TOKEN).digest();
  return timingSafeEqual(given, expected);
}

function extractToken(req) {
  const auth = req.headers.authorization || "";
  if (auth.startsWith("Bearer ")) {
    return auth.slice("Bearer ".length).trim();
  }
  const headerToken = req.headers["x-api-token"];
  return typeof headerToken === "string" ? headerToken.trim() : "";
}

function clientKey(req) {
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0] : "") ||
    req.socket.remoteAddress ||
    "unknown";
  return `${ip.trim()}:${req.headers["user-agent"] || "unknown"}`;
}

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers":
      "Authorization, Content-Type, X-API-Token",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  };
}

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    ...corsHeaders(),
    ...extraHeaders,
  });
  res.end(body);
}

function openAiError(res, status, message, code = "gateway_error") {
  sendJson(res, status, {
    error: { message, type: "invalid_request_error", code },
  });
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error("Invalid JSON body"));
      }
    });
    req.on("error", reject);
  });
}

async function upstreamFetch(path, init) {
  return fetch(`${OLLAMA_URL}${path}`, {
    ...init,
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
}

async function handleModels(res) {
  try {
    const upstream = await upstreamFetch("/api/tags", { method: "GET" });
    if (!upstream.ok) {
      openAiError(res, 502, "Model server unavailable", "upstream_error");
      return;
    }
    const data = await upstream.json();
    const models = Array.isArray(data.models) ? data.models : [];
    sendJson(res, 200, {
      object: "list",
      data: models.map((model) => ({
        id: model.name,
        object: "model",
        created: model.modified_at
          ? Math.floor(new Date(model.modified_at).getTime() / 1000)
          : 0,
        owned_by: "bundlestack",
      })),
    });
  } catch {
    openAiError(res, 502, "Model server unavailable", "upstream_error");
  }
}

async function handleStructuredChat(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    openAiError(res, 400, error.message, "invalid_body");
    return;
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    openAiError(res, 400, "JSON object body required", "invalid_body");
    return;
  }
  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    openAiError(res, 400, "messages array is required", "invalid_body");
    return;
  }
  if (!body.format || typeof body.format !== "object") {
    openAiError(res, 400, "format schema object is required", "invalid_body");
    return;
  }

  const payload = {
    model: DEFAULT_MODEL,
    messages: body.messages,
    format: body.format,
    stream: false,
    keep_alive: -1,
    ...(body.options && typeof body.options === "object"
      ? { options: body.options }
      : {}),
  };

  try {
    const upstream = await upstreamFetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const text = await upstream.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { error: { message: text || "Upstream error" } };
    }
    sendJson(res, upstream.status, parsed);
  } catch (error) {
    const timedOut =
      error && (error.name === "TimeoutError" || error.name === "AbortError");
    openAiError(
      res,
      timedOut ? 504 : 502,
      timedOut ? "Model request timed out" : "Model server unavailable",
      timedOut ? "upstream_timeout" : "upstream_error",
    );
  }
}

async function handleChatCompletions(req, res) {
  let body;
  try {
    body = await readJsonBody(req);
  } catch (error) {
    openAiError(res, 400, error.message, "invalid_body");
    return;
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    openAiError(res, 400, "JSON object body required", "invalid_body");
    return;
  }
  if (!Array.isArray(body.messages) || body.messages.length === 0) {
    openAiError(res, 400, "messages array is required", "invalid_body");
    return;
  }

  const payload = {
    ...body,
    model: DEFAULT_MODEL,
    stream: body.stream === true,
  };

  try {
    const upstream = await upstreamFetch("/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (payload.stream && upstream.ok && upstream.body) {
      res.writeHead(upstream.status, {
        "Content-Type":
          upstream.headers.get("content-type") || "text/event-stream",
        "Cache-Control": "no-store",
        ...corsHeaders(),
      });
      const reader = upstream.body.getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(Buffer.from(value));
      }
      res.end();
      return;
    }

    const text = await upstream.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { error: { message: text || "Upstream error" } };
    }
    sendJson(res, upstream.status, parsed);
  } catch (error) {
    const timedOut =
      error && (error.name === "TimeoutError" || error.name === "AbortError");
    openAiError(
      res,
      timedOut ? 504 : 502,
      timedOut ? "Model request timed out" : "Model server unavailable",
      timedOut ? "upstream_timeout" : "upstream_error",
    );
  }
}

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  const url = new URL(req.url || "/", "http://localhost");
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  res.on("finish", () => {
    console.info(
      JSON.stringify({
        event: "ai_gateway_request",
        method: req.method,
        path: pathname,
        status: res.statusCode,
        durationMs: Date.now() - started,
      }),
    );
  });

  if (req.method === "OPTIONS") {
    res.writeHead(204, { ...corsHeaders(), "Access-Control-Max-Age": "86400" });
    res.end();
    return;
  }

  if (req.method === "GET" && pathname === "/health") {
    sendJson(res, 200, {
      ok: true,
      service: "bundlestack-ai-gateway",
      model: DEFAULT_MODEL,
    });
    return;
  }

  if (!tokenMatches(extractToken(req))) {
    sendJson(
      res,
      401,
      {
        error: {
          message: "Invalid or missing API token",
          type: "authentication_error",
          code: "invalid_api_token",
        },
      },
      { "WWW-Authenticate": 'Bearer realm="BundleStack AI"' },
    );
    return;
  }

  if (isRateLimited(clientKey(req))) {
    openAiError(res, 429, "Rate limit exceeded", "rate_limited");
    return;
  }

  if (req.method === "GET" && pathname === "/v1/models") {
    await handleModels(res);
    return;
  }
  if (req.method === "POST" && pathname === "/v1/chat/completions") {
    await handleChatCompletions(req, res);
    return;
  }
  if (req.method === "POST" && pathname === "/v1/structured/chat") {
    await handleStructuredChat(req, res);
    return;
  }

  openAiError(res, 404, "Not found", "not_found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.info(
    `BundleStack AI gateway listening on :${PORT} (model ${DEFAULT_MODEL})`,
  );
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
