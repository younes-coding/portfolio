"use client";

import { motion } from "framer-motion";
import { Code2, Layout, Database, BarChart3, Settings2, Smartphone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const SERVICES_META = [
  { icon: <Code2 key="code2" className="w-5 h-5 text-accent-blue" />, accent: "from-accent-blue to-cyan-500" },
  { icon: <Layout key="layout" className="w-5 h-5 text-accent-purple" />, accent: "from-accent-purple to-purple-600" },
  { icon: <Database key="db" className="w-5 h-5 text-[#EC4899]" />, accent: "from-[#EC4899] to-pink-600" },
  { icon: <BarChart3 key="bar" className="w-5 h-5 text-accent-blue" />, accent: "from-accent-blue to-indigo-500" },
  { icon: <Settings2 key="set" className="w-5 h-5 text-accent-purple" />, accent: "from-accent-purple to-pink-500" },
  { icon: <Smartphone key="phone" className="w-5 h-5 text-[#EC4899]" />, accent: "from-pink-500 to-amber-500" },
];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-16 sm:py-24 lg:py-28 px-4 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-10 sm:mb-16 text-center">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-blue uppercase mb-2">
            {t.services.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
            {t.services.headingPre} <span className="text-accent-purple">{t.services.headingAccent}</span>
          </h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-accent-purple to-accent-blue mt-4" />
        </div>

        {/* Bento-style Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 items-stretch">
          {t.services.items.map((service, idx) => {
            const meta = SERVICES_META[idx] || SERVICES_META[0];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-panel p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-800 hover:border-slate-700/80 hover:shadow-[0_0_30px_rgba(124,58,237,0.12)] transition-all duration-300 relative group flex flex-col justify-between overflow-hidden shadow-xl"
              >
                {/* Dynamic Top Hover Accent */}
                <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${meta.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div>
                  {/* Icon Frame */}
                  <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-850 w-fit mb-6 group-hover:scale-110 group-hover:border-accent-purple/40 transition-all duration-300 shadow-md">
                    {meta.icon}
                  </div>

                  {/* Service Title */}
                  <h3 className="text-lg font-bold text-white mb-2.5 tracking-wide font-mono uppercase group-hover:text-accent-blue transition-colors">
                    {service.title}
                  </h3>

                  {/* Service Description */}
                  <p className="text-slate-350 text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    {service.desc}
                  </p>
                </div>

                {/* Deliverables list */}
                <div className="space-y-2 pt-5 border-t border-slate-900/80">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-semibold mb-2">
                    {t.services.deliverablesLabel}
                  </span>
                  <div className="space-y-1.5">
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs font-mono text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent-purple shrink-0" />
                        <span>{item}</span>
                      </div>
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
