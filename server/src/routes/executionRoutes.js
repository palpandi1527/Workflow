import { Router } from "express";
import * as controller from "../controllers/executionController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.get("/", controller.list);
router.get("/:id", controller.get);
router.get("/:id/timeline", controller.timeline);
router.post("/:id/pause", controller.pause);
router.post("/:id/resume", controller.resume);
router.post("/:id/cancel", controller.cancel);

export default router;
