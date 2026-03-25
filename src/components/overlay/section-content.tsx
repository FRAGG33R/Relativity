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
      <div className={`relative max-w-xl ${textAlign} flex flex-col ${blockAlign}`}>
        <span
          className={`absolute -top-28 font-serif text-[10rem] leading-none text-stone/3 select-none pointer-events-none ${ghostAlign}`}
        >
          {index}
        </span>

        <div
          className={`w-px h-12 bg-linear-to-b from-stone/50 to-transparent mb-6 ${align === "center" ? "mx-auto" : ""}`}
        />

        <p className="font-mono text-[10px] md:text-[11.5px] tracking-[0.45em] text-stone/50 uppercase mb-5">
          Stand {index}
        </p>

        <div
          className={`h-px w-24 bg-stone/30 ${lineOrigin} ${
            align === "right" ? "ml-auto" : align === "center" ? "mx-auto" : ""
          }`}
        />

        <h2 className="mt-6 font-sans text-[clamp(1.25rem,2.2vw,2rem)] font-extralight uppercase tracking-[0.08em] text-stone leading-[1.15]">
          {title}
        </h2>

        <p className="mt-6 font-mono text-[14px] md:text-[16px] tracking-[0.04em] text-stone/55 leading-loose max-w-[440px]">
          {body}
        </p>
      </div>
    </div>
  );
}
