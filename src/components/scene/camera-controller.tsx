"use client";

import * as THREE from "three";
import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { STANDS, useStandStore } from "@/stores/useStandStore";

const DAMPING = 2.5;
const ARRIVAL_THRESHOLD = 0.05;

export function CameraController() {
  const { camera } = useThree();
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const handler = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "p") return;
      console.log(
        "[CameraController] position:",
        camera.position.toArray().map((v) => +v.toFixed(2)),
      );
      console.log(
        "[CameraController] lookAt target:",
        currentLookAt.current.toArray().map((v) => +v.toFixed(2)),
      );
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [camera]);

  useFrame((_, delta) => {
    const { currentIndex, isTransitioning, setTransitioning } =
      useStandStore.getState();
    const stand = STANDS[currentIndex];

    targetPos.current.set(...stand.camera.position);
    targetLookAt.current.set(...stand.camera.lookAt);

    const alpha = 1 - Math.exp(-DAMPING * delta);
    camera.position.lerp(targetPos.current, alpha);
    currentLookAt.current.lerp(targetLookAt.current, alpha);
    camera.lookAt(currentLookAt.current);

    if (
      isTransitioning &&
      camera.position.distanceTo(targetPos.current) < ARRIVAL_THRESHOLD
    ) {
      camera.position.copy(targetPos.current);
      currentLookAt.current.copy(targetLookAt.current);
      camera.lookAt(currentLookAt.current);
      setTransitioning(false);
    }
  });

  return null;
}
