"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { User, Shield, Zap, Target, FileText, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const VALUE_ICONS = [
  <Zap key="zap" className="w-5 h-5 text-accent-blue" />,
  <Shield key="shield" className="w-5 h-5 text-accent-purple" />,
  <Target key="target" className="w-5 h-5 text-[#EC4899]" />,
];

const BENCHMARK_STYLES = [
  { width: "99.8%", textClass: "text-accent-blue", barClass: "bg-accent-blue", delay: 0 },
  { width: "95.4%", textClass: "text-accent-purple", barClass: "bg-accent-purple", delay: 0.05 },
  { width: "100%", textClass: "text-[#EC4899]", barClass: "bg-[#EC4899]", delay: 0.1 },
];

export default function About() {
  const { t } = useLanguage();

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
            {t.about.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
            {t.about.headingPre} <span className="text-accent-purple">{t.about.headingAccent}</span>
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
                <User className="w-4 h-4 shrink-0" /> {t.about.overviewLabel}
              </div>
              <h3 className="text-2xl font-bold text-white tracking-tight leading-snug mb-4">
                {t.about.headline}
              </h3>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-4 font-normal">
                {t.about.p1Start} <strong className="text-white">{t.about.p1Bold}</strong> {t.about.p1End}
              </p>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
                {t.about.p2Start} <strong className="text-white" dir="ltr">Laravel</strong> {t.about.p2Mid1} <strong className="text-white" dir="ltr">Node.js/Express</strong>, {t.about.p2Mid2} <strong className="text-white" dir="ltr">Next.js &amp; React</strong>, {t.about.p2End}
              </p>
            </div>

            {/* Quote block */}
            <div className="border-s-2 border-accent-purple bg-slate-950/40 p-4 rounded-e-xl italic text-slate-300 text-xs sm:text-sm">
              {t.about.quote}
            </div>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={scrollToContact}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white font-mono text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-lg active:scale-95 text-center"
              >
                {t.about.hireBtn}
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToContact();
                }}
                className="px-5 py-3 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white font-mono text-xs font-medium uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-accent-blue shrink-0" /> {t.about.resumeBtn}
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
                    alt={t.about.profileName}
                    fill
                    sizes="80px"
                    className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-accent-purple text-[10px] font-mono tracking-widest uppercase font-bold">
                    <Sparkles className="w-3.5 h-3.5 shrink-0" /> {t.about.verifiedLabel}
                  </div>
                  <h4 className="text-white font-bold text-lg truncate">{t.about.profileName}</h4>
                  <p className="text-slate-400 text-xs font-mono truncate">{t.about.profileRole}</p>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {t.about.profileStatus}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-b border-slate-850 pb-2">
                <span className="text-[10px] font-mono tracking-[0.2em] text-accent-purple uppercase font-bold flex items-center gap-1.5">
                  {t.about.specsTitle}
                </span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {t.about.onlineBadge}
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {t.about.specs.map((spec, sIdx) => (
                  <div key={sIdx} className="flex flex-col sm:flex-row sm:justify-between py-1 border-b border-slate-900/60 last:border-0 gap-0.5 sm:gap-3">
                    <span className="text-[10px] text-slate-500 uppercase shrink-0">{spec.label}</span>
                    <span className="text-slate-200 font-semibold text-[11px] text-start sm:text-end break-words">{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Gauges */}
            <div className="glass-panel-glow p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-800 space-y-4">
              <span className="text-[10px] font-mono tracking-[0.2em] text-accent-blue block uppercase font-bold">
                {t.about.benchmarksTitle}
              </span>

              {t.about.benchmarks.map((bench, bIdx) => {
                const style = BENCHMARK_STYLES[bIdx] || BENCHMARK_STYLES[0];
                return (
                  <div key={bIdx}>
                    <div className="flex justify-between gap-2 text-[11px] sm:text-xs font-mono mb-1.5">
                      <span className="text-slate-400">{bench.label}</span>
                      <span className={`${style.textClass} font-bold shrink-0`}>{bench.val}</span>
                    </div>
                    <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden p-[1px] border border-slate-900">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: style.width }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.9, ease: "easeOut", delay: style.delay }}
                        className={`h-full ${style.barClass} rounded-full`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* Pillars / Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-8 sm:mt-12">
          {t.about.values.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800 hover:border-accent-purple/40 transition-all duration-300"
            >
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-900 w-fit mb-4">
                {VALUE_ICONS[idx]}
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
