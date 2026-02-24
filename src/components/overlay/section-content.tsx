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
    left: "pl-10 md:pl-20 lg:pl-32",
    center: "px-8",
    right: "pr-10 md:pr-20 lg:pr-32",
  }[align];

  const lineOrigin = {
    left: "origin-left",
    center: "origin-center",
    right: "origin-right",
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
      <div className={`relative max-w-md ${textAlign}`}>
        {/* Large ghost number */}
        <span
          className={`absolute -top-20 font-serif text-[9rem] leading-none text-white/2.5 select-none pointer-events-none ${ghostAlign}`}
        >
          {index}
        </span>

        <span className="font-mono text-[9px] tracking-[0.35em] text-stone-dim/50">
          {index}
        </span>

        <div
          className={`mt-3 h-px w-12 bg-stone/10 ${lineOrigin} ${
            align === "right" ? "ml-auto" : align === "center" ? "mx-auto" : ""
          }`}
        />

        <h2 className="mt-7 font-sans text-[clamp(1.5rem,3.5vw,2.75rem)] font-extralight uppercase tracking-[0.12em] text-stone/85 leading-[1.1]">
          {title}
        </h2>

        <p className="mt-6 font-sans text-[12px] md:text-[13px] font-light leading-loose text-stone-muted/55">
          {body}
        </p>
      </div>
    </div>
  );
}
