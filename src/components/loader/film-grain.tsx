export default function FilmGrain() {
	return (
		<svg
        className="fixed inset-0 h-full w-full pointer-events-none opacity-[0.035]"
        aria-hidden="true"
      >
        <filter id="loader-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.65"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#loader-noise)" />
      </svg>
	);
}