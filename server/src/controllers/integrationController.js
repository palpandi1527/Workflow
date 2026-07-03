import { env } from "../config/env.js";
import { integrationStatus, listIntegrations, oauthStart, upsertIntegration } from "../services/integrationService.js";

export async function list(req, res, next) {
  try {
    res.json({ integrations: await listIntegrations(req.user._id) });
  } catch (error) {
    next(error);
  }
}

export async function status(req, res, next) {
  try {
    res.json({ providers: await integrationStatus(req.user._id) });
  } catch (error) {
    next(error);
  }
}

export async function oauthStartController(req, res) {
  res.redirect(oauthStart(req.params.provider, req.user._id));
}

export async function oauthCallback(req, res, next) {
  try {
    await upsertIntegration(req.user?._id || req.query.state || "000000000000000000000000", {
      provider: req.params.provider,
      accessToken: req.query.code || "dev-token",
      refreshToken: "dev-refresh-token",
      metadata: { oauthMode: "development-placeholder" }
    });
    res.redirect(`${env.clientUrl}/integrations`);
  } catch (error) {
    next(error);
  }
}

export function oauthError(req, res) {
  res.status(400).json({ message: "OAuth connection failed", details: req.query });
}

export async function upsert(req, res, next) {
  try {
    res.json({ integration: await upsertIntegration(req.user._id, req.body) });
  } catch (error) {
    next(error);
  }
}
