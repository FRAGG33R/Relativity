"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef, useEffect } from "react";
import { OrbitControls, Preload, Environment, Helper, useHelper } from "@react-three/drei";
import { RelativePuzzle } from "./relative-puzzle";
import { CameraTrackingLight } from "./camera-tracking-light";
import { EffectComposer, N8AO, SSAO } from '@react-three/postprocessing';


export default function Experience() {
	const lightRef = useRef<any>(null);
	// useHelper(lightRef, THREE.DirectionalLightHelper, 1, 'blue');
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
      shadows={{ type: THREE.VSMShadowMap }}
    >
      <color attach="background" args={["#000000"]} />
      <OrbitControls />
      (process.env.NODE_ENV === 'development') &&
      <axesHelper args={[5]} />
      <CameraTrackingLight />
	  <directionalLight
		ref={lightRef}
		color={"#b09d71"}
        position={[0, 34, 0]}

		intensity={3}
      >
	  <Helper type={THREE.DirectionalLightHelper} args={[2, 'blue']} />
	  </directionalLight>
      <Environment
        files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/monochrome_studio_02_4k.hdr"
        environmentIntensity={0.47}
      />
	     <EffectComposer >
          <N8AO  aoRadius={3.5} intensity={8} color="black"/>
        </EffectComposer>
      <Suspense fallback={null}>
        <RelativePuzzle />
        {/* <Preload all /> */}
      </Suspense>
    </Canvas>
  );
}
