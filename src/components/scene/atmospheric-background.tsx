"use client";

import * as THREE from "three";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.999, 1.0);
}
`;

const fragmentShader = `
uniform float uTime;
varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  vec2 center = uv - 0.5;
  float dist = length(center);

  // Warm dark base tones inspired by the model's palette
  vec3 darkCore   = vec3(0.020, 0.018, 0.016);
  vec3 warmEdge   = vec3(0.055, 0.042, 0.032);
  vec3 accentWarm = vec3(0.08, 0.06, 0.045);

  // Radial gradient: lighter warm edges, dark center
  float radial = smoothstep(0.0, 0.85, dist);
  vec3 col = mix(darkCore, warmEdge, radial * 0.7);

  // Vertical gradient: slightly lighter at top for depth
  float vertical = smoothstep(0.0, 1.0, uv.y);
  col = mix(col, accentWarm, vertical * 0.25);

  // Subtle off-center glow (upper area) to suggest ambient light
  vec2 glowCenter = vec2(0.4, 0.65);
  float glowDist = length(uv - glowCenter);
  float glow = exp(-glowDist * glowDist * 5.0) * 0.04;
  col += vec3(glow * 1.2, glow, glow * 0.7);

  // Film grain for texture
  float grain = (hash(uv * 800.0 + uTime * 0.3) - 0.5) * 0.015;
  col += grain;

  col = max(col, 0.0);

  gl_FragColor = vec4(col, 1.0);
}
`;

export function AtmosphericBackground() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += delta;
    }
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
