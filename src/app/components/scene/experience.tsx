"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useEffect } from "react";
import {
  OrbitControls,
  Preload,
  Environment,
  SoftShadows,
  SpotLight,
} from "@react-three/drei";
import { RelativePuzzle } from "./relative-puzzle";
import { CameraTrackingLight } from "./camera-tracking-light";

export default function Experience() {
  return (
    <Canvas
      dpr={[1, 2]}
      style={{ width: "100vw", height: "100vh" }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 0.7,
      }}
      camera={{ fov: 45, position: [-3, 2, -60] }}
      shadows
    >
      <color attach="background" args={["#000000"]} />
      <OrbitControls />
      <CameraTrackingLight />
      <Environment
        files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/monochrome_studio_02_4k.hdr"
        environmentIntensity={0.4}
      />
		
      <Suspense fallback={null}>
        <RelativePuzzle />
        {/* <Preload all /> */}
      </Suspense>
    </Canvas>
  );
}
