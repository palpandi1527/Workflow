import { Notification } from "../models/Notification.js";
import { findMemory, insertMemory, usingMemory } from "./memoryService.js";

export async function createNotification(payload) {
  return usingMemory() ? insertMemory("notifications", payload) : Notification.create(payload);
}

export async function listNotifications(ownerId) {
  return usingMemory()
    ? findMemory("notifications", (item) => item.owner.toString() === ownerId.toString()).reverse()
    : Notification.find({ owner: ownerId }).sort({ createdAt: -1 }).limit(50);
}
