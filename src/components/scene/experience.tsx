"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { Environment, Helper, OrbitControls } from "@react-three/drei";
import { RelativePuzzle } from "./relative-puzzle";
import { CameraTrackingLight } from "./camera-tracking-light";
import { CameraController } from "./camera-controller";
import { EffectComposer, N8AO } from '@react-three/postprocessing';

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
        toneMappingExposure: 0.7,
      }}
        camera={{ fov: 45, position: [0, 0, 10]}}
      	shadows={{ type: THREE.VSMShadowMap }}
    >
      <color attach="background" args={["#000000"]} />
      <CameraController orbitRef={orbitRef} />
	  <OrbitControls ref={orbitRef} enabled={false}/>
      {process.env.NODE_ENV === 'development' && <axesHelper args={[5]} />}
      <CameraTrackingLight />
	  <directionalLight
		color={"#b09d71"}
        position={[0, 34, 0]}
		intensity={3}
      >
	  <Helper type={THREE.DirectionalLightHelper} args={[2, 'blue']} />
	  </directionalLight>
	     <EffectComposer >
          <N8AO quality="high" aoRadius={3.5} intensity={8} color="black"/>
        </EffectComposer>
      <Suspense fallback={null}>
        <RelativePuzzle rotation={[0, Math.PI, 0]} position={[0,0,0]} />
		<Environment
        files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/monochrome_studio_02_4k.hdr"
        environmentIntensity={0.47}
      />
        {/* <Preload all /> */}
      </Suspense>
    </Canvas>
  );
}
