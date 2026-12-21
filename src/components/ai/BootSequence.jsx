import { useEffect } from "react";
import "./boot.css";

const GAUGE_RADIUS = 80;
const GAUGE_ARC = 2 * Math.PI * GAUGE_RADIUS * 0.75; // 270° sweep
const TICK_COUNT = 28;
const SEGMENT_COUNT = 12;

export const BootSequence = ({ onDone }) => {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onDone();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onDone]);

  const handleAnimationEnd = (event) => {
    if (event.target === event.currentTarget) onDone();
  };

  return (
    <div
      role="status"
      aria-label="Starting AI mode"
      onClick={onDone}
      onAnimationEnd={handleAnimationEnd}
      className="boot fixed inset-0 z-[60] flex cursor-pointer flex-col items-center justify-center bg-black"
    >
      <div className="boot-scanline" aria-hidden="true" />

      <div className="boot-dash flex flex-col items-center" aria-hidden="true">
        <svg viewBox="0 0 200 200" className="size-64 md:size-80">
          {Array.from({ length: TICK_COUNT }, (_, i) => {
            const angle = -135 + (270 / (TICK_COUNT - 1)) * i;
            const isMajor = i % 3 === 0;
            return (
              <line
                key={i}
                x1="100"
                y1={isMajor ? 8 : 12}
                x2="100"
                y2="20"
                transform={`rotate(${angle} 100 100)`}
                className="boot-tick"
                style={{ animationDelay: `${400 + i * 22}ms` }}
              />
            );
          })}

          <circle
            cx="100"
            cy="100"
            r={GAUGE_RADIUS}
            className="boot-track"
            strokeDasharray={`${GAUGE_ARC} 999`}
            transform="rotate(135 100 100)"
          />
          <circle
            cx="100"
            cy="100"
            r={GAUGE_RADIUS}
            className="boot-sweep"
            strokeDasharray={`${GAUGE_ARC} 999`}
            style={{ "--arc": GAUGE_ARC }}
            transform="rotate(135 100 100)"
          />

          <g className="boot-needle">
            <line x1="100" y1="100" x2="100" y2="34" />
            <circle cx="100" cy="100" r="5" />
          </g>
        </svg>

        <div className="mt-6 flex gap-1.5">
          {Array.from({ length: SEGMENT_COUNT }, (_, i) => (
            <span
              key={i}
              className="boot-segment"
              style={{ animationDelay: `${600 + i * 60}ms` }}
            />
          ))}
        </div>

        <div className="relative mt-6 h-6 w-72 text-center font-mono text-sm tracking-[0.3em]">
          <span className="boot-label-check absolute inset-0">
            SYSTEM CHECK
          </span>
          <span className="boot-label-ready absolute inset-0">
            AI MODE ONLINE
          </span>
        </div>
      </div>
    </div>
  );
};
