import Link from "next/link";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { ArrowRight, Workflow } from "lucide-react";
import { useAuthStore } from "../store/authStore";

export default function Home() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (token) router.replace("/dashboard");
  }, [router, token]);

  return (
    <main className="min-h-screen bg-slate-950">
      <section className="mx-auto grid min-h-screen max-w-6xl content-center gap-10 px-6 py-16 lg:grid-cols-[1fr_420px]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm text-teal-300">
            <Workflow size={16} />
            Agentic operations automation
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-white">Agentflow_AI</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Describe an operation in plain English, generate a workflow graph, execute it through cooperating AI agents, and audit every step.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/login" className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-5 py-3 font-semibold text-slate-950">
              Open console <ArrowRight size={18} />
            </Link>
            <Link href="/register" className="rounded-lg border border-slate-700 px-5 py-3 font-semibold text-slate-200">
              Create account
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
          {["Prompt", "Planner", "Execution", "Validation", "Recovery", "Monitoring"].map((step, index) => (
            <div key={step} className="mb-3 rounded-lg border border-slate-800 bg-slate-950 p-3">
              <div className="text-xs text-slate-500">0{index + 1}</div>
              <div className="font-medium text-slate-100">{step}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
