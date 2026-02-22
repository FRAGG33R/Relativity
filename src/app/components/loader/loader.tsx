import { useProgress } from "@react-three/drei";
import { useState, useEffect, useRef } from "react";

export default function Loader({ onFinished }: { onFinished: () => void }) {
  const { progress, active } = useProgress();
  const [displayed, setDisplayed] = useState(0);
  const [phase, setPhase] = useState<"loading" | "exiting" | "done">("loading");
  const rafRef = useRef<number>(0);
  const displayedRef = useRef(0);
  const targetRef = useRef(0);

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
      setPhase("exiting");
      const timer = setTimeout(() => {
        setPhase("done");
        onFinished();
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [displayed, active, phase, onFinished]);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0a] transition-opacity duration-1000 ${
        phase === "exiting" ? "opacity-0" : "opacity-100"
      }`}
      style={{ willChange: "opacity" }}
    >
      <span className="font-mono text-[clamp(3rem,12vw,8rem)] font-extralight tracking-[0.08em] text-stone tabular-nums">
        {Math.floor(displayed)}
      </span>

      <div className="mt-6 h-px w-40 bg-white/6 overflow-hidden">
        <div
          className="h-full bg-stone/50 transition-none"
          style={{
            width: `${displayed}%`,
            willChange: "width",
          }}
        />
      </div>

      <span className="mt-4 font-mono text-[9px] uppercase tracking-[0.3em] text-stone-dim">
        Loading
      </span>
    </div>
  );
}