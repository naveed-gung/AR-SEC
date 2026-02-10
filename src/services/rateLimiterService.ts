/**
 * Rate Limiter
 *
 * Prevents excessive network scanning.
 * SRS Section 6.1: Rate limiting to prevent abuse.
 */

interface RateLimitEntry {
  lastCall: number;
  callCount: number;
  windowStart: number;
}

class RateLimiterService {
  private static instance: RateLimiterService;
  private limits: Map<string, RateLimitEntry> = new Map();

  private constructor() {}

  static getInstance(): RateLimiterService {
    if (!RateLimiterService.instance) {
      RateLimiterService.instance = new RateLimiterService();
    }
    return RateLimiterService.instance;
  }

  /**
   * Check if an action is allowed under the rate limit.
   * @param key - Action identifier (e.g., 'wifi_scan', 'ble_scan', 'port_scan')
   * @param minIntervalMs - Minimum ms between individual calls
   * @param maxPerWindow - Max calls allowed in the window
   * @param windowMs - Rolling window duration in ms (default 5 min)
   * @returns true if allowed; false if rate-limited
   */
  canProceed(
    key: string,
    minIntervalMs: number = 30_000,
    maxPerWindow: number = 10,
    windowMs: number = 300_000
  ): boolean {
    const now = Date.now();
    const entry = this.limits.get(key);

    if (!entry) {
      this.limits.set(key, { lastCall: now, callCount: 1, windowStart: now });
      return true;
    }

    // Reset window if expired
    if (now - entry.windowStart > windowMs) {
      this.limits.set(key, { lastCall: now, callCount: 1, windowStart: now });
      return true;
    }

    // Check minimum interval
    if (now - entry.lastCall < minIntervalMs) {
      return false;
    }

    // Check max per window
    if (entry.callCount >= maxPerWindow) {
      return false;
    }

    // Allow and record
    entry.lastCall = now;
    entry.callCount += 1;
    return true;
  }

  /**
   * Get remaining cooldown time for an action (ms)
   */
  getCooldown(key: string, minIntervalMs: number = 30_000): number {
    const entry = this.limits.get(key);
    if (!entry) return 0;
    const elapsed = Date.now() - entry.lastCall;
    return Math.max(0, minIntervalMs - elapsed);
  }

  /**
   * Reset all rate limits
   */
  reset(): void {
    this.limits.clear();
  }

  /**
   * Reset a specific rate limit
   */
  resetKey(key: string): void {
    this.limits.delete(key);
  }
}

export const rateLimiter = RateLimiterService.getInstance();
