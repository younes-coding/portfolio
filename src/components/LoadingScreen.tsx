"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOADING_STEPS = [
  "INITIALIZING SYSTEM...",
  "LOADING ARCHITECTURE...",
  "SYSTEM ONLINE."
];

export default function LoadingScreen({ onComplete }: { onComplete?: () => void }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(prev + 25, 100);
      });
    }, 65);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const nextStep = Math.min(
      Math.floor((progress / 100) * LOADING_STEPS.length),
      LOADING_STEPS.length - 1
    );
    if (nextStep !== stepIndex) {
      setStepIndex(nextStep);
    }

    if (progress === 100) {
      const timeout = setTimeout(() => {
        setIsDone(true);
        onComplete?.();
      }, 150);
      return () => clearTimeout(timeout);
    }
  }, [progress, stepIndex, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-[70] bg-[#050816] flex flex-col items-center justify-center font-mono select-none"
          exit={{
            opacity: 0,
            transition: { duration: 0.35, ease: "easeOut" }
          }}
        >
          {/* Cyber grid overlay */}
          <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

          {/* Glowing orbital ring */}
          <div className="relative flex items-center justify-center mb-6">
            <div
              className="w-20 h-20 rounded-full border-2 border-accent-purple border-t-transparent animate-spin"
              style={{ animationDuration: "1s" }}
            />
            <div
              className="absolute w-16 h-16 rounded-full border border-dashed border-accent-blue animate-spin"
              style={{ animationDuration: "2s", animationDirection: "reverse" }}
            />
            <div className="absolute text-accent-blue text-xs font-bold text-glow-blue">
              {progress}%
            </div>
          </div>

          {/* Loading status details */}
          <div className="w-full max-w-xs px-4 text-center">
            <div className="text-[11px] tracking-[0.2em] text-accent-purple font-semibold mb-3 h-4">
              {LOADING_STEPS[stepIndex]}
            </div>

            {/* Glowing progress bar */}
            <div className="h-[2px] w-full bg-slate-900 rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-accent-purple to-accent-blue shadow-[0_0_8px_#7C3AED] transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Matrix detail texts */}
            <div className="mt-5 flex justify-between text-[9px] text-slate-500 tracking-wider">
              <span>LOC: 0x050816</span>
              <span>YOUNES BOUNOUA</span>
              <span>2026</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
