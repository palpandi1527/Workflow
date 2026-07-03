import { create } from "zustand";

export const useNotificationStore = create((set) => ({
  notifications: [],
  drawerOpen: false,
  addNotification: (notification) => set((state) => ({ notifications: [notification, ...state.notifications] })),
  setNotifications: (notifications) => set({ notifications }),
  toggleDrawer: () => set((state) => ({ drawerOpen: !state.drawerOpen }))
}));
