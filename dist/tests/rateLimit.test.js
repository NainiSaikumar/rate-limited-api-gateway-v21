"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
describe("Rate Limit API", () => {
    it("should return 200 for a valid request", async () => {
        const response = await (0, supertest_1.default)(app_1.default)
            .post("/check")
            .send({
            apiKey: "user123",
            endpoint: "/users",
        });
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
    });
    it("should return 400 if apiKey is missing", async () => {
        const response = await (0, supertest_1.default)(app_1.default)
            .post("/check")
            .send({
            endpoint: "/users",
        });
        expect(response.status).toBe(400);
        expect(response.body.success).toBe(false);
    });
});
//# sourceMappingURL=rateLimit.test.js.map