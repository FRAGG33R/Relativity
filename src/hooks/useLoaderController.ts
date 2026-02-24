import { useProgress } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";

type LoaderPhase = "loading" | "exiting" | "done";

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
  const { progress, active } = useProgress();

  const [displayed, setDisplayed] = useState(0);
  const [phase, setPhase] = useState<LoaderPhase>("loading");

  const rafRef = useRef<number | null>(null);
  const minDisplayTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  const displayedRef = useRef(0);
  const targetRef = useRef(0);
  const mountedAtRef = useRef(performance.now());
  const finishedCalledRef = useRef(false);

  targetRef.current = Math.max(0, Math.min(100, progress));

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
    const sourceComplete = progress >= 100 && !active;

    if (!visuallyComplete || !sourceComplete) return;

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
  }, [displayed, progress, active, phase, minDisplayMs, completeThreshold]);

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