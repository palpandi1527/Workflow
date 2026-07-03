import { writeExecutionLog } from "../services/logService.js";

export async function plannerAgent(context) {
  const nodes = context.execution.workflowSnapshot.nodes || [];
  await writeExecutionLog({ ...context.ids, agent: "planner", type: "PLAN_CREATED", message: `Planned ${nodes.length} workflow nodes.`, metadata: { confidence: 0.91 } });
  return { ...context, plan: nodes.map((node) => node.id), confidence: 0.91 };
}
