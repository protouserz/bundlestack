const WINDOW_MS = 60_000;
const MAX_REQUESTS = 60;
const hits = new Map();

export function allowMcpRequest(key, now = Date.now()) {
  const recent = (hits.get(key) ?? []).filter(
    (stamp) => now - stamp < WINDOW_MS,
  );

  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);

    return false;
  }

  recent.push(now);
  hits.set(key, recent);

  return true;
}

export function resetMcpRateLimit() {
  hits.clear();
}
