import { generateWorkflowFromPrompt } from "../services/aiGenerationService.js";
import { createExecution } from "../services/executionService.js";
import { createWorkflow, dashboardMetrics, deleteWorkflow, duplicateWorkflow, getWorkflow, listWorkflows, updateWorkflow } from "../services/workflowService.js";

export async function dashboard(req, res, next) {
  try {
    res.json(await dashboardMetrics(req.user._id));
  } catch (error) {
    next(error);
  }
}

export async function list(req, res, next) {
  try {
    res.json({ workflows: await listWorkflows(req.user._id, req.query) });
  } catch (error) {
    next(error);
  }
}

export async function create(req, res, next) {
  try {
    res.status(201).json({ workflow: await createWorkflow(req.user._id, req.body) });
  } catch (error) {
    next(error);
  }
}

export async function generate(req, res, next) {
  try {
    res.json(await generateWorkflowFromPrompt(req.body.prompt));
  } catch (error) {
    next(error);
  }
}

export async function get(req, res, next) {
  try {
    res.json({ workflow: await getWorkflow(req.user._id, req.params.id) });
  } catch (error) {
    next(error);
  }
}

export async function update(req, res, next) {
  try {
    res.json({ workflow: await updateWorkflow(req.user._id, req.params.id, req.body) });
  } catch (error) {
    next(error);
  }
}

export async function duplicate(req, res, next) {
  try {
    res.status(201).json({ workflow: await duplicateWorkflow(req.user._id, req.params.id) });
  } catch (error) {
    next(error);
  }
}

export async function execute(req, res, next) {
  try {
    res.status(202).json({ execution: await createExecution(req.user._id, req.params.id, req.body.input || {}) });
  } catch (error) {
    next(error);
  }
}

export async function remove(req, res, next) {
  try {
    await deleteWorkflow(req.user._id, req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}
