import { useState } from "react";
import AppShell from "../../components/AppShell";
import GraphPreviewPanel from "../../components/GraphPreviewPanel";
import PromptInputPanel from "../../components/PromptInputPanel";
import ProtectedRoute from "../../components/ProtectedRoute";
import WorkflowCanvas from "../../components/WorkflowCanvas";
import WorkflowToolbar from "../../components/WorkflowToolbar";
import { workflowService } from "../../services/workflowService";

export default function Builder() {
  const [prompt, setPrompt] = useState("");
  const [workflow, setWorkflow] = useState(null);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    try {
      const data = await workflowService.generate(prompt);
      setWorkflow(data.workflow);
    } finally {
      setLoading(false);
    }
  }

  async function save() {
    if (!workflow) return;
    const data = await workflowService.create(workflow);
    setWorkflow(data.workflow);
  }

  async function execute() {
    if (workflow?._id) await workflowService.execute(workflow._id);
  }

  return (
    <ProtectedRoute>
      <AppShell title="AI Workflow Builder">
        <div className="grid gap-4 xl:grid-cols-[380px_1fr]">
          <div className="space-y-4">
            <PromptInputPanel prompt={prompt} setPrompt={setPrompt} onGenerate={generate} loading={loading} />
            <GraphPreviewPanel workflow={workflow} />
          </div>
          <section className="h-[680px] overflow-hidden rounded-lg border border-slate-800 bg-slate-900">
            <WorkflowToolbar onSave={save} onExecute={execute} />
            <div className="h-[620px]"><WorkflowCanvas nodes={workflow?.nodes || []} edges={workflow?.edges || []} onChange={(graph) => setWorkflow((w) => ({ ...w, ...graph }))} /></div>
          </section>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
