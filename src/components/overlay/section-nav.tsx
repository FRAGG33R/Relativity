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
    <nav className="absolute right-10 md:right-12 top-1/2 -translate-y-1/2 flex flex-col gap-5 items-end">
      {sections.map((section, i) => {
        const isActive = activeIndex === i + 1;
        return (
          <button
            key={section}
            onClick={() => onNavigate(i)}
            className="pointer-events-auto flex items-center gap-4 cursor-pointer group flex-row-reverse"
          >
            <div
              className={`h-px transition-all duration-700 ease-out shrink-0 ${
                isActive
                  ? "w-8 bg-stone/70"
                  : "w-3 bg-stone/10 group-hover:w-6 group-hover:bg-stone/30"
              }`}
            />
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-all duration-700 ease-out ${
                isActive
                  ? "text-stone/80"
                  : "text-stone/25 group-hover:text-stone/50"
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
