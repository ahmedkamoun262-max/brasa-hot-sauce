"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { getFlavor } from "@/lib/products";
import { heroPointer, useHeroVariant } from "@/lib/hero-store";
import {
  createHaloTexture,
  createLabelTexture,
  createMonogramTexture,
  createSauceTexture,
  createShadowTexture,
} from "./textures";
import Particles from "./Particles";
import Steam from "./Steam";

function smoothProfile(points: Array<[number, number]>, divisions: number) {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    false,
    "centripetal",
  );
  return curve.getPoints(divisions).map((p) => new THREE.Vector2(Math.max(p.x, 0.015), p.y));
}

const GLASS_PROFILE = smoothProfile(
  [
    [0.02, -1.68],
    [0.5, -1.68],
    [0.86, -1.68],
    [1.02, -1.65],
    [1.1, -1.56],
    [1.135, -1.38],
    [1.14, -0.8],
    [1.14, 0.12],
    [1.13, 0.44],
    [1.09, 0.62],
    [1.01, 0.78],
    [0.9, 0.9],
    [0.82, 0.99],
    [0.795, 1.1],
    [0.795, 1.26],
    [0.82, 1.31],
    [0.865, 1.36],
    [0.87, 1.41],
    [0.84, 1.45],
    [0.78, 1.455],
  ],
  120,
);

const SAUCE_PROFILE = smoothProfile(
  [
    [0.02, -1.6],
    [0.5, -1.6],
    [0.84, -1.6],
    [0.98, -1.56],
    [1.035, -1.44],
    [1.045, -1.2],
    [1.045, 0.1],
    [1.03, 0.44],
    [0.97, 0.64],
    [0.87, 0.79],
    [0.76, 0.88],
    [0.55, 0.925],
    [0.02, 0.94],
  ],
  96,
);

const CAP_PROFILE = smoothProfile(
  [
    [0.02, 1.34],
    [0.7, 1.34],
    [0.86, 1.34],
    [0.92, 1.38],
    [0.925, 1.48],
    [0.925, 1.66],
    [0.905, 1.74],
    [0.86, 1.79],
    [0.76, 1.805],
    [0.02, 1.805],
  ],
  64,
);

const LABEL_RADIUS = 1.158;
const LABEL_HEIGHT = 1.42;
const LABEL_Y = -0.31;
const LABEL_ARC = Math.PI * 1.78;
const RIB_Y = [1.47, 1.54, 1.61, 1.68];

