const WINDOW_MS = 60_000;
const MAX_REQUESTS = 60;

const hits = new Map<string, number[]>();

export function allowMcpRequest(key: string, now = Date.now()): boolean {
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
