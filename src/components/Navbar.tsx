
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Terminal } from "lucide-react";

const NAV_ITEMS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const item = NAV_ITEMS[i];
        const sec = document.getElementById(item.href.replace("#", ""));
        if (sec) {
          const rect = sec.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (top <= scrollPosition) {
            setActiveSection(item.name);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, name: string) => {
    e.preventDefault();
    setActiveSection(name);
    setMobileMenuOpen(false);

    if (href === "#home") {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
      return;
    }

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
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className={`fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 w-[94%] sm:w-[92%] max-w-6xl rounded-full z-50 transition-all duration-300 ${
          isScrolled ? "glass-nav bg-[#050816]/90 backdrop-blur-xl border border-white/10 shadow-2xl py-2.5 px-4 sm:py-3 sm:px-6" : "bg-[#050816]/55 backdrop-blur-md border border-white/5 py-2.5 px-4 sm:py-4 sm:px-5"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo with Avatar */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home", "Home")}
            className="flex items-center gap-2.5 group font-mono text-sm tracking-wider font-bold text-white"
          >
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-accent-purple/60 shadow-[0_0_12px_rgba(124,58,237,0.35)] group-hover:border-accent-blue transition-colors">
              <Image
                src="/profile.jpg"
                alt="Younes Bounoua"
                fill
                className="object-cover object-top"
              />
            </div>
            <span className="group-hover:text-accent-blue transition-colors">
              YOUNES<span className="text-accent-purple">.DEV</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.name;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.name)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase transition-all duration-300 ${
                    isActive ? "text-accent-blue" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-accent-purple/10 border border-accent-purple/30 rounded-full shadow-[0_0_8px_rgba(124,58,237,0.2)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Contact Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact", "Contact")}
              className="relative px-5 py-2 rounded-full overflow-hidden text-xs font-semibold tracking-wider text-white uppercase group border border-accent-blue/30 hover:border-accent-purple transition-all duration-300"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-accent-purple to-accent-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              <span className="relative z-10">Get In Touch</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full border border-slate-700 hover:border-accent-blue text-slate-300 hover:text-white transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu & Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="fixed top-[72px] left-[3%] right-[3%] z-50 glass-panel rounded-2xl p-5 md:hidden border border-slate-750 shadow-2xl max-h-[80vh] overflow-y-auto"
            >
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.name;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href, item.name)}
                    className={`py-2 text-center text-sm font-semibold tracking-widest uppercase border-b border-slate-900 last:border-0 ${
                      isActive ? "text-accent-blue text-glow-blue" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact", "Contact")}
                className="mt-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-center text-xs font-bold tracking-widest uppercase hover:brightness-110 transition-all text-white"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
    </>
  );
}
