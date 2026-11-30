"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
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

    window.addEventListener("mousemove", handleMouseMove);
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
      {/* Soft Ambient Lighting */}
      <ambientLight intensity={0.5} />
      
      {/* Subtle Purple Accent Light */}
      <pointLight position={[-12, -8, -4]} intensity={1.2} color="#7C3AED" />
      
      {/* Subtle Cyan Accent Light */}
      <pointLight position={[12, 8, 4]} intensity={1.4} color="#38BDF8" />

      {/* 3D Wave Grid & Holographic Accents */}
      <FloatingShapes />
      <Particles count={2000} />
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10 w-full h-full bg-[#050816] pointer-events-none overflow-hidden">
      {/* Atmospheric Soft Gradient Orbs (Modern SaaS Glow) */}
      <div className="absolute -top-[15%] left-[10%] w-[500px] h-[500px] bg-accent-purple/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] -right-[10%] w-[550px] h-[550px] bg-accent-blue/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-[10%] left-[25%] w-[600px] h-[600px] bg-[#6366F1]/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Atmospheric vignette background */}
      <div className="absolute inset-0 radial-vignette z-0 pointer-events-none" />
      
      {/* Subtle Cyber Grid background */}
      <div className="absolute inset-0 cyber-grid opacity-[0.10] z-0 pointer-events-none" />

      {/* 3D Fiber WebGL Scene */}
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        className="w-full h-full z-1"
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
