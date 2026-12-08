import React from 'react';
import { Sparkles } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed right-4 bottom-20 z-40 flex max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-xl border border-[#9a7bff]/30 bg-[#151827]/95 px-4 py-3 text-xs font-medium text-[#ede9fe] shadow-xl backdrop-blur-md transition-all duration-200 md:right-6 md:bottom-6 ${
        message ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      <Sparkles className="h-4 w-4 shrink-0 text-[#e7bd70]" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
};
