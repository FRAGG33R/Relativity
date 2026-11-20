"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { MathUtils, PerspectiveCamera } from "three";

/** Vertical FOV used on landscape / desktop screens. */
const BASE_FOV = 45;
/** Horizontal FOV we try to preserve on portrait screens. */
const TARGET_H_FOV = 55;
/** Upper bound to avoid fisheye distortion on very tall screens. */
const MAX_FOV =  77;

/**
 * Widens the vertical FOV on narrow/portrait viewports so each stand's
 * framing stays visible horizontally instead of being cropped.
 */
export function ResponsiveFov() {
  const get = useThree((s) => s.get);
  const width = useThree((s) => s.size.width);
  const height = useThree((s) => s.size.height);

  useEffect(() => {
    const camera = get().camera;
    if (!(camera instanceof PerspectiveCamera) || height === 0) return;
    const aspect = width / height;
    const hHalf = MathUtils.degToRad(TARGET_H_FOV / 2);
    const vFov = MathUtils.radToDeg(2 * Math.atan(Math.tan(hHalf) / aspect));
    camera.fov = MathUtils.clamp(vFov, BASE_FOV, MAX_FOV);
    camera.updateProjectionMatrix();
  }, [get, width, height]);

  return null;
}
