import clsx from 'clsx';
import type { MachineTelemetry, MetricSeries } from '../lib/telemetry';

interface TelemetryPanelProps {
  telemetry: MachineTelemetry;
}

export function TelemetryPanel({ telemetry }: TelemetryPanelProps) {
  return (
    <section className="panel-frame p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-steel-500">
            Live Telemetry
          </p>
          <h2 className="mt-2 text-lg font-semibold text-steel-100">
            Simulated Machine Signals
          </h2>
        </div>
        <span className="rounded-full border border-signal-good/20 bg-signal-good/10 px-3 py-1 text-xs text-signal-good">
          Streaming
        </span>
      </div>

      <div className="mt-5 grid gap-4">
        {Object.entries(telemetry.metrics).map(([key, metric]) => (
          <MetricCard key={key} metric={metric} />
        ))}
      </div>
    </section>
  );
}

function MetricCard({ metric }: { metric: MetricSeries }) {
  const values = metric.history.map((item) => item.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const points = metric.history
    .map((point, index) => {
      const x = (index / Math.max(metric.history.length - 1, 1)) * 100;
      const normalized = max === min ? 0.5 : (point.value - min) / (max - min);
      const y = 34 - normalized * 28;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm text-steel-400">{metric.label}</p>
          <p className="mt-1 text-2xl font-semibold text-steel-100">
            {metric.current}
            <span className="ml-2 text-sm font-normal text-steel-500">
              {metric.unit}
            </span>
          </p>
        </div>
        <span
          className={clsx(
            'rounded-full px-3 py-1 text-xs uppercase tracking-[0.18em]',
            metric.status === 'good' && 'bg-signal-good/10 text-signal-good',
            metric.status === 'warn' && 'bg-signal-warn/10 text-signal-warn',
            metric.status === 'alert' && 'bg-signal-alert/10 text-signal-alert',
          )}
        >
          {metric.status}
        </span>
      </div>

      <svg
        viewBox="0 0 100 36"
        preserveAspectRatio="none"
        className="mt-4 h-16 w-full"
      >
        <defs>
          <linearGradient id={`gradient-${metric.label}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(120,183,255,0.18)" />
            <stop offset="100%" stopColor="rgba(120,183,255,0.9)" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke={`url(#gradient-${metric.label})`}
          strokeWidth="2"
          points={points}
        />
      </svg>
    </div>
  );
}
