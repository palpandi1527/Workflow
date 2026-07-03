import { body } from "express-validator";

export const executionInputValidator = [body("input").optional().isObject()];
