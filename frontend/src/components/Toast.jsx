import React, { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ type = "info", message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const styles = {
    success: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', icon: CheckCircle2, iconColor: 'text-emerald-600' },
    error: { bg: 'bg-red-50 text-red-800 border-red-200', icon: AlertCircle, iconColor: 'text-red-600' },
    info: { bg: 'bg-blue-50 text-blue-800 border-blue-200', icon: Info, iconColor: 'text-blue-600' }
  }[type] || { bg: 'bg-slate-50 text-slate-800 border-slate-200', icon: Info, iconColor: 'text-slate-600' };

  const Icon = styles.icon;

  return (
    <div className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${styles.bg} transition-all duration-300 max-w-md`}>
      <Icon className={`w-5 h-5 ${styles.iconColor} shrink-0`} />
      <p className="text-xs font-medium leading-relaxed">{message}</p>
      <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-1">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
