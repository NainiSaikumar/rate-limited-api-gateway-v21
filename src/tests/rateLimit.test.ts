import request from "supertest";
import app from "../app";
import { connectRedis } from "../config/redis";
import redisClient from "../config/redis";

beforeAll(async () => {
  await connectRedis();
});

afterAll(async () => {
  await redisClient.quit();
});

describe("Rate Limit API", () => {
  it("should return 200 for a valid request", async () => {
    const response = await request(app)
      .post("/check")
      .send({
        apiKey: "user123",
        endpoint: "/users",
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });

  it("should return 400 if apiKey is missing", async () => {
    const response = await request(app)
      .post("/check")
      .send({
        endpoint: "/users",
      });

    expect(response.status).toBe(400);
  });
});