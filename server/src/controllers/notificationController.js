import { listNotifications } from "../services/notificationService.js";

export async function list(req, res, next) {
  try {
    res.json({ notifications: await listNotifications(req.user._id) });
  } catch (error) {
    next(error);
  }
}
