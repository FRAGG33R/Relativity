"use client";

import * as THREE from "three";
import { useRef, useEffect, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { STANDS, useStandStore } from "@/stores/useStandStore";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

const TRANSITION_DURATION = 1.8;
const ARC_HEIGHT_BASE = 0.4;
const ARC_HEIGHT_PER_DIST = 0.06;
const BREATHE_AMP = 0.04;
const BREATHE_SPEED = 0.55;

/**
 * Quart ease-in-out — heavier than cubic, gives a deliberate
 * "weight" to departure and arrival.
 */
function easeCamera(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5
    ? 8 * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

/**
 * LookAt easing — slightly delayed smoothstep so the gaze
 * trails the camera body, creating a "finding the subject" feel.
 */
function easeLookAt(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const d = Math.max(0, (t - 0.08) / 0.92);
  return d * d * (3 - 2 * d);
}

function bezierQuad(
  out: THREE.Vector3,
  a: THREE.Vector3,
  ctrl: THREE.Vector3,
  b: THREE.Vector3,
  t: number,
): THREE.Vector3 {
  const u = 1 - t;
  out.x = u * u * a.x + 2 * u * t * ctrl.x + t * t * b.x;
  out.y = u * u * a.y + 2 * u * t * ctrl.y + t * t * b.y;
  out.z = u * u * a.z + 2 * u * t * ctrl.z + t * t * b.z;
  return out;
}

interface TransitionState {
  active: boolean;
  elapsed: number;
  duration: number;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  arcCtrl: THREE.Vector3;
  fromLook: THREE.Vector3;
  toLook: THREE.Vector3;
}

export function CameraController({
  orbitRef,
}: {
  orbitRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();

  const tr = useRef<TransitionState>({
    active: false,
    elapsed: 0,
    duration: TRANSITION_DURATION,
    fromPos: new THREE.Vector3(),
    toPos: new THREE.Vector3(),
    arcCtrl: new THREE.Vector3(),
    fromLook: new THREE.Vector3(),
    toLook: new THREE.Vector3(),
  });

  const currentLookAt = useRef(new THREE.Vector3(...STANDS[0].camera.target));
  const prevIndex = useRef(0);
  const idleTime = useRef(0);
  const debugPaused = useRef(false);
  const _pos = useRef(new THREE.Vector3());
  const _look = useRef(new THREE.Vector3());

  useEffect(() => {
    const stand = STANDS[0];
    camera.position.set(...stand.camera.position);
    currentLookAt.current.set(...stand.camera.target);
    camera.lookAt(currentLookAt.current);
  }, [camera]);

  const beginTransition = useCallback(
    (toIndex: number) => {
      const s = tr.current;
      const to = STANDS[toIndex];

      s.fromPos.copy(camera.position);
      s.toPos.set(...to.camera.position);
      s.fromLook.copy(currentLookAt.current);
      s.toLook.set(...to.camera.target);

      s.arcCtrl.lerpVectors(s.fromPos, s.toPos, 0.5);
      const dist = s.fromPos.distanceTo(s.toPos);
      s.arcCtrl.y += ARC_HEIGHT_BASE + dist * ARC_HEIGHT_PER_DIST;

      s.duration = THREE.MathUtils.clamp(
        TRANSITION_DURATION + dist * 0.04,
        1.4,
        2.6,
      );
      s.elapsed = 0;
      s.active = true;
      idleTime.current = 0;
    },
    [camera],
  );

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const handler = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();

      if (key === "o") {
        debugPaused.current = !debugPaused.current;
        if (debugPaused.current && orbitRef.current) {
          orbitRef.current.target.copy(currentLookAt.current);
          orbitRef.current.enabled = true;
          orbitRef.current.update();
        } else if (!debugPaused.current && orbitRef.current) {
          currentLookAt.current.copy(orbitRef.current.target);
          orbitRef.current.enabled = false;
        }
        console.log(
          "[CameraController] debug orbit:",
          debugPaused.current ? "ON" : "OFF",
        );
        return;
      }

      if (key === "p") {
        const target =
          debugPaused.current && orbitRef.current
            ? orbitRef.current.target.toArray().map((v) => +v.toFixed(2))
            : currentLookAt.current.toArray().map((v) => +v.toFixed(2));
        console.log(
          "[CameraController] position:",
          camera.position.toArray().map((v) => +v.toFixed(2)),
          "target:",
          target,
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
    const s = tr.current;

    if (currentIndex !== prevIndex.current) {
      beginTransition(currentIndex);
      prevIndex.current = currentIndex;
    }

    if (s.active) {
      s.elapsed += delta;
      const rawT = Math.min(s.elapsed / s.duration, 1);

      bezierQuad(_pos.current, s.fromPos, s.arcCtrl, s.toPos, easeCamera(rawT));
      camera.position.copy(_pos.current);

      _look.current.lerpVectors(s.fromLook, s.toLook, easeLookAt(rawT));
      currentLookAt.current.copy(_look.current);
      camera.lookAt(currentLookAt.current);

      if (rawT >= 1) {
        camera.position.copy(s.toPos);
        currentLookAt.current.copy(s.toLook);
        camera.lookAt(currentLookAt.current);
        s.active = false;
        idleTime.current = 0;
        setTransitioning(false);
      }
    } else {
      idleTime.current += delta;
      const t = idleTime.current;
      const stand = STANDS[currentIndex];
      const base = _pos.current.set(...stand.camera.position);

      const dx =
        Math.sin(t * BREATHE_SPEED) * BREATHE_AMP +
        Math.sin(t * BREATHE_SPEED * 1.7 + 1.3) * BREATHE_AMP * 0.4;
      const dy =
        Math.sin(t * BREATHE_SPEED * 0.8 + 0.7) * BREATHE_AMP * 0.7 +
        Math.sin(t * BREATHE_SPEED * 2.1 + 2.1) * BREATHE_AMP * 0.3;
      const dz =
        Math.sin(t * BREATHE_SPEED * 1.3 + 2.5) * BREATHE_AMP * 0.5;

      camera.position.set(base.x + dx, base.y + dy, base.z + dz);

      const baseLook = _look.current.set(...stand.camera.target);
      const ldx =
        Math.sin(t * BREATHE_SPEED * 0.6 + 3.0) * BREATHE_AMP * 1.5;
      const ldy =
        Math.sin(t * BREATHE_SPEED * 0.9 + 0.5) * BREATHE_AMP;
      currentLookAt.current.set(
        baseLook.x + ldx,
        baseLook.y + ldy,
        baseLook.z,
      );
      camera.lookAt(currentLookAt.current);
    }
  });

  return null;
}
