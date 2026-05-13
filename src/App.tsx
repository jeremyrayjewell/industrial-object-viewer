import { lazy, Suspense, useMemo, useState } from 'react';
import { TopBar } from './ui/TopBar';
import { SideInfoPanel } from './ui/SideInfoPanel';
import { TelemetryPanel } from './ui/TelemetryPanel';
import { ControlBar } from './ui/ControlBar';
import { useTelemetry } from './hooks/useTelemetry';
import { demoMachine } from './machines/demoMachine';
import type { MachinePartId } from './machines/types';
import type { MachineTelemetry } from './lib/telemetry';

const SceneCanvas = lazy(async () => {
  const module = await import('./components/SceneCanvas');
  return { default: module.SceneCanvas };
});

export default function App() {
  const [selectedPartId, setSelectedPartId] = useState<MachinePartId>(
    demoMachine.manifest.parts[0]?.id ?? 'housing',
  );
  const [exploded, setExploded] = useState(false);
  const [resetCameraToken, setResetCameraToken] = useState(0);
  const telemetry = useTelemetry();

  const selectedPart = useMemo(
    () => demoMachine.manifest.parts.find((part) => part.id === selectedPartId)
      ?? demoMachine.manifest.parts[0],
    [selectedPartId],
  );

  const systemStatus = useMemo(
    () => deriveSystemStatus(telemetry),
    [telemetry],
  );

  return (
    <div className="min-h-screen bg-industrial-shell text-steel-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col px-3 py-3 md:px-5 md:py-5">
        <TopBar systemStatus={systemStatus} />
        <main className="mt-3 grid flex-1 gap-3 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="panel-frame relative min-h-[460px] overflow-hidden lg:min-h-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(149,200,255,0.16),transparent_28%),linear-gradient(180deg,rgba(12,18,24,0.9),rgba(6,9,13,0.98))]" />
            <Suspense fallback={<SceneLoadingState />}>
              <SceneCanvas
                machine={demoMachine}
                exploded={exploded}
                selectedPartId={selectedPartId}
                onSelectPart={setSelectedPartId}
                resetCameraToken={resetCameraToken}
              />
            </Suspense>
            <ControlBar
              exploded={exploded}
              onExplodedToggle={() => setExploded((current) => !current)}
              onResetCamera={() => setResetCameraToken((current) => current + 1)}
            />
          </section>

          <aside className="grid gap-3 xl:grid-rows-[minmax(0,1fr)_280px]">
            <SideInfoPanel
              selectedPart={selectedPart}
              machineSummary={demoMachine.manifest.summary}
            />
            <TelemetryPanel telemetry={telemetry} />
          </aside>
        </main>
      </div>
    </div>
  );
}

function deriveSystemStatus(telemetry: MachineTelemetry) {
  if (telemetry.temperature > 92 || telemetry.vibration > 5.2) {
    return 'Attention';
  }

  if (telemetry.temperature > 85 || telemetry.efficiency < 86) {
    return 'Observe';
  }

  return 'Stable';
}

function SceneLoadingState() {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center">
      <div className="rounded-2xl border border-white/10 bg-steel-900/80 px-5 py-4 text-sm tracking-[0.18em] text-steel-300 backdrop-blur-md">
        Loading Visualization
      </div>
    </div>
  );
}
