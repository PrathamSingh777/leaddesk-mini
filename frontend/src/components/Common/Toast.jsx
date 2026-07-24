import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export const Toast = ({ message, type = 'success', onClose, duration = 4000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgClasses = {
    success: 'bg-slate-900/90 border-emerald-500/40 text-emerald-100 shadow-emerald-950/40',
    error: 'bg-slate-900/90 border-rose-500/40 text-rose-100 shadow-rose-950/40',
    info: 'bg-slate-900/90 border-sky-500/40 text-sky-100 shadow-sky-950/40',
  };

  const iconClasses = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-400" />,
    error: <AlertCircle className="h-5 w-5 text-rose-400" />,
    info: <AlertCircle className="h-5 w-5 text-sky-400" />,
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 flex items-center space-x-3 rounded-xl border p-4 shadow-xl backdrop-blur-md transition-all duration-300 ${bgClasses[type]}`}>
      <div className="flex-shrink-0">{iconClasses[type]}</div>
      <div className="text-sm font-medium pr-2">{message}</div>
      <button
        onClick={onClose}
        className="flex-shrink-0 rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Toast;
