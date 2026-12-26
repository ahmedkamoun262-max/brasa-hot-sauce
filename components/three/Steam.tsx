"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uSeed;
  uniform float uOpacity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
      value += amp * noise(p);
      p = rot * p;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float rise = uv.y * 3.1 - uTime * 0.3;
    float x = (uv.x - 0.5) * 2.0;
    x += sin(uv.y * 5.5 - uTime * 0.52 + uSeed) * 0.22 * uv.y;

    float n = fbm(vec2(x * 1.55 + uSeed * 10.0, rise + uSeed * 5.0 + sin(uTime * 0.2) * 0.2));
    float wisps = smoothstep(0.46, 0.86, n);
    float body = smoothstep(0.0, 0.2, uv.y) * (1.0 - smoothstep(0.4, 1.0, uv.y));
    float edges = smoothstep(0.0, 0.3, uv.x) * (1.0 - smoothstep(0.7, 1.0, uv.x));
    float alpha = wisps * body * edges * uOpacity;

    if (alpha < 0.003) discard;
    gl_FragColor = vec4(vec3(1.0, 0.93, 0.85), alpha);
  }
`;

interface SteamPlaneProps {
  position: [number, number, number];
  scale: [number, number, number];
  rotationZ: number;
  seed: number;
  opacity: number;
  speed?: number;
}

function SteamPlane({ position, scale, rotationZ, seed, opacity, speed = 1 }: SteamPlaneProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeed: { value: seed },
      uOpacity: { value: opacity },
    }),
    [seed, opacity],
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime * speed;
    }
  });

  return (
    <mesh position={position} rotation={[0, 0, rotationZ]} scale={scale} renderOrder={5}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function Steam() {
  return (
    <group>
      <SteamPlane
        position={[-0.36, 2.82, 0.25]}
        scale={[1.55, 3.0, 1]}
        rotationZ={-0.1}
        seed={1.3}
        opacity={0.25}
      />
      <SteamPlane
        position={[0.04, 2.95, 0.45]}
        scale={[1.35, 3.3, 1]}
        rotationZ={0.05}
        seed={4.7}
        opacity={0.3}
        speed={0.85}
      />
      <SteamPlane
        position={[0.42, 2.78, 0.15]}
        scale={[1.6, 2.8, 1]}
        rotationZ={0.13}
        seed={8.1}
        opacity={0.22}
        speed={1.12}
      />
    </group>
  );
}
