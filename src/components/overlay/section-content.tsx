interface SectionContentProps {
  index: string;
  title: string;
  body: string;
  align: "left" | "center" | "right";
  total: number;
}

const CHAPTER_SUBTITLE: Record<string, string> = {
  "01": "Orientation",
  "02": "Perspective",
  "03": "Observation",
  "04": "Inversion",
  "05": "Skepticism",
  "06": "Recognition",
  "07": "Adaptation",
  "08": "Reconciliation",
  "09": "Revelation",
};

export function SectionContent({
  index,
  title,
  body,
  align,
  total,
}: SectionContentProps) {
  const subtitle = CHAPTER_SUBTITLE[index] ?? "Observation";
  const highOpacityStand = ["02", "05", "08"].includes(index);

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
    left: "pl-9 pr-9 md:pr-0 md:pl-16 lg:pl-24",
    center: "px-9 md:px-8",
    right: "pr-9 pl-9 md:pl-0 md:pr-16 lg:pr-24",
  }[align];

  const blockAlign = {
    left: "items-start",
    center: "items-center",
    right: "items-end",
  }[align];

  const lineOrigin = {
    left: "origin-left",
    center: "origin-center",
    right: "origin-right",
  }[align];

  const ghostOffset = {
    left: "-top-14 md:-top-28 -left-3 md:-left-8",
    center: "-top-14 md:-top-28 left-1/2 -translate-x-1/2",
    right: "-top-14 md:-top-28 -right-3 md:-right-8",
  }[align];

  return (
    <div className={`relative flex w-full ${wrapperAlign} ${padding}`}>
      <div
        className={`relative max-w-xl flex flex-col ${textAlign} ${blockAlign}`}
      >
        {/* Ghost numeral — floating watermark */}
        <span
          className={`ghost-numeral ${highOpacityStand ? "ghost-numeral-high-opacity" : ""} absolute font-serif italic text-[clamp(6rem,14vw,16rem)] leading-none text-stone select-none pointer-events-none ${ghostOffset}`}
          style={{ fontFamily: "var(--font-eb-garamond), serif" }}
          aria-hidden
        >
          {index}
        </span>

        {/* Vertical accent line */}
        <div
          className="section-line-drop w-px h-10 md:h-14 bg-linear-to-b from-stone/55 to-transparent mb-5 md:mb-7"
          style={{ animationDelay: "0.2s" }}
        />

        {/* Chapter meta */}
        <div
          className="section-reveal flex items-center gap-2 md:gap-3 mb-4 md:mb-5"
          style={{ animationDelay: "0.4s" }}
        >
          <span className="font-mono text-[10px] md:text-[14px] tracking-[0.3em] md:tracking-[0.4em] text-stone/60 uppercase">
            Frame {index}
          </span>
          <span className="w-3 h-px bg-stone/45" />
          <span
            className="text-[12px] md:text-[14px] tracking-[0.04em] text-stone/75 italic lowercase"
            style={{ fontFamily: "var(--font-eb-garamond), serif" }}
          >
            {subtitle}
          </span>
        </div>

        {/* Horizontal line */}
        <div
          className={`section-line-expand h-px w-16 bg-stone/35 ${lineOrigin}`}
          style={{ animationDelay: "0.55s" }}
        />

        {/* Title */}
        <h2
          className="section-reveal mt-5 md:mt-7 font-sans text-[clamp(1.1rem,2.4vw,2.15rem)] font-extralight uppercase tracking-widest text-stone leading-[1.15] max-w-[18ch]"
          style={{ animationDelay: "0.7s" }}
        >
          {title}
        </h2>

        {/* Body — literary italic serif */}
        <p
          className="section-reveal mt-4 md:mt-6 text-[clamp(0.9rem,1.25vw,1.2rem)] tracking-[0.005em] text-stone/75 leading-[1.6] md:leading-[1.7] max-w-[34ch] md:max-w-[44ch] italic"
          style={{
            animationDelay: "0.85s",
            fontFamily: "var(--font-eb-garamond), serif",
          }}
        >
          {body}
        </p>

        {/* Signature — elegant meta footer */}
        <div
          className="section-reveal mt-6 md:mt-10 flex items-center gap-2.5"
          style={{ animationDelay: "1.05s" }}
        >
          <span className="block w-1 h-1 rounded-full bg-stone/45" />
          <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-stone/40">
            {index} &mdash; {String(total - 1).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
