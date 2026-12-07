"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, Code2, CheckCircle2, ShieldCheck, Globe, Cpu, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const TIMELINE_META = [
  {
    icon: <Code2 key="code" className="w-4 h-4 text-accent-blue" />,
    tags: ["PHP", "Laravel", "Node.js", "Express.js", "React.js", "MySQL", "Tailwind CSS"],
  },
  {
    icon: <Briefcase key="brief" className="w-4 h-4 text-accent-purple" />,
    tags: ["Laravel E-Commerce", "School Portal", "Affrah DZ Rentals", "CRUD Architecture", "Multi-Role RBAC"],
  },
  {
    icon: <ShieldCheck key="shield" className="w-4 h-4 text-[#EC4899]" />,
    tags: ["MySQL Design", "Foreign Keys", "Middleware", "RBAC Auth", "SQL Optimization", "Security Audits"],
  },
  {
    icon: <Globe key="globe" className="w-4 h-4 text-emerald-400" />,
    tags: ["Git & GitHub", "Railway", "Vercel", "InfinityFree", "Server MySQL", "Vite Tooling"],
  },
  {
    icon: <Award key="award" className="w-4 h-4 text-accent-blue" />,
    tags: ["Next.js", "React 19", "Laravel 11", "Flutter Basics", "RESTful APIs", "Framer Motion"],
  },
];

export default function Timeline() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-10 sm:mb-16 text-center">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-blue uppercase mb-2 font-semibold">
            {t.timeline.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
            {t.timeline.headingPre} <span className="text-accent-purple">{t.timeline.headingAccent}</span>
          </h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-accent-purple to-accent-blue mt-4" />
        </div>

        {/* Software Development Lifecycle (SDLC) Pipeline Overview Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mb-10 sm:mb-16 glass-panel p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-slate-800 relative overflow-hidden shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 sm:pb-5 border-b border-slate-850 gap-2 mb-5 sm:mb-6">
            <div>
              <span className="text-[10px] font-mono text-accent-purple tracking-widest uppercase font-bold flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-accent-purple shrink-0" /> {t.timeline.sdlcEyebrow}
              </span>
              <h3 className="text-base sm:text-xl font-bold text-white font-mono mt-0.5">
                {t.timeline.sdlcTitle}
              </h3>
            </div>
            <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold self-start sm:self-auto shrink-0">
              {t.timeline.sdlcBadge}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
            {t.timeline.sdlcStages.map((stage, idx) => (
              <div
                key={idx}
                className="p-3 sm:p-3.5 rounded-2xl bg-slate-950/80 border border-slate-850 flex flex-col justify-between group hover:border-accent-purple/50 transition-all shadow-md"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold text-accent-purple bg-accent-purple/10 px-2 py-0.5 rounded">
                    {stage.step}
                  </span>
                  {idx < t.timeline.sdlcStages.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-slate-600 hidden lg:block rtl:rotate-180" />
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-mono leading-tight group-hover:text-accent-blue transition-colors">
                    {stage.name}
                  </h4>
                  <p className="text-[10px] font-mono text-slate-400 mt-1">
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Detailed Experience Timeline Track */}
        <div className="relative border-s border-slate-800/80 ms-3 sm:ms-4 md:ms-40 ps-6 sm:ps-8 md:ps-12 space-y-8 sm:space-y-12">
          {/* Vertical glowing spine */}
          <div className="absolute top-0 bottom-0 start-[-1px] w-[2px] bg-gradient-to-b from-accent-purple via-accent-blue to-transparent shadow-[0_0_12px_rgba(124,58,237,0.35)] pointer-events-none" />

          {t.timeline.events.map((event, idx) => {
            const meta = TIMELINE_META[idx] || TIMELINE_META[0];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="relative group"
              >
                {/* Desktop Side Identifier */}
                <div className="hidden md:block absolute end-full me-12 top-1 text-end w-32">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-semibold">
                    {t.timeline.domainLabel}
                  </span>
                  <span className="text-sm font-bold text-accent-blue font-mono block leading-snug">
                    {event.year}
                  </span>
                  <span className="text-[9px] font-mono text-accent-purple bg-accent-purple/10 px-2 py-0.5 rounded border border-accent-purple/20 mt-1 inline-block">
                    {event.status}
                  </span>
                </div>

                {/* Central Timeline Node Dot */}
                <div className="absolute -start-[36px] sm:-start-[44px] md:-start-[60px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:border-accent-purple transition-colors shadow-[0_0_10px_rgba(0,0,0,0.9)] z-10">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-900 flex items-center justify-center group-hover:bg-accent-purple transition-all duration-300">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity w-1 h-1 rounded-full bg-white" />
                  </div>
                </div>

                {/* Glass Event Content Card */}
                <div className="glass-panel p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-slate-800 group-hover:border-slate-750 transition-all duration-300 relative shadow-2xl space-y-4">
                  
                  {/* Mobile Badge Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 md:hidden mb-2">
                    <span className="text-[10px] font-mono font-bold text-accent-blue bg-accent-blue/10 border border-accent-blue/20 px-2.5 py-0.5 rounded">
                      {event.year}
                    </span>
                    <span className="text-[9px] font-mono text-accent-purple bg-accent-purple/10 px-2 py-0.5 rounded border border-accent-purple/20">
                      {event.status}
                    </span>
                  </div>

                  {/* Card Title & Icon Header */}
                  <div className="flex items-start sm:items-center gap-3 sm:gap-3.5 pb-3 border-b border-slate-850">
                    <div className="p-2.5 sm:p-3 rounded-2xl bg-slate-950 border border-slate-900 text-slate-300 group-hover:text-accent-blue group-hover:border-accent-purple/40 transition-all shadow-md shrink-0">
                      {meta.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-xl font-bold text-white group-hover:text-accent-blue transition-colors leading-snug">
                        {event.role}
                      </h3>
                      <h4 className="text-[11px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider mt-0.5 font-medium break-words">
                        {event.scope}
                      </h4>
                    </div>
                  </div>

                  {/* Narrative Description */}
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
                    {event.desc}
                  </p>

                  {/* Key Deliverables & Achievements */}
                  <div className="space-y-2.5 pt-1">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-semibold">
                      {t.timeline.deliverablesHeading}
                    </span>
                    {event.achievements.map((ach, aIdx) => (
                      <div key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-350">
                        <CheckCircle2 className="w-4 h-4 text-accent-blue shrink-0 mt-0.5" />
                        <span className="leading-snug">{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-900/80" dir="ltr">
                    {meta.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-850 text-[10px] font-mono text-slate-300 group-hover:border-accent-purple/30 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
