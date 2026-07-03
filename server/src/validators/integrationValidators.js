import { body } from "express-validator";

export const integrationValidator = [
  body("provider").isIn(["gmail", "slack", "google-sheets", "discord", "openrouter", "gemini"]),
  body("accessToken").optional().isString(),
  body("refreshToken").optional().isString()
];
