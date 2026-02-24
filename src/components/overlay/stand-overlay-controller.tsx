"use client";

import { useState, useEffect } from "react";
import { STANDS, useStandStore } from "@/stores/useStandStore";
import { useWheelStands } from "@/hooks/useWheelStands";
import { Logo } from "./logo";
import { HeroSection } from "./hero-section";
import { SectionContent } from "./section-content";
import { SectionNav } from "./section-nav";

const SECTION_STANDS = STANDS.filter((s) => s.overlay.type === "section");
const SECTION_NAMES = SECTION_STANDS.map(
  (s) => s.overlay.title,
) as readonly string[];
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
  const contentVisible =
    !isTransitioning && displayedIndex === currentIndex;

  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      <Logo onLogoClick={() => goToStand(0)} />

      <SectionNav
        sections={SECTION_NAMES}
        activeIndex={currentIndex}
        onNavigate={(i) => goToStand(i + 1)}
      />

      <div className="absolute inset-5 border border-white/3 pointer-events-none" />

      {/* Stand content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-full transition-opacity ease-out"
          style={{
            opacity: contentVisible ? 1 : 0,
            transitionDuration: `${CONTENT_FADE_MS}ms`,
          }}
        >
          {stand.overlay.type === "hero" ? (
            <div className="flex justify-center">
              <HeroSection opacity={1} />
            </div>
          ) : (
            <SectionContent
              index={stand.overlay.index!}
              title={stand.overlay.title}
              body={stand.overlay.body}
              opacity={1}
              translateY={0}
              align={ALIGN[(displayedIndex - 1) % ALIGN.length]}
            />
          )}
        </div>
      </div>

      {/* Stand indicator dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 pointer-events-auto">
        {STANDS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goToStand(i)}
            className={`w-1.5 h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
              i === currentIndex
                ? "bg-stone/70 scale-150"
                : "bg-white/15 hover:bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
