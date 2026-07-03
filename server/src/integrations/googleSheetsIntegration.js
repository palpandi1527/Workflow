import { BaseIntegration } from "./baseIntegration.js";

export class GoogleSheetsIntegration extends BaseIntegration {
  async appendRow(payload) {
    this.ensureConnected();
    return { provider: "google-sheets", action: "appendRow", updatedRows: 1, payload };
  }

  async readRange(payload) {
    this.ensureConnected();
    return { provider: "google-sheets", action: "readRange", values: [], payload };
  }
}
