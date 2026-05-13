import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useRef } from 'react';
import type { MutableRefObject } from 'react';
import * as THREE from 'three';
import { scaleOffset } from './useExplodedAssembly';
import type { MachinePartManifest } from './types';

interface MachineAnnotationsProps {
  selectedPart: MachinePartManifest;
  explodeFactorRef: MutableRefObject<number>;
}

export function MachineAnnotations({
  selectedPart,
  explodeFactorRef,
}: MachineAnnotationsProps) {
  return (
    <>
      {selectedPart.annotations.map((annotation) => (
        <AnnotationMarker
          key={annotation.id}
          annotation={annotation}
          explodeOffset={selectedPart.explodeOffset}
          explodeFactorRef={explodeFactorRef}
        />
      ))}
    </>
  );
}

function AnnotationMarker({
  annotation,
  explodeOffset,
  explodeFactorRef,
}: {
  annotation: MachinePartManifest['annotations'][number];
  explodeOffset: MachinePartManifest['explodeOffset'];
  explodeFactorRef: MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;

    const [dx, dy, dz] = scaleOffset(explodeOffset, explodeFactorRef.current);
    groupRef.current.position.set(
      annotation.anchor[0] + dx,
      annotation.anchor[1] + dy,
      annotation.anchor[2] + dz,
    );
  });

  return (
    <group ref={groupRef}>
      <Html
        distanceFactor={10}
        transform
        occlude={false}
        className="pointer-events-none"
      >
        <div className="callout-panel max-w-[240px]">
          <p className="callout-label">{annotation.label}</p>
          <p className="mt-1 text-[11px] leading-5 text-steel-300">
            {annotation.body}
          </p>
        </div>
      </Html>
    </group>
  );
}
