import { Router } from "express";
import adminController from "../controllers/admin.controller";

const router = Router();

router.delete("/reset/:apiKey", (req, res) => {
  adminController.reset(req, res);
});

export default router;