// Tiny in-memory per-IP rate limiter (fixed window) for public endpoints.
// This is an abuse guard, not authentication — it only slows down floods.
// State lives in process memory and resets on restart/redeploy; that is
// acceptable for this app's scale. Buckets are capped so the map itself
// cannot grow without bound.

const buckets = new Map();
const MAX_BUCKETS = 10000;

// Returns { allowed, remaining }. Call with a stable key per client, e.g.
// `public-request:<ip>`.
export function checkRateLimit(key, limit, windowMs) {
  const now = Date.now();
  let bucket = buckets.get(key);

  if (!bucket || now - bucket.windowStart >= windowMs) {
    if (!bucket && buckets.size >= MAX_BUCKETS) {
      // Evict the oldest bucket (Map preserves insertion order).
      const oldestKey = buckets.keys().next().value;
      buckets.delete(oldestKey);
    }
    bucket = { windowStart: now, count: 0 };
    buckets.set(key, bucket);
  }

  bucket.count += 1;
  return {
    allowed: bucket.count <= limit,
    remaining: Math.max(0, limit - bucket.count),
  };
}

// Best-effort client IP. Behind Render the load balancer appends the real
// client IP to X-Forwarded-For, so the LAST entry is the one the trusted
// proxy added (a spoofed first entry cannot fake it).
export function getClientIp(request) {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return request.headers.get("x-real-ip") || "unknown";
}
