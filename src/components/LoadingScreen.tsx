"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOADING_STEPS = [
  "INITIALIZING DIRECTIVES...",
  "CONNECTING CORE DATABASE...",
  "LOADING MODERN INTERFACES...",
  "DECRYPTING SECURE PROTOCOLS...",
  "COMPILING PORTFOLIO ELEMENTS...",
  "SYSTEM ONLINE. READY."
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Increment progress progressively
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Random increments to feel authentic
        const diff = Math.floor(Math.random() * 8) + 2;
        return Math.min(prev + diff, 100);
      });
    }, 80);

    return () => clearInterval(timer);
  }, []);

  // Update loading texts based on progress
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
        // Delay callback for visual transition
        setTimeout(onComplete, 800);
      }, 600);
      return () => clearTimeout(timeout);
    }
  }, [progress, stepIndex, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className="fixed inset-0 z-50 bg-[#050816] flex flex-col items-center justify-center font-mono select-none"
          exit={{ 
            opacity: 0,
            scale: 1.05,
            filter: "blur(20px)",
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
          }}
        >
          {/* Cyber grid overlay */}
          <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
          
          {/* Glowing orbital ring */}
          <div className="relative flex items-center justify-center mb-8">
            <motion.div 
              className="w-24 h-24 rounded-full border-2 border-accent-purple border-t-transparent animate-spin"
              style={{ animationDuration: "1.5s" }}
            />
            <motion.div 
              className="absolute w-20 h-20 rounded-full border border-dashed border-accent-blue animate-spin"
              style={{ animationDuration: "3s", animationDirection: "reverse" }}
            />
            <div className="absolute text-accent-blue text-sm font-bold text-glow-blue">
              {progress}%
            </div>
          </div>

          {/* Loading status details */}
          <div className="w-full max-w-xs px-4 text-center">
            <motion.div
              key={stepIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs tracking-[0.2em] text-accent-purple font-semibold mb-3 h-4"
            >
              {LOADING_STEPS[stepIndex]}
            </motion.div>

            {/* Glowing progress bar */}
            <div className="h-[2px] w-full bg-slate-900 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-accent-purple to-accent-blue shadow-[0_0_8px_#7C3AED]"
                style={{ width: `${progress}%` }}
                layoutId="loaderBar"
              />
            </div>

            {/* Matrix detail texts */}
            <div className="mt-6 flex justify-between text-[9px] text-slate-500 tracking-wider">
              <span>LOC: 0x050816</span>
              <span>DEV: YOUNES BOUNOUA</span>
              <span>VER: 2026.05</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
