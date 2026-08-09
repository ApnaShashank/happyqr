const ipCache = new Map<string, { count: number; lastReset: number }>();

export function rateLimit(
  ip: string,
  limit: number,
  windowMs: number
): { success: boolean; limit: number; remaining: number; reset: number } {
  const now = Date.now();
  const cached = ipCache.get(ip);

  if (!cached) {
    ipCache.set(ip, { count: 1, lastReset: now });
    return { success: true, limit, remaining: limit - 1, reset: now + windowMs };
  }

  if (now - cached.lastReset > windowMs) {
    cached.count = 1;
    cached.lastReset = now;
    return { success: true, limit, remaining: limit - 1, reset: now + windowMs };
  }

  if (cached.count >= limit) {
    return { success: false, limit, remaining: 0, reset: cached.lastReset + windowMs };
  }

  cached.count++;
  return { success: true, limit, remaining: limit - cached.count, reset: cached.lastReset + windowMs };
}
