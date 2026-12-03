import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ReactIcons } from "@/utils/icons.js";

const ToastContext = createContext(null);
const DEFAULT_DURATION = 3000;

export function Toast({ message, type = "info", onDismiss }) {
  const isError = type === "error";
  const isSuccess = type === "success";
  const ErrorIcon = ReactIcons.Error;
  const icon = isSuccess ? "✓" : "i";
  const toastStyle = isSuccess
    ? "border-0 text-[var(--color-primary-dark)]"
    : "border-0 bg-[var(--color-surface)] text-[var(--color-text)]";
  const iconStyle = isSuccess
    ? "bg-[var(--color-primary)] text-white"
    : isError
      ? "bg-red-100 text-[var(--error)]"
      : "bg-black/5 text-[var(--color-primary)]";
  const dismissStyle = isSuccess
    ? "text-[var(--color-primary-dark)] hover:bg-[var(--color-primary)]/10"
    : "text-[var(--color-text-secondary)] hover:bg-black/5";

  return (
    <div
      role={isError ? "alert" : "status"}
      className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${toastStyle}`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-sm font-bold ${iconStyle}`}
      >
        {isError ? <ErrorIcon className="size-4" /> : icon}
      </span>
      <p className="min-w-0 flex-1 text-sm leading-5">{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className={`-mr-1 -mt-1 rounded p-1 text-lg leading-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] ${dismissStyle}`}
      >
        &times;
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);
  const timers = useRef(new Map());

  const dismissToast = useCallback((id) => {
    const timer = timers.current.get(id);
    if (timer) window.clearTimeout(timer);
    timers.current.delete(id);
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type, duration = DEFAULT_DURATION) => {
      if (typeof message !== "string" || !message.trim()) return;

      const id = nextId.current++;
      const timeout =
        Number.isFinite(duration) && duration > 0 ? duration : DEFAULT_DURATION;

      setToasts((current) => [...current, { id, message, type }]);
      timers.current.set(
        id,
        window.setTimeout(() => dismissToast(id), timeout),
      );
    },
    [dismissToast],
  );

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current.clear();
    },
    [],
  );

  const toast = useMemo(
    () => ({
      success: (message, duration) => showToast(message, "success", duration),
      error: (message, duration) => showToast(message, "error", duration),
      info: (message, duration) => showToast(message, "info", duration),
    }),
    [showToast],
  );

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        className="pointer-events-none fixed right-4 top-4 z-[100] flex max-w-sm flex-col gap-3 sm:right-6 sm:top-6"
        style={{ width: "min(24rem, calc(100vw - 2rem))" }}
      >
        {toasts.map((item) => (
          <Toast
            key={item.id}
            message={item.message}
            type={item.type}
            onDismiss={() => dismissToast(item.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const toast = useContext(ToastContext);
  if (!toast) {
    throw new Error("useToast must be used within a ToastProvider.");
  }
  return toast;
}

export default ToastProvider;
