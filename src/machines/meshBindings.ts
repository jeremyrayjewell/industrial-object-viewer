import type { MachineManifest, MachinePartId, MachinePartManifest } from './types';

export interface MachinePartIndex {
  byId: Map<MachinePartId, MachinePartManifest>;
  byMeshName: Map<string, MachinePartManifest>;
}

export function createMachinePartIndex(manifest: MachineManifest): MachinePartIndex {
  const byId = new Map<MachinePartId, MachinePartManifest>();
  const byMeshName = new Map<string, MachinePartManifest>();

  manifest.parts.forEach((part) => {
    byId.set(part.id, part);
    byMeshName.set(part.meshName, part);
  });

  return { byId, byMeshName };
}

export function getPartByMeshName(
  index: MachinePartIndex,
  meshName: string,
): MachinePartManifest | undefined {
  return index.byMeshName.get(meshName);
}
