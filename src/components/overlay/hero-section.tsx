interface HeroSectionProps {
  opacity: number;
}

export function HeroSection({ opacity }: HeroSectionProps) {
  return (
    <div
      className="flex flex-col items-center text-center select-none px-6"
      style={{ opacity, willChange: "opacity" }}
    >
      <h1
        className="animate-fade-up font-sans text-[clamp(2rem,8vw,7.5rem)] font-extralight uppercase tracking-[0.18em] text-stone leading-[0.92]"
      >
        Frame of
        <br />
        Reference
      </h1>

      <div
        className="animate-line-expand mt-8 h-px w-20 bg-stone/20"
        style={{ animationDelay: "0.6s" }}
      />

      <p
        className="animate-fade-in mt-6 max-w-xs font-mono text-[10px] uppercase tracking-[0.2em] text-stone-muted leading-relaxed"
        style={{ animationDelay: "0.9s" }}
      >
        An exploration of perspective and partial truth
      </p>

      <div
        className="animate-fade-in mt-24 flex flex-col items-center gap-2"
        style={{ animationDelay: "1.6s" }}
      >
        <span className="font-mono text-[8px] uppercase tracking-[0.35em] text-stone-dim">
          Scroll
        </span>
        <div className="animate-gentle-pulse h-8 w-px bg-stone-dim" />
      </div>
    </div>
  );
}
