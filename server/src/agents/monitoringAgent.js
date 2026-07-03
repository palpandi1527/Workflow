import { writeExecutionLog } from "../services/logService.js";

export async function monitoringAgent(context, type, message, level = "info") {
  return writeExecutionLog({ ...context.ids, agent: "monitoring", level, type, message });
}
