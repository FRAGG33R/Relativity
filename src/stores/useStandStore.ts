import { create } from "zustand";

export interface StandOverlay {
  type: "hero" | "section";
  index?: string;
  title: string;
  body: string;
}

export interface Stand {
  id: string;
  camera: {
    position: [number, number, number];
    lookAt: [number, number, number];
  };
  overlay: StandOverlay;
}

/**
 * Camera positions are placeholders — fine-tune them in dev mode:
 *   1. Temporarily re-enable <OrbitControls /> in experience.tsx
 *   2. Press "P" to log camera position to the console (dev only)
 *   3. Copy the logged values into the stand below
 *   4. Remove OrbitControls again
 */
export const STANDS: Stand[] = [
  {
    id: "hero",
    camera: { position: [0, 0, 10], lookAt: [0, 0, 0] },
    overlay: {
      type: "hero",
      title: "Frame of Reference",
      body: "An exploration of perspective and partial truth",
    },
  },
  {
    id: "perspective",
    camera: { position: [8, 4, 8], lookAt: [0, 1, 0] },
    overlay: {
      type: "section",
      index: "01",
      title: "Perspective",
      body: "Every observer occupies a singular point in space. What is visible from one position remains hidden from another. The puzzle is not the object\u2009—\u2009it is the limitation of the eye.",
    },
  },
  {
    id: "conflict",
    camera: { position: [-8, 2, 6], lookAt: [0, 0, 0] },
    overlay: {
      type: "section",
      index: "02",
      title: "Conflict",
      body: "When two truths contradict, neither is false. They are simply measured from different frames. Bias is not a flaw of perception\u2009—\u2009it is perception itself.",
    },
  },
  {
    id: "structure",
    camera: { position: [3, 12, 5], lookAt: [0, 0, 0] },
    overlay: {
      type: "section",
      index: "03",
      title: "Structure",
      body: "Beneath apparent chaos lies geometry. The impossible shape resolves when you accept that structure is not fixed\u2009—\u2009it is relational.",
    },
  },
];

interface StandState {
  currentIndex: number;
  isTransitioning: boolean;
  direction: 1 | -1;
  loaderDone: boolean;

  goNext: () => void;
  goPrev: () => void;
  goToStand: (index: number) => void;
  setTransitioning: (v: boolean) => void;
  setLoaderDone: () => void;
}

const COOLDOWN_MS = 1200;
let lastTransitionTime = 0;

export const useStandStore = create<StandState>((set, get) => ({
  currentIndex: 0,
  isTransitioning: false,
  direction: 1,
  loaderDone: false,

  goNext: () => {
    const { currentIndex, isTransitioning, loaderDone } = get();
    const now = Date.now();
    if (!loaderDone || isTransitioning || now - lastTransitionTime < COOLDOWN_MS)
      return;
    if (currentIndex >= STANDS.length - 1) return;

    lastTransitionTime = now;
    set({
      currentIndex: currentIndex + 1,
      isTransitioning: true,
      direction: 1,
    });
  },

  goPrev: () => {
    const { currentIndex, isTransitioning, loaderDone } = get();
    const now = Date.now();
    if (!loaderDone || isTransitioning || now - lastTransitionTime < COOLDOWN_MS)
      return;
    if (currentIndex <= 0) return;

    lastTransitionTime = now;
    set({
      currentIndex: currentIndex - 1,
      isTransitioning: true,
      direction: -1,
    });
  },

  goToStand: (index: number) => {
    const { currentIndex, isTransitioning, loaderDone } = get();
    const now = Date.now();
    if (!loaderDone || isTransitioning || now - lastTransitionTime < COOLDOWN_MS)
      return;
    if (index < 0 || index >= STANDS.length || index === currentIndex) return;

    lastTransitionTime = now;
    set({
      currentIndex: index,
      isTransitioning: true,
      direction: index > currentIndex ? 1 : -1,
    });
  },

  setTransitioning: (v) => set({ isTransitioning: v }),
  setLoaderDone: () => set({ loaderDone: true }),
}));
