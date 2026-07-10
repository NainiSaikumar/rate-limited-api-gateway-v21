"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const rateLimit_routes_1 = __importDefault(require("./rateLimit.routes"));
const admin_routes_1 = __importDefault(require("./admin.routes"));
const router = (0, express_1.Router)();
// Health Check
router.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Health API Working",
    });
});
// Rate Limit API
router.use("/", rateLimit_routes_1.default);
// Admin API
router.use("/admin", admin_routes_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map