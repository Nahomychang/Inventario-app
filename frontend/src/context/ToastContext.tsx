import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";

export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
  duration: number;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const ICONS: Record<ToastType, string> = {
  success: "✅",
  error: "⛔",
  info: "ℹ️",
  warning: "⚠️",
};

const STYLES: Record<ToastType, string> = {
  success: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  error: "border-rose-500/30 bg-rose-500/10 text-rose-300",
  info: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
  warning: "border-amber-500/30 bg-amber-500/10 text-amber-300",
};

const BAR_STYLES: Record<ToastType, string> = {
  success: "bg-emerald-400",
  error: "bg-rose-400",
  info: "bg-indigo-400",
  warning: "bg-amber-400",
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const counterRef = useRef(0);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastType = "info", duration = 3200) => {
      const id = ++counterRef.current;
      setToasts((prev) => [...prev, { id, message, type, duration }]);
      window.setTimeout(() => removeToast(id), duration);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={`relative overflow-hidden rounded-xl border backdrop-blur-md shadow-2xl px-4 py-3 pr-9 animate-slideInRight ${STYLES[toast.type]}`}
          >
            <div className="flex items-start gap-2.5">
              <span className="text-base leading-none mt-0.5">
                {ICONS[toast.type]}
              </span>
              <p className="text-sm font-medium leading-snug break-words">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="absolute top-2 right-2 text-current/70 hover:text-current text-sm w-5 h-5 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
              aria-label="Cerrar notificación"
            >
              &times;
            </button>
            <div
              className={`absolute bottom-0 left-0 h-0.5 ${BAR_STYLES[toast.type]} animate-shrinkBar`}
              style={{ animationDuration: `${toast.duration}ms` }}
            />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast debe usarse dentro de un <ToastProvider>");
  }
  return ctx;
}
