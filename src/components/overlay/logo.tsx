interface LogoProps {
  onLogoClick: () => void;
}

export function Logo({ onLogoClick }: LogoProps) {
  return (
    <div className="absolute top-8 left-8 md:left-10">
      <button
        onClick={onLogoClick}
        className="pointer-events-auto cursor-pointer flex items-center gap-3 group"
      >
        <span className="inline-block w-[6px] h-[6px] border border-stone/25 rotate-45 transition-all duration-500 group-hover:border-stone/50 group-hover:scale-110" />
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-stone/50 transition-colors duration-500 group-hover:text-stone/80">
          Relativity
        </span>
      </button>
    </div>
  );
}
