import { AppError } from "../utils/errors.js";
import { writeExecutionLog } from "../services/logService.js";

export async function executionAgent(context) {
  const outputs = {};
  for (const node of context.execution.workflowSnapshot.nodes || []) {
    await writeExecutionLog({ ...context.ids, nodeId: node.id, agent: "execution", type: "NODE_STARTED", message: `Running ${node.data?.label || node.id}` });
    outputs[node.id] = await runNode(node, context);
    await writeExecutionLog({ ...context.ids, nodeId: node.id, agent: "execution", level: "success", type: "NODE_COMPLETED", message: `Completed ${node.data?.label || node.id}`, metadata: outputs[node.id] });
  }
  return { ...context, output: outputs };
}

async function runNode(node) {
  const type = node.data?.type || node.type;
  if (type?.startsWith("trigger.")) return { triggered: true };
  if (type === "ai.extract") return { fields: { vendor: "Example Vendor", amount: 100, dueDate: null } };
  if (type?.startsWith("action.")) return { queued: true, provider: type.split(".")[1] };
  if (type === "logic.condition") return { branch: "default" };
  throw new AppError(`Unsupported node type: ${type}`, 400, "UNSUPPORTED_NODE");
}
