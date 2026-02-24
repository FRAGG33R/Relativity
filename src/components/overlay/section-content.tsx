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
    left: "pl-8 md:pl-20 lg:pl-32",
    center: "px-8",
    right: "pr-8 md:pr-20 lg:pr-32",
  }[align];

  const lineOrigin = {
    left: "origin-left",
    center: "origin-center",
    right: "origin-right",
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
      <div className={`max-w-md ${textAlign}`}>
        <span className="font-mono text-[9px] tracking-[0.3em] text-stone-dim">
          {index}
        </span>

        <div
          className={`mt-3 h-px w-10 bg-stone/15 ${lineOrigin} ${
            align === "right" ? "ml-auto" : align === "center" ? "mx-auto" : ""
          }`}
        />

        <h2 className="mt-6 font-sans text-[clamp(1.25rem,3.5vw,2.75rem)] font-extralight uppercase tracking-[0.14em] text-stone leading-tight">
          {title}
        </h2>

        <p className="mt-5 font-sans text-[13px] font-light leading-[1.9] text-stone-muted/80">
          {body}
        </p>
      </div>
    </div>
  );
}
