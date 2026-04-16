import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/axiosConfig";

const AuthContext = createContext(null);

function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => {
    const t = localStorage.getItem("token");
    const payload = t ? parseJwt(t) : null;
    const username = payload?.sub || payload?.username || "";
    const role = payload?.role || payload?.authorities || payload?.scope || "";
    return t ? { username, role } : null;
  });
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const t = localStorage.getItem("token");
    if (!t) {
      setToken("");
      setUser(null);
      setAuthLoading(false);
      return;
    }
    const payload = parseJwt(t);
    const username = payload?.sub || payload?.username || "";
    const role = payload?.role || payload?.authorities || payload?.scope || "";
    setToken(t);
    setUser({ username, role });
    setAuthLoading(false);
  }, []);

  const login = useCallback(async (username, password) => {
    const res = await api.post("/api/auth/login", { username, password });
    const t = res?.data?.token;
    if (!t) {
      throw new Error("Invalid login response.");
    }
    localStorage.setItem("token", t);
    setToken(t);
    const payload = parseJwt(t);
    const u = payload?.sub || payload?.username || username;
    const r = payload?.role || payload?.authorities || payload?.scope || "";
    setUser({ username: u, role: r });
  }, []);

  const register = useCallback(async (username, email, password) => {
    const res = await api.post("/api/auth/register", { username, email, password });
    const t = res?.data?.token;
    if (!t) {
      return;
    }
    localStorage.setItem("token", t);
    setToken(t);
    const payload = parseJwt(t);
    const u = payload?.sub || payload?.username || username;
    const r = payload?.role || payload?.authorities || payload?.scope || "";
    setUser({ username: u, role: r });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
  }, []);

  const isAuthenticated = !!token;

  const value = useMemo(
    () => ({ token, user, isAuthenticated, authLoading, login, register, logout }),
    [token, user, isAuthenticated, authLoading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}

