interface LogoProps {
  onLogoClick: () => void;
}

export function Logo({ onLogoClick }: LogoProps) {
  return (
    <div className="absolute top-8 left-8 md:left-10">
      <button
        onClick={onLogoClick}
        className="pointer-events-auto cursor-pointer font-mono text-[10px] uppercase tracking-[0.25em] text-stone/60 transition-colors duration-500 hover:text-stone"
      >
        Relativity
      </button>
    </div>
  );
}