export default function JarStage() {
  const activeId = useHeroVariant();
  const flavor = getFlavor(activeId);

  const stageRef = useRef<THREE.Group>(null);
  const jarRef = useRef<THREE.Group>(null);
  const spinLightRef = useRef<THREE.PointLight>(null);
  const reduceRef = useRef(false);
  const previousVariant = useRef(activeId);
  const [fontsReady, setFontsReady] = useState(false);

  const size = useThree((state) => state.size);
  const viewport = useThree((state) => state.viewport);
  const compact = size.width < 1024;
  const aspect = size.width / Math.max(1, size.height);

  const baseX = compact ? viewport.width * 0.06 : viewport.width * 0.205;
  const baseY = compact ? 1.42 : aspect > 1.5 ? -0.02 : 0.02;
  const baseScale = compact ? 0.54 : aspect > 1.5 ? 0.96 : 0.86;

  const layoutRef = useRef({ x: baseX, y: baseY, scale: baseScale });
  layoutRef.current = { x: baseX, y: baseY, scale: baseScale };

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reduceRef.current = query.matches;
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let alive = true;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (alive) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (previousVariant.current !== activeId) {
      previousVariant.current = activeId;
      heroPointer.spin += 2.3;
    }
  }, [activeId]);

  const labelTexture = useMemo(
    () => createLabelTexture(flavor),
    // fontsReady forces a redraw once the display face is available to canvas.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [flavor, fontsReady],
  );
  const capTexture = useMemo(
    () => createMonogramTexture(flavor.accent),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [flavor.accent, fontsReady],
  );
  const sauceTexture = useMemo(() => createSauceTexture(), []);
  const haloTexture = useMemo(() => createHaloTexture(), []);
  const shadowTexture = useMemo(() => createShadowTexture(), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const stage = stageRef.current;
    const jar = jarRef.current;
    const layout = layoutRef.current;
    const smooth = 1 - Math.exp(-4.2 * dt);

    if (stage) {
      stage.position.x = THREE.MathUtils.lerp(stage.position.x, layout.x, smooth);
      stage.position.y = THREE.MathUtils.lerp(
        stage.position.y,
        layout.y - heroPointer.scroll * 0.38,
        smooth,
      );
      const s = layout.scale * (1 - heroPointer.scroll * 0.1);
      stage.scale.setScalar(THREE.MathUtils.lerp(stage.scale.x, s, smooth));
    }

    if (jar) {
      const reduce = reduceRef.current;
      const drift = reduce ? 0 : t * 0.085 + Math.sin(t * 0.38) * 0.24;
      const targetY =
        drift +
        heroPointer.drag +
        heroPointer.x * 0.45 +
        heroPointer.scroll * Math.PI * 1.2 +
        heroPointer.spin;
      const targetX = reduce ? 0 : -heroPointer.y * 0.075 + Math.sin(t * 0.62) * 0.014;
      const targetZ = reduce ? 0 : heroPointer.x * 0.028;

      jar.rotation.y = THREE.MathUtils.lerp(jar.rotation.y, targetY, 1 - Math.exp(-4.6 * dt));
      jar.rotation.x = THREE.MathUtils.lerp(jar.rotation.x, targetX, smooth);
      jar.rotation.z = THREE.MathUtils.lerp(jar.rotation.z, targetZ, smooth);
      jar.position.y = reduce ? 0.015 : 0.015 + Math.sin(t * 0.9) * 0.012;
    }

    heroPointer.spin *= 1 - Math.exp(-1.9 * dt);

    const point = spinLightRef.current;
    if (point) {
      point.position.x = 3.4 + Math.cos(t * 0.42) * 0.85 + heroPointer.x * 0.7;
      point.position.y = 1.45 + Math.sin(t * 0.58) * 0.45;
      point.intensity = 36 + Math.sin(t * 1.2) * 7;
    }
  });

  return (
    <group ref={stageRef} position={[baseX, baseY, 0]} scale={baseScale}>
      {/* Warm halo painted into WebGL so the glass has real colour to refract. */}
      <mesh position={[0, 0.1, -2.8]} renderOrder={-10}>
        <planeGeometry args={[7.4, 7.4]} />
        <meshBasicMaterial map={haloTexture} toneMapped={false} depthWrite />
      </mesh>

      <Particles />

      {/* Ground shadow and lacquer pedestal */}
      <mesh position={[0, -2.016, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.6, 2.6]} />
        <meshBasicMaterial
          map={shadowTexture}
          transparent
          opacity={0.72}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, -2.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.94, 1.975, 128]} />
        <meshBasicMaterial color="#ff9a4d" transparent opacity={0.55} toneMapped={false} />
      </mesh>

      <group position={[0, -1.84, 0]}>
        <mesh>
          <cylinderGeometry args={[1.52, 1.68, 0.32, 96, 1]} />
          <meshPhysicalMaterial
            color="#0b0908"
            metalness={0.86}
            roughness={0.22}
            clearcoat={1}
            clearcoatRoughness={0.16}
            envMapIntensity={1.5}
          />
        </mesh>
        <mesh position={[0, 0.162, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.47, 0.045, 20, 128]} />
          <meshPhysicalMaterial
            color="#2c1b12"
            metalness={0.92}
            roughness={0.2}
            clearcoat={0.7}
            envMapIntensity={1.5}
          />
        </mesh>
        <mesh position={[0, -0.166, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.66, 0.02, 16, 128]} />
          <meshBasicMaterial color="#ff8a3c" toneMapped={false} />
        </mesh>
      </group>

      <pointLight
        ref={spinLightRef}
        position={[3.4, 1.45, 3.2]}
        intensity={38}
        distance={11}
        decay={2}
        color="#ff7a1a"
      />

      {/* ---------------- THE JAR ---------------- */}
      <group ref={jarRef} position={[0, 0.015, 0]}>
        {/* Sauce */}
        <mesh>
          <latheGeometry args={[SAUCE_PROFILE, 96]} />
          <meshPhysicalMaterial
            color={flavor.sauceColor}
            map={sauceTexture}
            roughness={0.34}
            metalness={0.02}
            clearcoat={0.7}
            clearcoatRoughness={0.22}
            sheen={0.55}
            sheenRoughness={0.5}
            sheenColor="#ffad5c"
            emissive={flavor.sauceColor}
            emissiveIntensity={0.11}
            envMapIntensity={1.25}
          />
        </mesh>

        {/* Glass body */}
        <mesh renderOrder={1}>
          <latheGeometry args={[GLASS_PROFILE, 128]} />
          <MeshTransmissionMaterial
            backside={!compact}
            samples={compact ? 3 : 6}
            resolution={compact ? 256 : 512}
            transmission={1}
            thickness={0.38}
            roughness={0.045}
            ior={1.48}
            chromaticAberration={0.035}
            anisotropy={0.14}
            distortion={0.06}
            distortionScale={0.22}
            temporalDistortion={0.03}
            color="#fff7ec"
            attenuationColor="#ffd2a1"
            attenuationDistance={2.8}
            clearcoat={1}
            clearcoatRoughness={0.04}
            envMapIntensity={1.45}
          />
        </mesh>

        {/* Wrap label */}
        <mesh position={[0, LABEL_Y, 0]}>
          <cylinderGeometry
            args={[LABEL_RADIUS, LABEL_RADIUS, LABEL_HEIGHT, 128, 1, true, -LABEL_ARC / 2, LABEL_ARC]}
          />
          <meshStandardMaterial
            map={labelTexture}
            roughness={0.58}
            metalness={0.06}
            envMapIntensity={0.75}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Laminated sheen over the paper label */}
        <mesh position={[0, LABEL_Y, 0]}>
          <cylinderGeometry
            args={[
              LABEL_RADIUS + 0.008,
              LABEL_RADIUS + 0.008,
              LABEL_HEIGHT,
              96,
              1,
              true,
              -LABEL_ARC / 2,
              LABEL_ARC,
            ]}
          />
          <meshPhysicalMaterial
            color="#fff4e6"
            metalness={1}
            roughness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.02}
            envMapIntensity={1.5}
            transparent
            opacity={0.2}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* Lid / cap */}
        <mesh>
          <latheGeometry args={[CAP_PROFILE, 96]} />
          <meshPhysicalMaterial
            color="#15120f"
            metalness={0.95}
            roughness={0.28}
            clearcoat={0.55}
            clearcoatRoughness={0.24}
            envMapIntensity={1.8}
          />
        </mesh>

        {/* Knurled ribs */}
        {RIB_Y.map((y) => (
          <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.921, 0.012, 10, 96]} />
            <meshStandardMaterial color="#4a392d" metalness={0.95} roughness={0.2} />
          </mesh>
        ))}

        {/* Orange tamper seal */}
        <mesh position={[0, 1.392, 0]}>
          <cylinderGeometry args={[0.933, 0.933, 0.074, 96, 1, true]} />
          <meshPhysicalMaterial
            color={flavor.accent}
            roughness={0.32}
            metalness={0.28}
            clearcoat={0.8}
            clearcoatRoughness={0.2}
            envMapIntensity={1.2}
          />
        </mesh>

        {/* Embossed monogram on the lid */}
        <mesh position={[0, 1.808, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.52, 64]} />
          <meshStandardMaterial
            map={capTexture}
            transparent
            alphaTest={0.05}
            roughness={0.34}
            metalness={0.55}
            envMapIntensity={1.2}
          />
        </mesh>
      </group>

      <Steam />
    </group>
  );
}
