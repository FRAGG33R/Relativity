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
      {/* Vignette */}
      <div className="absolute inset-0 scene-vignette pointer-events-none" />

      {/* Logo */}
      <Logo onLogoClick={() => goToStand(0)} />

      {/* Stand counter — top right */}
      <div className="absolute top-10 right-10 md:right-12 flex items-center gap-3">
        <span className="font-mono text-[11px] tracking-[0.25em] text-stone/50">
          {String(currentIndex + 1).padStart(2, "0")}
        </span>
        <div className="w-5 h-px bg-stone/20" />
        <span className="font-mono text-[11px] tracking-[0.25em] text-stone/25">
          {String(STANDS.length).padStart(2, "0")}
        </span>
      </div>

      {/* Section nav */}
      {/* <SectionNav
        sections={SECTION_NAMES}
        activeIndex={currentIndex}
        onNavigate={(i) => goToStand(i + 1)}
      /> */}

      {/* Frame border with corner accents */}
      <div className="absolute inset-6 pointer-events-none">
        <div className="absolute inset-0 border border-stone/6" />
        <div className="absolute -top-px -left-px w-6 h-px bg-stone/25" />
        <div className="absolute -top-px -left-px w-px h-6 bg-stone/25" />
        <div className="absolute -top-px -right-px w-6 h-px bg-stone/25" />
        <div className="absolute -top-px -right-px w-px h-6 bg-stone/25" />
        <div className="absolute -bottom-px -left-px w-6 h-px bg-stone/25" />
        <div className="absolute -bottom-px -left-px w-px h-6 bg-stone/25" />
        <div className="absolute -bottom-px -right-px w-6 h-px bg-stone/25" />
        <div className="absolute -bottom-px -right-px w-px h-6 bg-stone/25" />
      </div>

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

      {/* Stand indicator dashes */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2.5 pointer-events-auto">
        {STANDS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goToStand(i)}
            className={`transition-all duration-700 ease-out cursor-pointer ${
              i === currentIndex
                ? "w-7 h-[2px] bg-stone/60"
                : "w-3 h-px bg-stone/15 hover:bg-stone/30 hover:w-5"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
