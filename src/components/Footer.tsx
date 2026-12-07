"use client";

import { motion } from "framer-motion";
import { Terminal, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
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

  return (
    <footer className="py-10 sm:py-12 px-4 border-t border-slate-900 relative overflow-hidden bg-slate-950/40">
      {/* Background neon soft blur glow */}
      <div className="hidden sm:block absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-20 bg-accent-purple/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 relative z-10 font-mono text-xs text-slate-400 text-center md:text-left">
        
        {/* Left column */}
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent-purple/10 border border-accent-purple/30 text-accent-blue">
            <Terminal className="w-3.5 h-3.5" />
          </div>
          <div>
            © {currentYear} <span className="text-white font-bold tracking-wide">YOUNES BOUNOUA</span>. All rights reserved.
          </div>
        </div>

        {/* Center navigation shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400">
          <a href="#about" onClick={(e) => handleScrollTo(e, "about")} className="hover:text-white transition-colors">About</a>
          <span>•</span>
          <a href="#skills" onClick={(e) => handleScrollTo(e, "skills")} className="hover:text-white transition-colors">Skills</a>
          <span>•</span>
          <a href="#projects" onClick={(e) => handleScrollTo(e, "projects")} className="hover:text-white transition-colors">Projects</a>
          <span>•</span>
          <a href="#experience" onClick={(e) => handleScrollTo(e, "experience")} className="hover:text-white transition-colors">Experience</a>
          <span>•</span>
          <a href="#services" onClick={(e) => handleScrollTo(e, "services")} className="hover:text-white transition-colors">Services</a>
          <span>•</span>
          <a href="#contact" onClick={(e) => handleScrollTo(e, "contact")} className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Right column */}
        <div className="flex items-center gap-2 text-[11px]">
          <span className="text-slate-500">ENGINEERED WITH</span>
          <span className="text-accent-blue font-semibold">NEXT.JS 15</span>
          <span>•</span>
          <span className="text-accent-purple font-semibold">TYPESCRIPT</span>
        </div>

      </div>
    </footer>
  );
}
