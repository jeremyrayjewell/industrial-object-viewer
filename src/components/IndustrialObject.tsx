import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { objectParts } from '../data/mockMachine';
import type { PartId, PartMetadata } from '../data/types';

interface IndustrialObjectProps {
  exploded: boolean;
  selectedPartId: PartId;
  onSelectPart: (partId: PartId) => void;
}

interface PartMeshProps {
  exploded: boolean;
  selected: boolean;
  hovered: boolean;
  metadata: PartMetadata;
  onHover: (partId: PartId | null) => void;
  onSelect: (partId: PartId) => void;
}

export function IndustrialObject({
  exploded,
  selectedPartId,
  onSelectPart,
}: IndustrialObjectProps) {
  const [hoveredId, setHoveredId] = useState<PartId | null>(null);
  const selectedPart = useMemo(
    () => objectParts.find((part) => part.id === selectedPartId) ?? objectParts[0],
    [selectedPartId],
  );

  return (
    <group>
      {objectParts.map((part) => (
        <PartMesh
          key={part.id}
          exploded={exploded}
          metadata={part}
          selected={selectedPartId === part.id}
          hovered={hoveredId === part.id}
          onHover={setHoveredId}
          onSelect={onSelectPart}
        />
      ))}

      <Html
        position={selectedPart.anchor}
        distanceFactor={10}
        transform
        occlude={false}
        className="pointer-events-none"
      >
        <div className="callout-panel max-w-[240px]">
          <p className="callout-label">{selectedPart.name}</p>
          <p className="mt-1 text-[11px] leading-5 text-steel-300">
            {selectedPart.callout}
          </p>
        </div>
      </Html>
    </group>
  );
}

function PartMesh({
  exploded,
  selected,
  hovered,
  metadata,
  onHover,
  onSelect,
}: PartMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  const targetPosition = useMemo(() => {
    const [x, y, z] = metadata.basePosition;
    const [dx, dy, dz] = metadata.explodeOffset;
    return new THREE.Vector3(
      exploded ? x + dx : x,
      exploded ? y + dy : y,
      exploded ? z + dz : z,
    );
  }, [exploded, metadata.basePosition, metadata.explodeOffset]);

  useFrame((_, delta) => {
    if (!groupRef.current || !materialRef.current) return;

    groupRef.current.position.lerp(targetPosition, 1 - Math.exp(-delta * 4.5));

    const emissiveTarget = selected ? 0.28 : hovered ? 0.16 : 0.04;
    materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
      materialRef.current.emissiveIntensity,
      emissiveTarget,
      1 - Math.exp(-delta * 10),
    );
  });

  const sharedProps = {
    castShadow: false,
    receiveShadow: false,
    onPointerOver: () => onHover(metadata.id),
    onPointerOut: () => onHover(null),
    onClick: () => onSelect(metadata.id),
  };

  return (
    <group ref={groupRef} rotation={metadata.rotation}>
      <mesh {...sharedProps}>
        <meshStandardMaterial
          ref={materialRef}
          color={metadata.color}
          metalness={0.72}
          roughness={0.32}
          emissive={selected || hovered ? '#78b7ff' : '#101922'}
          emissiveIntensity={0.04}
        />
        {renderGeometry(metadata.id)}
      </mesh>
    </group>
  );
}

function renderGeometry(partId: PartId) {
  switch (partId) {
    case 'housing':
      return <boxGeometry args={[2.7, 1.2, 1.7]} />;
    case 'shaft':
      return <cylinderGeometry args={[0.18, 0.18, 3.5, 40]} />;
    case 'rotor':
      return <cylinderGeometry args={[0.62, 0.62, 1.1, 42]} />;
    case 'cooling-ring':
      return <torusGeometry args={[0.88, 0.12, 22, 56]} />;
    case 'service-panel':
      return <boxGeometry args={[1.2, 0.16, 0.62]} />;
    case 'base-frame':
      return <boxGeometry args={[3.5, 0.28, 2.4]} />;
    default:
      return <boxGeometry args={[1, 1, 1]} />;
  }
}
