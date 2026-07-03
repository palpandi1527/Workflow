import Link from "next/link";
import { useRouter } from "next/router";
import { Bell, Boxes, Cable, LayoutDashboard, ListChecks, LogOut, Settings, Workflow } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useNotificationStore } from "../../store/notificationStore";
import NotificationsDrawer from "../NotificationsDrawer";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/workflows/builder", label: "Builder", icon: Workflow },
  { href: "/executions", label: "Executions", icon: ListChecks },
  { href: "/integrations", label: "Integrations", icon: Cable },
  { href: "/settings", label: "Settings", icon: Settings }
];

export default function AppShell({ children, title = "Agentflow_AI" }) {
  const router = useRouter();
  const { user, clearSession } = useAuth();
  const toggleDrawer = useNotificationStore((state) => state.toggleDrawer);

  function logout() {
    clearSession();
    router.push("/login");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-800 bg-slate-950/95 p-4 md:block">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-teal-500 text-slate-950">
            <Boxes size={20} />
          </div>
          <div>
            <div className="font-semibold">Agentflow_AI</div>
            <div className="text-xs text-slate-400">Operations automation</div>
          </div>
        </div>
        <nav className="space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = router.pathname === item.href || router.pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                  active ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <main className="md:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950/90 px-5 backdrop-blur">
          <div>
            <h1 className="text-base font-semibold">{title}</h1>
            <p className="text-xs text-slate-400">{user?.email || "operator console"}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-900" onClick={toggleDrawer} title="Notifications">
              <Bell size={18} />
            </button>
            <button className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-900" onClick={logout} title="Logout">
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <div className="p-5">{children}</div>
      </main>
      <NotificationsDrawer />
    </div>
  );
}
