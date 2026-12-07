"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// --- Helper: Bulletproof Canvas Rounded Rect ---
function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// 1. Interactive Fluid Particle Wave (Digital Horizon Grid)
function DigitalWave() {
  const meshRef = useRef<THREE.Points>(null);
  const rows = 32;
  const cols = 32;
  const count = rows * cols;

  const [positions, initialY] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const initY = new Float32Array(count);
    const spacing = 0.72;
    const xOffset = (cols * spacing) / 2;
    const zOffset = (rows * spacing) / 2;

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * spacing - xOffset;
        const z = r * spacing - zOffset - 2;
        const y = -2.8;

        pos[idx * 3] = x;
        pos[idx * 3 + 1] = y;
        pos[idx * 3 + 2] = z;
        initY[idx] = y;
        idx++;
      }
    }
    return [pos, initY];
  }, [count, rows, cols]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    const positionAttr = meshRef.current.geometry.attributes.position;
    const array = positionAttr.array as Float32Array;

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = array[idx * 3];
        const z = array[idx * 3 + 2];
        const wave1 = Math.sin(x * 0.4 + time * 1.2) * 0.35;
        const wave2 = Math.cos(z * 0.4 + time * 0.9) * 0.35;
        array[idx * 3 + 1] = initialY[idx] + wave1 + wave2;
        idx++;
      }
    }
    positionAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#7C3AED"
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// 2. Holographic 3D Code Terminal Window
function HolographicCodeTerminal({
  position,
  scale = 1
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 340;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Terminal Container
    ctx.fillStyle = "rgba(7, 10, 20, 0.92)";
    drawRoundedRect(ctx, 0, 0, 512, 340, 16);
    ctx.fill();

    // Border Glow
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(124, 58, 237, 0.6)";
    ctx.shadowColor = "rgba(124, 58, 237, 0.8)";
    ctx.shadowBlur = 12;
    drawRoundedRect(ctx, 0, 0, 512, 340, 16);
    ctx.stroke();

    // Top Title Bar
    ctx.shadowBlur = 0;
    ctx.fillStyle = "rgba(15, 23, 42, 0.95)";
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.lineTo(512 - 16, 0);
    ctx.quadraticCurveTo(512, 0, 512, 16);
    ctx.lineTo(512, 42);
    ctx.lineTo(0, 42);
    ctx.lineTo(0, 16);
    ctx.quadraticCurveTo(0, 0, 16, 0);
    ctx.closePath();
    ctx.fill();

    // Mac / Linux Window Dots
    ctx.fillStyle = "#EF4444";
    ctx.beginPath();
    ctx.arc(26, 21, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#F59E0B";
    ctx.beginPath();
    ctx.arc(44, 21, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#10B981";
    ctx.beginPath();
    ctx.arc(62, 21, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Terminal Title
    ctx.font = "bold 13px 'Fira Code', Consolas, monospace";
    ctx.fillStyle = "rgba(148, 163, 184, 0.85)";
    ctx.fillText("bash - younes@dev: ~/portfolio (main)", 86, 26);

    // Syntax-Highlighted Code Lines
    ctx.font = "14px 'Fira Code', Consolas, monospace";
    const codeLines = [
      { text: "const architect = {", color: "#C084FC" },
      { text: "  name: 'Younes Bounoua',", color: "#38BDF8" },
      { text: "  role: 'Full Stack Engineer',", color: "#34D399" },
      { text: "  stack: ['Next.js 15', 'React 19', 'PHP'],", color: "#FBBF24" },
      { text: "  build: async () => await deploy()", color: "#F472B6" },
      { text: "};", color: "#C084FC" },
      { text: "> npm run build --turbopack", color: "#38BDF8" },
      { text: "✓ Compiled successfully [0 errors]", color: "#34D399" }
    ];

    let y = 74;
    codeLines.forEach((line) => {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 24, y);
      y += 30;
    });

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.position.y = position[1] + Math.sin(time * 0.8) * 0.15;
    groupRef.current.rotation.y = Math.sin(time * 0.35) * 0.12 - 0.08;
    groupRef.current.rotation.x = Math.cos(time * 0.4) * 0.06;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Terminal Screen Face */}
      {texture && (
        <mesh>
          <planeGeometry args={[2.8, 1.85]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Cyber Wireframe Frame Box */}
      <mesh position={[0, 0, -0.02]}>
        <planeGeometry args={[2.84, 1.89]} />
        <meshBasicMaterial
          color="#7C3AED"
          wireframe
          transparent
          opacity={0.18}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Corner Tech Brackets */}
      <mesh position={[-1.42, 0.94, 0.02]}>
        <ringGeometry args={[0.08, 0.12, 4]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.35} />
      </mesh>
      <mesh position={[1.42, 0.94, 0.02]}>
        <ringGeometry args={[0.08, 0.12, 4]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

// 3. Floating 3D Programming Token (Code Glyphs: </>, { }, =>, 0101, [ ], git)
function FloatingCodeToken({
  symbol,
  color,
  position,
  scale = 1,
  speed = 1
}: {
  symbol: string;
  color: string;
  position: [number, number, number];
  scale?: number;
  speed?: number;
}) {
  const meshRef = useRef<THREE.Group>(null);

  const texture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Glass Disk Background
    ctx.fillStyle = "rgba(15, 23, 42, 0.8)";
    ctx.beginPath();
    ctx.arc(128, 128, 108, 0, Math.PI * 2);
    ctx.fill();

    // Outer Neon Ring
    ctx.lineWidth = 5;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.arc(128, 128, 108, 0, Math.PI * 2);
    ctx.stroke();

    // Symbol Text
    ctx.fillStyle = color;
    ctx.shadowBlur = 24;
    ctx.font = "bold 68px 'Fira Code', Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(symbol, 128, 128);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, [symbol, color]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime() * speed;
    meshRef.current.position.y = position[1] + Math.sin(time + position[0]) * 0.18;
    meshRef.current.rotation.y = time * 0.3;
    meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.15;
  });

  return (
    <group ref={meshRef} position={position} scale={scale}>
      {/* Holographic Glyph Disk */}
      {texture && (
        <mesh>
          <planeGeometry args={[1.1, 1.1]} />
          <meshBasicMaterial
            map={texture}
            transparent
            opacity={0.4}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* 3D Orbiting Wireframe Geometric Ring */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[0.7, 0.015, 8, 32]} />
        <meshBasicMaterial
          color={color}
          wireframe
          transparent
          opacity={0.2}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

// 4. 3D Git Commit Tree & AST Branch Network
function BranchConnection({
  start,
  end,
  color
}: {
  start: THREE.Vector3;
  end: THREE.Vector3;
  color: string;
}) {
  const { position, quaternion, length } = useMemo(() => {
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = dir.length();
    const pos = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir.clone().normalize()
    );
    return { position: pos, quaternion: quat, length: len };
  }, [start, end]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[0.015, 0.015, length, 8]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.25}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function GitBranchTree3D({
  position,
  scale = 1
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  // Commit nodes: Root, Main, Feature Branch, Feature Commit, Merge
  const nodes = useMemo(() => [
    { pos: new THREE.Vector3(0, -1.0, 0), color: "#38BDF8", label: "root" },
    { pos: new THREE.Vector3(0.7, -0.2, 0.2), color: "#38BDF8", label: "main" },
    { pos: new THREE.Vector3(-0.7, 0.1, -0.2), color: "#C084FC", label: "feature" },
    { pos: new THREE.Vector3(-0.5, 0.9, 0.1), color: "#C084FC", label: "commit" },
    { pos: new THREE.Vector3(0.2, 1.5, 0), color: "#10B981", label: "merge" }
  ], []);

  const branchPairs = useMemo(() => [
    { start: nodes[0].pos, end: nodes[1].pos, color: "#38BDF8" }, // root -> main
    { start: nodes[0].pos, end: nodes[2].pos, color: "#C084FC" }, // root -> feature
    { start: nodes[2].pos, end: nodes[3].pos, color: "#C084FC" }, // feature -> commit
    { start: nodes[3].pos, end: nodes[4].pos, color: "#10B981" }, // commit -> merge
    { start: nodes[1].pos, end: nodes[4].pos, color: "#38BDF8" }  // main -> merge
  ], [nodes]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.15;
    groupRef.current.position.y = position[1] + Math.sin(time * 0.6) * 0.12;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Connecting Git Branch Cylinders */}
      {branchPairs.map((pair, idx) => (
        <BranchConnection
          key={idx}
          start={pair.start}
          end={pair.end}
          color={pair.color}
        />
      ))}

      {/* Pulsing Commit Spheres */}
      {nodes.map((node, idx) => (
        <group key={idx} position={node.pos}>
          <mesh>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial
              color={node.color}
              transparent
              opacity={0.55}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.15, 12, 12]} />
            <meshBasicMaterial
              color={node.color}
              wireframe
              transparent
              opacity={0.18}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// --- Main Floating Shapes Container (Programming-Themed 3D Horizon) ---
export default function FloatingShapes() {
  return (
    <group>
      {/* Digital Wave Horizon in the depth */}
      <DigitalWave />

      {/* 1. Holographic Code Terminal in the Far Right Margin (Peripheral) */}
      <HolographicCodeTerminal position={[5.8, 2.2, -5.2]} scale={0.85} />

      {/* 2. 3D Git Branch Commit Graph in the Far Left Margin (Peripheral) */}
      <GitBranchTree3D position={[-5.8, -1.2, -5.2]} scale={0.8} />

      {/* 3. Orbiting Programming Glyphs (</>, { }, =>, 0101, [ ], git) - Pushed strictly to margins */}
      {/* Code Tag </> - Right Margin */}
      <FloatingCodeToken
        symbol="</>"
        color="#38BDF8"
        position={[5.2, -1.8, -4.8]}
        scale={0.75}
        speed={0.9}
      />

      {/* Curly Brackets { } - Left Margin */}
      <FloatingCodeToken
        symbol="{ }"
        color="#C084FC"
        position={[-5.2, 2.0, -4.8]}
        scale={0.8}
        speed={1.05}
      />

      {/* Arrow Function => - Far Bottom-Left */}
      <FloatingCodeToken
        symbol="=>"
        color="#F59E0B"
        position={[-5.4, -2.8, -5.0]}
        scale={0.7}
        speed={0.85}
      />

      {/* Binary Machine Code 01 - Far Right */}
      <FloatingCodeToken
        symbol="01"
        color="#10B981"
        position={[5.4, -0.2, -5.0]}
        scale={0.65}
        speed={0.95}
      />

      {/* Array Brackets [ ] - Mid Left */}
      <FloatingCodeToken
        symbol="[ ]"
        color="#818CF8"
        position={[-5.0, 0.4, -4.8]}
        scale={0.7}
        speed={0.9}
      />

      {/* Git Version Symbol - Mid Right */}
      <FloatingCodeToken
        symbol="git"
        color="#F43F5E"
        position={[5.0, 0.9, -4.8]}
        scale={0.65}
        speed={1.1}
      />
    </group>
  );
}
