"use client";

import Scene from "../components/scene/scene";
import { StandOverlayController } from "../components/overlay/stand-overlay-controller";
import GhostCursor from "../components/ghost-cursor/GhostCursor";
import { useStandStore } from "../stores/useStandStore";

export default function Home() {
  const loaderDone = useStandStore((s) => s.loaderDone);

  return (
    <main>
      <div className="fixed inset-0 z-0">
        <Scene />
      </div>
      <StandOverlayController />
      {/* {loaderDone && <div style={{ height: "100vh", position: "relative" }}>
        <GhostCursor
			color="#d3c7b2" //#d3c7b2
			brightness={0.20} //0.45
			trailLength={30}
			inertia={0}
			grainIntensity={0.12} //0.03
			bloomRadius={0} //1
			bloomThreshold={0}
		/>
      </div>} */}
    </main>
  );
}
