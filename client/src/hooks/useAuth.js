import { useEffect, useState } from "react";
import { authService } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export function useAuth() {
  const { token, user, setSession, clearSession } = useAuthStore();
  const [loading, setLoading] = useState(Boolean(token && !user));

  useEffect(() => {
    if (!token || user) return;
    authService
      .me()
      .then((data) => setSession({ token, user: data.user }))
      .catch(clearSession)
      .finally(() => setLoading(false));
  }, [clearSession, setSession, token, user]);

  return { token, user, loading, isAuthenticated: Boolean(token), clearSession, setSession };
}
