"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Code, Copy, Check, Terminal, ArrowRight, Sparkles, Layers, ShieldCheck } from "lucide-react";

const TERMINAL_COMMANDS = [
  { cmd: "dev.getStatus()", output: "🟢 Ready to engineer high-impact production web applications." },
  { cmd: "dev.getTechStack()", output: "⚡ Laravel • Next.js • React • Node.js • TypeScript • MySQL • Tailwind CSS" },
  { cmd: "dev.getPhilosophy()", output: "🎯 Clean modular code, zero latency, and state-of-the-art UX." }
];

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
  const [activeCommandIdx, setActiveCommandIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [copied, setCopied] = useState(false);

  // Command typing loop
  useEffect(() => {
    let currentIdx = 0;
    const current = TERMINAL_COMMANDS[activeCommandIdx];
    const fullText = current.output;

    const interval = setInterval(() => {
      setTypedText(fullText.substring(0, currentIdx));
      currentIdx++;

      if (currentIdx > fullText.length) {
        clearInterval(interval);
        const switchTimeout = setTimeout(() => {
          setActiveCommandIdx((prev) => (prev + 1) % TERMINAL_COMMANDS.length);
        }, 3200);
        return () => clearTimeout(switchTimeout);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [activeCommandIdx]);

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
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        
        {/* Main 2-Column Side-by-Side Hero Container */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text, Title, Description & Action Controls */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-6">
            
            {/* Live Availability Pill */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300 w-fit backdrop-blur-md shadow-[0_0_20px_rgba(124,58,237,0.15)] hover:border-accent-purple/40 transition-colors"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-slate-200 font-semibold tracking-wide">
                AVAILABLE FOR CONTRACTS & NEW PROJECTS
              </span>
            </motion.div>

            {/* Main Hero Typography */}
            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-3xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-white break-words"
              >
                YOUNES BOUNOUA
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-accent-purple via-accent-blue to-accent-purple bg-clip-text text-transparent text-glow-purple"
              >
                FULL STACK ARCHITECT
              </motion.div>
            </div>

            {/* Subtitle description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed font-normal max-w-2xl"
            >
              Engineering high-performance enterprise systems, custom backend architectures with{" "}
              <strong className="text-white font-semibold">Laravel & Node.js</strong>, and immersive interactive frontends with{" "}
              <strong className="text-white font-semibold">React, Next.js & TypeScript</strong>.
            </motion.p>

            {/* Terminal Glass Console Box */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="glass-panel rounded-2xl p-4 sm:p-5 border border-slate-800 text-left font-mono shadow-2xl relative overflow-hidden group max-w-2xl"
            >
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent-purple/40 to-transparent" />
              
              <div className="flex items-center justify-between border-b border-slate-850 pb-3 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="text-[11px] text-slate-400 ml-2 font-mono">system.console ~ younes.dev</span>
                </div>
                <div className="text-[10px] text-accent-blue font-mono px-2 py-0.5 rounded bg-accent-blue/10 border border-accent-blue/20">
                  {TERMINAL_COMMANDS[activeCommandIdx].cmd}
                </div>
              </div>
              
              <div className="text-xs sm:text-sm text-slate-200 flex items-start gap-2.5 min-h-[36px]">
                <Terminal className="w-4 h-4 text-accent-purple mt-0.5 shrink-0" />
                <span className="leading-relaxed">
                  {typedText}
                  <span className="cursor-blink" />
                </span>
              </div>
            </motion.div>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2"
            >
              {/* Primary CTA */}
              <button
                onClick={() => scrollToSection("projects")}
                className="relative px-7 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold text-white group overflow-hidden border border-accent-purple shadow-[0_0_25px_rgba(124,58,237,0.35)] hover:shadow-[0_0_40px_rgba(124,58,237,0.6)] transition-all duration-300 active:scale-95 text-center flex items-center justify-center"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-accent-purple via-[#6D28D9] to-accent-blue opacity-95 group-hover:scale-105 transition-transform duration-300 pointer-events-none" />
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Code className="w-4 h-4" /> Explore Projects <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              {/* Secondary Contact CTA */}
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-bold text-slate-200 glass-panel border border-slate-700/80 hover:border-accent-blue hover:text-white transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 text-center"
              >
                <span>Get In Touch</span>
              </button>

              {/* Quick Copy Email Button */}
              <button
                onClick={handleCopyEmail}
                className="px-4 py-3.5 rounded-full text-xs font-mono font-medium text-slate-300 bg-slate-900/70 border border-slate-800 hover:border-slate-700 hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95 relative"
                title="Copy email to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-semibold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-accent-blue" />
                    <span className="hidden sm:inline">bounouayounes560@gmail.com</span>
                    <span className="sm:hidden">Copy Email</span>
                  </>
                )}
              </button>
            </motion.div>

          </div>

          {/* Right Column: Hero Portrait Showcase with 3D Cyber Badges */}
          <div className="lg:col-span-5 flex justify-center items-center relative py-6">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
              className="relative w-64 sm:w-80 md:w-96 flex flex-col items-center"
            >
              {/* Outer Cosmic Ambient Rings */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-accent-purple/30 via-accent-blue/30 to-emerald-400/20 blur-2xl animate-pulse pointer-events-none" />
              
              {/* Decorative Geometric Rotating Orbit Ring */}
              <div className="absolute -inset-3 rounded-full border border-dashed border-accent-purple/30 animate-[spin_20s_linear_infinite] pointer-events-none" />
              
              {/* Main Circular Portrait Wrapper */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-b from-white/30 via-accent-purple/50 to-slate-900 shadow-[0_0_50px_rgba(124,58,237,0.35)] group">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-950 border-2 border-accent-purple/40">
                  <Image
                    src="/profile.jpg"
                    alt="Younes Bounoua — Full Stack Architect"
                    fill
                    priority
                    className="object-cover object-top scale-105 group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle inner cyber gradient shade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Cyber Badge 1: Top Left */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="absolute -top-3 -left-3 sm:-left-6 glass-panel px-3.5 py-2 rounded-2xl border border-accent-purple/40 shadow-xl flex items-center gap-2 backdrop-blur-xl"
              >
                <div className="p-1.5 rounded-lg bg-accent-purple/20 text-accent-purple">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="text-left">
                  <div className="text-[9px] font-mono text-slate-400 tracking-wider uppercase">ROLE</div>
                  <div className="text-xs font-bold text-white font-mono">Full Stack Developer</div>
                </div>
              </motion.div>

              {/* Floating Cyber Badge 2: Bottom Right */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 1.0 }}
                className="absolute -bottom-3 -right-3 sm:-right-4 glass-panel px-3.5 py-2 rounded-2xl border border-emerald-500/40 shadow-xl flex items-center gap-2 backdrop-blur-xl"
              >
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <div className="text-left">
                  <div className="text-[9px] font-mono text-slate-400 tracking-wider uppercase">STATUS</div>
                  <div className="text-xs font-bold text-emerald-400 font-mono">Ready to Deploy</div>
                </div>
              </motion.div>

              {/* Floating Cyber Badge 3: Bottom Left */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.2 }}
                className="absolute bottom-6 -left-4 sm:-left-8 glass-panel px-3 py-1.5 rounded-xl border border-accent-blue/40 shadow-lg hidden sm:flex items-center gap-2 backdrop-blur-xl"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-accent-blue" />
                <span className="text-[10px] font-mono font-bold text-slate-200">Laravel & Next.js Pro</span>
              </motion.div>

            </motion.div>
          </div>

        </div>

        {/* Tech Marquee Ribbon */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-14 pt-8 border-t border-slate-900/80 max-w-7xl mx-auto overflow-hidden relative"
        >
          <span className="text-[10px] font-mono tracking-[0.25em] text-slate-500 uppercase block mb-4 text-center sm:text-left">
            FEATURED CORE CAPABILITIES
          </span>

          <div className="flex flex-wrap justify-center sm:justify-start gap-2 sm:gap-2.5">
            {TECH_BADGES.map((badge, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-slate-950/70 border border-slate-850 hover:border-accent-purple/50 text-[11px] font-mono text-slate-300 hover:text-white transition-all duration-300 cursor-default"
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
        transition={{ delay: 1.6, duration: 1 }}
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
        className="mt-12 flex flex-col items-center gap-1.5 cursor-pointer z-10 text-slate-500 hover:text-white focus:outline-none focus:text-white transition-colors"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">system.scroll</span>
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
