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
    target: [number, number, number];
  };
  overlay: StandOverlay;
}

/**
 * Camera positions/targets are placeholders — fine-tune them in dev mode:
 *   1. Temporarily re-enable <OrbitControls /> in experience.tsx
 *   2. Press "P" to log camera position + lookAt target (dev only)
 *   3. Copy the logged values into the stand below
 *   4. Remove OrbitControls again
 */
//temp-data : stand-03 : position: [-1.3, 8, 3.17], target: [12, 31.9, -12]

export const STANDS: Stand[] = [
  {
    id: "hero",
    // camera: {position: [-0.5, 15, 2.7], target: [-6, 0, -40]},
    camera: { position: [-0.7, 9.6, -4.75], target: [-1.1, 9.5, -14]},
    overlay: {
      type: "hero",
      title: "Frame of Reference",
      body: "An exploration of perspective and partial truth",
    },
  },
  {
    id: "stand-01",
    camera: { position: [2.12, 11.27, 3.17], target: [0, 0, 0]},
    overlay: {
      type: "section",
      index: "01",
      title: "The Observer",
      body: "You are not outside the arrangement. Where you stand decides what exists. The stand does not explain itself\u2009—\u2009it reveals only what your position allows.",
    },
  },
  {
    id: "stand-02",
    camera: { position: [-2.72, 9.17, 1.17], target: [11, 0.9, -10] },
    overlay: {
      type: "section",
      index: "02",
      title: "Singular Point",
      body: "One place, one angle, one version of the truth. From here the impossible looks coherent. Move, and the coherence slips. The stand is a permission to believe\u2009—\u2009for a moment.",
    },
  },
  {
    id: "stand-03",
    camera: {  position: [-2.24, 9.17, -0.19], target: [24, 20, 25] },
    overlay: {
      type: "section",
      index: "03",
      title: "Conflict",
      body: "Two truths can contradict and both hold. The stand does not resolve them\u2009—\u2009it holds the tension. Bias is not a flaw of perception. It is perception itself, seen from another stand.",
    },
  },
  {
    id: "stand-04",
    camera: { position: [-1, 16.3, -0.4], target: [14, -80, -14] },
    overlay: {
      type: "section",
      index: "04",
      title: "Structure",
      body: "Beneath apparent chaos lies geometry that refuses to close. The stand offers a frame in which the impossible seems inevitable. Structure is not fixed\u2009—\u2009it is relational. So is meaning.",
    },
  },
  {
    id: "stand-05",
    camera: { position: [4, 11.3, -1], target: [-6, 1, -9] },
    overlay: {
      type: "section",
      index: "05",
      title: "The Hidden Face",
      body: "What you see from this stand is all you get. The other faces exist only when you move. The stand is a reminder: the whole is never given. It is promised, then withdrawn.",
    },
  },
  {
    id: "stand-06",
    camera: { position: [0.5, 13, -5], target: [5.1, -2.2, 13]},
    overlay: {
      type: "section",
      index: "06",
      title: "Partial Truth",
      body: "Every description is a stand\u2014a place from which something is true. From here, the staircase ascends. From there, it descends. The stand does not lie. It withholds.",
    },
  },
  {
    id: "stand-07",
    camera: {position: [-0.5, 15, 2.7], target: [-6, 0, -40]},
    overlay: {
      type: "section",
      index: "07",
      title: "Limitation of the Eye",
      body: "The puzzle is not the object. The puzzle is that you have only one pair of eyes, one position, one now. The stand is that position made visible\u2009—\u2009and therefore questionable.",
    },
  },
  {
    id: "stand-08",
    camera: { position: [-4, 4, 10], target: [0, 0, 0] },
    overlay: {
      type: "section",
      index: "08",
      title: "Relativity",
      body: "Reality changes depending on where you stand. This stand is one of fourteen. Each is complete. None is the whole. The impossibility is not in the object but in the desire to see every stand at once.",
    },
  },
  {
    id: "stand-09",
    camera: { position: [7, 2, 8], target: [0, 0, 0] },
    overlay: {
      type: "section",
      index: "09",
      title: "The Missing View",
      body: "What you cannot see from here is not absent. It is elsewhere, required by another stand. The stand teaches humility: your view is always one view. The rest is inference, or faith.",
    },
  },
  {
    id: "stand-10",
    camera: { position: [-6, 7, 7], target: [0, 0, 0] },
    overlay: {
      type: "section",
      index: "10",
      title: "Boundary",
      body: "The edge of what you can see is not the edge of what is. The stand marks a boundary between the visible and the merely implied. To step to the next stand is to redraw that line.",
    },
  },
  {
    id: "stand-11",
    camera: { position: [5, 5, 9], target: [0, 0, 0] },
    overlay: {
      type: "section",
      index: "11",
      title: "Illusion",
      body: "From this angle the impossible looks inevitable. The stand does not break the illusion\u2009—\u2009it deepens it. You are asked not to solve it but to inhabit the moment when it almost makes sense.",
    },
  },
  {
    id: "stand-12",
    camera: { position: [-3, 9, 6], target: [0, 0, 0] },
    overlay: {
      type: "section",
      index: "12",
      title: "The Next Stand",
      body: "There is always another position. Another stand. Another truth that does not replace this one but stands beside it. The journey is not toward a single answer but through many coherent, incompatible views.",
    },
  },
  {
    id: "stand-13",
    camera: { position: [2, 6, 10], target: [0, 0, 0] },
    overlay: {
      type: "section",
      index: "13",
      title: "Frame of Reference",
      body: "You began with a frame. You passed through thirteen stands. Each was a frame. The relative impossible is not a puzzle to be solved. It is an invitation to hold many frames at once\u2009—\u2009and to let go.",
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
