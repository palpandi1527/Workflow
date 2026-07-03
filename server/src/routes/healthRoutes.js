import { Router } from "express";
import mongoose from "mongoose";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "agentflow-ai-api",
    uptime: process.uptime(),
    mongo: mongoose.connection.readyState === 1 ? "connected" : "memory-fallback",
    timestamp: new Date().toISOString()
  });
});

export default router;
