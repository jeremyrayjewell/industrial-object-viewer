import { useEffect, useState } from 'react';
import { GltfMachine } from './GltfMachine';
import { MachineAnnotations } from './MachineAnnotations';
import { ProceduralMachine } from './ProceduralMachine';
import { useExplodedAssembly } from './useExplodedAssembly';
import { useMachineInteraction } from './useMachineInteraction';
import type { MachineDefinition, MachinePartId } from './types';

interface MachineRendererProps {
  machine: MachineDefinition;
  exploded: boolean;
  selectedPartId: MachinePartId;
  onSelectPart: (partId: MachinePartId) => void;
}

export function MachineRenderer({
  machine,
  exploded,
  selectedPartId,
  onSelectPart,
}: MachineRendererProps) {
  const [gltfReady, setGltfReady] = useState(false);
  const explodeFactorRef = useExplodedAssembly(exploded);
  const interaction = useMachineInteraction({
    manifest: machine.manifest,
    selectedPartId,
    onSelectPart,
  });

  useEffect(() => {
    setGltfReady(false);
  }, [machine.manifest.id, machine.manifest.modelPath]);

  return (
    <group>
      <GltfMachine
        manifest={machine.manifest}
        selectedPartId={selectedPartId}
        hoveredPartId={interaction.hoveredPartId}
        explodeFactorRef={explodeFactorRef}
        onHover={interaction.hoverByMeshName}
        onSelect={interaction.selectByMeshName}
        onLoadStateChange={setGltfReady}
      />

      {!gltfReady && machine.proceduralBindings ? (
        <ProceduralMachine
          manifest={machine.manifest}
          bindings={machine.proceduralBindings}
          selectedPartId={selectedPartId}
          hoveredPartId={interaction.hoveredPartId}
          explodeFactorRef={explodeFactorRef}
          onHover={interaction.hoverByMeshName}
          onSelect={interaction.selectByMeshName}
        />
      ) : null}

      <MachineAnnotations
        selectedPart={interaction.selectedPart}
        explodeFactorRef={explodeFactorRef}
      />
    </group>
  );
}
