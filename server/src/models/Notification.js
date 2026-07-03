import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    workflow: { type: mongoose.Schema.Types.ObjectId, ref: "Workflow" },
    execution: { type: mongoose.Schema.Types.ObjectId, ref: "Execution" },
    type: { type: String, default: "system" },
    title: String,
    message: String,
    read: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const Notification = mongoose.models.Notification || mongoose.model("Notification", notificationSchema);
