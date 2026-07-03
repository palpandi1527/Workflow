import { Integration } from "../models/Integration.js";
import { encryptCredentialPair } from "./credentialService.js";
import { findMemory, findOneMemory, insertMemory, updateMemory, usingMemory } from "./memoryService.js";

export const providers = ["gmail", "slack", "discord", "google-sheets"];

export async function listIntegrations(ownerId) {
  return usingMemory()
    ? findMemory("integrations", (item) => item.owner.toString() === ownerId.toString())
    : Integration.find({ owner: ownerId }).select("-encryptedAccessToken -encryptedRefreshToken");
}

export async function getIntegration(ownerId, provider) {
  return usingMemory()
    ? findOneMemory("integrations", (item) => item.owner.toString() === ownerId.toString() && item.provider === provider)
    : Integration.findOne({ owner: ownerId, provider });
}

export async function upsertIntegration(ownerId, payload) {
  const existing = await getIntegration(ownerId, payload.provider);
  const encrypted = encryptCredentialPair(payload);
  const patch = {
    owner: ownerId,
    provider: payload.provider,
    connected: Boolean(payload.accessToken || existing?.connected),
    scopes: payload.scopes || existing?.scopes || [],
    expiresAt: payload.expiresAt || existing?.expiresAt,
    metadata: payload.metadata || existing?.metadata || {},
    ...Object.fromEntries(Object.entries(encrypted).filter(([, value]) => value))
  };
  if (usingMemory()) return existing ? updateMemory("integrations", existing._id, patch) : insertMemory("integrations", patch);
  return Integration.findOneAndUpdate({ owner: ownerId, provider: payload.provider }, patch, { upsert: true, new: true });
}

export async function integrationStatus(ownerId) {
  const rows = await listIntegrations(ownerId);
  return Object.fromEntries(providers.map((provider) => {
    const found = rows.find((item) => item.provider === provider);
    return [provider, { connected: Boolean(found?.connected), expiresAt: found?.expiresAt || null, error: found?.error || null }];
  }));
}

export function oauthStart(provider, ownerId) {
  return `/api/integrations/oauth/${provider}/callback?code=dev-code&state=${ownerId}`;
}
