import { Router } from "express";
import { getHealth } from "../../../controllers/health.controller.js";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Nexus AI API v1",
  });
});

router.get("/health", getHealth);

export default router;
