import mongoose from "mongoose";

const integrationSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    provider: { type: String, enum: ["gmail", "slack", "google-sheets", "discord", "openrouter", "gemini"], required: true },
    connected: { type: Boolean, default: false },
    scopes: { type: [String], default: [] },
    encryptedAccessToken: String,
    encryptedRefreshToken: String,
    expiresAt: Date,
    error: String,
    metadata: { type: Object, default: {} }
  },
  { timestamps: true }
);

integrationSchema.index({ owner: 1, provider: 1 }, { unique: true });

export const Integration = mongoose.models.Integration || mongoose.model("Integration", integrationSchema);
