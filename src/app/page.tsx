import Experience from "./components/scene/experience";
import { OverlayLayout } from "./components/overlay/overlay-layout";

export default function Home() {
  return (
    <main>
      <div className="fixed inset-0 z-0">
        <Experience />
      </div>
      {/* <OverlayLayout /> */}
    </main>
  );
}
