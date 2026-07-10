"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const errorMiddleware = (error, req, res, next) => {
    console.error(error);
    res.status(500).json({
        success: false,
        message: "Something went wrong",
    });
};
exports.default = errorMiddleware;
//# sourceMappingURL=error.middleware.js.map