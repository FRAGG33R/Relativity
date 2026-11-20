import { useLoaderController } from "@/hooks/useLoaderController";
import FilmGrain from "./film-grain";
import AnimatedCube from "./animated-cube";
import GeometricProgressBar from "./geometric-progress-bar";

export default function Loader({ onFinished }: { onFinished: () => void }) {
  const { displayed, phase } = useLoaderController({
    onFinished,
  });

  if (phase === "done") return null;

  const pct = Math.floor(displayed);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background"
      style={{
        clipPath: phase === "exiting" ? "inset(50% 0 50% 0)" : "inset(0 0 0 0)",
        transition: "clip-path 1.3s cubic-bezier(0.76, 0, 0.24, 1)",
        willChange: "clip-path",
      }}
    >
      <FilmGrain />
      {/* Gallery frame */}
      <div className="absolute inset-5 border border-white/3 pointer-events-none" />

      {/* Perspective grid background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="perspective-grid opacity-[0.015]" />
      </div>

      {/* Animated cube */}
      <AnimatedCube displayed={displayed} />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center select-none px-6 scale-[0.85] md:scale-100">
        <p
          className="loader-enter font-mono mb-1 text-[10px] uppercase tracking-[0.45em] text-stone-dim"
          style={{ animationDelay: "0.2s" }}
        >
          The Relative Impossible
        </p>

        <div
          className="loader-enter relative"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="corner-bracket corner-tl" />
          <div className="corner-bracket corner-tr" />
          <div className="corner-bracket corner-bl" />
          <div className="corner-bracket corner-br" />

          {/* Percentage */}
          {/*
            Fixed-size box: an invisible "100%" reserves the widest possible
            footprint, and the live value is centered on top of it, so the
            corner brackets never shift as digits change width.
          */}
          <div className="percentage-display grid px-4">
            <div
              aria-hidden
              className="invisible col-start-1 row-start-1 flex items-baseline"
            >
              <span className="font-serif text-[clamp(6rem,16vw,13rem)] leading-none tracking-tight">
                100
              </span>
              <span className="font-serif text-[clamp(2rem,5vw,4rem)] leading-none tracking-tight ml-2">
                %
              </span>
            </div>
            <div className="col-start-1 row-start-1 flex items-baseline justify-center">
              <span className="font-serif text-[clamp(6rem,16vw,13rem)] leading-none tracking-tight text-stone tabular-nums">
                {pct}
              </span>
              <span className="font-serif text-[clamp(2rem,5vw,4rem)] leading-none tracking-tight text-stone-dim ml-2">
                %
              </span>
            </div>
          </div>
        </div>

        {/* Geometric progress indicator */}
        <GeometricProgressBar displayed={displayed} />
        <p
          className="loader-enter mt-8 font-mono text-[10px] uppercase tracking-[0.35em] text-stone-dim"
          style={{ animationDelay: "0.8s" }}
        >
          <span className="inline-block perspective-shift">Loading</span>{" "}
          <span
            className="inline-block perspective-shift"
            style={{ animationDelay: "0.15s" }}
          >
            Experience
          </span>
        </p>
        <p
          className="loader-enter mt-4 font-mono text-[8px] uppercase tracking-[0.3em] text-stone-dim max-w-xs text-center"
          style={{ animationDelay: "1s" }}
        >
          Reality changes depending on where you stand
        </p>
      </div>
    </div>
  );
}
