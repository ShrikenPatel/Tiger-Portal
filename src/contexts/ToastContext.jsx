import { createContext, useContext, useState, useCallback } from 'react';
import { X } from 'lucide-react';

const ToastContext = createContext(null);

const types = {
  success: {
    bg: 'bg-green-600',
    icon: '✓',
  },
  error: {
    bg: 'bg-red-600',
    icon: '✕',
  },
  info: {
    bg: 'bg-blue-600',
    icon: 'i',
  },
  warning: {
    bg: 'bg-yellow-600',
    icon: '!',
  },
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, options = {}) => {
    const id = Math.random().toString(36).substring(2, 9);
    const { type = 'info', duration = 5000 } = options;

    setToasts((prevToasts) => [
      ...prevToasts,
      { id, message, type, duration },
    ]);

    // Auto-remove toast after duration
    setTimeout(() => {
      setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
    }, duration);

    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  const toast = useCallback(
    (message, options) => addToast(message, options),
    [addToast]
  );

  // Add specific toast methods
  toast.success = (message, options) =>
    addToast(message, { ...options, type: 'success' });
  toast.error = (message, options) =>
    addToast(message, { ...options, type: 'error' });
  toast.info = (message, options) =>
    addToast(message, { ...options, type: 'info' });
  toast.warning = (message, options) =>
    addToast(message, { ...options, type: 'warning' });

  return (
    <ToastContext.Provider value={{ toast, removeToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map(({ id, message, type, duration }) => (
          <div
            key={id}
            className={`${types[type].bg} text-white px-4 py-3 rounded-md shadow-lg flex items-start max-w-xs sm:max-w-sm`}
            role="alert"
          >
            <span className="font-bold mr-2">{types[type].icon}</span>
            <span className="text-sm flex-1">{message}</span>
            <button
              type="button"
              onClick={() => removeToast(id)}
              className="ml-4 text-white hover:text-gray-200 focus:outline-none"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export default ToastContext;
