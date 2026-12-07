"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2, AlertTriangle, Terminal, Copy, Check, Clock } from "lucide-react";
import confetti from "canvas-confetti";
import { Github, Whatsapp, Linkedin, Facebook } from "@/components/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";

type ErrorState = {
  name: boolean;
  email: "" | "req" | "fmt";
  message: boolean;
};

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errors, setErrors] = useState<ErrorState>({ name: false, email: "", message: false });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    let valid = true;
    const tempErrors: ErrorState = { name: false, email: "", message: false };

    if (!formData.name.trim()) {
      tempErrors.name = true;
      valid = false;
    }
    if (!formData.email.trim()) {
      tempErrors.email = "req";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "fmt";
      valid = false;
    }
    if (!formData.message.trim()) {
      tempErrors.message = true;
      valid = false;
    }

    setErrors(tempErrors);
    return valid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "name" && errors.name) {
      setErrors((prev) => ({ ...prev, name: false }));
    } else if (name === "email" && errors.email) {
      setErrors((prev) => ({ ...prev, email: "" }));
    } else if (name === "message" && errors.message) {
      setErrors((prev) => ({ ...prev, message: false }));
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("bounouayounes560@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");

    // Simulate secure network transaction
    setTimeout(() => {
      setStatus("success");

      confetti({
        particleCount: 160,
        spread: 85,
        origin: { y: 0.6 },
        colors: ["#7C3AED", "#38BDF8", "#EC4899", "#FFFFFF"]
      });

      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1600);
  };

  const emailErrorText =
    errors.email === "req"
      ? t.contact.errEmailReq
      : errors.email === "fmt"
      ? t.contact.errEmailFmt
      : "";

  return (
    <section id="contact" className="py-16 sm:py-24 lg:py-28 px-4 relative scroll-mt-24">
      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <div className="flex flex-col items-center mb-10 sm:mb-16 text-center">
          <span className="text-xs font-mono tracking-[0.3em] text-accent-blue uppercase mb-2">
            {t.contact.eyebrow}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">
            {t.contact.headingPre} <span className="text-accent-purple">{t.contact.headingAccent}</span>
          </h2>
          <div className="h-[1px] w-24 bg-gradient-to-r from-accent-purple to-accent-blue mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">

          {/* Contact Details & Fast Channels Panel */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div className="glass-panel p-4 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-800 space-y-6 shadow-2xl">
              <div>
                <span className="text-[10px] font-mono tracking-[0.2em] text-accent-blue uppercase font-semibold block mb-2">
                  {t.contact.hubEyebrow}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-mono uppercase tracking-wide">
                  {t.contact.hubTitle}
                </h3>
                <p className="text-slate-350 text-xs sm:text-sm leading-relaxed mt-3 font-normal">
                  {t.contact.hubDesc}
                </p>
              </div>

              {/* Quick Info Badges */}
              <div className="space-y-3 pt-2">
                {/* Email Direct */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-slate-850 flex items-center justify-between gap-2.5 sm:gap-3 group hover:border-accent-purple/50 transition-all">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-accent-blue shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-semibold">{t.contact.directEmail}</span>
                      <a href="mailto:bounouayounes560@gmail.com" dir="ltr" className="text-[11px] sm:text-xs font-bold text-white hover:text-accent-purple transition-colors font-mono break-all sm:break-normal block text-start">
                        bounouayounes560@gmail.com
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-white transition-all text-xs shrink-0"
                    title={t.hero.copyEmail}
                    aria-label={t.hero.copyEmail}
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-accent-blue" />}
                  </button>
                </div>

                {/* WhatsApp Direct */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-950/80 border border-slate-850 flex items-center justify-between gap-2.5 sm:gap-3 group hover:border-emerald-500/50 transition-all">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400 shrink-0">
                      <Whatsapp className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-semibold">{t.contact.whatsappDirect}</span>
                      <a href="https://wa.me/213657533005" target="_blank" rel="noopener noreferrer" dir="ltr" className="text-xs font-bold text-white hover:text-emerald-400 transition-colors font-mono block truncate text-start">
                        +213 657 53 30 05
                      </a>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/213657533005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-all text-xs shrink-0"
                    title={t.contact.whatsappDirect}
                    aria-label={t.contact.whatsappDirect}
                  >
                    <Send className="w-4 h-4 rtl:-scale-x-100" />
                  </a>
                </div>

                {/* Response Time */}
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-850 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-accent-purple shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-semibold">{t.contact.responseTimeLabel}</span>
                    <span className="text-xs font-bold text-white font-mono">{t.contact.responseTimeVal}</span>
                  </div>
                </div>
              </div>

              {/* Social Grid */}
              <div className="pt-2 border-t border-slate-900">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-3 font-semibold">
                  {t.contact.officialNetworks}
                </span>
                <div className="flex gap-2.5 sm:gap-3">
                  {[
                    { icon: <Facebook className="w-4 h-4" />, href: "https://www.facebook.com/profile.php?id=61575336177576", label: "Facebook Profile" },
                    { icon: <Whatsapp className="w-4 h-4" />, href: "https://wa.me/213657533005", label: "WhatsApp Direct (+213 657 53 30 05)" },
                    { icon: <Github className="w-4 h-4" />, href: "https://github.com/younes-coding", label: "GitHub Profile" },
                    { icon: <Linkedin className="w-4 h-4" />, href: "https://linkedin.com", label: "LinkedIn Profile" }
                  ].map((s, idx) => (
                    <a
                      key={idx}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-850 text-slate-300 hover:text-white hover:border-emerald-400 hover:shadow-[0_0_15px_rgba(52,211,153,0.3)] transition-all duration-300 flex-1 flex items-center justify-center shadow-md"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Console */}
          <div className="lg:col-span-7 min-w-0">
            <form onSubmit={handleSubmit} className="glass-panel p-4 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl border border-slate-800 space-y-5 shadow-2xl relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-850 pb-4">
                <span className="text-[10px] font-mono tracking-[0.2em] text-accent-purple block uppercase font-bold">
                  {t.contact.consoleTitle}
                </span>
                <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                  {t.contact.encryptedBadge}
                </span>
              </div>

              {/* Form Input fields */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label htmlFor="contact-name" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-semibold">
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={status === "sending"}
                      placeholder={t.contact.namePlaceholder}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950/70 border ${
                        errors.name ? "border-red-500/60" : "border-slate-850 focus:border-accent-purple"
                      } text-base sm:text-xs font-mono text-white placeholder-slate-500 outline-none transition-colors shadow-inner`}
                    />
                    {errors.name && (
                      <span className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3 h-3 shrink-0" /> {t.contact.errName}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label htmlFor="contact-email" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-semibold">
                      {t.contact.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      dir="ltr"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={status === "sending"}
                      placeholder={t.contact.emailPlaceholder}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-950/70 border ${
                        errors.email ? "border-red-500/60" : "border-slate-850 focus:border-accent-purple"
                      } text-base sm:text-xs font-mono text-white placeholder-slate-500 outline-none transition-colors shadow-inner text-start`}
                    />
                    {emailErrorText && (
                      <span className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3 h-3 shrink-0" /> {emailErrorText}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label htmlFor="contact-subject" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-semibold">
                    {t.contact.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    disabled={status === "sending"}
                    placeholder={t.contact.subjectPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-850 focus:border-accent-purple text-base sm:text-xs font-mono text-white placeholder-slate-500 outline-none transition-colors shadow-inner"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label htmlFor="contact-message" className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block font-semibold">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    disabled={status === "sending"}
                    rows={4}
                    placeholder={t.contact.messagePlaceholder}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-950/70 border ${
                      errors.message ? "border-red-500/60" : "border-slate-850 focus:border-accent-purple"
                    } text-base sm:text-xs font-mono text-white placeholder-slate-500 outline-none transition-colors resize-none shadow-inner`}
                  />
                  {errors.message && (
                    <span className="text-[10px] font-mono text-red-400 flex items-center gap-1 mt-1">
                      <AlertTriangle className="w-3 h-3 shrink-0" /> {t.contact.errMessage}
                    </span>
                  )}
                </div>

              </div>

              {/* Submit Trigger */}
              <button
                type="submit"
                disabled={status === "sending"}
                className={`w-full py-3.5 rounded-xl font-mono text-xs uppercase tracking-widest font-bold text-white relative overflow-hidden flex items-center justify-center gap-2 border transition-all duration-300 shadow-xl ${
                  status === "sending"
                    ? "bg-slate-950 border-slate-800 opacity-60"
                    : "bg-gradient-to-r from-accent-purple to-accent-blue border-transparent hover:brightness-110 hover:shadow-[0_0_25px_rgba(124,58,237,0.4)] active:scale-98"
                }`}
              >
                {status === "sending" ? (
                  <>
                    <Terminal className="w-4 h-4 animate-pulse text-accent-blue" />
                    <span>{t.contact.sending}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5 rtl:-scale-x-100" />
                    <span>{t.contact.submit}</span>
                  </>
                )}
              </button>

              {/* Success Notification */}
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-500/40 flex items-center gap-3 text-emerald-400 shadow-lg"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <div className="font-mono text-xs">
                      <span className="font-bold block">{t.contact.successTitle}</span>
                      <span className="text-emerald-300/90">{t.contact.successDesc}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
