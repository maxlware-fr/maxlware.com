import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Check, CrossCircle } from '@getpapillon/papicons';

const ToastContext = createContext(() => {});

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(0);

  const showToast = useCallback((message, tone = 'success') => {
    window.clearTimeout(timerRef.current);
    setToast({ message, tone, id: Date.now() });
    timerRef.current = window.setTimeout(() => setToast(null), 3800);
  }, []);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="toast" role="status" aria-live="polite" aria-atomic="true">
        {toast && (
          <p key={toast.id} className={`toast__item${toast.tone === 'error' ? ' toast__item--error' : ''}`}>
            {toast.tone === 'error' ? (
              <CrossCircle size={18} aria-hidden="true" />
            ) : (
              <Check size={18} aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </p>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
