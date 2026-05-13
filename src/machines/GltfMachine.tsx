import { useFrame } from '@react-three/fiber';
import type { ThreeEvent } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { MutableRefObject } from 'react';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import type { MachineManifest, MachinePartId } from './types';

interface GltfMachineProps {
  manifest: MachineManifest;
  selectedPartId: MachinePartId;
  hoveredPartId: MachinePartId | null;
  explodeFactorRef: MutableRefObject<number>;
  onHover: (meshName: string | null) => void;
  onSelect: (meshName: string) => void;
  onLoadStateChange?: (loaded: boolean) => void;
}

interface LoadedSceneState {
  scene: THREE.Group;
  animations: THREE.AnimationClip[];
  originalPositions: Map<string, THREE.Vector3>;
}

export function GltfMachine({
  manifest,
  selectedPartId,
  hoveredPartId,
  explodeFactorRef,
  onHover,
  onSelect,
  onLoadStateChange,
}: GltfMachineProps) {
  const [loadedState, setLoadedState] = useState<LoadedSceneState | null>(null);
  const materialRefs = useRef<Map<string, THREE.MeshStandardMaterial[]>>(new Map());
  const partIndex = useMemo(
    () => new Map(manifest.parts.map((part) => [part.meshName, part])),
    [manifest.parts],
  );

  useEffect(() => {
    if (!manifest.modelPath) {
      setLoadedState(null);
      onLoadStateChange?.(false);
      return;
    }

    let cancelled = false;
    const loader = new GLTFLoader();

    loader.load(
      manifest.modelPath,
      (gltf) => {
        if (cancelled) return;

        const scene = gltf.scene.clone(true);
        const originalPositions = new Map<string, THREE.Vector3>();
        const nextMaterialRefs = new Map<string, THREE.MeshStandardMaterial[]>();

        scene.traverse((object) => {
          if (!(object instanceof THREE.Mesh)) {
            return;
          }

          originalPositions.set(object.name, object.position.clone());

          const materials = Array.isArray(object.material)
            ? object.material.map(cloneStandardMaterial)
            : [cloneStandardMaterial(object.material)];

          nextMaterialRefs.set(object.name, materials);
          object.material = Array.isArray(object.material) ? materials : materials[0];
          object.castShadow = false;
          object.receiveShadow = false;
        });

        materialRefs.current = nextMaterialRefs;
        setLoadedState({
          scene,
          animations: gltf.animations,
          originalPositions,
        });
        onLoadStateChange?.(true);
      },
      undefined,
      () => {
        if (cancelled) return;

        materialRefs.current = new Map();
        setLoadedState(null);
        onLoadStateChange?.(false);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [manifest.modelPath, onLoadStateChange]);

  useEffect(() => {
    if (!loadedState) return;

    loadedState.scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;

      const part = partIndex.get(object.name);
      const materials = materialRefs.current.get(object.name);

      if (!part || !materials) return;

      const selected = selectedPartId === part.id;
      const hovered = hoveredPartId === part.id;
      const emissiveColor = selected || hovered ? '#78b7ff' : '#101922';
      const emissiveIntensity = selected ? 0.28 : hovered ? 0.16 : 0.03;

      materials.forEach((material) => {
        material.emissive = new THREE.Color(emissiveColor);
        material.emissiveIntensity = emissiveIntensity;
      });
    });
  }, [hoveredPartId, loadedState, partIndex, selectedPartId]);

  useFrame(() => {
    if (!loadedState) return;

    loadedState.scene.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;

      const basePosition = loadedState.originalPositions.get(object.name);
      const part = partIndex.get(object.name);

      if (!basePosition || !part) return;

      object.position.set(
        basePosition.x + part.explodeOffset[0] * explodeFactorRef.current,
        basePosition.y + part.explodeOffset[1] * explodeFactorRef.current,
        basePosition.z + part.explodeOffset[2] * explodeFactorRef.current,
      );
    });
  });

  if (!loadedState) {
    return null;
  }

  return (
    <primitive
      object={loadedState.scene}
      onPointerOver={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        onHover(event.object.name);
      }}
      onPointerOut={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        onHover(null);
      }}
      onClick={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        if (partIndex.has(event.object.name)) {
          onSelect(event.object.name);
        }
      }}
    />
  );
}

function cloneStandardMaterial(material: THREE.Material): THREE.MeshStandardMaterial {
  if (material instanceof THREE.MeshStandardMaterial) {
    return material.clone();
  }

  return new THREE.MeshStandardMaterial({
    color: new THREE.Color('#71859a'),
    metalness: 0.7,
    roughness: 0.35,
  });
}
