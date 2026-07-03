import { getExecution, listExecutions, setExecutionStatus } from "../services/executionService.js";
import { getExecutionLogs } from "../services/logService.js";

export async function list(req, res, next) {
  try {
    res.json({ executions: await listExecutions(req.user._id) });
  } catch (error) {
    next(error);
  }
}

export async function get(req, res, next) {
  try {
    res.json({ execution: await getExecution(req.user._id, req.params.id) });
  } catch (error) {
    next(error);
  }
}

export async function timeline(req, res, next) {
  try {
    res.json({ logs: await getExecutionLogs(req.user._id, req.params.id) });
  } catch (error) {
    next(error);
  }
}

export async function pause(req, res, next) {
  try {
    res.json({ execution: await setExecutionStatus(req.user._id, req.params.id, "PAUSED") });
  } catch (error) {
    next(error);
  }
}

export async function resume(req, res, next) {
  try {
    res.json({ execution: await setExecutionStatus(req.user._id, req.params.id, "RUNNING") });
  } catch (error) {
    next(error);
  }
}

export async function cancel(req, res, next) {
  try {
    res.json({ execution: await setExecutionStatus(req.user._id, req.params.id, "CANCELLED") });
  } catch (error) {
    next(error);
  }
}
