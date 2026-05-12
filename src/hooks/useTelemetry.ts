import { useEffect, useMemo, useState } from 'react';
import type { MachineTelemetry, MetricSeries, TelemetryPoint } from '../data/types';

type MetricKey = keyof MachineTelemetry['metrics'];

const METRIC_CONFIG: Record<
  MetricKey,
  { label: string; unit: string; min: number; max: number; initial: number; drift: number }
> = {
  vibration: { label: 'Vibration', unit: 'mm/s', min: 2.2, max: 5.8, initial: 3.6, drift: 0.18 },
  rpm: { label: 'RPM', unit: 'rpm', min: 3600, max: 4920, initial: 4280, drift: 52 },
  temperature: { label: 'Temperature', unit: '°C', min: 68, max: 96, initial: 81, drift: 0.95 },
  efficiency: { label: 'Efficiency', unit: '%', min: 82, max: 97, initial: 91.4, drift: 0.34 },
};

const HISTORY_LENGTH = 24;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function buildInitialSeries(initial: number): TelemetryPoint[] {
  const now = Date.now();
  return Array.from({ length: HISTORY_LENGTH }, (_, index) => ({
    timestamp: now - (HISTORY_LENGTH - index) * 1800,
    value: initial,
  }));
}

function statusForMetric(key: MetricKey, value: number): MetricSeries['status'] {
  if (key === 'temperature') {
    if (value >= 91) return 'alert';
    if (value >= 86) return 'warn';
    return 'good';
  }

  if (key === 'vibration') {
    if (value >= 5.2) return 'alert';
    if (value >= 4.5) return 'warn';
    return 'good';
  }

  if (key === 'efficiency') {
    if (value <= 85) return 'alert';
    if (value <= 88) return 'warn';
    return 'good';
  }

  if (value <= 3800 || value >= 4850) return 'warn';
  return 'good';
}

export function useTelemetry() {
  const [values, setValues] = useState(() => ({
    vibration: buildInitialSeries(METRIC_CONFIG.vibration.initial),
    rpm: buildInitialSeries(METRIC_CONFIG.rpm.initial),
    temperature: buildInitialSeries(METRIC_CONFIG.temperature.initial),
    efficiency: buildInitialSeries(METRIC_CONFIG.efficiency.initial),
  }));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setValues((current) => {
        const nextTimestamp = Date.now();
        const updated = { ...current };

        (Object.keys(METRIC_CONFIG) as MetricKey[]).forEach((key) => {
          const config = METRIC_CONFIG[key];
          const previous = current[key][current[key].length - 1]?.value ?? config.initial;
          const direction = Math.random() > 0.5 ? 1 : -1;
          const noise = Math.random() * config.drift;
          const trend = (Math.random() - 0.5) * config.drift * 0.45;
          const nextValue = clamp(
            previous + direction * noise + trend,
            config.min,
            config.max,
          );

          updated[key] = [...current[key].slice(-(HISTORY_LENGTH - 1)), {
            timestamp: nextTimestamp,
            value: Number(nextValue.toFixed(key === 'rpm' ? 0 : 1)),
          }];
        });

        return updated;
      });
    }, 1400);

    return () => window.clearInterval(interval);
  }, []);

  return useMemo<MachineTelemetry>(() => {
    const metrics = (Object.keys(METRIC_CONFIG) as MetricKey[]).reduce(
      (accumulator, key) => {
        const config = METRIC_CONFIG[key];
        const current = values[key][values[key].length - 1]?.value ?? config.initial;

        accumulator[key] = {
          current,
          unit: config.unit,
          label: config.label,
          status: statusForMetric(key, current),
          history: values[key],
        };

        return accumulator;
      },
      {} as MachineTelemetry['metrics'],
    );

    return {
      vibration: metrics.vibration.current,
      rpm: metrics.rpm.current,
      temperature: metrics.temperature.current,
      efficiency: metrics.efficiency.current,
      metrics,
    };
  }, [values]);
}
