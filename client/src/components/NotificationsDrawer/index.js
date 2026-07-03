import { X } from "lucide-react";
import { useEffect } from "react";
import { notificationService } from "../../services/notificationService";
import { useNotificationStore } from "../../store/notificationStore";

export default function NotificationsDrawer() {
  const { drawerOpen, toggleDrawer, notifications, setNotifications } = useNotificationStore();

  useEffect(() => {
    if (drawerOpen) notificationService.list().then((data) => setNotifications(data.notifications || [])).catch(() => {});
  }, [drawerOpen, setNotifications]);

  return (
    <div className={`fixed inset-y-0 right-0 z-40 w-full max-w-md border-l border-slate-800 bg-slate-950 p-4 shadow-2xl transition ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold">Notifications</h2>
        <button onClick={toggleDrawer} className="rounded-lg border border-slate-700 p-2 text-slate-300">
          <X size={16} />
        </button>
      </div>
      <div className="space-y-3">
        {notifications.length === 0 && <p className="text-sm text-slate-400">No notifications yet.</p>}
        {notifications.map((item) => (
          <div key={item._id || item.id} className="rounded-lg border border-slate-800 bg-slate-900 p-3">
            <div className="text-sm font-medium">{item.title}</div>
            <p className="mt-1 text-sm text-slate-400">{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
