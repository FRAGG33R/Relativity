import * as THREE from "three";
import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";

const _dir = new THREE.Vector3();

export function CameraTrackingLight() {
  const keyRef = useRef<any>(null);
  const rimRef = useRef<any>(null);
  const { scene } = useThree();

  useEffect(() => {
    if (keyRef.current) scene.add(keyRef.current.target);
    if (rimRef.current) scene.add(rimRef.current.target);
    return () => {
      if (keyRef.current) scene.remove(keyRef.current.target);
      if (rimRef.current) scene.remove(rimRef.current.target);
    };
  }, [scene]);

  useFrame(({ camera }) => {
    if (!keyRef.current || !rimRef.current) return;

    _dir.set(camera.position.x, 0, camera.position.z).normalize();

    // Key light: warm golden, follows camera orbit at an offset angle
    keyRef.current.position.set(
      _dir.x * 18 + _dir.z * 6,
      28,
      _dir.z * 18 - _dir.x * 6
    );
    keyRef.current.target.position.set(0, 6, 0);
    keyRef.current.target.updateMatrixWorld();

    // Rim light: cooler, opposite side for edge separation
    rimRef.current.position.set(
      -_dir.x * 14 - _dir.z * 8,
      18,
      -_dir.z * 14 + _dir.x * 8
    );
    rimRef.current.target.position.set(0, 8, 0);
    rimRef.current.target.updateMatrixWorld();
  });

  return (
    <>
      {/* Key light — warm golden, main shadow caster */}
      <directionalLight
        castShadow
        ref={keyRef}
        color="#e8c478"
        position={[2.5, 28, 5]}
        intensity={2.8}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={80}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0005}
        shadow-radius={8}
        shadow-blurSamples={16}
      />

      {/* Rim / back light — cooler amber, subtle edge definition */}
      <directionalLight
        ref={rimRef}
        color="#c4a265"
        position={[-10, 18, -8]}
        intensity={0.9}
      />
    </>
  );
}
