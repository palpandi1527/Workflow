import { useEffect, useState } from "react";
import AppShell from "../components/AppShell";
import MetricGrid from "../components/MetricGrid";
import ProtectedRoute from "../components/ProtectedRoute";
import { workflowService } from "../services/workflowService";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    workflowService.dashboard().then(setData).catch(() => setData({ metrics: [], recentWorkflows: [], recentExecutions: [] }));
  }, []);

  return (
    <ProtectedRoute>
      <AppShell title="Dashboard">
        <MetricGrid metrics={data?.metrics} />
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <section className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <h2 className="font-semibold">Recent workflows</h2>
            <div className="mt-3 space-y-2">
              {(data?.recentWorkflows || []).map((item) => <div key={item._id} className="rounded-lg bg-slate-950 p-3 text-sm">{item.name}</div>)}
            </div>
          </section>
          <section className="rounded-lg border border-slate-800 bg-slate-900 p-4">
            <h2 className="font-semibold">AI activity</h2>
            <div className="mt-3 space-y-2 text-sm text-slate-400">
              {(data?.recentExecutions || []).map((item) => <div key={item._id}>{item.status} - {item.workflowSnapshot?.name}</div>)}
            </div>
          </section>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
