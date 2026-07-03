import mongoose from "mongoose";

const executionLogSchema = new mongoose.Schema(
  {
    execution: { type: mongoose.Schema.Types.ObjectId, ref: "Execution", required: true },
    workflow: { type: mongoose.Schema.Types.ObjectId, ref: "Workflow", required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    nodeId: String,
    agent: { type: String, enum: ["planner", "execution", "validation", "recovery", "monitoring"], required: true },
    level: { type: String, enum: ["info", "warning", "error", "success"], default: "info" },
    type: { type: String, required: true },
    message: { type: String, required: true },
    metadata: { type: Object, default: {} }
  },
  { timestamps: true }
);

export const ExecutionLog = mongoose.models.ExecutionLog || mongoose.model("ExecutionLog", executionLogSchema);
