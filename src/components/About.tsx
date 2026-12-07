"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { User, Shield, Zap, Target, FileText, CheckCircle2, Globe, Sparkles, Award } from "lucide-react";

const VALUE_CARDS = [
  {
    icon: <Zap className="w-5 h-5 text-accent-blue" />,
    title: "High Performance First",
    desc: "Speed-oriented optimization, lightweight assets, server-side caching layers, and minimal bundle overhead for sub-second page loads."
  },
  {
    icon: <Shield className="w-5 h-5 text-accent-purple" />,
    title: "Enterprise Backend Security",
    desc: "Bulletproof server-side architectures built on Laravel MVC, structured SQL schemas, sanitized endpoints, and strict authorization gates."
  },
  {
    icon: <Target className="w-5 h-5 text-[#EC4899]" />,
    title: "State-of-the-Art UX & Interfaces",
    desc: "Fluid, responsive frontend experiences featuring interactive modern web components and micro-animations that captivate users."
  }
];

const SPEC_DETAILS = [
  { label: "DEVELOPER IDENTITY", val: "Younes Bounoua" },
  { label: "PRIMARY FOCUS", val: "Full Stack Web & Cloud Systems" },
  { label: "CORE STACK", val: "Laravel, React, Next.js, Node.js, MySQL" },
  { label: "LOCATION", val: "Available Worldwide (Remote)" },
  { label: "WORK STATUS", val: "Open for Elite Contracts & Teams" },
  { label: "LANGUAGES", val: "Arabic, English, French" }
];

export default function About() {
  const scrollToContact = () => {
    const contactSec = document.getElementById("contact");
    if (contactSec) {
      const rect = contactSec.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const targetTop = rect.top + scrollTop - 80;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth"
      });
    }
  };

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 px-4 relative scroll-mt-24">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-10 sm:mb-16 text-center">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-blue uppercase mb-2">
            01 // BRIEFING
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
            ABOUT THE <span className="text-accent-purple">ARCHITECT</span>
          </h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-accent-purple to-accent-blue mt-4" />
        </div>

        {/* Narrative & Developer Specs Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* Detailed Narrative & Biography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 min-w-0 glass-panel p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-slate-800/80 flex flex-col justify-between space-y-6"
          >
            <div>
              <div className="flex items-center gap-2 text-accent-blue font-mono text-xs uppercase tracking-wider mb-4">
                <User className="w-4 h-4" /> Professional Profile Overview
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight leading-snug mb-4">
                Passionate about turning complex system requirements into elegant, high-impact digital experiences.
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-4 font-normal">
                I am a passionate <strong className="text-white">Full Stack Developer & System Architect</strong> focused on engineering modern web applications with rock-solid, secure backend systems and highly interactive frontend experiences.
              </p>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
                From developing full-featured administrative portals in <strong className="text-white">Laravel</strong> and custom REST API pipelines in <strong className="text-white">Node.js/Express</strong>, to crafting fluid interactive web applications in <strong className="text-white">Next.js & React</strong>, my standard is to write production-ready, clean, and highly scalable code.
              </p>
            </div>

            {/* Quote block */}
            <div className="border-l-2 border-accent-purple bg-slate-950/40 p-4 rounded-r-xl italic text-slate-300 text-xs sm:text-sm">
              "We don't just build sites; we craft highly interactive digital gateways that combine bulletproof security with fluid, premium aesthetics."
            </div>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={scrollToContact}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white font-mono text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-lg active:scale-95 text-center"
              >
                Hire / Collaborate
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToContact();
                }}
                className="px-5 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white font-mono text-xs font-medium uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-accent-blue" /> Request Full Resume
              </a>
            </div>
          </motion.div>

          {/* System Profile Specs Card & Key Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 min-w-0 flex flex-col gap-6"
          >
            {/* Quick Specs Bento with Profile Avatar */}
            <div className="glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800 space-y-5">
              {/* Profile Card Header */}
              <div className="flex items-center gap-3.5 sm:gap-4 pb-4 border-b border-slate-850">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-accent-purple/60 shadow-[0_0_20px_rgba(124,58,237,0.3)] shrink-0 group">
                  <Image
                    src="/profile.jpg"
                    alt="Younes Bounoua"
                    fill
                    sizes="80px"
                    className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-accent-purple text-[10px] font-mono tracking-widest uppercase font-bold">
                    <Sparkles className="w-3.5 h-3.5" /> VERIFIED ARCHITECT
                  </div>
                  <h4 className="text-white font-bold text-lg truncate">Younes Bounoua</h4>
                  <p className="text-slate-400 text-xs font-mono truncate">Full Stack Developer & Architect</p>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Available for Contracts
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                <span className="text-[10px] font-mono tracking-[0.2em] text-accent-purple uppercase font-bold flex items-center gap-1.5">
                  SYSTEM SPECIFICATIONS
                </span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  ONLINE
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {SPEC_DETAILS.map((spec, sIdx) => (
                  <div key={sIdx} className="flex flex-col sm:flex-row sm:justify-between py-1 border-b border-slate-900/60 last:border-0 gap-0.5 sm:gap-3">
                    <span className="text-[10px] text-slate-500 uppercase shrink-0">{spec.label}</span>
                    <span className="text-slate-200 font-semibold text-[11px] text-left sm:text-right break-words">{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Gauges */}
            <div className="glass-panel-glow p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800 space-y-4">
              <span className="text-[10px] font-mono tracking-[0.2em] text-accent-blue block uppercase font-bold">
                ENGINE QUALITY BENCHMARKS
              </span>

              {/* Stat 1 */}
              <div>
                <div className="flex justify-between gap-2 text-[11px] sm:text-xs font-mono mb-1.5">
                  <span className="text-slate-400">FRONTEND INTERACTION SPEED</span>
                  <span className="text-accent-blue font-bold shrink-0">99.8%</span>
                </div>
                <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden p-[1px] border border-slate-900">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "99.8%" }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="h-full bg-accent-blue rounded-full"
                  />
                </div>
              </div>

              {/* Stat 2 */}
              <div>
                <div className="flex justify-between gap-2 text-[11px] sm:text-xs font-mono mb-1.5">
                  <span className="text-slate-400">BACKEND LATENCY & DATA PIPELINES</span>
                  <span className="text-accent-purple font-bold shrink-0">95.4%</span>
                </div>
                <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden p-[1px] border border-slate-900">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "95.4%" }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
                    className="h-full bg-accent-purple rounded-full"
                  />
                </div>
              </div>

              {/* Stat 3 */}
              <div>
                <div className="flex justify-between gap-2 text-[11px] sm:text-xs font-mono mb-1.5">
                  <span className="text-slate-400">CROSS-DEVICE RESPONSIVENESS</span>
                  <span className="text-[#EC4899] font-bold shrink-0">100%</span>
                </div>
                <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden p-[1px] border border-slate-900">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
                    className="h-full bg-[#EC4899] rounded-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Pillars / Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-12">
          {VALUE_CARDS.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800 hover:border-accent-purple/40 transition-all duration-300"
            >
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-900 w-fit mb-4">
                {card.icon}
              </div>
              <h4 className="text-sm font-bold text-white font-mono uppercase tracking-wider mb-2">
                {card.title}
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed font-normal">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
