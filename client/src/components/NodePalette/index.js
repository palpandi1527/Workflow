import { nodeCatalog } from "../../lib/nodeCatalog";

export default function NodePalette() {
  function onDragStart(event, node) {
    event.dataTransfer.setData("application/reactflow", JSON.stringify(node));
    event.dataTransfer.effectAllowed = "move";
  }

  return (
    <div className="h-full border-r border-slate-800 bg-slate-950 p-3">
      <h2 className="mb-3 text-sm font-semibold text-slate-300">Nodes</h2>
      <div className="space-y-2">
        {nodeCatalog.map((node) => (
          <div
            key={node.type}
            draggable
            onDragStart={(event) => onDragStart(event, node)}
            className="cursor-grab rounded-lg border border-slate-800 bg-slate-900 p-3 hover:border-teal-500"
          >
            <div className="text-sm font-medium">{node.label}</div>
            <div className="mt-1 text-xs text-slate-500">{node.group}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
