interface ScrollProgressProps {
  progress: number;
}

export function ScrollProgress({ progress }: ScrollProgressProps) {
  return (
    <div className="absolute right-8 md:right-10 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
      <span
        className="font-mono text-[8px] tracking-[0.2em] text-stone-dim/60 uppercase"
        style={{ writingMode: "vertical-rl" }}
      >
        Progress
      </span>

      <div className="relative h-28 w-px bg-white/6">
        <div
          className="absolute top-0 left-0 w-full bg-stone/40 transition-[height] duration-300 ease-out"
          style={{ height: `${progress * 100}%` }}
        />
        <div
          className="absolute left-1/2 h-[5px] w-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-stone transition-[top] duration-300 ease-out"
          style={{ top: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}
