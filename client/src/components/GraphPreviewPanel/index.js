export default function GraphPreviewPanel({ workflow }) {
  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900 p-4">
      <h2 className="text-sm font-semibold">Generated graph</h2>
      {!workflow && <p className="mt-2 text-sm text-slate-400">Generate a workflow to preview its graph metadata.</p>}
      {workflow && (
        <div className="mt-3 space-y-2 text-sm text-slate-300">
          <div>Name: {workflow.name}</div>
          <div>Nodes: {workflow.nodes?.length || 0}</div>
          <div>Edges: {workflow.edges?.length || 0}</div>
          <div>Provider: {workflow.provider || "deterministic"}</div>
        </div>
      )}
    </section>
  );
}
