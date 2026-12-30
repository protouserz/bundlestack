# BundleStack AI gateway

Token-gated OpenAI-compatible gateway in front of a self-hosted Ollama model on
the Hetzner server. BundleStack's MCP `assistant` tool calls this gateway to
turn plain-language merchant requests into BundleStack tool calls.

## Endpoints

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/health` | none | Liveness and model name |
| GET | `/v1/models` | Bearer | List installed models |
| POST | `/v1/chat/completions` | Bearer | OpenAI-compatible chat |
| POST | `/v1/structured/chat` | Bearer | Ollama `/api/chat` with a JSON `format` schema, used by BundleStack's agent for reliable tool selection |

## Containers (Hetzner, Docker network `coolify`)

- `ai-ollama` — `ollama/ollama` with `qwen2.5:3b`, internal only, persisted in
  the `ai-ollama-data` volume.
- `ai-gateway` — this directory's image, requires `Authorization: Bearer
  $AGENT_API_TOKEN`, proxied by Traefik at
  `https://ai.168.119.108.161.sslip.io`.

## Environment

| Variable | Purpose |
| --- | --- |
| `AGENT_API_TOKEN` | Bearer token required on `/v1/*` (gateway) and sent by the app |
| `OLLAMA_URL` | Upstream Ollama URL (default `http://ai-ollama:11434`) |
| `AGENT_MODEL` | Model name (default `qwen2.5:3b`) |
| `RATE_LIMIT_PER_MIN` | Requests per minute per client (default 60) |
| `UPSTREAM_TIMEOUT_MS` | Model timeout (default 180000) |

BundleStack production app variables:

| Variable | Value |
| --- | --- |
| `AGENT_API_URL` | `http://ai-gateway:8080` (or the public HTTPS URL) |
| `AGENT_API_TOKEN` | Same token as the gateway |
| `AGENT_MODEL` | `qwen2.5:3b` |
