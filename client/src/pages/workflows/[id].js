import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import AppShell from "../../components/AppShell";
import NodeConfigPanel from "../../components/NodeConfigPanel";
import NodePalette from "../../components/NodePalette";
import ProtectedRoute from "../../components/ProtectedRoute";
import WorkflowCanvas from "../../components/WorkflowCanvas";
import WorkflowToolbar from "../../components/WorkflowToolbar";
import { workflowService } from "../../services/workflowService";

export default function WorkflowEditor() {
  const router = useRouter();
  const { id } = router.query;
  const [workflow, setWorkflow] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);

  useEffect(() => {
    if (id) workflowService.get(id).then((data) => setWorkflow(data.workflow));
  }, [id]);

  async function save() {
    if (workflow) setWorkflow((await workflowService.update(workflow._id, workflow)).workflow);
  }

  async function execute() {
    if (workflow?._id) await workflowService.execute(workflow._id);
  }

  function updateNode(node) {
    setSelectedNode(node);
    setWorkflow((current) => ({ ...current, nodes: current.nodes.map((item) => (item.id === node.id ? node : item)) }));
  }

  return (
    <ProtectedRoute>
      <AppShell title={workflow?.name || "Workflow Editor"}>
        <div className="grid h-[760px] overflow-hidden rounded-lg border border-slate-800 bg-slate-900 lg:grid-cols-[240px_1fr_320px]">
          <NodePalette />
          <div>
            <WorkflowToolbar onSave={save} onExecute={execute} />
            <div className="h-[704px]"><WorkflowCanvas nodes={workflow?.nodes || []} edges={workflow?.edges || []} onChange={(graph) => setWorkflow((w) => ({ ...w, ...graph }))} onNodeSelect={setSelectedNode} /></div>
          </div>
          <NodeConfigPanel node={selectedNode} onChange={updateNode} />
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
