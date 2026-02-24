import { memo } from "react";

const PROGRESS_MARKERS = [0, 25, 50, 75, 100] as const;

const GeometricProgressBar = memo(function GeometricProgressBar({ displayed }: { displayed: number }) {
	return (
		<div
          className="loader-enter relative "
          style={{ animationDelay: "0.6s" }}
        >
          {/* Progress ring */}
          <svg className="progress-ring" width="200" height="6" viewBox="0 0 200 6">
            <defs>
              <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#e8e4de" stopOpacity="0.08" />
                <stop offset="50%" stopColor="#e8e4de" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#e8e4de" stopOpacity="0.08" />
              </linearGradient>
            </defs>
            
            {/* Background track */}
            <rect x="0" y="2" width="200" height="1" fill="url(#progress-gradient)" opacity="0.3" />
            
            {/* Progress fill */}
            <rect 
              x="0" 
              y="0" 
              width={displayed * 2} 
              height="6" 
              fill="#e8e4de"
              opacity="0.3"
              style={{ transition: 'width 0.3s ease-out' }}
            />
            
            {/* Active progress line */}
            <rect 
              x="0" 
              y="2.5" 
              width={displayed * 2} 
              height="1" 
              fill="#e8e4de"
              opacity="0.7"
              style={{ transition: 'width 0.3s ease-out' }}
            />
            
            {/* Progress markers */}
            {PROGRESS_MARKERS.map((mark) => (
              <circle
                key={mark}
                cx={mark * 2}
                cy="3"
                r="1.5"
                fill={displayed >= mark ? "#e8e4de" : "#4a4744"}
                opacity={displayed >= mark ? 1 : 0.5}
                style={{ transition: 'all 0.4s ease-out' }}
              />
            ))}
          </svg>
          
          {/* Progress percentage labels */}
          <div className="flex justify-between mt-3 px-px">
            {[0, 25, 50, 75, 100].map((mark) => (
              <span
                key={mark}
                className="font-mono text-[7px] tracking-wider"
                style={{
                  color: displayed >= mark ? 'rgba(232, 228, 222, 0.65)' : 'rgba(74, 71, 68, 0.35)',
                  transition: 'color 0.4s ease-out'
                }}
              >
                {mark}
              </span>
            ))}
          </div>
        </div>

	)
});

export default GeometricProgressBar;