"use client";

import { useState, useRef, useMemo, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { ExternalLink, ShieldCheck, X, Cpu, ArrowUpRight, Sparkles, Code2 } from "lucide-react";
import { Github } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  category: "Full Stack" | "Next.js & React";
  categoryLabel: string;
  desc: string;
  techs: string[];
  features: readonly string[];
  github: string;
  link: string;
  accent: string;
  glowColor: string;
  image: string;
  badge: string;
  stats: readonly { label: string; value: string }[];
}

const PROJECTS_META = [
  {
    id: 1,
    category: "Full Stack" as const,
    techs: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "REST APIs"],
    github: "https://github.com/younes-coding",
    link: "https://affrah-dz.infinityfreeapp.com/",
    accent: "from-amber-500/20 via-yellow-600/10 to-transparent",
    glowColor: "rgba(245, 158, 11, 0.25)",
    image: "/projects/affrah_dz.jpg",
    badge: "PHP 8.2 • MySQL DB",
  },
  {
    id: 2,
    category: "Full Stack" as const,
    techs: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/younes-coding",
    link: "https://younes-sartorial.vercel.app/",
    accent: "from-accent-blue/20 via-accent-purple/10 to-transparent",
    glowColor: "rgba(56, 189, 248, 0.25)",
    image: "/projects/younes_sartorial.jpg",
    badge: "Next.js 15 • React 19",
  },
  {
    id: 3,
    category: "Full Stack" as const,
    techs: ["Laravel", "PHP 8.2", "React", "Inertia.js", "MySQL", "Railway"],
    github: "https://github.com/younes-coding",
    link: "https://boutique-production-63cc6554.up.railway.app/",
    accent: "from-blue-500/20 via-cyan-500/10 to-transparent",
    glowColor: "rgba(59, 130, 246, 0.28)",
    image: "/projects/boutique_ecommerce.jpg",
    badge: "Laravel • React (Inertia)",
  }
];

const CATEGORIES = ["All", "Full Stack", "Next.js & React"] as const;

