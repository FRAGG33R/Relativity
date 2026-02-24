import { OverlayLayout } from "../components/overlay/overlay-layout";
import Scene from "../components/scene/scene";

export default function Home() {
	
  return (
    <main>
      <div className="fixed inset-0 z-0">
        <Scene />
      </div>
      {/* <OverlayLayout /> */}
    </main>
  );
}
