"use client";

import { Float, Stars } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import type { Group, Mesh } from "three";
import { MathUtils } from "three";

type SceneProps = {
  reducedMotion: boolean;
};

function Core({ reducedMotion }: SceneProps) {
  const ref = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y += delta * 0.22;
    ref.current.rotation.x += delta * 0.06;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.1}
      rotationIntensity={reducedMotion ? 0 : 0.3}
      floatIntensity={reducedMotion ? 0 : 0.55}
    >
      <mesh ref={ref}>
        <torusKnotGeometry args={[1.05, 0.27, 160, 24, 2, 3]} />
        <meshStandardMaterial
          color="#2E7CF6"
          metalness={0.88}
          roughness={0.18}
          emissive="#0B1B3A"
          emissiveIntensity={0.7}
        />
      </mesh>
    </Float>
  );
}

function OrbitRing({
  reducedMotion,
  radius,
  tilt,
  speed,
  color,
}: SceneProps & {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  color: string;
}) {
  const ref = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.z += delta * speed;
  });

  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, 0.006, 12, 180]} />
      <meshBasicMaterial color={color} transparent opacity={0.42} />
    </mesh>
  );
}

function Satellites({ reducedMotion }: SceneProps) {
  const ref = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y += delta * 0.16;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
  });

  return (
    <group ref={ref}>
      <mesh position={[2.15, 0.35, 0]}>
        <sphereGeometry args={[0.075, 20, 20]} />
        <meshBasicMaterial color="#22D3EE" />
      </mesh>
      <mesh position={[-1.85, -0.4, 0.6]}>
        <sphereGeometry args={[0.055, 20, 20]} />
        <meshBasicMaterial color="#34D399" />
      </mesh>
      <mesh position={[0.3, 1.9, -0.2]}>
        <sphereGeometry args={[0.045, 20, 20]} />
        <meshBasicMaterial color="#F5F7FA" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

function SceneRig({
  children,
  reducedMotion,
}: {
  children: React.ReactNode;
  reducedMotion: boolean;
}) {
  const group = useRef<Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y = MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.16,
      0.05,
    );
    group.current.rotation.x = MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.1,
      0.05,
    );
  });

  return <group ref={group}>{children}</group>;
}

export default function Scene3D({ reducedMotion }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <pointLight position={[5, 5, 5]} intensity={45} color="#2E7CF6" />
        <pointLight position={[-5, -2, 3]} intensity={28} color="#22D3EE" />
        <pointLight position={[0, 4, -4]} intensity={18} color="#34D399" />
        <SceneRig reducedMotion={reducedMotion}>
          <Stars
            radius={80}
            depth={50}
            count={900}
            factor={3.2}
            saturation={0}
            fade
            speed={reducedMotion ? 0 : 0.55}
          />
          <Core reducedMotion={reducedMotion} />
          <OrbitRing
            reducedMotion={reducedMotion}
            radius={1.8}
            tilt={[1.25, 0.2, 0.2]}
            speed={0.12}
            color="#22D3EE"
          />
          <OrbitRing
            reducedMotion={reducedMotion}
            radius={2.25}
            tilt={[1.55, -0.3, 0.6]}
            speed={-0.08}
            color="#2E7CF6"
          />
          <Satellites reducedMotion={reducedMotion} />
        </SceneRig>
      </Suspense>
    </Canvas>
  );
}