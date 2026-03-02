"use client";

import * as THREE from "three";
import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { STANDS, useStandStore } from "@/stores/useStandStore";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

const DAMPING = 2.5;
const ARRIVAL_THRESHOLD = 0.05;

export function CameraController({
	orbitRef,
  }: {
	orbitRef: React.RefObject<OrbitControlsImpl | null>;
  }) {
	const { camera } = useThree();
	const targetPos = useRef(new THREE.Vector3());
	const targetLookAt = useRef(new THREE.Vector3());
	const currentLookAt = useRef(
	  new THREE.Vector3(...STANDS[0].camera.target)
	);
	const debugPaused = useRef(false);
  
	useEffect(() => {
	  if (process.env.NODE_ENV !== "development") return;
  
	  const handler = (e: KeyboardEvent) => {
		const key = e.key.toLowerCase();
  
		if (key === "o") {
		  debugPaused.current = !debugPaused.current;
  
		  if (debugPaused.current && orbitRef.current) {
			// Entering debug: sync OrbitControls target to current lookAt
			orbitRef.current.target.copy(currentLookAt.current);
			orbitRef.current.enabled = true;
			orbitRef.current.update();
		  } else if (!debugPaused.current && orbitRef.current) {
			// Exiting debug: copy orbit target back so CameraController resumes smoothly
			currentLookAt.current.copy(orbitRef.current.target);
			orbitRef.current.enabled = false;
		  }
  
		  console.log(
			"[CameraController] debug orbit:",
			debugPaused.current ? "ON — useFrame paused" : "OFF — resumed"
		  );
		  return;
		}
  
		if (key === "p") {
		  // When in debug mode, read from OrbitControls; otherwise from our ref
		  const target =
			debugPaused.current && orbitRef.current
			  ? orbitRef.current.target.toArray().map((v) => +v.toFixed(2))
			  : currentLookAt.current.toArray().map((v) => +v.toFixed(2));
  
		  console.log(
			"[CameraController] position:",
			camera.position.toArray().map((v) => +v.toFixed(2)),
			"target:",
			target
		  );
		}
	  };
	  window.addEventListener("keydown", handler);
	  return () => window.removeEventListener("keydown", handler);
	}, [camera, orbitRef]);
  
	useFrame((_, delta) => {
	  if (debugPaused.current) return;
  
	  const { currentIndex, isTransitioning, setTransitioning } =
		useStandStore.getState();
	  const stand = STANDS[currentIndex];
  
	  targetPos.current.set(...stand.camera.position);
	  targetLookAt.current.set(...stand.camera.target);
  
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