export function HeroSection() {
  return (
    <div className="absolute inset-0">
      {/* Main content — anchored bottom-left */}
      <div className="absolute bottom-14 md:bottom-18 left-10 md:left-16 lg:left-24">
        {/* Vertical accent line */}
        <div
          className="hero-reveal w-px h-16 bg-linear-to-b from-stone/40 to-transparent mb-8"
          style={{ animationDelay: "0.2s" }}
        />

        {/* Overline */}
        <p
          className="hero-reveal font-mono text-[10px] md:text-[11.5px] tracking-[0.45em] text-stone/40 uppercase mb-6"
          style={{ animationDelay: "0.4s" }}
        >
          The Relative Impossible
        </p>

        {/* Title */}
        <h1>
          <span
            className="hero-reveal block font-sans text-[clamp(2.6rem,7vw,6rem)] font-extralight uppercase tracking-[0.12em] text-stone leading-[0.92]"
            style={{ animationDelay: "0.55s" }}
          >
            Frame
          </span>
          <span
            className="hero-reveal block  -mt-3 font-serif text-[clamp(1.3rem,2.8vw,2.6rem)] italic tracking-[0.04em] text-stone/30 leading-loose ml-1"
            style={{
              animationDelay: "0.7s",
              fontFamily: "var(--font-eb-garamond), serif",
            }}
          >
			<span>
            of
			</span>
          </span>
          <span
            className="hero-reveal block font-sans text-[clamp(2.6rem,7vw,6rem)] font-extralight uppercase tracking-[0.12em] text-stone leading-[0.92]"
            style={{ animationDelay: "0.85s" }}
          >
            Reference
          </span>
        </h1>

        {/* Divider */}
        <div
          className="hero-reveal mt-8 h-px w-24 bg-stone/25 origin-left"
          style={{ animationDelay: "1s" }}
        />

        {/* Description */}
        <p
          className="hero-reveal mt-6 max-w-[300px] font-mono text-[10px] md:text-[11px] tracking-[0.06em] text-stone/50 leading-[2.4]"
          style={{ animationDelay: "1.15s" }}
        >
          An exploration of perspective
          <br />
          and partial truth
        </p>
      </div>

      {/* Scroll indicator — right side, vertically centered */}
      <div
        className="hero-reveal absolute right-10 md:right-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4"
        style={{ animationDelay: "1.8s" }}
      >
        <span
          className="font-mono text-[10px] tracking-[0.35em] text-stone/60 uppercase"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll to explore
        </span>
        <div className="w-px h-14 overflow-hidden">
          <div className="w-full h-full bg-stone/60 animate-scroll-line" />
        </div>
      </div>
    </div>
  );
}
