const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

/**
 * Best-effort limit kept in memory, so it is per server instance.
 * For a strict global limit, add a Vercel Firewall rule for /api/contact.
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= LIMIT) {
    hits.set(key, recent);
    return true;
  }
  hits.set(key, [...recent, now]);
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((time) => now - time >= WINDOW_MS)) hits.delete(k);
  }
  return false;
}
