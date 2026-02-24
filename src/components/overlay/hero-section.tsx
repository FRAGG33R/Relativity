export function HeroSection() {
  return (
    <div className="absolute inset-0">
      {/* Main content — anchored bottom-left, out of the artwork's way */}
      <div className="absolute bottom-24 md:bottom-28 left-10 md:left-16 lg:left-24">
        {/* Vertical accent line */}
        <div
          className="hero-reveal w-px h-14 bg-linear-to-b from-stone/20 to-transparent mb-8"
          style={{ animationDelay: "0.2s" }}
        />

        {/* Overline / edition label */}
        <p
          className="hero-reveal font-mono text-[8px] md:text-[9px] tracking-[0.5em] text-stone-dim/50 uppercase mb-5"
          style={{ animationDelay: "0.4s" }}
        >
          The Relative Impossible
        </p>

        {/* Title — staggered lines with "of" de-emphasised */}
        <h1>
          <span
            className="hero-reveal block font-sans text-[clamp(2.2rem,6vw,5rem)] font-extralight uppercase tracking-[0.14em] text-stone/90 leading-[0.92]"
            style={{ animationDelay: "0.55s" }}
          >
            Frame
          </span>
          <span
            className="hero-reveal block font-sans text-[clamp(1.4rem,3.2vw,2.6rem)] font-extralight uppercase tracking-[0.22em] text-stone/35 leading-[1.6] ml-[0.15em]"
            style={{ animationDelay: "0.7s" }}
          >
            of
          </span>
          <span
            className="hero-reveal block font-sans text-[clamp(2.2rem,6vw,5rem)] font-extralight uppercase tracking-[0.14em] text-stone/90 leading-[0.92]"
            style={{ animationDelay: "0.85s" }}
          >
            Reference
          </span>
        </h1>

        {/* Hairline divider */}
        <div
          className="hero-reveal mt-7 h-px w-20 bg-stone/10 origin-left"
          style={{ animationDelay: "1s" }}
        />

        {/* Description */}
        <p
          className="hero-reveal mt-5 max-w-[280px] font-mono text-[9px] md:text-[10px] tracking-[0.08em] text-stone-muted/45 leading-[2.2]"
          style={{ animationDelay: "1.15s" }}
        >
          An exploration of perspective
          <br />
          and partial truth
        </p>
      </div>

      {/* Scroll indicator — center bottom */}
      <div
        className="hero-reveal absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ animationDelay: "1.8s" }}
      >
        <span className="font-mono text-[7px] tracking-[0.4em] text-stone-dim/30 uppercase">
          Scroll
        </span>
        <div className="w-px h-8 overflow-hidden">
          <div className="w-full h-full bg-stone-dim/40 animate-scroll-line" />
        </div>
      </div>
    </div>
  );
}
