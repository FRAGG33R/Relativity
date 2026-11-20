import { useProgress } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { useStandStore } from "@/stores/useStandStore";

type LoaderPhase = "loading" | "exiting" | "done";

/** Max displayed % while assets load but the scene has not rendered yet. */
const HOLD_BEFORE_READY = 92;

type UseLoaderControllerOptions = {
  onFinished: () => void;
  minDisplayMs?: number;
  exitDurationMs?: number;
  smoothingAlpha?: number;
  snapEpsilon?: number;
  completeThreshold?: number;
};

type UseLoaderControllerResult = {
  displayed: number;
  phase: LoaderPhase;
  isVisible: boolean;
  isExiting: boolean;
  active: boolean;
  progress: number;
};

export function useLoaderController({
  onFinished,
  minDisplayMs = 1800,
  exitDurationMs = 600,
  smoothingAlpha = 0.04,
  snapEpsilon = 0.1,
  completeThreshold = 99.9,
}: UseLoaderControllerOptions): UseLoaderControllerResult {
  const { progress, active, loaded, total } = useProgress();
  const sceneReady = useStandStore((s) => s.sceneReady);

  const [displayed, setDisplayed] = useState(0);
  const [phase, setPhase] = useState<LoaderPhase>("loading");

  const rafRef = useRef<number | null>(null);
  const minDisplayTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  const displayedRef = useRef(0);
  const targetRef = useRef(0);
  const mountedAtRef = useRef(0);
  const finishedCalledRef = useRef(false);

  useEffect(() => {
    mountedAtRef.current = performance.now();
  }, []);

  /*
   * drei's `progress` resets to 0 at the start of every new loading batch
   * (e.g. GLB preload finishes, then texture + HDR start), which made the
   * counter jump back. Use the cumulative loaded/total counts instead, never
   * let the target go backwards, and hold below 100 until the scene has
   * actually compiled and rendered.
   */
  useEffect(() => {
    const cumulative = total > 0 ? (loaded / total) * 100 : 0;
    const next = sceneReady
      ? 100
      : Math.min(HOLD_BEFORE_READY, Math.max(targetRef.current, cumulative));
    targetRef.current = Math.max(targetRef.current, next);
  }, [loaded, total, sceneReady]);

  useEffect(() => {
    let lastRendered = -1;

    const tick = () => {
      const current = displayedRef.current;
      const target = targetRef.current;

      let next = current + (target - current) * smoothingAlpha;

      if (Math.abs(target - next) < snapEpsilon) {
        next = target;
      }

      next = Math.max(0, Math.min(100, next));
      displayedRef.current = next;

      if (Math.abs(next - lastRendered) >= 0.1) {
        lastRendered = next;
        setDisplayed(next);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [smoothingAlpha, snapEpsilon]);

  useEffect(() => {
    if (phase !== "loading") return;

    const visuallyComplete = displayed >= completeThreshold;

    if (!visuallyComplete || !sceneReady) return;

    const elapsed = performance.now() - mountedAtRef.current;
    const remaining = Math.max(0, minDisplayMs - elapsed);

    minDisplayTimerRef.current = window.setTimeout(() => {
      setPhase("exiting");
    }, remaining);

    return () => {
      if (minDisplayTimerRef.current !== null) {
        clearTimeout(minDisplayTimerRef.current);
      }
    };
  }, [displayed, sceneReady, phase, minDisplayMs, completeThreshold]);

  useEffect(() => {
    if (phase !== "exiting") return;

    exitTimerRef.current = window.setTimeout(() => {
      setPhase("done");

    if (!finishedCalledRef.current) {
        finishedCalledRef.current = true;
        onFinished();
      }
    }, exitDurationMs);

    return () => {
      if (exitTimerRef.current !== null) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, [phase, exitDurationMs, onFinished]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (minDisplayTimerRef.current !== null) clearTimeout(minDisplayTimerRef.current);
      if (exitTimerRef.current !== null) clearTimeout(exitTimerRef.current);
    };
  }, []);


  return {
    displayed,
    phase,
    isVisible: phase !== "done",
    isExiting: phase === "exiting",
    active,
    progress,
  };
}