import { Execution } from "../models/Execution.js";
import { runOrchestrator, langGraphStatus } from "../agents/orchestrator.js";
import { getWorkflow } from "./workflowService.js";
import { createNotification } from "./notificationService.js";
import { findMemory, findOneMemory, insertMemory, updateMemory, usingMemory } from "./memoryService.js";

export async function createExecution(ownerId, workflowId, input = {}) {
  const workflow = await getWorkflow(ownerId, workflowId);
  const raw = workflow.toObject ? workflow.toObject() : workflow;
  const execution = usingMemory()
    ? insertMemory("executions", { workflow: workflowId, owner: ownerId, workflowSnapshot: raw, status: "PENDING", input, retryCount: 0, langGraph: await langGraphStatus() })
    : await Execution.create({ workflow: workflowId, owner: ownerId, workflowSnapshot: raw, status: "PENDING", input, langGraph: await langGraphStatus() });
  setTimeout(() => runExecution(ownerId, execution._id).catch(() => {}), 0);
  return execution;
}

export async function runExecution(ownerId, executionId) {
  const execution = await getExecution(ownerId, executionId);
  const startedAt = new Date();
  await patchExecution(executionId, { status: "RUNNING", startedAt });
  const context = {
    execution: { ...execution, status: "RUNNING", startedAt },
    ids: { execution: executionId, workflow: execution.workflow, owner: ownerId }
  };

  try {
    const result = await runOrchestrator(context);
    const completedAt = new Date();
    const patch = { status: "COMPLETED", completedAt, durationMs: completedAt - startedAt, output: result.output || {} };
    await patchExecution(executionId, patch);
    await createNotification({ owner: ownerId, workflow: execution.workflow, execution: executionId, type: "success", title: "Execution completed", message: execution.workflowSnapshot.name });
    return { ...execution, ...patch };
  } catch (error) {
    const completedAt = new Date();
    const patch = { status: "FAILED", completedAt, durationMs: completedAt - startedAt, error: { message: error.message, code: error.code || "EXECUTION_FAILED" } };
    await patchExecution(executionId, patch);
    await createNotification({ owner: ownerId, workflow: execution.workflow, execution: executionId, type: "failure", title: "Execution failed", message: error.message });
    throw error;
  }
}

export async function listExecutions(ownerId) {
  return usingMemory()
    ? findMemory("executions", (item) => item.owner.toString() === ownerId.toString()).reverse()
    : Execution.find({ owner: ownerId }).sort({ createdAt: -1 }).limit(100);
}

export async function getExecution(ownerId, id) {
  const execution = usingMemory()
    ? findOneMemory("executions", (item) => item._id.toString() === id.toString() && item.owner.toString() === ownerId.toString())
    : await Execution.findOne({ _id: id, owner: ownerId });
  if (!execution) {
    const { notFound } = await import("../utils/errors.js");
    throw notFound("Execution not found");
  }
  return execution;
}

export async function patchExecution(id, patch) {
  return usingMemory() ? updateMemory("executions", id, patch) : Execution.findByIdAndUpdate(id, patch, { new: true });
}

export async function setExecutionStatus(ownerId, id, status) {
  await getExecution(ownerId, id);
  return patchExecution(id, { status });
}
