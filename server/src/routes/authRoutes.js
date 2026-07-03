import { Router } from "express";
import { login, me, register } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { authRateLimit } from "../middleware/rateLimitMiddleware.js";
import { validate } from "../middleware/validationMiddleware.js";
import { loginValidator, registerValidator } from "../validators/authValidators.js";

const router = Router();

router.post("/register", authRateLimit, registerValidator, validate, register);
router.post("/login", authRateLimit, loginValidator, validate, login);
router.get("/me", requireAuth, me);

export default router;
