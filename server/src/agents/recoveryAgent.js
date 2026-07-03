import { writeExecutionLog } from "../services/logService.js";

export function classifyFailure(error) {
  if (error.code === "AUTH_EXPIRED") return "AUTH_EXPIRED";
  if (error.code === "INTEGRATION_NOT_CONNECTED") return "MISSING_FIELDS";
  if (error.code === "RATE_LIMIT") return "RATE_LIMIT";
  if (error.statusCode >= 500) return "TRANSIENT";
  return "API_FAILURE";
}

export async function recoveryAgent(context, error) {
  const classification = classifyFailure(error);
  const decision = ["RATE_LIMIT", "TRANSIENT"].includes(classification) ? "retry_with_backoff" : "escalate";
  await writeExecutionLog({ ...context.ids, agent: "recovery", level: "error", type: "FAILURE_CLASSIFIED", message: `${classification}: ${decision}`, metadata: { code: error.code, decision } });
  return { classification, decision };
}
