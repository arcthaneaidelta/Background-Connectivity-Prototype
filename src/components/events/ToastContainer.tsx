import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, AlertTriangle, Info, AlertCircle } from 'lucide-react';
import { useSimulation } from '../../simulation/engine/simulationContext';

export const ToastContainer: React.FC = () => {
  const { state, dismissToast } = useSimulation();

  return (
    <div
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-xs flex-col gap-2 sm:right-6 sm:bottom-6"
      aria-live="polite"
    >
      <AnimatePresence>
        {state.toasts.map((toast) => {
          const Icon =
            toast.variant === 'success'
              ? CheckCircle2
              : toast.variant === 'warning'
              ? AlertTriangle
              : toast.variant === 'error'
              ? AlertCircle
              : Info;

          const iconColor =
            toast.variant === 'success'
              ? 'text-[#6E987B]'
              : toast.variant === 'warning'
              ? 'text-[#C89B55]'
              : toast.variant === 'error'
              ? 'text-[#BD7470]'
              : 'text-[#D9A44F]';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto flex items-start gap-3 rounded-lg border border-[#E2E5DF] bg-[#FFFFFF]/95 p-3 shadow-lg backdrop-blur-sm"
            >
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#202521]">{toast.title}</p>
                {toast.description && (
                  <p className="mt-0.5 text-[11px] text-[#737A75]">{toast.description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                className="text-[#9A9F99] hover:text-[#202521]"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
