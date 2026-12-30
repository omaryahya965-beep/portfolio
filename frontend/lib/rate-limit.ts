/**
 * Small in-memory limiter. Each server instance keeps its own counters, so this slows
 * abuse down and does not replace the throttle in the Django API behind it.
 */
export function createLimiter({ limit, windowMs, maxKeys = 5000 }: { limit: number; windowMs: number; maxKeys?: number }) {
  const hits = new Map<string, number[]>()
  return function allow(key: string, now = Date.now()) {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
    if (recent.length >= limit) {
      hits.set(key, recent)
      return false
    }
    recent.push(now)
    if (!hits.has(key) && hits.size >= maxKeys) hits.delete(hits.keys().next().value!)
    hits.set(key, recent)
    return true
  }
}
