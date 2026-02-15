import * as THREE from 'three';
import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

const _dir = new THREE.Vector3();

export function CameraTrackingLight() {
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const { scene } = useThree();

  useEffect(() => {
    if (lightRef.current) scene.add(lightRef.current.target);
    return () => {
      if (lightRef.current) scene.remove(lightRef.current.target);
    };
  }, [scene]);

  useFrame(({ camera }) => {
    if (!lightRef.current) return;
    _dir.set(camera.position.x, 0, camera.position.z).normalize();
    lightRef.current.position.set(_dir.x * 15, 25, _dir.z * 15);
    lightRef.current.target.position.set(0, 5, 0);
    lightRef.current.target.updateMatrixWorld();
  });

  return (
    <directionalLight
      ref={lightRef}
      intensity={2.4}
      castShadow
	  color={"#D6CBB6"}
      shadow-mapSize={[4096, 4096]}
      shadow-bias={-0.0003}
      shadow-normalBias={0.02}
      shadow-camera-left={-25}
      shadow-camera-right={25}
      shadow-camera-top={30}
      shadow-camera-bottom={-10}
      shadow-camera-near={1}
      shadow-camera-far={80}
    />
  );
}