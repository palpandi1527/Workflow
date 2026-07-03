import { env } from "../config/env.js";

function node(id, type, label, x, y, config = {}) {
  return { id, type: "default", position: { x, y }, data: { type, label, config } };
}

function edge(id, source, target) {
  return { id, source, target, animated: true };
}

export async function generateWorkflowFromPrompt(prompt) {
  const lower = prompt.toLowerCase();
  const provider = env.openRouterApiKey ? "openrouter" : env.geminiApiKey ? "gemini" : "deterministic";

  const nodes = [node("trigger-1", lower.includes("email") ? "trigger.email" : "trigger.manual", lower.includes("email") ? "Email Trigger" : "Manual Trigger", 80, 180)];
  let last = "trigger-1";

  if (lower.includes("extract") || lower.includes("invoice")) {
    nodes.push(node("ai-1", "ai.extract", "Extract Fields", 330, 180, { fields: ["vendor", "amount", "dueDate"] }));
  }
  if (lower.includes("sheet") || lower.includes("spreadsheet")) {
    nodes.push(node("sheets-1", "action.sheets.append", "Append Google Sheet", 580, 110, { range: "Sheet1!A:D" }));
  }
  if (lower.includes("slack")) {
    nodes.push(node("slack-1", "action.slack.post", "Post Slack Message", 580, 260, { channel: "#operations" }));
  }
  if (lower.includes("discord")) {
    nodes.push(node("discord-1", "action.discord.post", "Post Discord Message", 830, 260, {}));
  }
  if (lower.includes("send") && lower.includes("email")) {
    nodes.push(node("gmail-1", "action.gmail.send", "Send Gmail", 830, 110, {}));
  }

  if (nodes.length === 1) {
    nodes.push(node("ai-1", "ai.extract", "Analyze Request", 330, 180));
    nodes.push(node("slack-1", "action.slack.post", "Notify Operator", 580, 180));
  }

  const edges = nodes.slice(1).map((target, index) => {
    const source = index === 0 ? last : nodes[index].id;
    return edge(`edge-${index + 1}`, source, target.id);
  });

  return {
    provider,
    workflow: {
      name: prompt.slice(0, 72),
      description: prompt,
      status: "draft",
      trigger: { mode: nodes[0].data.type },
      tags: ["ai-generated"],
      version: 1,
      nodes,
      edges,
      provider
    }
  };
}
