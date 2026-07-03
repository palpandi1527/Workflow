import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorMiddleware, notFoundMiddleware } from "./middleware/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import executionRoutes from "./routes/executionRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import integrationRoutes from "./routes/integrationRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import workflowRoutes from "./routes/workflowRoutes.js";

export function createApp() {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: env.clientUrl, credentials: true }));
  app.use(compression());
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));

  app.use("/api/health", healthRoutes);
  app.use("/api/auth", authRoutes);
  app.use("/api/workflows", workflowRoutes);
  app.use("/api/executions", executionRoutes);
  app.use("/api/integrations", integrationRoutes);
  app.use("/api/notifications", notificationRoutes);

  app.use(notFoundMiddleware);
  app.use(errorMiddleware);
  return app;
}
