import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { ViewerScene } from '../scenes/ViewerScene';
import type { PartId } from '../data/types';

interface SceneCanvasProps {
  exploded: boolean;
  selectedPartId: PartId;
  onSelectPart: (partId: PartId) => void;
  resetCameraToken: number;
}

export function SceneCanvas({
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
          exploded={exploded}
          selectedPartId={selectedPartId}
          onSelectPart={onSelectPart}
          resetCameraToken={resetCameraToken}
        />
      </Suspense>
    </Canvas>
  );
}
