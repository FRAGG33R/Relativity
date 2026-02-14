"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { OrbitControls, Preload } from "@react-three/drei";
import { RelativePuzzle } from "./relative-puzzle";

export default function Experience() {
  return (
    <Canvas
      dpr={[1, 2]}
      style={{ width: "100vw", height: "100vh" }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ fov: 45, position: [3, 2, 6] }}
    >
	<OrbitControls />
      <ambientLight intensity={0.5} />
      <directionalLight position={[1, 1, 1]} intensity={1} />
      <Suspense fallback={null}>
        <RelativePuzzle />
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
