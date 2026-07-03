import { body } from "express-validator";

export const workflowValidator = [
  body("name").trim().isLength({ min: 2 }).withMessage("Workflow name is required"),
  body("nodes").optional().isArray(),
  body("edges").optional().isArray()
];

export const generateWorkflowValidator = [
  body("prompt").trim().isLength({ min: 5 }).withMessage("Prompt must describe an automation")
];
