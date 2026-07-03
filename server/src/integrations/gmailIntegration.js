import { BaseIntegration } from "./baseIntegration.js";

export class GmailIntegration extends BaseIntegration {
  async sendMail(payload) {
    this.ensureConnected();
    return { provider: "gmail", action: "sendMail", id: `gmail-${Date.now()}`, payload };
  }

  async readMail(query) {
    this.ensureConnected();
    return { provider: "gmail", action: "readMail", messages: [], query };
  }
}
