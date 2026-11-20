"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useStandStore } from "@/stores/useStandStore";

/** Frames to render after shaders compile before revealing the scene. */
const WARMUP_FRAMES = 3;

/**
 * Mounted inside the same <Suspense> as the model and environment, so it only
 * mounts once every suspended asset has resolved. It then pre-compiles the
 * shaders and waits a few rendered frames before flagging the scene as ready,
 * so the loader never reveals a blank or half-built canvas.
 */
export function SceneReady() {
  const get = useThree((s) => s.get);
  const compiled = useRef(false);
  const frames = useRef(0);
  const done = useRef(false);

  useEffect(() => {
    const { gl, scene, camera } = get();
    let cancelled = false;
    const finish = () => {
      if (!cancelled) compiled.current = true;
    };
    if (typeof gl.compileAsync === "function") {
      gl.compileAsync(scene, camera).then(finish, finish);
    } else {
      gl.compile(scene, camera);
      finish();
    }
    return () => {
      cancelled = true;
    };
  }, [get]);

  useFrame(() => {
    if (done.current || !compiled.current) return;
    frames.current += 1;
    if (frames.current >= WARMUP_FRAMES) {
      done.current = true;
      useStandStore.getState().setSceneReady();
    }
  });

  return null;
}
