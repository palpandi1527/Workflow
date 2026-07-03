import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  clientUrl: process.env.CLIENT_URL || "http://localhost:3000",
  mongoUri: process.env.MONGO_URI || "",
  jwtSecret: process.env.JWT_SECRET || "dev-only-agentflow-secret",
  credentialKey: process.env.CREDENTIAL_ENCRYPTION_KEY || "dev-only-credential-key-32-bytes",
  redisUrl: process.env.REDIS_URL || "",
  openRouterApiKey: process.env.OPENROUTER_API_KEY || "",
  geminiApiKey: process.env.GEMINI_API_KEY || ""
};
