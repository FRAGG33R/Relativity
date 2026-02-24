interface SectionNavProps {
  sections: readonly string[];
  activeIndex: number;
  onNavigate: (index: number) => void;
}

export function SectionNav({
  sections,
  activeIndex,
  onNavigate,
}: SectionNavProps) {
  return (
    <nav className="absolute left-8 md:left-10 bottom-10 flex flex-col gap-5">
      {sections.map((section, i) => {
        const isActive = activeIndex === i + 1;
        return (
          <button
            key={section}
            onClick={() => onNavigate(i)}
            className="pointer-events-auto flex items-center gap-3 cursor-pointer group"
          >
            <div
              className={`h-px transition-all duration-700 ease-out ${
                isActive ? "w-7 bg-stone/80" : "w-3 bg-white/8 group-hover:w-5 group-hover:bg-stone/30"
              }`}
            />
            <span
              className={`font-mono text-[9px] uppercase tracking-[0.2em] transition-all duration-700 ease-out ${
                isActive
                  ? "text-stone/90"
                  : "text-stone-dim/40 group-hover:text-stone-dim/70"
              }`}
            >
              {section}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
