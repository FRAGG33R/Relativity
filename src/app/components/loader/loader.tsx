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
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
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

      {/* Perspective grid background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="perspective-grid opacity-[0.015]" />
      </div>

      {/* Animated impossible cube */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="impossible-structure" style={{ '--progress': displayed } as any}>
          {/* Main isometric structure */}
          <div className="iso-container">
            {/* Front face */}
            <div className="iso-face iso-front">
              <div className="face-grid" />
            </div>
            
            {/* Right face */}
            <div className="iso-face iso-right">
              <div className="face-grid" />
            </div>
            
            {/* Top face */}
            <div className="iso-face iso-top">
              <div className="face-grid" />
            </div>

            {/* Staircase elements */}
            <div className="stairs-container">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="stair-step"
                  style={{
                    animationDelay: `${i * 0.12}s`,
                    opacity: displayed > i * 12.5 ? 1 : 0.15,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center select-none">
        {/* Project title */}
        <p
          className="loader-enter font-mono text-[9px] uppercase tracking-[0.45em] text-stone-dim/50"
          style={{ animationDelay: "0.2s" }}
        >
          The Relative Impossible
        </p>

        {/* Ornamental corner brackets */}
        <div className="loader-enter relative mt-9 mb-8" style={{ animationDelay: "0.4s" }}>
          <div className="corner-bracket corner-tl" />
          <div className="corner-bracket corner-tr" />
          <div className="corner-bracket corner-bl" />
          <div className="corner-bracket corner-br" />
          
          {/* Percentage — hero element with perspective */}
          <div className="percentage-display">
            <span className="font-serif text-[clamp(6rem,16vw,13rem)] leading-none tracking-tight text-stone/95 tabular-nums">
              {pct}
            </span>
            <span className="font-serif text-[clamp(2rem,5vw,4rem)] leading-none tracking-tight text-stone-dim/40 ml-2">
              %
            </span>
          </div>
        </div>

        {/* Geometric progress indicator */}
        <div
          className="loader-enter relative"
          style={{ animationDelay: "0.6s" }}
        >
          {/* Progress ring */}
          <svg className="progress-ring" width="200" height="6" viewBox="0 0 200 6">
            <defs>
              <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e8e4de" stopOpacity="0.08" />
                <stop offset="50%" stopColor="#e8e4de" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#e8e4de" stopOpacity="0.08" />
              </linearGradient>
            </defs>
            
            {/* Background track */}
            <rect x="0" y="2" width="200" height="1" fill="url(#progress-gradient)" opacity="0.3" />
            
            {/* Progress fill */}
            <rect 
              x="0" 
              y="0" 
              width={displayed * 2} 
              height="6" 
              fill="#e8e4de"
              opacity="0.3"
              style={{ transition: 'width 0.3s ease-out' }}
            />
            
            {/* Active progress line */}
            <rect 
              x="0" 
              y="2.5" 
              width={displayed * 2} 
              height="1" 
              fill="#e8e4de"
              opacity="0.7"
              style={{ transition: 'width 0.3s ease-out' }}
            />
            
            {/* Progress markers */}
            {[0, 25, 50, 75, 100].map((mark) => (
              <circle
                key={mark}
                cx={mark * 2}
                cy="3"
                r="1.5"
                fill={displayed >= mark ? "#e8e4de" : "#4a4744"}
                opacity={displayed >= mark ? 0.5 : 0.2}
                style={{ transition: 'all 0.4s ease-out' }}
              />
            ))}
          </svg>
          
          {/* Progress percentage labels */}
          <div className="flex justify-between mt-3 px-px">
            {[0, 25, 50, 75, 100].map((mark) => (
              <span
                key={mark}
                className="font-mono text-[7px] tracking-wider"
                style={{
                  color: displayed >= mark ? 'rgba(232, 228, 222, 0.35)' : 'rgba(74, 71, 68, 0.25)',
                  transition: 'color 0.4s ease-out'
                }}
              >
                {mark}
              </span>
            ))}
          </div>
        </div>

        {/* Status */}
        <p
          className="loader-enter mt-8 font-mono text-[8px] uppercase tracking-[0.35em] text-stone-dim/30"
          style={{ animationDelay: "0.8s" }}
        >
          <span className="inline-block perspective-shift">Loading</span>
          {' '}
          <span className="inline-block perspective-shift" style={{ animationDelay: "0.15s" }}>Experience</span>
        </p>

        {/* Subtitle */}
        <p
          className="loader-enter mt-4 font-mono text-[7px] uppercase tracking-[0.3em] text-stone-dim/20 max-w-xs text-center"
          style={{ animationDelay: "1s" }}
        >
          Reality changes depending on where you stand
        </p>
      </div>
    </div>
  );
}
