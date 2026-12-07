"use client";

import { motion } from "framer-motion";
import { Cpu, Server, Wrench, Layers, Terminal, Sparkles } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "Frontend & UI Architecture",
    icon: <Cpu className="w-5 h-5 text-accent-blue" />,
    desc: "Interactive reactive components, high-performance rendering, and motion dynamics.",
    skills: [
      { name: "React 19 / JSX", level: "96%", desc: "Custom hooks, state patterns, concurrent mode" },
      { name: "Next.js 15 (App Router)", level: "94%", desc: "SSR, SSG, Server Actions & optimizations" },
      { name: "TypeScript", level: "92%", desc: "Strict type safety, generics, interfaces" },
      { name: "Tailwind CSS", level: "98%", desc: "Modern design tokens, arbitrary values, responsive" },
      { name: "Framer Motion & Animations", level: "93%", desc: "Dynamic transitions, gesture physics, micro-interactions" },
      { name: "HTML5 & Modern CSS3", level: "98%", desc: "Semantic markup, CSS grid, glassmorphism" }
    ]
  },
  {
    title: "Backend & Data Systems",
    icon: <Server className="w-5 h-5 text-accent-purple" />,
    desc: "Robust API routing, data modeling, authentication pipelines, and fast queries.",
    skills: [
      { name: "Laravel 11 & PHP 8.3", level: "95%", desc: "Eloquent ORM, Middleware, Service Providers" },
      { name: "Node.js & Express", level: "90%", desc: "Custom REST endpoints, asynchronous pipelines" },
      { name: "MySQL & PostgreSQL", level: "92%", desc: "Indexing, relational normalization, migrations" },
      { name: "RESTful API Engineering", level: "96%", desc: "JWT auth, rate limiting, structured responses" },
      { name: "MVC & Clean Architecture", level: "94%", desc: "Modular design, separation of concerns" }
    ]
  },
  {
    title: "Tools, DevOps & Performance",
    icon: <Wrench className="w-5 h-5 text-[#EC4899]" />,
    desc: "Version control, asset pipelines, testing environments, and design systems.",
    skills: [
      { name: "Git & GitHub Workflow", level: "94%", desc: "Branching strategies, PR reviews, CI/CD" },
      { name: "Figma UI/UX Prototyping", level: "88%", desc: "Design tokens, auto-layout, wireframing" },
      { name: "VS Code / Dev Ecosystem", level: "96%", desc: "Extensions, linting, debugging suites" },
      { name: "Performance Audits & SEO", level: "92%", desc: "Lighthouse 100s, Core Web Vitals, metadata" },
      { name: "Postman & API Testing", level: "90%", desc: "Collection scripts, contract verification" }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 lg:py-28 px-4 relative scroll-mt-24">
      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-10 sm:mb-16 text-center">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-blue uppercase mb-2">
            02 // MATRIX
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
            TECHNICAL <span className="text-accent-purple">MASTERY</span>
          </h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-accent-purple to-accent-blue mt-4" />
        </div>

        {/* Modular Category Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7 lg:gap-8 items-stretch">
          {SKILL_CATEGORIES.map((category, catIdx) => (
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
                  <div className="p-2.5 rounded-2xl bg-slate-950/90 border border-slate-800 shadow-md">
                    {category.icon}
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
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-200 font-medium group-hover/skill:text-accent-blue transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-slate-400 font-semibold group-hover/skill:text-white transition-colors">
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
                COMPLETE PRODUCTION TOOLKIT
              </span>
            </div>
            <span className="text-[10px] font-mono text-accent-purple bg-accent-purple/10 px-2.5 py-0.5 rounded-full border border-accent-purple/20 w-fit">
              MODULAR ARCHITECTURE
            </span>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-2.5">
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
