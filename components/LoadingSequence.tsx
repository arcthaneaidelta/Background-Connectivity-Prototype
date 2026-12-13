"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingSequence() {
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = sessionStorage.getItem("am_intro_seen");

    if (prefersReducedMotion || alreadySeen) {
      return;
    }

    setShow(true);
    sessionStorage.setItem("am_intro_seen", "1");

    const start = performance.now();
    const duration = 1200; // ~1.2 seconds

    let frameId: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setShow(false), 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-ivory text-ink flex flex-col items-center justify-center px-6"
          aria-hidden="true"
        >
          <div className="max-w-md w-full text-center space-y-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-sm md:text-base tracking-[0.3em] uppercase font-medium text-ink"
            >
              ADRIAN MERCER
            </motion.p>

            <div className="w-full h-[1px] bg-stone overflow-hidden">
              <div
                className="h-full bg-bronze transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-serif italic text-lg text-olive"
            >
              A digital identity, thoughtfully composed.
            </motion.p>
          </div>

          <div className="fixed bottom-8 right-8 font-mono text-xs tracking-widest text-olive">
            {progress}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
