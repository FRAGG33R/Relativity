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
  const contentVisible = !isTransitioning && displayedIndex === currentIndex;

  return (
    <div className="fixed inset-0 z-10 pointer-events-none">
      {/* Vignette — frames the 3D scene, aids text readability */}
      <div className="absolute inset-0 scene-vignette pointer-events-none" />

      {/* Logo */}
      <Logo onLogoClick={() => goToStand(0)} />

      {/* Stand counter — top right */}
      <div className="absolute top-8 right-8 md:right-10 flex items-center gap-3">
        <span className="font-mono text-[9px] tracking-[0.3em] text-stone-dim/40">
          {String(currentIndex + 1).padStart(2, "0")}
        </span>
        <div className="w-4 h-px bg-stone-dim/20" />
        <span className="font-mono text-[9px] tracking-[0.3em] text-stone-dim/25">
          {String(STANDS.length).padStart(2, "0")}
        </span>
      </div>

      {/* Section nav */}
      <SectionNav
        sections={SECTION_NAMES}
        activeIndex={currentIndex}
        onNavigate={(i) => goToStand(i + 1)}
      />

      {/* Subtle frame border */}
      <div className="absolute inset-5 border border-white/2.5 pointer-events-none" />

      {/* Content area */}
      <div
        className="absolute inset-0 transition-opacity ease-out"
        style={{
          opacity: contentVisible ? 1 : 0,
          transitionDuration: `${CONTENT_FADE_MS}ms`,
        }}
      >
        {stand.overlay.type === "hero" ? (
          <HeroSection />
        ) : (
          <div className="absolute inset-0 flex items-center">
            <SectionContent
              index={stand.overlay.index!}
              title={stand.overlay.title}
              body={stand.overlay.body}
              opacity={1}
              translateY={0}
              align={ALIGN[(displayedIndex - 1) % ALIGN.length]}
            />
          </div>
        )}
      </div>

      {/* Stand indicator — editorial dashes */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-auto">
        {STANDS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goToStand(i)}
            className={`h-px transition-all duration-700 ease-out cursor-pointer ${
              i === currentIndex
                ? "w-6 bg-stone/60"
                : "w-2.5 bg-white/10 hover:bg-white/25 hover:w-4"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
