import { useEffect, useState } from "react";
import AppShell from "../components/AppShell";
import ProtectedRoute from "../components/ProtectedRoute";
import { executionService } from "../services/executionService";

export default function Executions() {
  const [executions, setExecutions] = useState([]);

  useEffect(() => {
    executionService.list().then((data) => setExecutions(data.executions || []));
  }, []);

  return (
    <ProtectedRoute>
      <AppShell title="Executions">
        <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
          {executions.map((execution) => (
            <div key={execution._id} className="grid gap-3 border-b border-slate-800 p-4 text-sm md:grid-cols-4">
              <div>{execution.workflowSnapshot?.name || execution.workflow?.name || "Workflow"}</div>
              <div>{execution.status}</div>
              <div>{execution.durationMs || 0} ms</div>
              <div>Retries: {execution.retryCount || 0}</div>
            </div>
          ))}
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
