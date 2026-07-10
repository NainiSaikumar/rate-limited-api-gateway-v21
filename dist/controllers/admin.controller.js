"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const tokenBucket_service_1 = __importDefault(require("../services/tokenBucket.service"));
const constants_1 = require("../utils/constants");
class AdminController {
    async reset(req, res) {
        try {
            const apiKey = String(req.params.apiKey);
            if (!apiKey) {
                return res.status(constants_1.HTTP_STATUS.BAD_REQUEST).json({
                    success: false,
                    message: constants_1.MESSAGES.INVALID_API_KEY,
                });
            }
            await tokenBucket_service_1.default.resetBucket(apiKey);
            return res.status(constants_1.HTTP_STATUS.OK).json({
                success: true,
                message: constants_1.MESSAGES.BUCKET_RESET,
                apiKey,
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
exports.default = new AdminController();
//# sourceMappingURL=admin.controller.js.map