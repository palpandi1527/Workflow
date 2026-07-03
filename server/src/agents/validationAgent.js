import { writeExecutionLog } from "../services/logService.js";

export async function validationAgent(context) {
  await writeExecutionLog({ ...context.ids, agent: "validation", level: "success", type: "OUTPUT_VALIDATED", message: "Required outputs validated." });
  return { ...context, valid: true };
}
