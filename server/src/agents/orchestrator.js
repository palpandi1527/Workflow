import { plannerAgent } from "./plannerAgent.js";
import { executionAgent } from "./executionAgent.js";
import { validationAgent } from "./validationAgent.js";
import { recoveryAgent } from "./recoveryAgent.js";
import { monitoringAgent } from "./monitoringAgent.js";

export async function langGraphStatus() {
  try {
    await import("@langchain/langgraph");
    return "available";
  } catch {
    return "not-installed";
  }
}

export async function runOrchestrator(context) {
  await monitoringAgent(context, "EXECUTION_STARTED", "Execution started.");
  try {
    const planned = await plannerAgent(context);
    const executed = await executionAgent(planned);
    const validated = await validationAgent(executed);
    await monitoringAgent(validated, "EXECUTION_COMPLETED", "Execution completed.", "success");
    return validated;
  } catch (error) {
    await recoveryAgent(context, error);
    await monitoringAgent(context, "EXECUTION_FAILED", error.message, "error");
    throw error;
  }
}
