export const nodeCatalog = [
  { type: "trigger.email", group: "triggers", label: "Email Trigger", description: "Starts when matching email arrives" },
  { type: "trigger.manual", group: "triggers", label: "Manual Trigger", description: "Starts on demand" },
  { type: "action.gmail.send", group: "actions", label: "Send Gmail", description: "Sends an email through Gmail" },
  { type: "action.slack.post", group: "actions", label: "Post Slack", description: "Posts a Slack channel message" },
  { type: "action.discord.post", group: "actions", label: "Post Discord", description: "Posts a Discord bot message" },
  { type: "action.sheets.append", group: "actions", label: "Append Sheet", description: "Appends a Google Sheets row" },
  { type: "ai.extract", group: "ai", label: "AI Extract", description: "Extracts structured fields" },
  { type: "logic.condition", group: "logic", label: "Condition", description: "Branches on data" }
];
