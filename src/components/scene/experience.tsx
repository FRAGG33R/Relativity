"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { Environment, OrbitControls } from "@react-three/drei";
import { RelativePuzzle } from "./relative-puzzle";
import { CameraTrackingLight } from "./camera-tracking-light";
import { CameraController } from "./camera-controller";
import { AtmosphericBackground } from "./atmospheric-background";
import { EffectComposer, N8AO } from "@react-three/postprocessing";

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
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 0.8,
      }}
      camera={{ fov: 45 }}
      shadows={{ type: THREE.VSMShadowMap }}
    >
      <color attach="background" args={["#0d0b09"]} />
      <AtmosphericBackground />
      <CameraController orbitRef={orbitRef} />
      <OrbitControls ref={orbitRef} enabled={false} />
      <CameraTrackingLight />
      <directionalLight
        color="#b09d71"
        position={[0, 34, 0]}
        intensity={2.1}
      />
      <ambientLight color="#1a1510" intensity={0.4} />
      <EffectComposer>
        <N8AO
          quality="high"
          aoRadius={3.2}
          intensity={3.5}
          color="#0d0b09"
          halfRes={false}
        />
      </EffectComposer>
      <Suspense fallback={null}>
        <RelativePuzzle rotation={[0, Math.PI, 0]} position={[0, 0, 0]} />
        <Environment
          files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/monochrome_studio_02_4k.hdr"
          environmentIntensity={0.35}
        />
      </Suspense>
    </Canvas>
  );
}
