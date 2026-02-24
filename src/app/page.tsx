import Scene from "../components/scene/scene";
import { StandOverlayController } from "../components/overlay/stand-overlay-controller";

export default function Home() {
  return (
    <main>
      <div className="fixed inset-0 z-0">
        <Scene />
      </div>
      {/* <StandOverlayController /> */}
    </main>
  );
}
