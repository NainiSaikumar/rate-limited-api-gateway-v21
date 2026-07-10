import { Router } from "express";
import rateLimitController from "../controllers/rateLimit.controller";

const router = Router();

router.post("/check", (req, res) => {
  rateLimitController.check(req, res);
});

export default router;