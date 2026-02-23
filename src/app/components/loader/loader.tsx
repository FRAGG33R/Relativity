import { useProgress } from "@react-three/drei";
import { useState, useEffect, useRef } from "react";

const MIN_DISPLAY_MS = 1800;

export default function Loader({ onFinished }: { onFinished: () => void }) {
  const { progress, active } = useProgress();
  const [displayed, setDisplayed] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const rafRef = useRef<number>(0);
  const displayedRef = useRef(0);
  const targetRef = useRef(0);
  const mountRef = useRef(Date.now());

  targetRef.current = progress;

  useEffect(() => {
    const tick = () => {
      const current = displayedRef.current;
      const target = targetRef.current;
      const next = current + (target - current) * 0.04;

      if (Math.abs(target - next) < 0.1) {
        displayedRef.current = target;
      } else {
        displayedRef.current = next;
      }

      setDisplayed(displayedRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    if (displayed >= 99.9 && !active && phase === "loading") {
      const elapsed = Date.now() - mountRef.current;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      const timer = setTimeout(() => setPhase("exiting"), remaining);
      return () => clearTimeout(timer);
    }
  }, [displayed, active, phase]);

  useEffect(() => {
    if (phase === "exiting") {
      const timer = setTimeout(() => {
        setPhase("done");
        onFinished();
      }, 1400);
      return () => clearTimeout(timer);
    }
  }, [phase, onFinished]);

  if (phase === "done") return null;

  const pct = Math.floor(displayed);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]"
      style={{
        clipPath:
          phase === "exiting" ? "inset(50% 0 50% 0)" : "inset(0 0 0 0)",
        transition: "clip-path 1.3s cubic-bezier(0.76, 0, 0.24, 1)",
        willChange: "clip-path",
      }}
    >
      {/* Subtle film grain */}
      <svg
        className="fixed inset-0 h-full w-full pointer-events-none opacity-[0.035]"
        aria-hidden="true"
      >
        <filter id="loader-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#loader-noise)" />
      </svg>

      {/* Gallery frame */}
      <div className="absolute inset-5 border border-white/3 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center select-none">
        {/* Project title */}
        <p
          className="loader-enter font-mono text-[9px] uppercase tracking-[0.45em] text-stone-dim/50"
          style={{ animationDelay: "0.2s" }}
        >
          The Relative Impossible
        </p>

        {/* Divider */}
        <div
          className="loader-enter mt-7 h-px w-12 bg-stone/8"
          style={{ animationDelay: "0.5s" }}
        />

        {/* Percentage — hero element */}
        <div
          className="loader-enter mt-6"
          style={{ animationDelay: "0.35s" }}
        >
          <span className="font-serif text-[clamp(5rem,14vw,11rem)] leading-none tracking-tight text-stone/90 tabular-nums">
            {pct}
          </span>
        </div>

        {/* Progress bar */}
        <div
          className="loader-enter mt-8 h-px w-36 md:w-48 bg-white/4 overflow-hidden"
          style={{ animationDelay: "0.6s" }}
        >
          <div
            className="h-full bg-stone/25"
            style={{ width: `${displayed}%`, willChange: "width" }}
          />
        </div>

        {/* Status */}
        <p
          className="loader-enter mt-5 font-mono text-[8px] uppercase tracking-[0.35em] text-stone-dim/30"
          style={{ animationDelay: "0.8s" }}
        >
          Loading Experience
        </p>
      </div>
    </div>
  );
}
