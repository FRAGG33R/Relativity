"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { ShaderMaterial } from "three";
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

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 uv = vUv;
  vec2 center = uv - 0.5;
  float dist = length(center);

  // Deep warm palette — near-black core, burnished edges
  vec3 darkCore    = vec3(0.012, 0.010, 0.008);
  vec3 midTone     = vec3(0.035, 0.025, 0.018);
  vec3 warmEdge    = vec3(0.065, 0.045, 0.028);
  vec3 hotAccent   = vec3(0.12, 0.07, 0.035);

  // Multi-stop radial: dark center → warm mid → slightly lighter edge
  float r1 = smoothstep(0.0, 0.4, dist);
  float r2 = smoothstep(0.4, 0.95, dist);
  vec3 col = mix(darkCore, midTone, r1);
  col = mix(col, warmEdge, r2 * 0.6);

  // Vertical gradient: warmer glow descending from upper region
  float vertical = smoothstep(0.3, 1.0, uv.y);
  col = mix(col, mix(midTone, hotAccent, 0.3), vertical * 0.2);

  // Primary warm glow — upper-left, like a distant golden light source
  vec2 glow1Center = vec2(0.3, 0.72);
  float glow1Dist = length(uv - glow1Center);
  float glow1 = exp(-glow1Dist * glow1Dist * 4.0) * 0.055;
  col += vec3(glow1 * 1.4, glow1 * 0.9, glow1 * 0.45);

  // Secondary subtle glow — lower-right, cooler amber
  vec2 glow2Center = vec2(0.75, 0.25);
  float glow2Dist = length(uv - glow2Center);
  float glow2 = exp(-glow2Dist * glow2Dist * 6.0) * 0.025;
  col += vec3(glow2 * 0.9, glow2 * 0.7, glow2 * 0.35);

  // Slow drifting noise for organic atmosphere movement
  float t = uTime * 0.08;
  float n = noise(uv * 3.0 + vec2(t, t * 0.7)) * 0.015;
  col += vec3(n * 0.8, n * 0.6, n * 0.3);

  // Film grain — subtle texture
  float grain = (hash(uv * 900.0 + uTime * 0.4) - 0.5) * 0.012;
  col += grain;

  // Hard vignette burn for dramatic framing
  float vig = smoothstep(0.75, 0.2, dist);
  col *= mix(0.55, 1.0, vig);

  // --- Slightly reduce brightness overall (multiply by ~0.92) ---
  col *= 0.65;

  col = max(col, 0.0);

  gl_FragColor = vec4(col, 1.0);
}
`;


export function AtmosphericBackground() {
  const matRef = useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    [],
  );

  // Update uTime uniform only every N frames for efficiency, since drift & grain are slow.
  const frameSkip = 6; // Update every 6 frames (~10fps at 60fps)
  const frameCount = useRef(0);

  useFrame((_, delta) => {
    frameCount.current++;
    if (frameCount.current % frameSkip === 0) {
      if (matRef.current) {
        matRef.current.uniforms.uTime.value += delta * frameSkip;
      }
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
