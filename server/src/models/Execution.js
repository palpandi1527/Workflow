import mongoose from "mongoose";

const executionSchema = new mongoose.Schema(
  {
    workflow: { type: mongoose.Schema.Types.ObjectId, ref: "Workflow", required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    workflowSnapshot: { type: Object, required: true },
    status: { type: String, enum: ["PENDING", "RUNNING", "COMPLETED", "FAILED", "RETRYING", "PAUSED", "CANCELLED"], default: "PENDING" },
    currentNodeId: String,
    startedAt: Date,
    completedAt: Date,
    durationMs: Number,
    input: { type: Object, default: {} },
    output: { type: Object, default: {} },
    error: { type: Object, default: null },
    retryCount: { type: Number, default: 0 },
    langGraph: { type: String, enum: ["available", "not-installed"], default: "not-installed" }
  },
  { timestamps: true }
);

export const Execution = mongoose.models.Execution || mongoose.model("Execution", executionSchema);
