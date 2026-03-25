import { NoToneMapping, SRGBColorSpace, VSMShadowMap } from "three";
import { Canvas } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { Environment, OrbitControls } from "@react-three/drei";
import { RelativePuzzle } from "./relative-puzzle";
import { CameraTrackingLight } from "./camera-tracking-light";
import { CameraController } from "./camera-controller";
import { AtmosphericBackground } from "./atmospheric-background";
import {
  EffectComposer,
  N8AO,
  Vignette,
  ToneMapping,
  BrightnessContrast,
} from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export default function Experience() {
  const orbitRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <Canvas
      dpr={[1, 1]}
      style={{ width: "100%", height: "100%" }}
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        toneMapping: NoToneMapping,
        outputColorSpace: SRGBColorSpace,
      }}
      camera={{ fov: 45 }}
      shadows={{ type: VSMShadowMap }}
    >
      <AtmosphericBackground />
      <CameraController orbitRef={orbitRef} />
      <OrbitControls ref={orbitRef} enabled={false} />

      <CameraTrackingLight />

      {/* Top-down fill — warm, soft spread */}
		<directionalLight
			color="#ebd2ae"
			position={[0, 36, 0]}
			intensity={0.4}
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
          quality="low"
          aoRadius={4}
          intensity={2.5}
          distanceFalloff={1.2}
          color="#0a0806"
          halfRes={false}
        />
        <BrightnessContrast
          brightness={-0.04}
          contrast={0.04}
        />
        <ToneMapping mode={ToneMappingMode.OPTIMIZED_CINEON}/>
        <Vignette
          eskil={false}
          offset={0.15}
          darkness={1}
        />
      </EffectComposer>
      <Suspense fallback={null}>
        <RelativePuzzle rotation={[0, Math.PI, 0]} position={[0, 0, 0]} />
        <Environment
          files="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/monochrome_studio_02_1k.hdr"
		  
          environmentIntensity={0.25}
        />
      </Suspense>
    </Canvas>
  );
}
