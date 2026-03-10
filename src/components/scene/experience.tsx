"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { Environment, OrbitControls } from "@react-three/drei";
import { RelativePuzzle } from "./relative-puzzle";
import { CameraTrackingLight } from "./camera-tracking-light";
import { CameraController } from "./camera-controller";
import { AtmosphericBackground } from "./atmospheric-background";
import {
  Bloom,
  EffectComposer,
  N8AO,
  Vignette,
  ToneMapping,
  BrightnessContrast,
  HueSaturation,
} from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export default function Experience() {
  const orbitRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <Canvas
      dpr={[1, 2]}
      style={{ width: "100%", height: "100%" }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.NoToneMapping,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      camera={{ fov: 45 }}
      shadows={{ type: THREE.VSMShadowMap }}
    >
      <AtmosphericBackground />
      <CameraController orbitRef={orbitRef} />
      <OrbitControls ref={orbitRef} enabled={false} />

      <CameraTrackingLight />

      {/* Top-down fill — warm, soft spread */}
      <directionalLight
        color="#b59c76"
        position={[0, 36, 0]}
        intensity={1.6}
      />

      {/* Low warm accent from front-below for under-surface glow */}
      <pointLight
        color="#d4a050"
        position={[0, 2, 8]}
        intensity={12}
        distance={30}
        decay={2}
      />

      {/* Hemisphere light for subtle sky/ground color bleed */}
      <hemisphereLight
        color="#4a3a28"
        groundColor="#0d0a07"
        intensity={0.35}
      />

      {/* ── Post-processing stack ── */}
      <EffectComposer multisampling={0}>
        <N8AO
          quality="high"
          aoRadius={4}
          intensity={4}
          distanceFalloff={1.2}
          color="#0a0806"
          halfRes={false}
        />

        <BrightnessContrast brightness={-0.04} contrast={0.1} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        <Vignette
          eskil={false}
          offset={0.15}
          darkness={1.1}
        />
      </EffectComposer>

      <Suspense fallback={null}>
        <RelativePuzzle rotation={[0, Math.PI, 0]} position={[0, 0, 0]} />
        <Environment
          files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/monochrome_studio_02_4k.hdr"
          environmentIntensity={0.32}
        />
      </Suspense>
    </Canvas>
  );
}
