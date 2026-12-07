"use client";

import { motion } from "framer-motion";
import { Cpu, Server, Wrench, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORY_ICONS = [
  <Cpu key="cpu" className="w-5 h-5 text-accent-blue" />,
  <Server key="server" className="w-5 h-5 text-accent-purple" />,
  <Wrench key="wrench" className="w-5 h-5 text-[#EC4899]" />,
];

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-28 px-4 relative scroll-mt-24">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-10 sm:mb-16 text-center">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-blue uppercase mb-2">
            {t.skills.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
            {t.skills.headingPre} <span className="text-accent-purple">{t.skills.headingAccent}</span>
          </h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-accent-purple to-accent-blue mt-4" />
        </div>

        {/* Modular Category Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7 lg:gap-8 items-stretch">
          {t.skills.categories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: catIdx * 0.06 }}
              className="glass-panel p-4 sm:p-6 md:p-7 rounded-2xl sm:rounded-3xl border border-slate-800 hover:border-accent-purple/40 transition-all duration-300 relative group flex flex-col justify-between shadow-2xl"
            >
              {/* Outer floating shadow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/5 to-accent-blue/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div>
                {/* Title Header */}
                <div className="flex items-center gap-3 mb-3 pb-4 border-b border-slate-850">
                  <div className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800 shadow-md shrink-0">
                    {CATEGORY_ICONS[catIdx]}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="text-slate-400 text-xs leading-relaxed mb-6 font-normal">
                  {category.desc}
                </p>

                {/* Skill Nodes list */}
                <div className="space-y-4 relative z-10">
                  {category.skills.map((skill, skillIdx) => (
                    <div key={skillIdx} className="space-y-1 group/skill">
                      <div className="flex justify-between gap-2 text-xs font-mono">
                        <span dir="ltr" className="text-slate-200 font-medium group-hover/skill:text-accent-blue transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-slate-400 font-semibold group-hover/skill:text-white transition-colors shrink-0">
                          {skill.level}
                        </span>
                      </div>

                      {/* Progressive Bar */}
                      <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden p-[1px] border border-slate-900">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-accent-purple to-accent-blue group-hover/skill:brightness-110 transition-all"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ecosystem Integrations Cloud */}
        <div className="mt-8 sm:mt-12 glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 border border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 border-b border-slate-850 pb-3">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-accent-blue shrink-0" />
              <span className="text-xs font-mono tracking-widest text-slate-300 uppercase font-semibold">
                {t.skills.toolkitTitle}
              </span>
            </div>
            <span className="text-[10px] font-mono text-accent-purple bg-accent-purple/10 px-2.5 py-0.5 rounded-full border border-accent-purple/20 w-fit">
              {t.skills.toolkitBadge}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5" dir="ltr">
            {[
              "Laravel", "PHP 8", "Next.js 15", "React 19", "TypeScript", "Node.js", "Express.js", 
              "MySQL", "PostgreSQL", "Tailwind CSS", "REST APIs", "JWT Auth", 
              "Framer Motion", "Git", "GitHub", "Figma", "Vite", "ESLint", "Postman", "Responsive Design"
            ].map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-accent-purple hover:-translate-y-0.5 text-[11px] sm:text-xs font-mono text-slate-300 hover:text-white transition-all cursor-default"
              >
                #{tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
