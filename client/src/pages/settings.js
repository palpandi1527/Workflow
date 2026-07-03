import AppShell from "../components/AppShell";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuth } from "../hooks/useAuth";

export default function Settings() {
  const { user } = useAuth();
  return (
    <ProtectedRoute>
      <AppShell title="Settings">
        <section className="rounded-lg border border-slate-800 bg-slate-900 p-4">
          <h2 className="font-semibold">Profile</h2>
          <div className="mt-3 text-sm text-slate-300">Name: {user?.name}</div>
          <div className="mt-1 text-sm text-slate-300">Email: {user?.email}</div>
          <div className="mt-1 text-sm text-slate-300">Role: {user?.role}</div>
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}
