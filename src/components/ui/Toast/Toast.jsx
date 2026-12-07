import { ReactIcons } from "@/utils/icons.js";
import { cx, toastStyles } from "@/utils/styles.js";
import { useEffect } from "react";
import { useContext } from "react";
import { useMemo } from "react";
import { useCallback } from "react";
import { useRef } from "react";
import { useState } from "react";
import { createContext } from "react";

const ToastContext = createContext(null);
const DEFAULT_DURATION = 3000;

export function Toast({ message, type = "info", onDismiss }) {
  const isError = type === "error";
  const isSuccess = type === "success";
  const ErrorIcon = ReactIcons.Error;
  const icon = isSuccess ? "✓" : "i";
  const toastVariant = isSuccess
    ? toastStyles.variant.success
    : toastStyles.variant.default;
  const iconVariant = isSuccess
    ? toastStyles.iconVariant.success
    : isError
      ? toastStyles.iconVariant.error
      : toastStyles.iconVariant.default;
  const dismissVariant = isSuccess
    ? toastStyles.dismissVariant.success
    : toastStyles.dismissVariant.default;

  return (
    <div
      role={isError ? "alert" : "status"}
      className={cx(toastStyles.toast, toastVariant)}
    >
      <span aria-hidden="true" className={cx(toastStyles.icon, iconVariant)}>
        {isError ? <ErrorIcon className={toastStyles.errorIcon} /> : icon}
      </span>
      <p className={toastStyles.message}>{message}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className={cx(toastStyles.dismiss, dismissVariant)}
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
      <div className={toastStyles.container}>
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
