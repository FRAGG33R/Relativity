interface SectionContentProps {
  index: string;
  title: string;
  body: string;
  opacity: number;
  translateY: number;
  align: "left" | "center" | "right";
}

export function SectionContent({
  index,
  title,
  body,
  opacity,
  translateY,
  align,
}: SectionContentProps) {
  const wrapperAlign = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  }[align];

  const textAlign = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  const padding = {
    left: "pl-10 md:pl-16 lg:pl-24",
    center: "px-8",
    right: "pr-10 md:pr-16 lg:pr-24",
  }[align];

  const lineOrigin = {
    left: "origin-left",
    center: "origin-center",
    right: "origin-right",
  }[align];

  const blockAlign = {
    left: "items-start",
    center: "items-center",
    right: "items-end",
  }[align];

  const ghostAlign = {
    left: "-left-4",
    center: "left-1/2 -translate-x-1/2",
    right: "-right-4",
  }[align];

  return (
    <div
      className={`flex w-full ${wrapperAlign} ${padding}`}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        willChange: "opacity, transform",
      }}
    >
      <div className={`relative max-w-md ${textAlign} flex flex-col ${blockAlign}`}>
        {/* Large ghost number — hero-quality atmosphere */}
        <span
          className={`absolute -top-24 font-serif text-[9rem] leading-none text-white/2.5 select-none pointer-events-none ${ghostAlign}`}
        >
          {index}
        </span>

        {/* Vertical accent line — matches hero */}
        <div
          className={`w-px h-12 bg-linear-to-b from-stone/40 to-transparent mb-6 ${align === "center" ? "mx-auto" : ""}`}
        />

        {/* Overline — same as hero (The Relative Impossible) */}
        <p className="font-mono text-[10px] md:text-[11.5px] tracking-[0.45em] text-stone/40 uppercase mb-5">
          Stand {index}
        </p>

        {/* Divider line — matches hero h-px w-24 */}
        <div
          className={`h-px w-24 bg-stone/25 ${lineOrigin} ${
            align === "right" ? "ml-auto" : align === "center" ? "mx-auto" : ""
          }`}
        />

        {/* Title — hero title typography (font-extralight uppercase) */}
        <h2 className="mt-6 font-sans text-[clamp(1.6rem,3.5vw,2.75rem)] font-extralight uppercase tracking-[0.12em] text-stone/90 leading-[1.1]">
          {title}
        </h2>

        {/* Body — hero description style (font-mono, stone/50, tight tracking) */}
        <p className="mt-6 font-mono text-[10px] md:text-[11px] tracking-[0.06em] text-stone/50 leading-[2.4] max-w-[320px]">
          {body}
        </p>
      </div>
    </div>
  );
}
