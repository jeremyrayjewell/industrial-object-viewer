import { Grid, OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { MachineRenderer } from '../machines/MachineRenderer';
import type { MachineDefinition, MachinePartId } from '../machines/types';

interface ViewerSceneProps {
  machine: MachineDefinition;
  exploded: boolean;
  selectedPartId: MachinePartId;
  onSelectPart: (partId: MachinePartId) => void;
  resetCameraToken: number;
}

export function ViewerScene({
  machine,
  exploded,
  selectedPartId,
  onSelectPart,
  resetCameraToken,
}: ViewerSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const camera = useThree((state) => state.camera);
  const scene = useThree((state) => state.scene);
  const targetCameraPosition = useRef(new THREE.Vector3(4.8, 3.1, 5.6));

  useEffect(() => {
    scene.fog = new THREE.Fog('#081018', 8, 18);
  }, [scene]);

  useEffect(() => {
    if (resetCameraToken === 0) return;

    targetCameraPosition.current.set(4.8, 3.1, 5.6);
    controlsRef.current?.target.set(0, 0.6, 0);
    controlsRef.current?.update();
  }, [resetCameraToken]);

  useFrame((_, delta) => {
    camera.position.lerp(
      targetCameraPosition.current,
      1 - Math.exp(-delta * 3.4),
    );
  });

  return (
    <>
      <color attach="background" args={['#081018']} />

      <ambientLight intensity={0.6} color="#b2c8dd" />
      <directionalLight position={[6, 7, 4]} intensity={2.4} color="#f6fbff" />
      <directionalLight position={[-4, 3, -4]} intensity={0.7} color="#7ca6d5" />
      <pointLight position={[0, 2.4, 3.6]} intensity={1} color="#9ac8ff" />

      <group position={[0, 0, 0]}>
        <MachineRenderer
          machine={machine}
          exploded={exploded}
          selectedPartId={selectedPartId}
          onSelectPart={onSelectPart}
        />
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#0d141b" metalness={0.2} roughness={0.94} />
      </mesh>

      <Grid
        position={[0, -0.34, 0]}
        args={[20, 20]}
        sectionColor="#203243"
        cellColor="#15202b"
        fadeDistance={18}
        fadeStrength={1.6}
        infiniteGrid
      />

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.08}
        minDistance={4}
        maxDistance={11}
        minPolarAngle={0.6}
        maxPolarAngle={1.55}
        target={[0, 0.6, 0]}
      />
    </>
  );
}
