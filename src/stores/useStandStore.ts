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

export const STANDS: Stand[] = [
  {
    id: "hero",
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
      title: "Begin with the first stairs",
      body: "Start here. Your mind will choose which way is 'up'.",
    },
  },
  {
    id: "stand-02",
    camera: { position: [-2.72, 9.17, 1.17], target: [11, 0.9, -10] },
    overlay: {
      type: "section",
      index: "02",
      title: "Change perspective",
      body: "Shift your frame; the same structure becomes a different truth.",
    },
  },
  {
    id: "stand-03",
    camera: {  position: [-2.24, 9.17, -0.19], target: [24, 20, 25] },
    overlay: {
      type: "section",
      index: "03",
      title: "Defy gravity",
      body: "Watch gravity hesitate; it obeys viewpoint more than physics.",
    },
  },
  {
    id: "stand-04",
    camera: { position: [-1, 16.3, -0.4], target: [14, -80, -14] },
    overlay: {
      type: "section",
      index: "04",
      title: "Get an overview",
      body: "Zoom out—clarity arrives, but certainty quietly starts to dissolve.",
    },
  },
//   {
//     id: "stand-05",
//     camera: { position: [4, 11.3, -1], target: [-6, 1, -9] },
//     overlay: {
//       type: "section",
//       index: "05",
//       title: "This does not look well built",
//       body: "You call it broken because your rules were never universal.",
//     },
//   },
//   {
//     id: "stand-06",
//     camera: { position: [0.5, 13, -5], target: [5.1, -2.2, 13]},
//     overlay: {
//       type: "section",
//       index: "06",
//       title: "I told you!",
//       body: "You were warned: conclusions come fast, and understanding comes late.",
//     },
//   },
//   {
//     id: "stand-07",
//     camera: {position: [-0.5, 15, 2.7], target: [-6, 0, -40]},
//     overlay: {
//       type: "section",
//       index: "07",
//       title: "Yeah yeah… defy gravity?",
//       body: "Mock it if you want—then notice you're already adapting.",
//     },
//   },
//   {
//     id: "stand-08",
//     camera: {position: [0.5, 16.8, -1.3], target: [-19, -150, 14]},
//     overlay: {
//       type: "section",
//       index: "08",
//       title: "Looks relative impossible to me",
//       body: "Impossible is a label you give what you can't yet reconcile.",
//     },
//   },
//   {
//     id: "stand-09",
//     camera: { position: [-1.8, 16, 24], target: [-2, 10, 10]},
//     overlay: {
//       type: "section",
//       index: "09",
//       title: "Final reveal: the bigger picture",
//       body: "Now see the bigger picture: you were inside a puzzle all along.",
//     },
//   },
  {
    id: "stand-05",
    camera: { position: [0.5, 13, -5], target: [5.1, -2.2, 13]},
    overlay: {
      type: "section",
      index: "05",
      title: "This does not look well built", 
      body: "You call it broken because your rules were never universal.",
    },
  },
  {
    id: "stand-06",
    camera: {position: [-0.5, 15, 2.7], target: [-6, 0, -40]},
    overlay: {
      type: "section",
      index: "06",
      title: "I told you!", 
      body: "Conclusions come fast, and understanding comes late.", 
    },
  },
  {
    id: "stand-07",
    camera: {position: [0.5, 16.8, -1.3], target: [-19, -150, 14]},
    overlay: {
      type: "section",
      index: "07",
      title: "Yeah yeah… defy gravity?", 
      body: "Mock it if you want, then notice you're already adapting.",
    },
  },
  {
    id: "stand-08",
    camera: { position: [-1.8, 16, 24], target: [-2, 10, 10]},
    overlay: {
      type: "section",
      index: "08",
      title: "I think you need to see the bigger picture",
      body: "Impossible is a label you give what you can't yet reconcile.",
    },
  },
];

interface StandState {
  currentIndex: number;
  isTransitioning: boolean;
  direction: 1 | -1;
  loaderDone: boolean;
  sceneReady: boolean;

  goNext: () => void;
  goPrev: () => void;
  goToStand: (index: number) => void;
  setTransitioning: (v: boolean) => void;
  setLoaderDone: () => void;
  setSceneReady: () => void;
}

const COOLDOWN_MS = 1200;
let lastTransitionTime = 0;

export const useStandStore = create<StandState>((set, get) => ({
  currentIndex: 0,
  isTransitioning: false,
  direction: 1,
  loaderDone: false,
  sceneReady: false,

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
  setSceneReady: () => set({ sceneReady: true }),
}));
