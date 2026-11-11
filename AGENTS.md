# AGENTS.md

This file provides guidance to Codex when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

No test suite is configured.

# The Relative Impossible Core idea

A single-page, interactive narrative-driven 3D web experience about perspective, and how the same reality can look completely different depending on where you stand. 

The concept is philosophical/artistic: “Reality is viewpoint-dependent.” From one angle, things seem coherent; from another, contradictory or impossible. That’s why the hero text is “Frame of Reference” and the stand sequence is about changing perception. You can see this directly in STANDS in src/stores/useStandStore.ts,

## Architecture

The UI has three stacked layers:

1. **3D Scene (Canvas)** — `src/components/scene/` — React Three Fiber canvas rendered server-side disabled. Contains the GLTF puzzle model, animated camera, lighting, atmospheric shader background, and post-processing stack (N8AO, vignette, tone mapping, SMAA).

2. **Overlay UI** — `src/components/overlay/` — Framer Motion overlays rendered on top of the canvas. `StandOverlayController` conditionally shows `HeroSection` (stand 0) or `SectionContent` (stands 1–8) based on current stand index.

3. **Loader** — `src/components/loader/` — Blocks navigation until Three.js assets finish loading. Enforces a 1800ms minimum display time.

### State: `useStandStore` (Zustand)

Central store holding the `STANDS` array (9 entries — 1 hero + 8 narrative sections). Each stand defines:
- `cameraPosition` and `cameraTarget` — used by `CameraController` for animated transitions
- `overlay` content — title, body text, index label shown in `SectionContent`

All navigation mutates `currentStandIndex` in this store.

### Navigation: `useWheelStands`

Handles scroll wheel, keyboard (arrow keys, space, page up/down), and touch swipe events. Enforces a 1.2s cooldown between transitions. The bottom-dash progress indicators and logo click also dispatch to the store.

### Camera: `CameraController`

Runs inside `useFrame`. On transition, interpolates along a quadratic Bezier arc (physics-based arc height) using a custom quartic ease-in-out. Idle state applies a subtle sine-wave "breathing" oscillation. `lookAt` target uses smoothstep easing.

### Loading: `useLoaderController`

A phase-based state machine (idle → loading → complete) that reads `useProgress` from drei and enforces the minimum loader display duration before allowing navigation.

## Key Conventions

- `Experience` is dynamically imported with `ssr: false` — never import Three.js components at the top level in SSR context.
- Path alias `@/` maps to `src/`.
- Fonts: Geist (body), DM Serif Display, EB Garamond (narrative text) — loaded in `app/layout.tsx`.
- Tailwind 4 with PostCSS; theme colors and keyframe animations are defined in `app/globals.css`.
- GLTF model is in `public/`; preloaded via `useGLTF.preload()` in `relative-puzzle.tsx`.
