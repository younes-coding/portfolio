"use client";

import React from "react";
import { Terminal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const footerLinks = t.nav.items.slice(1);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.getElementById(href.replace("#", ""));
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

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6 relative z-10 font-mono text-xs text-slate-400 text-center md:text-start">
        
        {/* Left / Start column */}
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-accent-purple/10 border border-accent-purple/30 text-accent-blue shrink-0">
            <Terminal className="w-3.5 h-3.5" />
          </div>
          <div>
            © {currentYear} <span className="text-white font-bold tracking-wide">{t.footer.name}</span>. {t.footer.rights}
          </div>
        </div>

        {/* Center navigation shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400">
          {footerLinks.map((item, idx) => (
            <React.Fragment key={item.href}>
              {idx > 0 && <span>•</span>}
              <a
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className="hover:text-white transition-colors"
              >
                {item.name}
              </a>
            </React.Fragment>
          ))}
        </div>

        {/* Right / End column */}
        <div className="flex items-center gap-2 text-[11px]">
          <span className="text-slate-500">{t.footer.engineeredWith}</span>
          <span className="text-accent-blue font-semibold" dir="ltr">NEXT.JS 15</span>
          <span>•</span>
          <span className="text-accent-purple font-semibold" dir="ltr">TYPESCRIPT</span>
        </div>

      </div>
    </footer>
  );
}
