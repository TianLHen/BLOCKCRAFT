import React, { useEffect } from 'react';
import { useUIStore } from '../../stores/useUIStore';

interface ToastProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ id, type, message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const typeStyles = {
    success: 'bg-mc-grass border-mc-grass-dark',
    error: 'bg-mc-redstone border-red-700',
    warning: 'bg-mc-gold border-yellow-700',
    info: 'bg-mc-diamond border-cyan-700',
  };

  const typeIcons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
  };

  return (
    <div className={`
      pixel-card p-4 mb-3 border-4
      ${typeStyles[type]}
      animate-in slide-in-from-right fade-in duration-300
    `}>
      <div className="flex items-start gap-3">
        <span className="text-xl">{typeIcons[type]}</span>
        <p className="font-mono text-sm text-white flex-1">{message}</p>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-300 text-xl"
          aria-label="关闭"
        >
          ×
        </button>
      </div>
    </div>
  );
};

const ToastContainer: React.FC = () => {
  const toasts = useUIStore((state) => state.toasts);
  const removeToast = useUIStore((state) => state.removeToast);

  return (
    <div className="fixed top-20 right-4 z-50 w-80 max-w-[90vw]">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
};

export default ToastContainer;
