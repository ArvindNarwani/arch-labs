"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

function ArchMonument() {
  const group = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { x, y } = state.pointer;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.35 + t * 0.08, 0.03);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.18 + Math.sin(t * 0.25) * 0.05, 0.03);
      group.current.position.y = Math.sin(t * 0.6) * 0.12;
    }
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.22;
      ring1.current.rotation.z = t * 0.12;
    }
    if (ring2.current) {
      ring2.current.rotation.y = -t * 0.18;
      ring2.current.rotation.x = Math.PI / 2 + t * 0.1;
    }
    if (core.current) {
      core.current.rotation.y = t * 0.35;
      core.current.rotation.z = Math.sin(t * 0.4) * 0.2;
    }
  });

  return (
    <group ref={group} position={[0.6, 0, 0]}>
      {/* Core architectural form */}
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <mesh ref={core} castShadow receiveShadow>
          <torusKnotGeometry args={[1.05, 0.28, 128, 16, 2, 5]} />
          <MeshDistortMaterial
            color="#c8f06a"
            metalness={0.85}
            roughness={0.15}
            distort={0.18}
            speed={1.6}
            envMapIntensity={1.2}
          />
        </mesh>
      </Float>

      {/* Outer structural ring */}
      <mesh ref={ring1}>
        <torusGeometry args={[2.1, 0.025, 16, 96]} />
        <meshStandardMaterial color="#f5f5f2" metalness={0.9} roughness={0.2} transparent opacity={0.55} />
      </mesh>

      {/* Second ring */}
      <mesh ref={ring2} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.75, 0.018, 16, 96]} />
        <meshStandardMaterial color="#7dd3fc" metalness={0.9} roughness={0.15} transparent opacity={0.35} />
      </mesh>

      {/* Architectural pillars */}
      <Pillar x={-2.5} z={-0.8} height={2.6} delay={0} />
      <Pillar x={-2.0} z={0.6} height={3.4} delay={0.4} />
      <Pillar x={2.7} z={-0.4} height={2.2} delay={0.8} />
      <Pillar x={2.2} z={0.9} height={1.8} delay={1.1} />

      {/* Floating slabs */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh position={[-2.2, 1.2, 0.2]} rotation={[0.3, 0.4, 0.1]}>
          <boxGeometry args={[0.9, 0.06, 0.55]} />
          <meshStandardMaterial color="#f5f5f2" metalness={0.6} roughness={0.25} transparent opacity={0.7} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.7}>
        <mesh position={[2.4, -1.1, -0.3]} rotation={[-0.2, 0.6, 0.15]}>
          <boxGeometry args={[0.7, 0.06, 0.45]} />
          <meshStandardMaterial color="#c8f06a" metalness={0.5} roughness={0.3} transparent opacity={0.6} />
        </mesh>
      </Float>

      {/* Base plane hint */}
      <mesh position={[0, -1.85, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.2, 2.8, 80]} />
        <meshBasicMaterial color="#c8f06a" transparent opacity={0.04} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Pillar({ x, z, height, delay }: { x: number; z: number; height: number; delay: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime() + delay;
    ref.current.position.y = -1.2 + height / 2 + Math.sin(t * 0.7) * 0.08;
  });
  return (
    <mesh ref={ref} position={[x, -1.2 + height / 2, z]}>
      <boxGeometry args={[0.12, height, 0.12]} />
      <meshStandardMaterial color="#e8e8e3" metalness={0.4} roughness={0.35} transparent opacity={0.25} />
    </mesh>
  );
}

function Particles() {
  const count = 180;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);
  const ref = useRef<THREE.Points>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.015;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#c8f06a" transparent opacity={0.55} sizeAttenuation />
    </points>
  );
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const onChange = () => setMatches(m.matches);
    onChange();
    m.addEventListener?.("change", onChange);
    return () => m.removeEventListener?.("change", onChange);
  }, [query]);
  return matches;
}

export default function Scene3D() {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const coarse = useMedia("(pointer: coarse)");
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Stop rendering once the hero scrolls away; the rest of the page is then free.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={reduced ? [1, 1] : coarse ? [1, 1.25] : [1, 1.5]}
        gl={{ antialias: !reduced, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
        frameloop={reduced ? "demand" : visible ? "always" : "demand"}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6.5]} fov={45} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, 2, 3]} intensity={22} color="#c8f06a" distance={12} />
        <pointLight position={[4, -2, 2]} intensity={10} color="#7dd3fc" distance={10} />
        <spotLight position={[0, 6, 4]} intensity={14} angle={0.5} penumbra={1} color="#ffffff" />
        <ArchMonument />
        {!reduced && <Particles />}
        {!reduced && <Sparkles count={coarse ? 24 : 60} scale={[10, 6, 6]} size={1.5} speed={0.25} color="#c8f06a" opacity={0.35} />}
      </Canvas>
      {/* soft vignette / blend */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_65%_50%,rgba(200,240,106,0.10),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07080a] via-[#07080a]/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07080a] to-transparent" />
    </div>
  );
}
