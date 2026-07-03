import { BaseIntegration } from "./baseIntegration.js";

export class SlackIntegration extends BaseIntegration {
  async postMessage(payload) {
    this.ensureConnected();
    return { provider: "slack", action: "postMessage", ts: Date.now().toString(), payload };
  }
}
