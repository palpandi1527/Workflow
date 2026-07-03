import { useEffect, useState } from "react";
import AppShell from "../components/AppShell";
import ProtectedRoute from "../components/ProtectedRoute";
import { integrationService } from "../services/integrationService";

const providers = ["gmail", "slack", "discord", "google-sheets"];

export default function Integrations() {
  const [status, setStatus] = useState({});

  useEffect(() => {
    integrationService.status().then((data) => setStatus(data.providers || {}));
  }, []);

  return (
    <ProtectedRoute>
      <AppShell title="Integrations">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {providers.map((provider) => (
            <section key={provider} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
              <h2 className="font-semibold capitalize">{provider}</h2>
              <p className="mt-2 text-sm text-slate-400">{status[provider]?.connected ? "Connected" : "Disconnected"}</p>
              <a href={integrationService.oauthStartUrl(provider)} className="mt-4 inline-block rounded-lg border border-slate-700 px-3 py-2 text-sm">Connect</a>
            </section>
          ))}
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
