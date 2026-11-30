type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function getClientKey(req: Request): string {
  return req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

export function checkRateLimit(key: string, limit: number, windowMs: number): number | null {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return null;
  }
  if (current.count >= limit) return Math.ceil((current.resetAt - now) / 1000);
  current.count += 1;
  return null;
}
