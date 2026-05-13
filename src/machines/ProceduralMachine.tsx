import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import type { MutableRefObject } from 'react';
import * as THREE from 'three';
import type {
  MachineManifest,
  MachinePartId,
  ProceduralGeometry,
  ProceduralMeshBinding,
} from './types';

interface ProceduralMachineProps {
  manifest: MachineManifest;
  bindings: ProceduralMeshBinding[];
  selectedPartId: MachinePartId;
  hoveredPartId: MachinePartId | null;
  explodeFactorRef: MutableRefObject<number>;
  onHover: (meshName: string | null) => void;
  onSelect: (meshName: string) => void;
}

interface ProceduralPartProps {
  binding: ProceduralMeshBinding;
  selected: boolean;
  hovered: boolean;
  explodeFactorRef: MutableRefObject<number>;
  explodeOffset: [number, number, number];
  color: string;
  onHover: (meshName: string | null) => void;
  onSelect: (meshName: string) => void;
}

export function ProceduralMachine({
  manifest,
  bindings,
  selectedPartId,
  hoveredPartId,
  explodeFactorRef,
  onHover,
  onSelect,
}: ProceduralMachineProps) {
  const partsByMesh = useMemo(
    () => new Map(manifest.parts.map((part) => [part.meshName, part])),
    [manifest.parts],
  );

  return (
    <group>
      {bindings.map((binding) => {
        const part = partsByMesh.get(binding.meshName);

        if (!part) {
          return null;
        }

        return (
          <ProceduralPart
            key={binding.meshName}
            binding={binding}
            selected={selectedPartId === part.id}
            hovered={hoveredPartId === part.id}
            explodeFactorRef={explodeFactorRef}
            explodeOffset={part.explodeOffset}
            color={part.color ?? binding.color}
            onHover={onHover}
            onSelect={onSelect}
          />
        );
      })}
    </group>
  );
}

function ProceduralPart({
  binding,
  selected,
  hovered,
  explodeFactorRef,
  explodeOffset,
  color,
  onHover,
  onSelect,
}: ProceduralPartProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const targetPosition = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    if (!groupRef.current || !materialRef.current) return;

    targetPosition.set(
      binding.position[0] + explodeOffset[0] * explodeFactorRef.current,
      binding.position[1] + explodeOffset[1] * explodeFactorRef.current,
      binding.position[2] + explodeOffset[2] * explodeFactorRef.current,
    );

    groupRef.current.position.lerp(targetPosition, 1 - Math.exp(-delta * 5));
    const emissiveTarget = selected ? 0.28 : hovered ? 0.16 : 0.03;
    materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
      materialRef.current.emissiveIntensity,
      emissiveTarget,
      1 - Math.exp(-delta * 10),
    );
  });

  return (
    <group ref={groupRef} rotation={binding.rotation}>
      <mesh
        name={binding.meshName}
        onPointerOver={() => onHover(binding.meshName)}
        onPointerOut={() => onHover(null)}
        onClick={() => onSelect(binding.meshName)}
      >
        <meshStandardMaterial
          ref={materialRef}
          color={color}
          metalness={0.74}
          roughness={0.34}
          emissive={selected || hovered ? '#78b7ff' : '#101922'}
          emissiveIntensity={0.03}
        />
        <Geometry geometry={binding.geometry} />
      </mesh>
    </group>
  );
}

function Geometry({ geometry }: { geometry: ProceduralGeometry }) {
  if (geometry.kind === 'box') {
    return <boxGeometry args={geometry.args} />;
  }

  if (geometry.kind === 'cylinder') {
    return <cylinderGeometry args={geometry.args} />;
  }

  return <torusGeometry args={geometry.args} />;
}
