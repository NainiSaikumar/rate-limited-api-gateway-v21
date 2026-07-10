"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RATE_LIMIT = exports.MESSAGES = exports.HTTP_STATUS = void 0;
exports.HTTP_STATUS = {
    OK: 200,
    BAD_REQUEST: 400,
    TOO_MANY_REQUESTS: 429,
    INTERNAL_SERVER_ERROR: 500,
};
exports.MESSAGES = {
    ALLOWED: "Request allowed",
    RATE_LIMIT_EXCEEDED: "Rate limit exceeded",
    INVALID_API_KEY: "Invalid API key",
    BUCKET_RESET: "Bucket reset successfully",
};
exports.RATE_LIMIT = {
    MAX_TOKENS: Number(process.env.MAX_TOKENS) || 100,
    REFILL_RATE: Number(process.env.REFILL_RATE) || 100,
    REFILL_INTERVAL: Number(process.env.REFILL_INTERVAL) || 60,
};
//# sourceMappingURL=constants.js.map