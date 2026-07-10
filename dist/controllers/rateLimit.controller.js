"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const tokenBucket_service_1 = __importDefault(require("../services/tokenBucket.service"));
const constants_1 = require("../utils/constants");
class RateLimitController {
    async check(req, res) {
        try {
            const { apiKey, endpoint } = req.body;
            if (!apiKey || !endpoint) {
                return res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
                    success: false,
                    message: "apiKey and endpoint are required",
                });
            }
            const result = await tokenBucket_service_1.default.checkRateLimit(apiKey);
            if (!result.allowed) {
                return res.status(constants_1.HTTP_STATUS.TOO_MANY_REQUESTS).json({
                    success: false,
                    message: constants_1.MESSAGES.RATE_LIMIT_EXCEEDED,
                    ...result,
                });
            }
            return res.status(constants_1.HTTP_STATUS.OK).json({
                success: true,
                message: constants_1.MESSAGES.ALLOWED,
                endpoint,
                ...result,
            });
        }
        catch (error) {
            console.error(error);
            return res.status(constants_1.HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: "Internal Server Error",
            });
        }
    }
}
exports.default = new RateLimitController();
//# sourceMappingURL=rateLimit.controller.js.map