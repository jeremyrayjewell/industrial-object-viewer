import { useMemo, useState } from 'react';
import { createMachinePartIndex, getPartByMeshName } from './meshBindings';
import type { MachineManifest, MachinePartId } from './types';

interface UseMachineInteractionOptions {
  manifest: MachineManifest;
  selectedPartId: MachinePartId;
  onSelectPart: (partId: MachinePartId) => void;
}

export function useMachineInteraction({
  manifest,
  selectedPartId,
  onSelectPart,
}: UseMachineInteractionOptions) {
  const [hoveredPartId, setHoveredPartId] = useState<MachinePartId | null>(null);

  const partIndex = useMemo(
    () => createMachinePartIndex(manifest),
    [manifest],
  );

  const selectedPart = partIndex.byId.get(selectedPartId) ?? manifest.parts[0];

  function selectByMeshName(meshName: string) {
    const part = getPartByMeshName(partIndex, meshName);
    if (part) {
      onSelectPart(part.id);
    }
  }

  function hoverByMeshName(meshName: string | null) {
    if (!meshName) {
      setHoveredPartId(null);
      return;
    }

    const part = getPartByMeshName(partIndex, meshName);
    setHoveredPartId(part?.id ?? null);
  }

  return {
    hoveredPartId,
    selectedPart,
    hoverByMeshName,
    selectByMeshName,
  };
}
