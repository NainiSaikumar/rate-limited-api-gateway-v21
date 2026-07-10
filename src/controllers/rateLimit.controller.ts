import { Request, Response } from "express";
import tokenBucketService from "../services/tokenBucket.service";
import { HTTP_STATUS, MESSAGES } from "../utils/constants";

class RateLimitController {
  async check(req: Request, res: Response) {
    try {
      const { apiKey, endpoint } = req.body;

      if (!apiKey || !endpoint) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          success: false,
          message: "apiKey and endpoint are required",
        });
      }

      const result = await tokenBucketService.checkRateLimit(apiKey);

      if (!result.allowed) {
        return res.status(HTTP_STATUS.TOO_MANY_REQUESTS).json({
          success: false,
          message: MESSAGES.RATE_LIMIT_EXCEEDED,
          ...result,
        });
      }

      return res.status(HTTP_STATUS.OK).json({
        success: true,
        message: MESSAGES.ALLOWED,
        endpoint,
        ...result,
      });
    } catch (error) {
      console.error(error);

      return res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  }
}

export default new RateLimitController();