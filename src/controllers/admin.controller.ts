import { Request, Response } from "express";
import tokenBucketService from "../services/tokenBucket.service";
import { HTTP_STATUS, MESSAGES } from "../utils/constants";

class AdminController {
  async reset(req: Request, res: Response) {
    try {
      const apiKey = String(req.params.apiKey);

      if (!apiKey) {
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          success: false,
          message: MESSAGES.INVALID_API_KEY,
        });
      }

      await tokenBucketService.resetBucket(apiKey);

      return res.status(HTTP_STATUS.OK).json({
        success: true,
        message: MESSAGES.BUCKET_RESET,
        apiKey,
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

export default new AdminController();