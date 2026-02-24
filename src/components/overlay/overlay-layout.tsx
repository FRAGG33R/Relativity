"use client";

import { useState, useEffect } from "react";
import { Logo } from "./logo";
import { HeroSection } from "./hero-section";
import { SectionContent } from "./section-content";
import { ScrollProgress } from "./scroll-progress";
import { SectionNav } from "./section-nav";

const SECTIONS = ["Perspective", "Conflict", "Structure"] as const;

const SECTION_DATA = [
  {
    index: "01",
    title: "Perspective",
    body: "Every observer occupies a singular point in space. What is visible from one position remains hidden from another. The puzzle is not the object\u200A\u2014\u200Ait is the limitation of the eye.",
  },
  {
    index: "02",
    title: "Conflict",
    body: "When two truths contradict, neither is false. They are simply measured from different frames. Bias is not a flaw of perception\u200A\u2014\u200Ait is perception itself.",
  },
  {
    index: "03",
    title: "Structure",
    body: "Beneath apparent chaos lies geometry. The impossible shape resolves when you accept that structure is not fixed\u200A\u2014\u200Ait is relational.",
  },
] as const;

const ALIGN: ("left" | "center" | "right")[] = ["left", "center", "right"];

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function OverlayLayout() {
  const [scrollY, setScrollY] = useState(0);
  const [vh, setVh] = useState(1);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    const onResize = () => setVh(window.innerHeight);

    setVh(window.innerHeight);
    setScrollY(window.scrollY);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const maxScroll = vh * 3;
  const progress = maxScroll > 0 ? clamp(scrollY / maxScroll, 0, 1) : 0;
  const ratio = vh > 0 ? scrollY / vh : 0;
  const activeSection = Math.min(Math.floor(ratio + 0.5), 3);
  const heroOpacity = clamp(1 - ratio * 1.8, 0, 1);

  const scrollTo = (section: number) => {
    window.scrollTo({ top: section * vh, behavior: "smooth" });
  };

  return (
    <div className="relative z-10">
      <div className="fixed inset-0 z-20 pointer-events-none">
        <Logo onLogoClick={() => scrollTo(0)} />
        <ScrollProgress progress={progress} />
        <SectionNav
          sections={SECTIONS}
          activeIndex={activeSection}
          onNavigate={(i) => scrollTo(i + 1)}
        />
        <div className="absolute inset-5 border border-white/3 pointer-events-none" />
      </div>

      <section className="relative h-screen flex items-center justify-center pointer-events-none">
        <HeroSection opacity={heroOpacity} />
      </section>

      {SECTION_DATA.map((data, i) => {
        const center = i + 1;
        const offset = ratio - center;
        const distance = Math.abs(offset);
        const opacity =
          distance > 0.85 ? 0 : distance < 0.25 ? 1 : 1 - (distance - 0.25) / 0.6;
        const translateY = clamp(-offset * 50, -40, 40);

        return (
          <section
            key={data.title}
            className="relative h-screen flex items-center pointer-events-none"
          >
            <SectionContent
              index={data.index}
              title={data.title}
              body={data.body}
              opacity={opacity}
              translateY={translateY}
              align={ALIGN[i]}
            />
          </section>
        );
      })}
    </div>
  );
}
