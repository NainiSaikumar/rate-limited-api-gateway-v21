import redisClient from "../config/redis";
import { Bucket, RateLimitResult } from "../types/bucket.types";
import { RATE_LIMIT } from "../utils/constants";

class TokenBucketService {
  private getKey(apiKey: string) {
    return `bucket:${apiKey}`;
  }

  async checkRateLimit(apiKey: string): Promise<RateLimitResult> {
    const key = this.getKey(apiKey);

    const data = await redisClient.get(key);

    let bucket: Bucket;

    if (!data) {
      bucket = {
        tokens: RATE_LIMIT.MAX_TOKENS,
        lastRefill: Date.now(),
      };
    } else {
      bucket = JSON.parse(data);
    }

    const now = Date.now();
    const elapsed = (now - bucket.lastRefill) / 1000;

    const tokensToAdd =
      (elapsed / RATE_LIMIT.REFILL_INTERVAL) * RATE_LIMIT.REFILL_RATE;

    bucket.tokens = Math.min(
      RATE_LIMIT.MAX_TOKENS,
      bucket.tokens + tokensToAdd
    );

    bucket.lastRefill = now;

    if (bucket.tokens < 1) {
      await redisClient.set(key, JSON.stringify(bucket));

      return {
        allowed: false,
        remaining: 0,
        resetAt: now + RATE_LIMIT.REFILL_INTERVAL * 1000,
      };
    }

    bucket.tokens--;

    await redisClient.set(key, JSON.stringify(bucket));

    return {
      allowed: true,
      remaining: Math.floor(bucket.tokens),
      resetAt: now + RATE_LIMIT.REFILL_INTERVAL * 1000,
    };
  }

  async resetBucket(apiKey: string) {
    const key = this.getKey(apiKey);
    await redisClient.del(key);
  }
}

export default new TokenBucketService();