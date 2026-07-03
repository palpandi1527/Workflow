import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { apiErrorMessage } from "../services/api";
import { authService } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export default function Register() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await authService.register(form);
      setSession(data);
      router.push("/dashboard");
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-5">
      <form onSubmit={submit} className="w-full max-w-md rounded-lg border border-slate-800 bg-slate-900 p-6">
        <h1 className="text-xl font-semibold">Register</h1>
        <input className="mt-6 w-full rounded-lg border border-slate-700 bg-slate-950 p-3" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-950 p-3" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="mt-3 w-full rounded-lg border border-slate-700 bg-slate-950 p-3" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
        <button disabled={loading} className="mt-5 w-full rounded-lg bg-teal-500 p-3 font-semibold text-slate-950">{loading ? "Creating..." : "Create account"}</button>
        <p className="mt-4 text-sm text-slate-400">Already have an account? <Link href="/login" className="text-teal-300">Login</Link></p>
      </form>
    </main>
  );
}
