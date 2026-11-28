"use client";

import React, { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Float, ContactShadows } from "@react-three/drei";
import { useMotion } from "@/components/providers/MotionProvider";

// ── Palette Tokens ───────────────────────────────────────
const COLOR_ACCENT = "#ff8c59";       // warm signature coral
const COLOR_CYAN = "#60a5fa";         // electric blue accent
const COLOR_EMERALD = "#34d399";      // terminal success green
const COLOR_AMBER = "#fbbf24";        // warning yellow
const COLOR_MUTED = "#8b7e74";        // muted slate
const COLOR_CARD_BG = "#0d0c0b";      // deep glass chassis
const COLOR_CARD_BORDER = "#2e2b27";  // subtle border rim

// ── 1. Main Floating IDE / Application Panel ─────────────
function MainBrowserPanel() {
  return (
    <group position={[0, 0, 0.2]}>
      {/* Outer Chassis */}
      <RoundedBox
        args={[3.1, 2.1, 0.08]}
        radius={0.08}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={COLOR_CARD_BG}
          roughness={0.25}
          metalness={0.15}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
          reflectivity={0.5}
        />
      </RoundedBox>

      {/* Subtle Glowing Rim Highlight */}
      <mesh position={[0, 0, 0.042]}>
        <planeGeometry args={[3.08, 2.08]} />
        <meshBasicMaterial
          color={COLOR_CARD_BORDER}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Internal Viewport Screen */}
      <mesh position={[0, -0.1, 0.045]}>
        <planeGeometry args={[2.92, 1.7]} />
        <meshBasicMaterial color="#070707" />
      </mesh>

      {/* Header Bar Area */}
      <mesh position={[0, 0.85, 0.046]}>
        <planeGeometry args={[2.92, 0.22]} />
        <meshBasicMaterial color="#141312" />
      </mesh>

      {/* Window Controls: 3 Dot Traffic Lights */}
      <group position={[-1.25, 0.85, 0.05]}>
        <mesh position={[0, 0, 0]}>
          <circleGeometry args={[0.038, 16]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>
        <mesh position={[0.12, 0, 0]}>
          <circleGeometry args={[0.038, 16]} />
          <meshBasicMaterial color={COLOR_AMBER} />
        </mesh>
        <mesh position={[0.24, 0, 0]}>
          <circleGeometry args={[0.038, 16]} />
          <meshBasicMaterial color={COLOR_EMERALD} />
        </mesh>
      </group>

      {/* Mini Breadcrumb / Tab */}
      <mesh position={[-0.3, 0.85, 0.05]}>
        <planeGeometry args={[1.0, 0.12]} />
        <meshBasicMaterial color="#1d1b19" />
      </mesh>

      {/* Code Editor Content: Syntax Structure Bars */}
      <group position={[-1.25, 0.6, 0.05]}>
        {/* Line 1: import statement */}
        <mesh position={[0.18, 0, 0]}>
          <planeGeometry args={[0.36, 0.045]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>
        <mesh position={[0.55, 0, 0]}>
          <planeGeometry args={[0.28, 0.045]} />
          <meshBasicMaterial color={COLOR_CYAN} />
        </mesh>
        <mesh position={[0.9, 0, 0]}>
          <planeGeometry args={[0.32, 0.045]} />
          <meshBasicMaterial color={COLOR_MUTED} />
        </mesh>

        {/* Line 2: function declaration */}
        <mesh position={[0.16, -0.15, 0]}>
          <planeGeometry args={[0.32, 0.045]} />
          <meshBasicMaterial color={COLOR_CYAN} />
        </mesh>
        <mesh position={[0.65, -0.15, 0]}>
          <planeGeometry args={[0.55, 0.045]} />
          <meshBasicMaterial color="#fbf7f0" />
        </mesh>

        {/* Line 3: indented state hook */}
        <mesh position={[0.35, -0.3, 0]}>
          <planeGeometry args={[0.42, 0.045]} />
          <meshBasicMaterial color={COLOR_AMBER} />
        </mesh>
        <mesh position={[0.85, -0.3, 0]}>
          <planeGeometry args={[0.48, 0.045]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>

        {/* Line 4: JSX component return */}
        <mesh position={[0.3, -0.45, 0]}>
          <planeGeometry args={[0.3, 0.045]} />
          <meshBasicMaterial color={COLOR_CYAN} />
        </mesh>
        <mesh position={[0.8, -0.45, 0]}>
          <planeGeometry args={[0.6, 0.045]} />
          <meshBasicMaterial color="#e5e5e5" />
        </mesh>

        {/* Line 5: indented nested tag */}
        <mesh position={[0.5, -0.6, 0]}>
          <planeGeometry args={[0.5, 0.045]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>
        <mesh position={[1.15, -0.6, 0]}>
          <planeGeometry args={[0.68, 0.045]} />
          <meshBasicMaterial color={COLOR_MUTED} />
        </mesh>

        {/* Line 6: closing tag */}
        <mesh position={[0.25, -0.75, 0]}>
          <planeGeometry args={[0.22, 0.045]} />
          <meshBasicMaterial color={COLOR_CYAN} />
        </mesh>
      </group>

      {/* Terminal / Status Strip at the bottom */}
      <mesh position={[0, -0.78, 0.048]}>
        <planeGeometry args={[2.7, 0.16]} />
        <meshBasicMaterial color="#101010" />
      </mesh>
      <group position={[-1.2, -0.78, 0.052]}>
        {/* Live execution pulse indicator */}
        <mesh position={[0.08, 0, 0]}>
          <circleGeometry args={[0.026, 12]} />
          <meshBasicMaterial color={COLOR_EMERALD} />
        </mesh>
        <mesh position={[0.45, 0, 0]}>
          <planeGeometry args={[0.55, 0.035]} />
          <meshBasicMaterial color={COLOR_MUTED} />
        </mesh>
        <mesh position={[1.1, 0, 0]}>
          <planeGeometry args={[0.6, 0.035]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>
      </group>
    </group>
  );
}

// ── 2. Floating Secondary Preview Card ───────────────────
function SecondaryPreviewCard() {
  return (
    <group position={[1.2, 0.7, -0.45]} rotation={[-0.04, -0.15, 0.06]}>
      <RoundedBox
        args={[1.7, 1.4, 0.05]}
        radius={0.06}
        smoothness={4}
        castShadow
      >
        <meshPhysicalMaterial
          color="#121110"
          roughness={0.3}
          metalness={0.2}
          clearcoat={0.5}
          transparent
          opacity={0.92}
        />
      </RoundedBox>

      {/* Grid Wireframe on Preview */}
      <group position={[-0.55, 0.35, 0.03]}>
        {/* Header bar placeholder */}
        <mesh position={[0.55, 0.15, 0]}>
          <planeGeometry args={[1.35, 0.1]} />
          <meshBasicMaterial color={COLOR_ACCENT} transparent opacity={0.6} />
        </mesh>

        {/* Card 1 */}
        <mesh position={[0.22, -0.2, 0]}>
          <planeGeometry args={[0.6, 0.45]} />
          <meshBasicMaterial color="#22201d" />
        </mesh>

        {/* Card 2 */}
        <mesh position={[0.88, -0.2, 0]}>
          <planeGeometry args={[0.6, 0.45]} />
          <meshBasicMaterial color="#1a1917" />
        </mesh>

        {/* Bottom Chart / Activity bar */}
        <mesh position={[0.55, -0.58, 0]}>
          <planeGeometry args={[1.35, 0.18]} />
          <meshBasicMaterial color={COLOR_CYAN} transparent opacity={0.35} />
        </mesh>
      </group>
    </group>
  );
}

// ── 3. Floating 3D Code Token Badge (< / >) ──────────────
function CodeTokenBadge() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = Math.sin(t * 0.9) * 0.18;
    meshRef.current.rotation.x = Math.cos(t * 0.7) * 0.12;
  });

  return (
    <group ref={meshRef} position={[-1.4, -0.75, 0.55]} rotation={[0.08, 0.22, -0.05]}>
      <RoundedBox
        args={[0.95, 0.7, 0.1]}
        radius={0.08}
        smoothness={4}
        castShadow
      >
        <meshPhysicalMaterial
          color="#161412"
          roughness={0.2}
          metalness={0.5}
          clearcoat={0.8}
        />
      </RoundedBox>

      {/* Golden/Coral Badge Accent border */}
      <mesh position={[0, 0, 0.052]}>
        <planeGeometry args={[0.88, 0.63]} />
        <meshBasicMaterial color={COLOR_ACCENT} transparent opacity={0.25} />
      </mesh>

      {/* Left chevron < */}
      <group position={[-0.22, 0, 0.06]}>
        <mesh position={[0, 0.08, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.16, 0.028, 0.01]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>
        <mesh position={[0, -0.08, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.16, 0.028, 0.01]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>
      </group>

      {/* Slash / */}
      <mesh position={[0, 0, 0.06]} rotation={[0, 0, Math.PI / 6]}>
        <boxGeometry args={[0.026, 0.28, 0.01]} />
        <meshBasicMaterial color="#fbf7f0" />
      </mesh>

      {/* Right chevron > */}
      <group position={[0.22, 0, 0.06]}>
        <mesh position={[0, 0.08, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.16, 0.028, 0.01]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>
        <mesh position={[0, -0.08, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.16, 0.028, 0.01]} />
          <meshBasicMaterial color={COLOR_ACCENT} />
        </mesh>
      </group>
    </group>
  );
}

// ── 4. Abstract Geometric Orbital Accents ────────────────
function OrbitalGeometryAccents() {
  const ringRef = useRef<THREE.Mesh>(null);
  const octahedronRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.x = t * 0.15;
      ringRef.current.rotation.y = t * 0.2;
    }
    if (octahedronRef.current) {
      octahedronRef.current.rotation.y = t * 0.35;
      octahedronRef.current.rotation.z = t * 0.25;
      octahedronRef.current.position.y = 1.1 + Math.sin(t * 1.2) * 0.08;
    }
  });

  return (
    <>
      {/* Sleek Metallic Orbital Torus Ring */}
      <mesh ref={ringRef} position={[-0.1, -0.1, -0.2]}>
        <torusGeometry args={[2.1, 0.014, 16, 120]} />
        <meshStandardMaterial
          color={COLOR_ACCENT}
          roughness={0.3}
          metalness={0.7}
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Thin Dashed Depth Orbit */}
      <mesh position={[0.2, 0.1, -0.5]} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.5, 0.008, 16, 120]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.12} />
      </mesh>

      {/* Satellite Octahedron Node */}
      <mesh
        ref={octahedronRef}
        position={[-1.75, 1.1, 0.15]}
        castShadow
      >
        <octahedronGeometry args={[0.22, 0]} />
        <meshPhysicalMaterial
          color={COLOR_ACCENT}
          roughness={0.15}
          metalness={0.8}
          clearcoat={0.9}
        />
      </mesh>

      {/* Glowing Energy Node Sphere */}
      <mesh position={[1.85, -0.9, -0.1]}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial
          color={COLOR_CYAN}
          emissive={COLOR_CYAN}
          emissiveIntensity={1.2}
          roughness={0.2}
        />
      </mesh>
    </>
  );
}

