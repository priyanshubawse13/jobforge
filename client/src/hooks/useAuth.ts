import { useState, useCallback } from "react";

export const useAuth = () => {
  const [token, setToken] = useState<string | null>(() => {
    try { return window.sessionStorage?.getItem("jf_token") || null; } catch { return null; }
  });
  const login = useCallback((t: string) => { setToken(t); try { window.sessionStorage?.setItem("jf_token", t); } catch {} }, []);
  const logout = useCallback(() => { setToken(null); try { window.sessionStorage?.removeItem("jf_token"); } catch {} }, []);
  return { token, login, logout };
};
