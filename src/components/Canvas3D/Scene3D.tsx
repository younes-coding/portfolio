"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import Particles from "./Particles";
import FloatingShapes from "./FloatingShapes";
import * as THREE from "three";

const LOOK_AT_TARGET = new THREE.Vector3(0, 0, -2);

function SceneContent() {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state) => {
    // Cinematic camera lerping (parallax effect)
    state.camera.position.x += (mouse.current.x * 0.5 - state.camera.position.x) * 0.04;
    state.camera.position.y += (mouse.current.y * 0.5 - state.camera.position.y) * 0.04;
    state.camera.lookAt(LOOK_AT_TARGET);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[-12, -8, -4]} intensity={1.2} color="#7C3AED" />
      <pointLight position={[12, 8, 4]} intensity={1.4} color="#38BDF8" />

      {/* 3D Wave Grid & Holographic Programming Accents */}
      <FloatingShapes />
      <Particles count={1200} />
    </>
  );
}

export default function Scene3D() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const checkCapabilities = () => {
      const isDesktop = window.innerWidth >= 768;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setEnable3D(isDesktop && !prefersReducedMotion);
    };

    checkCapabilities();
    window.addEventListener("resize", checkCapabilities, { passive: true });
    return () => window.removeEventListener("resize", checkCapabilities);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 w-full h-full bg-[#050816] pointer-events-none overflow-hidden">
      {/* Atmospheric Soft Gradient Orbs (Lightweight blur on mobile, full glow on desktop) */}
      <div className="absolute -top-[15%] left-[5%] md:left-[10%] w-[260px] h-[260px] md:w-[500px] md:h-[500px] bg-accent-purple/15 rounded-full blur-[70px] md:blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] -right-[15%] md:-right-[10%] w-[280px] h-[280px] md:w-[550px] md:h-[550px] bg-accent-blue/10 rounded-full blur-[80px] md:blur-[160px] pointer-events-none" />
      <div className="hidden md:block absolute -bottom-[10%] left-[25%] w-[600px] h-[600px] bg-[#6366F1]/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Lightweight Mobile Programming Watermarks (Zero GPU overhead) */}
      {!enable3D && (
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden font-mono text-white/[0.03] font-bold">
          <span className="absolute top-24 right-4 text-5xl">&lt;/&gt;</span>
          <span className="absolute top-1/2 left-3 text-4xl">{"{ }"}</span>
          <span className="absolute bottom-24 right-6 text-4xl">=&gt;</span>
        </div>
      )}

      {/* Atmospheric vignette background */}
      <div className="absolute inset-0 radial-vignette z-0 pointer-events-none" />

      {/* Subtle Cyber Grid background */}
      <div className="absolute inset-0 cyber-grid opacity-[0.10] z-0 pointer-events-none" />

      {/* 3D Fiber WebGL Scene (Desktop only for optimal mobile performance) */}
      {enable3D && (
        <Canvas
          camera={{ position: [0, 0, 5], fov: 60 }}
          dpr={[1, 1.5]}
          className="w-full h-full z-1"
        >
          <SceneContent />
        </Canvas>
      )}
    </div>
  );
}