// ── 5. Ambient Spatial Particle Dust ─────────────────────
function AmbientDustField({ count = 80 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 7.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      sc[i] = Math.random() * 0.02 + 0.015;
    }
    return [pos, sc];
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime() * 0.08;
    pointsRef.current.rotation.y = t * 0.5;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color={COLOR_ACCENT}
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// ── 6. Composition Wrapper with Mouse Parallax ───────────
export default function HeroGraphicComposition() {
  const groupRef = useRef<THREE.Group>(null);
  const { motionEnabled } = useMotion();

  // Smooth lerp parallax tracking mouse
  useFrame(({ mouse, clock }) => {
    if (!groupRef.current) return;

    if (!motionEnabled) {
      // If motion is turned off, settle smoothly into static default angle
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.05,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.12,
        0.05
      );
      return;
    }

    // Weighted fluid cursor tilt
    const targetRotX = -mouse.y * 0.28 + 0.04;
    const targetRotY = mouse.x * 0.38 - 0.12;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.04
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.04
    );

    // Subtle gentle breathing scale
    const scalePulse = 1 + Math.sin(clock.getElapsedTime() * 0.8) * 0.008;
    groupRef.current.scale.set(scalePulse, scalePulse, scalePulse);
  });

  return (
    <>
      {/* ── Lighting Rig ──────────────────────────────── */}
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.8}
        color="#fff5ed"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      {/* Warm Key Rim Light */}
      <pointLight
        position={[-3, 2, 2.5]}
        color={COLOR_ACCENT}
        intensity={2.2}
        distance={8}
      />
      {/* Cool Edge Fill Light */}
      <pointLight
        position={[3, -2, 1.5]}
        color={COLOR_CYAN}
        intensity={1.2}
        distance={8}
      />

      {/* ── Main Composition Group ────────────────────── */}
      <group ref={groupRef} position={[0, 0.1, 0]}>
        {/* Layered Floats with differentiated harmonic speeds */}
        <Float
          speed={motionEnabled ? 1.6 : 0}
          rotationIntensity={motionEnabled ? 0.15 : 0}
          floatIntensity={motionEnabled ? 0.35 : 0}
        >
          <MainBrowserPanel />
        </Float>

        <Float
          speed={motionEnabled ? 2.2 : 0}
          rotationIntensity={motionEnabled ? 0.25 : 0}
          floatIntensity={motionEnabled ? 0.5 : 0}
        >
          <SecondaryPreviewCard />
        </Float>

        <Float
          speed={motionEnabled ? 2.6 : 0}
          rotationIntensity={motionEnabled ? 0.3 : 0}
          floatIntensity={motionEnabled ? 0.65 : 0}
        >
          <CodeTokenBadge />
        </Float>

        <OrbitalGeometryAccents />
        <AmbientDustField count={70} />
      </group>

      {/* ── Soft Ground Contact Shadow ────────────────── */}
      <ContactShadows
        position={[0, -1.85, 0]}
        opacity={0.45}
        scale={8.5}
        blur={2.4}
        far={3.8}
        color="#000000"
      />
    </>
  );
}
