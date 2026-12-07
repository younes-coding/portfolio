"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Code, Copy, Check, Terminal, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const TECH_BADGES = [
  "Laravel 11",
  "Next.js 15",
  "React 19",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MySQL",
  "REST APIs",
  "Tailwind CSS",
  "State Architecture",
  "Framer Motion",
  "Docker & Git"
];

export default function Hero() {
  const { lang, t } = useLanguage();
  const [activeCommandIdx, setActiveCommandIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [copied, setCopied] = useState(false);

  const terminalCommands = t.hero.terminalCommands;

  // Command typing loop
  useEffect(() => {
    let currentIdx = 0;
    const current = terminalCommands[activeCommandIdx % terminalCommands.length];
    const fullText = current.output;
    let switchTimeout: ReturnType<typeof setTimeout> | undefined;

    const interval = setInterval(() => {
      setTypedText(fullText.substring(0, currentIdx));
      currentIdx++;

      if (currentIdx > fullText.length) {
        clearInterval(interval);
        switchTimeout = setTimeout(() => {
          setActiveCommandIdx((prev) => (prev + 1) % terminalCommands.length);
        }, 3200);
      }
    }, 40);

    return () => {
      clearInterval(interval);
      if (switchTimeout) clearTimeout(switchTimeout);
    };
  }, [activeCommandIdx, lang, terminalCommands]);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id.replace("#", ""));
    if (target) {
      const rect = target.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const targetTop = rect.top + scrollTop - 80;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth"
      });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("bounouayounes560@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col items-center justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        
        {/* Main 2-Column Side-by-Side Hero Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text, Title, Description & Action Controls */}
          <div className="lg:col-span-7 min-w-0 flex flex-col text-start space-y-5 sm:space-y-6">
            
            {/* Live Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-[10px] sm:text-xs font-mono text-slate-300 w-fit max-w-full backdrop-blur-md shadow-[0_0_20px_rgba(124,58,237,0.15)] hover:border-accent-purple/40 transition-colors"
            >
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-500" />
              </span>
              <span className="text-slate-200 font-semibold tracking-wide truncate">
                {t.hero.availability}
              </span>
            </motion.div>

            {/* Main Hero Typography */}
            <div className="space-y-1.5 sm:space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.12] text-white break-words"
              >
                {t.hero.name}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-accent-purple via-accent-blue to-accent-purple bg-clip-text text-transparent text-glow-purple"
              >
                {t.hero.role}
              </motion.div>
            </div>

            {/* Subtitle description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed font-normal max-w-2xl"
            >
              {t.hero.descriptionPrefix}{" "}
              <strong className="text-white font-semibold" dir="ltr">Laravel &amp; Node.js</strong>,{" "}
              {t.hero.descriptionMid}{" "}
              <strong className="text-white font-semibold" dir="ltr">React, Next.js &amp; TypeScript</strong>.
            </motion.p>

            {/* Terminal Glass Console Box */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="glass-panel rounded-2xl p-3.5 sm:p-5 border border-slate-800 text-start font-mono shadow-2xl relative overflow-hidden group max-w-2xl"
            >
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-purple/40 to-transparent" />
              
              <div dir="ltr" className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-850 pb-2.5 sm:pb-3 mb-2.5 sm:mb-3">
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80 shrink-0" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500/80 shrink-0" />
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500/80 shrink-0" />
                  <span className="text-[10px] sm:text-[11px] text-slate-400 ms-1 sm:ms-2 font-mono truncate">system.console ~ younes.dev</span>
                </div>
                <div className="text-[9px] sm:text-[10px] text-accent-blue font-mono px-2 py-0.5 rounded bg-accent-blue/10 border border-accent-blue/20 shrink-0">
                  {terminalCommands[activeCommandIdx % terminalCommands.length].cmd}
                </div>
              </div>
              
              <div className="text-xs sm:text-sm text-slate-200 flex items-start gap-2 sm:gap-2.5 min-h-[40px]">
                <Terminal className="w-4 h-4 text-accent-purple mt-0.5 shrink-0" />
                <span className="leading-relaxed break-words">
                  {typedText}
                  <span className="cursor-blink" />
                </span>
              </div>
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1 sm:pt-2"
            >
              {/* Primary CTA */}
              <button
                onClick={() => scrollToSection("projects")}
                className="relative px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold text-white group overflow-hidden border border-accent-purple shadow-[0_0_25px_rgba(124,58,237,0.35)] hover:shadow-[0_0_40px_rgba(124,58,237,0.6)] transition-all duration-300 active:scale-95 text-center flex items-center justify-center"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-accent-purple via-[#6D28D9] to-accent-blue opacity-95 group-hover:scale-105 transition-transform duration-300 pointer-events-none" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Code className="w-4 h-4" /> {t.hero.exploreProjects} <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                </span>
              </button>

              {/* Secondary Contact CTA */}
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold text-slate-200 glass-panel border border-slate-700/80 hover:border-accent-blue hover:text-white transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 text-center"
              >
                <span>{t.hero.getInTouch}</span>
              </button>

              {/* Quick Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="px-4 py-3.5 rounded-full text-xs font-mono font-medium text-slate-300 bg-slate-900/70 border border-slate-800 hover:border-slate-700 hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 relative"
                title={t.hero.copyEmail}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">{t.hero.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-accent-blue" />
                    <span className="hidden sm:inline" dir="ltr">bounouayounes560@gmail.com</span>
                    <span className="sm:hidden">{t.hero.copyEmail}</span>
                  </>
                )}
              </button>
            </motion.div>

          </div>

          {/* Right Column: Hero Portrait Showcase with 3D Cyber Badges */}
          <div className="lg:col-span-5 min-w-0 flex justify-center items-center relative py-4 sm:py-6">
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
              className="relative w-64 sm:w-80 md:w-96 flex flex-col items-center"
            >
              {/* Outer Cosmic Ambient Rings */}
              <div className="absolute -inset-3 md:-inset-6 rounded-full bg-gradient-to-r from-accent-purple/30 via-accent-blue/30 to-emerald-400/20 blur-xl md:blur-2xl animate-pulse pointer-events-none" />
              
              {/* Decorative Geometric Rotating Orbit Ring */}
              <div className="absolute -inset-2 md:-inset-3 rounded-full border border-dashed border-accent-purple/30 animate-[spin_20s_linear_infinite] pointer-events-none" />
              
              {/* Main Circular Portrait Wrapper */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-b from-white/30 via-accent-purple/50 to-slate-900 shadow-[0_0_40px_rgba(124,58,237,0.3)] group">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-950 border-2 border-accent-purple/40">
                  <Image
                    src="/profile.jpg"
                    alt={t.hero.name}
                    fill
                    priority
                    sizes="(max-width: 640px) 224px, (max-width: 768px) 288px, 320px"
                    className="object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle inner cyber gradient shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Cyber Badge 1: Top Start */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className="absolute -top-2 start-0 sm:-start-6 glass-panel px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl border border-accent-purple/40 shadow-xl flex items-center gap-2 backdrop-blur-xl"
              >
                <div className="p-1 sm:p-1.5 rounded-lg bg-accent-purple/20 text-accent-purple">
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
                <div className="text-start">
                  <div className="text-[8px] sm:text-[9px] font-mono text-slate-400 tracking-wider uppercase">{t.hero.badgeRoleLabel}</div>
                  <div className="text-[11px] sm:text-xs font-bold text-white font-mono">{t.hero.badgeRoleValue}</div>
                </div>
              </motion.div>

              {/* Floating Cyber Badge 2: Bottom End */}
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.3 }}
                className="absolute -bottom-2 end-0 sm:-end-4 glass-panel px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-2xl border border-emerald-500/40 shadow-xl flex items-center gap-2 backdrop-blur-xl"
              >
                <span className="relative flex h-2.5 w-2.5 sm:h-3 sm:w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 sm:h-3 sm:w-3 bg-emerald-500" />
                </span>
                <div className="text-start">
                  <div className="text-[8px] sm:text-[9px] font-mono text-slate-400 tracking-wider uppercase">{t.hero.badgeStatusLabel}</div>
                  <div className="text-[11px] sm:text-xs font-bold text-emerald-400 font-mono">{t.hero.badgeStatusValue}</div>
                </div>
              </motion.div>

              {/* Floating Cyber Badge 3: Bottom Start */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.35 }}
                className="absolute bottom-6 -start-4 sm:-start-8 glass-panel px-3 py-1.5 rounded-xl border border-accent-blue/40 shadow-lg hidden sm:flex items-center gap-2 backdrop-blur-xl"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-accent-blue" />
                <span className="text-[10px] font-mono font-bold text-slate-200">{t.hero.badgePro}</span>
              </motion.div>

            </motion.div>
          </div>

        </div>

        {/* Tech Marquee Ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-slate-900/80 max-w-7xl mx-auto overflow-hidden relative"
        >
          <span className="text-[10px] font-mono tracking-[0.25em] text-slate-500 uppercase block mb-3 sm:mb-4 text-center sm:text-start">
            {t.hero.capabilitiesLabel}
          </span>

          <div className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-2.5" dir="ltr">
            {TECH_BADGES.map((badge, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-slate-950/70 border border-slate-850 hover:border-accent-purple/50 text-[10px] sm:text-[11px] font-mono text-slate-300 hover:text-white transition-all duration-300 cursor-default"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        tabIndex={0}
        role="button"
        aria-label="Scroll down to About section"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            scrollToSection("about");
          }
        }}
        onClick={() => scrollToSection("about")}
        className="mt-8 sm:mt-12 flex flex-col items-center gap-1.5 cursor-pointer z-10 text-slate-500 hover:text-white focus:outline-none focus:text-white transition-colors"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">{t.hero.scrollLabel}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <ChevronDown className="w-4 h-4 text-accent-blue" />
        </motion.div>
      </motion.div>
    </section>
  );
}
