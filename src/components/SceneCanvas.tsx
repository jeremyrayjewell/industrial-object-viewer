import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { ViewerScene } from '../scenes/ViewerScene';
import type { MachineDefinition, MachinePartId } from '../machines/types';

interface SceneCanvasProps {
  machine: MachineDefinition;
  exploded: boolean;
  selectedPartId: MachinePartId;
  onSelectPart: (partId: MachinePartId) => void;
  resetCameraToken: number;
}

export function SceneCanvas({
  machine,
  exploded,
  selectedPartId,
  onSelectPart,
  resetCameraToken,
}: SceneCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [4.8, 3.1, 5.6], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      className="relative z-10"
    >
      <Suspense fallback={null}>
        <ViewerScene
          machine={machine}
          exploded={exploded}
          selectedPartId={selectedPartId}
          onSelectPart={onSelectPart}
          resetCameraToken={resetCameraToken}
        />
      </Suspense>
    </Canvas>
  );
}
