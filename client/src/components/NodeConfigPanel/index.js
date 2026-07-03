export default function NodeConfigPanel({ node, onChange }) {
  if (!node) {
    return (
      <aside className="h-full border-l border-slate-800 bg-slate-950 p-4 text-sm text-slate-400">
        Select a node to configure it.
      </aside>
    );
  }

  const config = node.data?.config || {};

  function update(field, value) {
    onChange?.({
      ...node,
      data: {
        ...node.data,
        config: { ...config, [field]: value }
      }
    });
  }

  return (
    <aside className="h-full border-l border-slate-800 bg-slate-950 p-4">
      <h2 className="text-sm font-semibold">{node.data?.label || node.type}</h2>
      <label className="mt-4 block text-xs text-slate-400">Label</label>
      <input
        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm"
        value={node.data?.label || ""}
        onChange={(event) => onChange?.({ ...node, data: { ...node.data, label: event.target.value } })}
      />
      <label className="mt-4 block text-xs text-slate-400">Configuration JSON</label>
      <textarea
        className="mt-1 h-40 w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs"
        value={JSON.stringify(config, null, 2)}
        onChange={(event) => {
          try {
            update("_raw", undefined);
            onChange?.({ ...node, data: { ...node.data, config: JSON.parse(event.target.value || "{}") } });
          } catch {
            update("_raw", event.target.value);
          }
        }}
      />
    </aside>
  );
}
