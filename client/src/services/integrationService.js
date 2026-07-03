import { api } from "./api";

export const integrationService = {
  list: () => api.get("/integrations").then((res) => res.data),
  status: () => api.get("/integrations/status").then((res) => res.data),
  upsert: (payload) => api.post("/integrations", payload).then((res) => res.data),
  oauthStartUrl: (provider) => `${api.defaults.baseURL}/integrations/oauth/${provider}/start`
};
