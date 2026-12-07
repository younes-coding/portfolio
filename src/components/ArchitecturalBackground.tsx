"use client";

import { useEffect, useRef } from "react";

const HORIZONTAL_BEAMS = [
  { top: "18%", color: "from-transparent via-accent-blue/70 to-transparent", duration: "9s", delay: "0s" },
  { top: "46%", color: "from-transparent via-accent-purple/70 to-transparent", duration: "12s", delay: "-4s" },
  { top: "74%", color: "from-transparent via-emerald-400/50 to-transparent", duration: "11s", delay: "-7s" },
];

const VERTICAL_BEAMS = [
  { left: "16%", color: "from-transparent via-accent-purple/60 to-transparent", duration: "10s", delay: "-2s" },
  { left: "50%", color: "from-transparent via-accent-blue/50 to-transparent", duration: "13s", delay: "-6s" },
  { left: "84%", color: "from-transparent via-accent-purple/60 to-transparent", duration: "9.5s", delay: "-3s" },
];

export default function ArchitecturalBackground() {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable interactive cursor spotlight on fine-pointer desktop devices
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    let targetX = -999;
    let targetY = -999;

    const updateSpotlight = () => {
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(520px circle at ${targetX}px ${targetY}px, rgba(56, 189, 248, 0.08), rgba(124, 58, 237, 0.04) 40%, transparent 75%)`;
      }
      rafId = 0;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 w-full h-full bg-[#050816] pointer-events-none overflow-hidden select-none"
    >
      {/* 1. Top Ambient Architectural Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124, 58, 237, 0.18), transparent 70%), radial-gradient(ellipse 60% 40% at 85% 30%, rgba(56, 189, 248, 0.09), transparent 70%), radial-gradient(ellipse 50% 40% at 15% 80%, rgba(99, 102, 241, 0.08), transparent 70%)",
        }}
      />

      {/* 2. Architectural Precision Grid & Micro Dot Matrix (Masked softly) */}
      <div
        className="absolute inset-0 arch-grid-masked pointer-events-none"
      />

      {/* 3. Subtle Interactive Cursor Spotlight (Desktop fine pointer, zero React re-renders) */}
      <div
        ref={spotlightRef}
        className="hidden md:block absolute inset-0 transition-opacity duration-300 pointer-events-none"
      />

      {/* 4. GPU-Accelerated Data Pulse Beams along Grid Tracks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {HORIZONTAL_BEAMS.map((beam, idx) => (
          <div
            key={`h-${idx}`}
            style={{ top: beam.top }}
            className="absolute left-0 right-0 h-[1px] overflow-hidden"
          >
            <div
              className={`w-48 sm:w-72 h-full bg-gradient-to-r ${beam.color} animate-beam-x`}
              style={{
                animationDuration: beam.duration,
                animationDelay: beam.delay,
              }}
            />
          </div>
        ))}

        {VERTICAL_BEAMS.map((beam, idx) => (
          <div
            key={`v-${idx}`}
            style={{ left: beam.left }}
            className="hidden sm:block absolute top-0 bottom-0 w-[1px] overflow-hidden"
          >
            <div
              className={`h-48 sm:h-64 w-full bg-gradient-to-b ${beam.color} animate-beam-y`}
              style={{
                animationDuration: beam.duration,
                animationDelay: beam.delay,
              }}
            />
          </div>
        ))}
      </div>

      {/* 5. Minimalist Peripheral Code & System Coordinates (Edges only, ultra-low contrast) */}
      <div className="hidden lg:block absolute inset-0 font-mono text-[11px] text-slate-400/[0.08] tracking-widest pointer-events-none">
        <span className="absolute top-24 left-6">SYS.ARCH // 0x050816</span>
        <span className="absolute top-28 right-8">&lt;FullStack /&gt;</span>
        <span className="absolute bottom-16 left-6">{"{ status: 'ONLINE' }"}</span>
        <span className="absolute bottom-16 right-8">NEXT.16 // LARAVEL.11</span>
      </div>

      {/* 6. Soft Edge Vignette for Crisp Card Contrast */}
      <div className="absolute inset-0 radial-vignette pointer-events-none" />
    </div>
  );
}
