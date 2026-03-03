import * as THREE from "three";
import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Helper, useHelper } from "@react-three/drei";

const _dir = new THREE.Vector3();

export function CameraTrackingLight() {
  const lightRef = useRef<any>(null);
  const { scene } = useThree();

  useEffect(() => {
    if (lightRef.current) {
      scene.add(lightRef.current.target);
    }
    return () => {
      if (lightRef.current) scene.remove(lightRef.current.target);
    };
  }, [scene]);

  useFrame(({ camera }) => {
    if (!lightRef.current) return;
    _dir.set(camera.position.x, 0, camera.position.z).normalize();
    lightRef.current.position.set(_dir.x * 15, 25, _dir.z * 15);
    lightRef.current.target.position.set(0, 0, 0);
    lightRef.current.target.updateMatrixWorld();
  });

  return (
    <>
      <directionalLight
        castShadow
        ref={lightRef}
        color={"white"}
        position={[2.5, 8, 5]}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-radius={15}
        intensity={1}
      >
        {/* <Helper type={THREE.DirectionalLightHelper} args={[1, "red"]} /> */}
      </directionalLight>
    </>
  );
}
