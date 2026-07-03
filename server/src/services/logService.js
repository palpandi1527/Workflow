import { emitExecutionEvent } from "../config/socket.js";
import { ExecutionLog } from "../models/ExecutionLog.js";
import { insertMemory, usingMemory } from "./memoryService.js";

export async function writeExecutionLog({ execution, workflow, owner, nodeId, agent, level = "info", type, message, metadata = {} }) {
  const doc = { execution, workflow, owner, nodeId, agent, level, type, message, metadata };
  const saved = usingMemory() ? insertMemory("executionLogs", doc) : await ExecutionLog.create(doc);
  emitExecutionEvent(execution.toString(), saved);
  return saved;
}

export async function getExecutionLogs(ownerId, executionId) {
  if (usingMemory()) {
    const { findMemory } = await import("./memoryService.js");
    return findMemory("executionLogs", (item) => item.owner.toString() === ownerId.toString() && item.execution.toString() === executionId.toString());
  }
  return ExecutionLog.find({ owner: ownerId, execution: executionId }).sort({ createdAt: 1 });
}
