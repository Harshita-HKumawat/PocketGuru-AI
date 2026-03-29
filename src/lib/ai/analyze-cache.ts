type CacheEntry = { at: number; payload: unknown };
const store = new Map<string, CacheEntry>();
const TTL_MS = 90_000;

export function getAnalyzeCache(key: string): unknown | null {
  const hit = store.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > TTL_MS) {
    store.delete(key);
    return null;
  }
  return hit.payload;
}

export function setAnalyzeCache(key: string, payload: unknown) {
  store.set(key, { at: Date.now(), payload });
}

export function stableUserDataKey(userData: unknown): string {
  try {
    return JSON.stringify(userData);
  } catch {
    return String(Math.random());
  }
}
