import { useEffect } from 'react';
import { LuCircleAlert, LuCircleCheck, LuInfo, LuX } from 'react-icons/lu';

const TOAST_DURATION_MS = 4000;

const TOAST_ICONS = {
  success: LuCircleCheck,
  error: LuCircleAlert,
  info: LuInfo,
};

function Toast({ toast, onDismiss }) {
  const Icon = TOAST_ICONS[toast.tone];

  useEffect(() => {
    const timer = setTimeout(() => onDismiss(toast.id), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <div className={`toast toast-${toast.tone}`}>
      <Icon className="toast-icon" aria-hidden="true" />
      <p className="toast-message">{toast.message}</p>
      <button
        type="button"
        className="icon-button toast-close"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
      >
        <LuX aria-hidden="true" />
      </button>
    </div>
  );
}

export default function Toaster({ toasts, onDismiss }) {
  return (
    <div className="toaster" role="status">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
