import { Wand2 } from "lucide-react";

export default function PromptInputPanel({ prompt, setPrompt, onGenerate, loading }) {
  return (
    <section className="rounded-lg border border-slate-800 bg-slate-900 p-4">
      <textarea
        className="h-36 w-full resize-none rounded-lg border border-slate-700 bg-slate-950 p-3 text-sm outline-none focus:border-teal-500"
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="Describe an automation, e.g. extract invoice emails, append rows to Sheets, and notify Slack."
      />
      <button
        onClick={onGenerate}
        disabled={loading || !prompt.trim()}
        className="mt-3 inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50"
      >
        <Wand2 size={17} />
        {loading ? "Generating..." : "Generate workflow"}
      </button>
    </section>
  );
}
