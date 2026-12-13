import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_MESSAGES = [
  'Initializing communication environment.',
  'Preparing BLE simulation.',
  'Establishing device interface.',
  'Preparing connectivity laboratory.',
];

interface LoadingSequenceProps {
  onComplete: () => void;
}

export const LoadingSequence: React.FC<LoadingSequenceProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [ledLit, setLedLit] = useState(false);
  const [phoneActive, setPhoneActive] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      const t = setTimeout(onComplete, 450);
      return () => clearTimeout(t);
    }

    const ledTimer = setTimeout(() => setLedLit(true), 450);
    const phoneTimer = setTimeout(() => setPhoneActive(true), 1100);

    const msgInterval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 520);

    const start = performance.now();
    const duration = 2050;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 180);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(ledTimer);
      clearTimeout(phoneTimer);
      clearInterval(msgInterval);
      cancelAnimationFrame(rafId);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#222925] px-6 py-10 text-[#F5F5F2]"
    >
      <div className="h-4" />

      <div className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <span className="font-display text-lg font-bold tracking-[0.28em] text-[#F5F5F2]">
            LINKSTATE
          </span>
        </motion.div>

        {/* Hardware -> Signal -> iPhone minimal schematic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-10 flex items-center gap-6 sm:gap-10"
        >
          {/* Minimal ESP32-C3 board */}
          <div className="relative flex h-16 w-24 items-center justify-between rounded-md border border-[#3B443E] bg-[#2B332E] px-3 py-2 shadow-lg">
            <div className="h-7 w-7 rounded-sm border border-[#4D5750] bg-[#1B201D]" />
            <div className="flex flex-col items-end gap-2">
              <div
                className={`h-2.5 w-2.5 rounded-full transition-all duration-500 ${
                  ledLit
                    ? 'bg-[#D9A44F] shadow-[0_0_14px_rgba(217,164,79,0.95)]'
                    : 'bg-[#465049]'
                }`}
              />
              <div className="h-2.5 w-2.5 rounded-xs border border-[#5A655E] bg-[#36403A]" />
            </div>
            <span className="absolute -bottom-5 left-0 font-mono text-[10px] tracking-wider text-[#9A9F99]">
              ESP32-C3
            </span>
          </div>

          {/* Signal pulse */}
          <div className="relative flex w-20 items-center sm:w-28">
            <div className="h-[1px] w-full bg-[#3B443E]" />
            {ledLit && (
              <motion.div
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: '100%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute h-2 w-2 -translate-y-1/2 rounded-full bg-[#D9A44F] shadow-[0_0_10px_#D9A44F]"
                style={{ top: '50%' }}
              />
            )}
          </div>

          {/* Minimal iPhone outline */}
          <div
            className={`relative flex h-20 w-11 flex-col items-center justify-between rounded-lg border px-1.5 py-2 transition-colors duration-500 ${
              phoneActive
                ? 'border-[#7E9886] bg-[#28312B]'
                : 'border-[#3B443E] bg-[#252C28]'
            }`}
          >
            <div className="h-1 w-4 rounded-full bg-[#465049]" />
            <div
              className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                phoneActive ? 'bg-[#6E987B]' : 'bg-[#3B443E]'
              }`}
            />
            <span className="absolute -bottom-5 right-0 font-mono text-[10px] tracking-wider text-[#9A9F99]">
              iOS
            </span>
          </div>
        </motion.div>

        {/* Rotating message */}
        <div className="h-6 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-xs text-[#9A9F99]"
            >
              {LOADING_MESSAGES[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Thin progress bar */}
        <div className="mt-5 h-[2px] w-56 overflow-hidden rounded-full bg-[#333C36]">
          <div
            className="h-full bg-[#D9A44F] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="font-mono text-[11px] tracking-[0.2em] text-[#737A75]">
        LINKSTATE / PROTOTYPE ENVIRONMENT
      </div>
    </motion.div>
  );
};
