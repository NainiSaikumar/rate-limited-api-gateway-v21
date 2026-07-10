import { Router } from "express";
import rateLimitRoutes from "./rateLimit.routes";
import adminRoutes from "./admin.routes";

const router = Router();

// Health Check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Health API Working",
  });
});

// Rate Limit API
router.use("/", rateLimitRoutes);

// Admin API
router.use("/admin", adminRoutes);

export default router;