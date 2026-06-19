import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import type { User } from "../types";
import { auth, seedIfEmpty } from "../lib/store";

interface Toast {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

interface AppCtx {
  user: User | null;
  refresh: () => void;
  login: (identifier: string, password: string) => User;
  register: (data: { name: string; email: string; username: string; password: string }) => User;
  logout: () => void;
  updateUser: (u: User) => void;
  toast: (message: string, type?: Toast["type"]) => void;
  toasts: Toast[];
  dismissToast: (id: number) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    seedIfEmpty();
    setUser(auth.me());
  }, []);

  const refresh = useCallback(() => setUser(auth.me()), []);

  const login = useCallback((identifier: string, password: string) => {
    const { user: u } = auth.login(identifier, password);
    setUser(u);
    return u;
  }, []);

  const register = useCallback(
    (data: { name: string; email: string; username: string; password: string }) => {
      const u = auth.register(data);
      return u;
    },
    []
  );

  const logout = useCallback(() => {
    auth.logout();
    setUser(null);
  }, []);

  const updateUser = useCallback((u: User) => setUser(u), []);

  const toast = useCallback((message: string, type: Toast["type"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  return (
    <Ctx.Provider value={{ user, refresh, login, register, logout, updateUser, toast, toasts, dismissToast }}>
      {children}
      {/* Toast stack */}
      <div className="fixed top-20 right-4 z-[200] flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`animate-slide-in px-4 py-3 rounded-xl shadow-lg backdrop-blur-md border text-sm font-medium flex items-start gap-2 ${
              t.type === "success"
                ? "bg-emerald-50/95 border-emerald-200 text-emerald-800"
                : t.type === "error"
                ? "bg-red-50/95 border-red-200 text-red-800"
                : "bg-blue-50/95 border-blue-200 text-blue-800"
            }`}
          >
            <span className="flex-1">{t.message}</span>
            <button onClick={() => dismissToast(t.id)} className="opacity-60 hover:opacity-100">
              ×
            </button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