// Interactive Cyber Project Card with Prominent Text Banner
function TiltCard({
  project,
  onOpenDetails,
}: {
  project: Project;
  onOpenDetails: () => void;
}) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-250, 250], [4, -4]);
  const rotateY = useTransform(x, [-250, 250], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.matchMedia("(pointer: coarse)").matches) return;
    const box = cardRef.current.getBoundingClientRect();
    const width = box.width;
    const height = box.height;
    const mouseX = e.clientX - box.left - width / 2;
    const mouseY = e.clientY - box.top - height / 2;

    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY }}
      tabIndex={0}
      role="button"
      aria-label={`${t.projects.viewArchitecture}: ${project.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpenDetails();
        }
      }}
      onClick={onOpenDetails}
      className="relative glass-panel rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-7 border border-slate-800 hover:border-slate-700 focus:outline-none focus:ring-2 focus:ring-accent-purple transition-all duration-300 w-full max-w-full min-w-0 h-full flex flex-col justify-between overflow-hidden shadow-2xl group cursor-pointer"
    >
      {/* Dynamic Background Hover Glow (Desktop only for mobile perf) */}
      <div
        className="hidden md:block absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-2xl pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 30%, ${project.glowColor}, transparent 70%)` }}
      />

      {/* Top Content Block */}
      <div className="flex flex-col flex-1 min-w-0">
        
        {/* Prominent Project Visual Showcase Banner */}
        <div className="w-full h-44 sm:h-52 rounded-2xl border border-slate-800/90 mb-4 sm:mb-5 relative overflow-hidden group-hover:border-accent-purple/50 transition-all flex flex-col justify-between shadow-inner shrink-0 bg-slate-950 group/image">
          
          {/* Project Screenshot */}
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {/* Vignette / Ambient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/40 pointer-events-none" />
          <div
            className="hidden md:block absolute -end-10 -bottom-10 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none"
            style={{ background: project.glowColor }}
          />

          {/* Top Bar inside Banner */}
          <div className="flex items-center justify-between relative z-10 p-2.5 sm:p-4 pointer-events-none gap-2">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-slate-950/85 border border-slate-800 text-[9px] sm:text-[10px] font-mono text-slate-300 shadow-md">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>{t.projects.liveBadge}</span>
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono text-slate-300 bg-slate-950/85 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-slate-800 shadow-md">
              {project.categoryLabel}
            </span>
          </div>

          {/* Bottom Bar: Tech Stack Route & Project ID */}
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-slate-300 border-t border-slate-800/80 bg-slate-950/90 px-3 sm:px-3.5 py-2 sm:py-2.5 relative z-10 pointer-events-none">
            <div className="flex items-center gap-1.5 min-w-0" dir="ltr">
              <Code2 className="w-3.5 h-3.5 text-accent-purple shrink-0" />
              <span className="font-semibold truncate text-slate-200">{project.badge}</span>
            </div>
            <span className="text-accent-blue font-bold text-[9px] sm:text-[10px] uppercase tracking-wider flex items-center gap-1 shrink-0">
              {t.projects.projectPrefix} 0{project.id}
              <Sparkles className="w-3 h-3 text-accent-purple" />
            </span>
          </div>
        </div>

        {/* Project Full Title */}
        <div className="min-h-[3rem] sm:min-h-[3.25rem] flex items-center mb-1 min-w-0 w-full">
          <h3 className="text-base sm:text-xl font-bold text-white group-hover:text-accent-blue transition-colors line-clamp-2 leading-snug break-words">
            {project.title}
          </h3>
        </div>

        {/* Subtitle */}
        <div className="min-h-[1.25rem] mb-2.5 sm:mb-3 flex items-center min-w-0 w-full">
          <span className="text-[11px] sm:text-xs font-mono text-accent-purple font-semibold line-clamp-2 leading-snug">
            {project.subtitle}
          </span>
        </div>

        {/* Description Preview */}
        <div className="min-h-[3.5rem] sm:min-h-[4.25rem] mb-4 flex items-start min-w-0 w-full">
          <p className="text-slate-350 text-xs sm:text-sm leading-relaxed line-clamp-3 font-normal break-words">
            {project.desc}
          </p>
        </div>

        {/* Tech Badges (Consistent height zone) */}
        <div className="min-h-[4rem] flex flex-wrap content-start gap-1.5 mb-2 min-w-0 w-full" dir="ltr">
          {project.techs.map((tech, idx) => (
            <span key={idx} className="px-2 sm:px-2.5 py-1 rounded-lg bg-slate-950/80 border border-slate-850 text-[10px] sm:text-[11px] font-mono text-slate-300">
              {tech}
            </span>
          ))}
        </div>

      </div>

      {/* Bottom Fixed Section */}
      <div className="pt-2 min-w-0 w-full">
        {/* Micro-Stats Display */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 py-3 border-t border-slate-900/80 mb-4">
          {project.stats.map((s, idx) => (
            <div key={idx} className="min-w-0">
              <span className="text-[9px] font-mono text-slate-500 block uppercase tracking-wider truncate">{s.label}</span>
              <span className="text-xs sm:text-sm font-bold text-white font-mono block truncate">{s.value}</span>
            </div>
          ))}
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between pt-1 gap-2.5">
          <button className="text-xs font-semibold uppercase tracking-wider text-accent-blue group-hover:text-white transition-colors flex items-center gap-1.5 font-mono">
            <Cpu className="w-3.5 h-3.5 shrink-0" /> {t.projects.viewArchitecture} <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <div className="flex gap-2">
            {project.link !== "#" && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-accent-blue text-accent-blue hover:text-white transition-all shadow-md flex items-center gap-1.5 text-xs font-mono font-medium"
                title={t.projects.visitWebsite}
              >
                <span>{t.projects.visitLive}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-accent-purple text-slate-300 hover:text-white transition-all shadow-md"
              title={t.projects.source}
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<typeof CATEGORIES[number]>("All");
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const projectsList = useMemo<Project[]>(() => {
    return PROJECTS_META.map((meta) => {
      const translated = t.projects.items.find((item) => item.id === meta.id) || t.projects.items[0];
      return {
        ...meta,
        title: translated.title,
        subtitle: translated.subtitle,
        categoryLabel: translated.categoryLabel,
        desc: translated.desc,
        features: translated.features,
        stats: translated.stats,
      };
    });
  }, [t]);

  const selectedProject = useMemo(
    () => projectsList.find((p) => p.id === selectedProjectId) ?? null,
    [projectsList, selectedProjectId]
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsList;
    if (selectedCategory === "Next.js & React") {
      return projectsList.filter((p) => 
        p.category === "Next.js & React" || 
        p.techs.some((tech) => tech.toLowerCase().includes("next") || tech.toLowerCase().includes("react"))
      );
    }
    return projectsList.filter((p) => p.category === selectedCategory);
  }, [selectedCategory, projectsList]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProjectId(null);
      }
    };

    if (selectedProjectId !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProjectId]);

  return (
    <section id="projects" className="py-16 sm:py-24 lg:py-28 px-4 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-8 sm:mb-12 text-center">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-blue uppercase mb-2">
            {t.projects.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
            {t.projects.headingPre} <span className="text-accent-purple">{t.projects.headingAccent}</span>
          </h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-accent-purple to-accent-blue mt-4" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all duration-300 border ${
                  isActive
                    ? "bg-accent-purple/20 border-accent-purple text-white shadow-[0_0_15px_rgba(124,58,237,0.3)] font-bold"
                    : "bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                {t.projects.categories[cat]}
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Cards Grid (Equal Heights & Perfectly Balanced Grid) */}
        <motion.div
          layout
          className={`grid grid-cols-1 gap-6 sm:gap-7 items-stretch perspective-1000 w-full ${
            filteredProjects.length === 1
              ? "max-w-lg mx-auto"
              : filteredProjects.length === 2
              ? "md:grid-cols-2 max-w-5xl mx-auto"
              : "md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="h-full min-w-0 w-full"
              >
                <TiltCard
                  project={project}
                  onOpenDetails={() => setSelectedProjectId(project.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* High-End Specifications Modal Overlay */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl overflow-y-auto"
              onClick={() => setSelectedProjectId(null)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 16 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-2xl glass-panel rounded-2xl sm:rounded-3xl border border-slate-750 p-4 sm:p-7 md:p-8 space-y-5 sm:space-y-6 relative overflow-hidden shadow-2xl my-4 sm:my-8 max-h-[90svh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Accent glow corner */}
                <div
                  className="hidden sm:block absolute top-0 end-0 w-48 h-48 opacity-25 blur-3xl pointer-events-none rounded-full"
                  style={{ background: selectedProject.glowColor }}
                />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedProjectId(null)}
                  className="absolute top-4 end-4 sm:top-5 sm:end-5 p-2 rounded-full border border-slate-750 hover:border-accent-purple hover:text-white text-slate-400 transition-all bg-slate-900/80 z-20"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Modal Header */}
                <div className="pe-10">
                  <span className="text-[10px] font-mono text-accent-blue tracking-widest uppercase block mb-1 font-semibold">
                    {t.projects.projectPrefix} 0{selectedProject.id} // {selectedProject.categoryLabel}
                  </span>
                  <h3 className="text-xl sm:text-3xl font-extrabold text-white leading-snug">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs font-mono text-accent-purple mt-1 font-semibold">
                    {selectedProject.subtitle}
                  </p>
                </div>

                {/* Prominent Project Image Preview inside Modal */}
                <div className="relative w-full h-44 sm:h-64 rounded-2xl overflow-hidden border border-slate-800 shadow-xl group bg-slate-950">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 672px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/30 pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10">
                    <div className="px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-slate-800 text-[11px] font-mono text-slate-300 flex items-center gap-2 shadow-md">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{t.projects.modalLiveExhibit}</span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-slate-800 text-[11px] font-mono text-accent-blue font-bold shadow-md">
                      {t.projects.projectPrefix} 0{selectedProject.id}
                    </span>
                  </div>
                </div>

                {/* Detailed Narrative */}
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-semibold">
                    {t.projects.modalSummaryTitle}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                    {selectedProject.desc}
                  </p>
                </div>

                {/* Core Architecture Features */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-semibold">
                    {t.projects.modalCapabilitiesTitle}
                  </span>
                  <ul className="space-y-2.5">
                    {selectedProject.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <ShieldCheck className="w-4 h-4 text-accent-blue shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer specs details & Buttons */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-5 border-t border-slate-850 gap-4">
                  <div className="flex flex-wrap gap-1.5" dir="ltr">
                    {selectedProject.techs.map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-850 text-[10px] font-mono text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 w-full sm:w-auto">
                    {selectedProject.link !== "#" && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-xs font-bold text-white flex items-center justify-center gap-2 hover:brightness-110 shadow-lg transition-all"
                      >
                        <ExternalLink className="w-4 h-4" /> {t.projects.visitWebsite}
                      </a>
                    )}
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-750 text-xs font-semibold text-white flex items-center justify-center gap-2 hover:border-accent-purple transition-all"
                    >
                      <Github className="w-4 h-4" /> {t.projects.source}
                    </a>
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
