import mongoose from "mongoose";

const agentMemorySchema = new mongoose.Schema(
  {
    workflow: { type: mongoose.Schema.Types.ObjectId, ref: "Workflow" },
    execution: { type: mongoose.Schema.Types.ObjectId, ref: "Execution" },
    agent: String,
    key: String,
    value: { type: Object, default: {} },
    confidence: Number
  },
  { timestamps: true }
);

export const AgentMemory = mongoose.models.AgentMemory || mongoose.model("AgentMemory", agentMemorySchema);
