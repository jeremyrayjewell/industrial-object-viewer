import type { MachinePartManifest, MachineSummary } from '../machines/types';

interface SideInfoPanelProps {
  selectedPart: MachinePartManifest;
  machineSummary: MachineSummary;
}

export function SideInfoPanel({
  selectedPart,
  machineSummary,
}: SideInfoPanelProps) {
  return (
    <section className="panel-frame flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-steel-500">
            Technical Information
          </p>
          <h2 className="mt-2 text-xl font-semibold text-steel-100">
            {selectedPart.label}
          </h2>
        </div>
        <span className="rounded-full border border-accent-500/25 bg-accent-500/10 px-3 py-1 text-xs text-accent-300">
          Selected
        </span>
      </div>

      <div className="mt-5 grid gap-3 text-sm text-steel-300">
        <InfoRow label="Model" value={machineSummary.model} />
        <InfoRow label="Category" value={machineSummary.category} />
        <InfoRow label="Material" value={selectedPart.material} />
        <InfoRow label="Use Case" value={machineSummary.application} />
      </div>

      <p className="mt-5 text-sm leading-7 text-steel-300">
        {selectedPart.summary}
      </p>

      <div className="mt-6">
        <p className="text-[11px] uppercase tracking-[0.24em] text-steel-500">
          Engineering Notes
        </p>
        <div className="mt-3 space-y-3">
          {selectedPart.details.map((detail) => (
            <div
              key={detail}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm leading-6 text-steel-300"
            >
              {detail}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-2">
      <span className="text-steel-500">{label}</span>
      <span className="max-w-[60%] text-right text-steel-100">{value}</span>
    </div>
  );
}
