import { useEffect, useMemo } from "react";
import { getSocket } from "../lib/socket";
import { useAuthStore } from "../store/authStore";

export function useSocket() {
  const token = useAuthStore((state) => state.token);
  const socket = useMemo(() => getSocket(token), [token]);

  useEffect(() => {
    if (!token) return;
    socket.connect();
    return () => socket.disconnect();
  }, [socket, token]);

  return socket;
}
