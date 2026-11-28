// Toast notification context
import React, { createContext, useContext, useCallback, useState } from 'react';

type Toast = { id: string; message: string; type: 'success' | 'error' | 'info' };

type ToastContextValue = {
  toasts: Toast[];
  showToast: (message: string, type?: Toast['type']) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: Toast['type'] = 'success') => {
    const id = `${Date.now()}`;
    setToasts(t => [...t, { id, message, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, showToast }}>
      {children}
      <div className="toast-container" role="region" aria-label="Notifications" aria-live="polite">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type}`} role="alert">
            {toast.type === 'success' && '✓ '}
            {toast.type === 'error' && '✕ '}
            {toast.type === 'info' && 'ℹ '}
            {toast.message}
          </div>
        ))}
      </div>
      <style>{`
        .toast {
          display: flex; align-items: flex-start; gap: 8px;
          padding: 12px 16px; border-radius: 10px;
          font-size: 14px; font-weight: 500; line-height: 1.4;
          box-shadow: 0 4px 16px rgba(0,0,0,.12);
          max-width: 340px; animation: toastIn .2s ease;
        }
        .toast-success { background: #fff; border-left: 4px solid #16a34a; color: #111827; }
        .toast-error { background: #fff; border-left: 4px solid #dc2626; color: #111827; }
        .toast-info { background: #fff; border-left: 4px solid #1fbde4; color: #111827; }
        @keyframes toastIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

