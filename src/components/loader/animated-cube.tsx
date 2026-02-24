import { memo } from "react";
const STAIR_STEPS = Array.from({ length: 8 });

const AnimatedCube = memo(function AnimatedCube({ displayed }: { displayed: number }) {
	return (
		<div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="impossible-structure" style={{ '--progress': displayed } as any}>
          {/* Main isometric structure */}
          <div className="iso-container">
            {/* Front face */}
            <div className="iso-face iso-front">
              <div className="face-grid" />
            </div>
            
            {/* Right face */}
            <div className="iso-face iso-right">
              <div className="face-grid" />
            </div>
            
            {/* Top face */}
            <div className="iso-face iso-top">
              <div className="face-grid" />
            </div>

            {/* Staircase elements */}
            <div className="stairs-container">
              {STAIR_STEPS.map((_, i) => (
                <div
                  key={i}
                  className="stair-step"
                  style={{
                    animationDelay: `${i * 0.12}s`,
                    opacity: displayed > i * 12.5 ? 1 : 0.15,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
	);
});

export default AnimatedCube;