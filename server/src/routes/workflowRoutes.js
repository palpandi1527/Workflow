import { Router } from "express";
import * as controller from "../controllers/workflowController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validationMiddleware.js";
import { executionInputValidator } from "../validators/executionValidators.js";
import { generateWorkflowValidator, workflowValidator } from "../validators/workflowValidators.js";

const router = Router();

router.use(requireAuth);
router.get("/dashboard", controller.dashboard);
router.get("/", controller.list);
router.post("/", workflowValidator, validate, controller.create);
router.post("/generate", generateWorkflowValidator, validate, controller.generate);
router.get("/:id", controller.get);
router.put("/:id", workflowValidator, validate, controller.update);
router.post("/:id/duplicate", controller.duplicate);
router.post("/:id/execute", executionInputValidator, validate, controller.execute);
router.delete("/:id", controller.remove);

export default router;
