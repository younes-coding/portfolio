"use client";

import dynamic from "next/dynamic";

// Global shell features
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";

// Visual UI Sections
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

// Lazy-load 3D Scene (renders WebGL only on desktop >= 768px)
const Scene3D = dynamic(() => import("@/components/Canvas3D/Scene3D"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      {/* 1. Fast Boot Overlay (Non-blocking: content mounts immediately underneath) */}
      <LoadingScreen />

      {/* 2. Global Shell Canvas & Features */}
      <CustomCursor />
      <ScrollProgress />

      <div className="relative min-h-screen flex flex-col z-10 overflow-x-clip">
        {/* 3D Fixed Background */}
        <Scene3D />

        {/* Floating Navigation */}
        <Navbar />

        {/* Content Hub Panels */}
        <main className="flex-1 flex flex-col relative z-20">
          <Hero />

          <div className="relative">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent-purple/20 to-transparent" />
            <About />
          </div>

          <div className="relative">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent" />
            <Skills />
          </div>

          <div className="relative">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent-purple/20 to-transparent" />
            <Projects />
          </div>

          <div className="relative">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent" />
            <Timeline />
          </div>

          <div className="relative">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent-purple/20 to-transparent" />
            <Services />
          </div>

          <div className="relative">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent" />
            <Contact />
          </div>
        </main>

        {/* Structural Cyber Footer */}
        <Footer />

        {/* Scroll to Top Trigger */}
        <ScrollToTop />
      </div>
    </>
  );
}
