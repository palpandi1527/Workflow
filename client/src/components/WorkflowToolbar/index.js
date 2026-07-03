import { Play, Save } from "lucide-react";

export default function WorkflowToolbar({ onSave, onExecute, saving, executing }) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950 p-3">
      <button onClick={onSave} disabled={saving} className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm hover:bg-slate-900">
        <Save size={16} />
        {saving ? "Saving..." : "Save"}
      </button>
      <button onClick={onExecute} disabled={executing} className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-3 py-2 text-sm font-semibold text-slate-950">
        <Play size={16} />
        {executing ? "Running..." : "Run"}
      </button>
    </div>
  );
}
