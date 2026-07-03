import { Workflow } from "../models/Workflow.js";
import { notFound } from "../utils/errors.js";
import { deleteMemory, findMemory, findOneMemory, insertMemory, updateMemory, usingMemory } from "./memoryService.js";

function owned(ownerId) {
  return (item) => item.owner?.toString() === ownerId.toString();
}

export async function createWorkflow(ownerId, payload) {
  const doc = {
    name: payload.name,
    description: payload.description || "",
    owner: ownerId,
    status: payload.status || "draft",
    trigger: payload.trigger || {},
    nodes: payload.nodes || [],
    edges: payload.edges || [],
    tags: payload.tags || [],
    version: payload.version || 1
  };
  return usingMemory() ? insertMemory("workflows", doc) : Workflow.create(doc);
}

export async function listWorkflows(ownerId, query = {}) {
  if (usingMemory()) {
    const q = (query.search || "").toLowerCase();
    return findMemory("workflows", (item) => owned(ownerId)(item) && (!q || item.name.toLowerCase().includes(q)));
  }
  const filter = { owner: ownerId };
  if (query.search) filter.name = new RegExp(query.search, "i");
  return Workflow.find(filter).sort({ updatedAt: -1 }).limit(Number(query.limit || 50));
}

export async function getWorkflow(ownerId, id) {
  const workflow = usingMemory()
    ? findOneMemory("workflows", (item) => item._id.toString() === id.toString() && owned(ownerId)(item))
    : await Workflow.findOne({ _id: id, owner: ownerId });
  if (!workflow) throw notFound("Workflow not found");
  return workflow;
}

export async function updateWorkflow(ownerId, id, payload) {
  await getWorkflow(ownerId, id);
  const patch = {
    ...payload,
    version: (payload.version || 1) + 1
  };
  return usingMemory() ? updateMemory("workflows", id, patch) : Workflow.findOneAndUpdate({ _id: id, owner: ownerId }, patch, { new: true });
}

export async function duplicateWorkflow(ownerId, id) {
  const original = await getWorkflow(ownerId, id);
  const raw = original.toObject ? original.toObject() : original;
  return createWorkflow(ownerId, {
    ...raw,
    name: `${raw.name} Copy`,
    version: 1,
    status: "draft"
  });
}

export async function deleteWorkflow(ownerId, id) {
  await getWorkflow(ownerId, id);
  return usingMemory() ? deleteMemory("workflows", id) : Workflow.deleteOne({ _id: id, owner: ownerId });
}

export async function dashboardMetrics(ownerId) {
  const workflows = await listWorkflows(ownerId);
  const active = workflows.filter((item) => item.status === "active").length;
  return {
    metrics: [
      { label: "Total workflows", value: workflows.length },
      { label: "Active workflows", value: active },
      { label: "Executions", value: 0 },
      { label: "Success rate", value: "0%" }
    ],
    recentWorkflows: workflows.slice(0, 5),
    recentExecutions: []
  };
}
