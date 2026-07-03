import { Router } from "express";
import * as controller from "../controllers/integrationController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validationMiddleware.js";
import { integrationValidator } from "../validators/integrationValidators.js";

const router = Router();

router.get("/oauth/error", controller.oauthError);
router.get("/oauth/:provider/callback", controller.oauthCallback);
router.use(requireAuth);
router.get("/", controller.list);
router.get("/status", controller.status);
router.get("/oauth/:provider/start", controller.oauthStartController);
router.post("/", integrationValidator, validate, controller.upsert);

export default router;
