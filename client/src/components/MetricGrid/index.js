const defaults = [
  { label: "Total workflows", value: 0 },
  { label: "Active workflows", value: 0 },
  { label: "Executions", value: 0 },
  { label: "Success rate", value: "0%" }
];

export default function MetricGrid({ metrics = defaults }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
          <p className="text-sm text-slate-400">{metric.label}</p>
          <div className="mt-2 text-2xl font-semibold">{metric.value}</div>
        </div>
      ))}
    </div>
  );
}
