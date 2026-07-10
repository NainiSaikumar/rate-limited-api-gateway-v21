export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
};

export const MESSAGES = {
  ALLOWED: "Request allowed",
  RATE_LIMIT_EXCEEDED: "Rate limit exceeded",
  INVALID_API_KEY: "Invalid API key",
  BUCKET_RESET: "Bucket reset successfully",
};

export const RATE_LIMIT = {
  MAX_TOKENS: Number(process.env.MAX_TOKENS) || 100,
  REFILL_RATE: Number(process.env.REFILL_RATE) || 100,
  REFILL_INTERVAL: Number(process.env.REFILL_INTERVAL) || 60,
};