"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = __importDefault(require("./app"));
const redis_1 = require("./config/redis");
dotenv_1.default.config();
const PORT = process.env.PORT || 5001;
const startServer = async () => {
    try {
        await (0, redis_1.connectRedis)();
        app_1.default.listen(PORT, () => {
            console.log("==================================");
            console.log("Server started successfully");
            console.log(`Running on: http://localhost:${PORT}`);
            console.log("==================================");
        });
    }
    catch (error) {
        console.error("Failed to start server");
        console.error(error);
    }
};
startServer();
//# sourceMappingURL=server.js.map