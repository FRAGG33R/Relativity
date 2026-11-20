interface LogoProps {
  onLogoClick: () => void;
}

export function Logo({ onLogoClick }: LogoProps) {
  return (
    <div className="absolute top-9 md:top-10 left-9 md:left-12">
      <button
        onClick={onLogoClick}
        className="pointer-events-auto cursor-pointer flex items-center gap-3 md:gap-4 group"
      >
        <span className="inline-block w-2 h-2 border border-stone/50 rotate-45 transition-all duration-500 group-hover:border-stone/80 group-hover:scale-110" />
        <span className="font-mono text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.3em] text-stone/70 transition-colors duration-500 group-hover:text-stone/90">
          Relativity
        </span>
      </button>
    </div>
  );
}
