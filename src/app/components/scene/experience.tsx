"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import {
  OrbitControls,
  Preload,
  Environment,
} from "@react-three/drei";
import { RelativePuzzle } from "./relative-puzzle";

export default function Experience() {
  return (
    <Canvas
      dpr={[1, 2]}
      style={{ width: "100vw", height: "100vh" }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      camera={{ fov: 45, position: [3, 2, 6] }}
      shadows
    >
      <color attach="background" args={["#000000"]} />
      <OrbitControls />

      <directionalLight
        position={[-5, 25, 8]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={25}
        shadow-camera-bottom={-5}
        shadow-camera-near={1}
        shadow-camera-far={60}
      />

      <Environment
        files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_09_1k.hdr"
        environmentIntensity={0.25}
      />

      <Suspense fallback={null}>
        <RelativePuzzle />
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
