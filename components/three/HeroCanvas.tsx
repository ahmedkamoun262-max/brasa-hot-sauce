"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import JarStage from "./SauceJar";
import { heroPointer } from "@/lib/hero-store";

function CameraRig() {
  useFrame((state, delta) => {
    const camera = state.camera;
    const dt = Math.min(delta, 0.05);
    const k = 1 - Math.exp(-2.6 * dt);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, heroPointer.x * 0.26, k);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.34 - heroPointer.y * 0.16, k);
    camera.lookAt(0, 0.02, 0);
  });
  return null;
}

function RimLight() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!lightRef.current) return;
    const t = state.clock.elapsedTime;
    lightRef.current.position.x = -3.2 + Math.sin(t * 0.34) * 0.6;
    lightRef.current.position.z = -3.1 + Math.cos(t * 0.34) * 0.4;
  });

  return <pointLight ref={lightRef} position={[-3.2, 1.8, -3.1]} intensity={34} color="#ff8a35" distance={10} decay={2} />;
}

export default function HeroCanvas() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.34, 8.4], fov: 32, near: 0.1, far: 60 }}
      style={{ pointerEvents: "none" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
    >
      <CameraRig />

      <ambientLight intensity={0.52} color="#ffd8b4" />
      <directionalLight position={[-3.5, 5, 6]} intensity={2.3} color="#fff2e0" />
      <directionalLight position={[4, 2.5, -4]} intensity={2.0} color="#ff7a1a" />
      <RimLight />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={5.5}
          color="#fff4e2"
          position={[-4.5, 2.2, 4]}
          scale={[2.2, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={4.5}
          color="#ff7a1a"
          position={[4.8, 0.8, 2.5]}
          scale={[2.2, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.5}
          color="#ffe8c8"
          position={[0, 5.5, 1.5]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[7, 2, 1]}
        />
        <Lightformer
          form="circle"
          intensity={3.2}
          color="#ff4d0a"
          position={[0, 1.2, -5]}
          scale={5}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#fff7ec"
          position={[-3, -3.8, 2.5]}
          rotation={[0, 0, Math.PI / 3]}
          scale={[1.1, 5, 1]}
        />
      </Environment>

      <Suspense fallback={null}>
        <JarStage />
      </Suspense>
    </Canvas>
  );
}
