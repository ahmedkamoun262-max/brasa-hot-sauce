"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 92;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vAlpha;
  varying float vTint;

  void main() {
    vec3 pos = position;
    float life = fract(uTime * aSpeed + aPhase);
    pos.y = mix(-2.15, 2.85, life);
    pos.x += sin(uTime * 0.52 + aPhase * 23.0 + pos.y * 1.7) * 0.24;
    pos.z += cos(uTime * 0.4 + aPhase * 17.0) * 0.2;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float twinkle = 0.55 + 0.45 * sin(uTime * 2.1 + aPhase * 40.0);
    vAlpha = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.7, 1.0, life)) * twinkle;
    vTint = aPhase;
    gl_PointSize = aScale * uPixelRatio * (95.0 / max(0.001, -mv.z));
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;
  varying float vTint;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    float core = smoothstep(0.5, 0.04, d);
    float glow = smoothstep(0.5, 0.2, d);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.22, 0.86, fract(vTint * 7.31)));
    float alpha = (core * 0.9 + glow * 0.22) * vAlpha;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col * (0.72 + core * 0.85), alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export default function Particles() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const data = useMemo(() => {
    const rng = mulberry32(20261226);
    const positions = new Float32Array(COUNT * 3);
    const scales = new Float32Array(COUNT);
    const speeds = new Float32Array(COUNT);
    const phases = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i += 1) {
      positions[i * 3] = (rng() - 0.5) * 7.2;
      positions[i * 3 + 1] = -2.1 + rng() * 4.9;
      positions[i * 3 + 2] = -1.5 + rng() * 3.2;

      const bokeh = rng() > 0.82;
      scales[i] = bokeh ? 1.1 + rng() * 0.9 : 0.28 + rng() * 0.62;
      speeds[i] = 0.042 + rng() * 0.095;
      phases[i] = rng();
    }

    return { positions, scales, speeds, phases };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uColorA: { value: new THREE.Color("#ffc15a") },
      uColorB: { value: new THREE.Color("#ff3d00") },
    }),
    [],
  );

  useFrame((state) => {
    const material = materialRef.current;
    if (!material) return;
    material.uniforms.uTime.value = state.clock.elapsedTime;
    material.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
  });

  return (
    <points frustumCulled={false} renderOrder={3}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[data.scales, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[data.speeds, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[data.phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX}
        fragmentShader={FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
