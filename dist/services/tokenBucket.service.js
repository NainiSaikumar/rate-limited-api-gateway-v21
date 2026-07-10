"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const redis_1 = __importDefault(require("../config/redis"));
const constants_1 = require("../utils/constants");
class TokenBucketService {
    getKey(apiKey) {
        return `bucket:${apiKey}`;
    }
    async checkRateLimit(apiKey) {
        const key = this.getKey(apiKey);
        const data = await redis_1.default.get(key);
        let bucket;
        if (!data) {
            bucket = {
                tokens: constants_1.RATE_LIMIT.MAX_TOKENS,
                lastRefill: Date.now(),
            };
        }
        else {
            bucket = JSON.parse(data);
        }
        const now = Date.now();
        const elapsed = (now - bucket.lastRefill) / 1000;
        const tokensToAdd = (elapsed / constants_1.RATE_LIMIT.REFILL_INTERVAL) * constants_1.RATE_LIMIT.REFILL_RATE;
        bucket.tokens = Math.min(constants_1.RATE_LIMIT.MAX_TOKENS, bucket.tokens + tokensToAdd);
        bucket.lastRefill = now;
        if (bucket.tokens < 1) {
            await redis_1.default.set(key, JSON.stringify(bucket));
            return {
                allowed: false,
                remaining: 0,
                resetAt: now + constants_1.RATE_LIMIT.REFILL_INTERVAL * 1000,
            };
        }
        bucket.tokens--;
        await redis_1.default.set(key, JSON.stringify(bucket));
        return {
            allowed: true,
            remaining: Math.floor(bucket.tokens),
            resetAt: now + constants_1.RATE_LIMIT.REFILL_INTERVAL * 1000,
        };
    }
    async resetBucket(apiKey) {
        const key = this.getKey(apiKey);
        await redis_1.default.del(key);
    }
}
exports.default = new TokenBucketService();
//# sourceMappingURL=tokenBucket.service.js.map