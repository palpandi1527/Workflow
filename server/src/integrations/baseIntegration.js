import { AppError } from "../utils/errors.js";

export class BaseIntegration {
  constructor(record) {
    this.record = record;
  }

  ensureConnected() {
    if (!this.record?.connected) throw new AppError("Integration is not connected", 400, "INTEGRATION_NOT_CONNECTED");
    if (this.record?.expiresAt && new Date(this.record.expiresAt) < new Date()) throw new AppError("Integration authorization expired", 401, "AUTH_EXPIRED");
  }
}
