interface TopBarProps {
  systemStatus: string;
}

export function TopBar({ systemStatus }: TopBarProps) {
  return (
    <header className="panel-frame flex flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-5">
      <div>
        <p className="text-[11px] uppercase tracking-[0.32em] text-steel-500">
          Industrial Product Viewer
        </p>
        <h1 className="mt-2 text-xl font-semibold tracking-[0.04em] text-steel-100 md:text-2xl">
          Browser-Based Technical Showcase Platform
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <StatusBadge label="System" value={systemStatus} />
        <StatusBadge label="Scene" value="Interactive" />
        <StatusBadge label="Model" value="Procedural MVP" />
      </div>
    </header>
  );
}

function StatusBadge({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-2 shadow-panel backdrop-blur-sm">
      <span className="text-steel-500">{label}</span>
      <span className="ml-2 text-steel-100">{value}</span>
    </div>
  );
}
