"use client";

import { useState, useEffect } from "react";
import { STANDS, useStandStore } from "@/stores/useStandStore";
import { useWheelStands } from "@/hooks/useWheelStands";
import { Logo } from "./logo";
import { HeroSection } from "./hero-section";
import { SectionContent } from "./section-content";

const ALIGN: ("left" | "center" | "right")[] = ["left", "center", "right"];
const CONTENT_FADE_MS = 400;

export function StandOverlayController() {
  useWheelStands();

  const currentIndex = useStandStore((s) => s.currentIndex);
  const isTransitioning = useStandStore((s) => s.isTransitioning);
  const loaderDone = useStandStore((s) => s.loaderDone);
  const goToStand = useStandStore((s) => s.goToStand);

  const [displayedIndex, setDisplayedIndex] = useState(0);
  const [overlayReady, setOverlayReady] = useState(false);

  useEffect(() => {
    if (loaderDone) {
      const timer = setTimeout(() => setOverlayReady(true), 200);
      return () => clearTimeout(timer);
    }
  }, [loaderDone]);

  useEffect(() => {
    if (currentIndex !== displayedIndex) {
      const timer = setTimeout(() => {
        setDisplayedIndex(currentIndex);
      }, CONTENT_FADE_MS);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, displayedIndex]);

  if (!overlayReady) return null;

  const stand = STANDS[displayedIndex];
  const contentVisible = !isTransitioning && displayedIndex === currentIndex;
  const isHero = stand.overlay.type === "hero";

  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      {/* Vignette */}
      <div className="absolute inset-0 scene-vignette pointer-events-none" />

      {/* Logo */}
      <Logo onLogoClick={() => goToStand(0)} />

      {/* Top-right frame counter */}
      <div className="absolute top-9 md:top-10 right-9 md:right-12 flex flex-col items-end gap-1.5 md:gap-2">
        <span className="font-mono text-[9px] tracking-[0.45em] text-stone/35 uppercase">
          Frame
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-[0.25em] text-stone/70">
            {String(currentIndex).padStart(2, "0")}
          </span>
          <div className="w-5 h-px bg-stone/25" />
          <span className="font-mono text-[11px] tracking-[0.25em] text-stone/35">
            {String(STANDS.length - 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Frame border — subtle edge */}
      <div className="absolute inset-5 border border-stone/8 pointer-events-none" />

      {/* Content area */}
      <div
        className="absolute inset-0 transition-opacity ease-out"
        style={{
          opacity: contentVisible ? 1 : 0,
          transitionDuration: `${CONTENT_FADE_MS}ms`,
        }}
      >
        {isHero ? (
          <HeroSection />
        ) : (
          <div className="absolute inset-0 flex items-center">
            <SectionContent
              key={displayedIndex}
              index={stand.overlay.index!}
              title={stand.overlay.title}
              body={stand.overlay.body}
              align={ALIGN[(displayedIndex - 1) % ALIGN.length]}
              total={STANDS.length}
            />
          </div>
        )}
      </div>

      {/* Stand indicator dashes with horizon line */}
      <div className="absolute bottom-9 md:bottom-10 left-1/2 -translate-x-1/2 pointer-events-auto">
        <div className="relative flex items-center gap-2 md:gap-2.5 px-6 md:px-8">
          {/* Horizon line behind dashes */}
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 horizon-sweep bg-linear-to-r from-transparent via-stone/15 to-transparent" />

          {STANDS.map((s, i) => {
            const active = i === currentIndex;
            return (
              <button
                key={s.id}
                onClick={() => goToStand(i)}
                aria-label={`Go to ${s.overlay.title}`}
                className="group relative cursor-pointer p-1 -m-1"
              >
                <span
                  className={`block transition-all duration-700 ease-out ${
                    active
                      ? "w-7 h-[2px] bg-stone/75"
                      : "w-3 h-px bg-stone/25 group-hover:bg-stone/50 group-hover:w-5"
                  }`}
                />
                {active && (
                  <span className="absolute left-1/2 -translate-x-1/2 -top-2 w-1 h-1 rounded-full bg-stone/60" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
