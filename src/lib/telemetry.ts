import type { TelemetryMetricKey } from '../machines/types';

export type TelemetryStatus = 'good' | 'warn' | 'alert';

export interface TelemetryPoint {
  timestamp: number;
  value: number;
}

export interface MetricSeries {
  key: TelemetryMetricKey;
  current: number;
  unit: string;
  label: string;
  status: TelemetryStatus;
  history: TelemetryPoint[];
}

export interface MachineTelemetry {
  vibration: number;
  rpm: number;
  temperature: number;
  efficiency: number;
  metrics: Record<TelemetryMetricKey, MetricSeries>;
}

export interface BackendTelemetryMetric {
  key: TelemetryMetricKey;
  label: string;
  unit: string;
  value: number;
  status: TelemetryStatus;
}

export interface BackendTelemetryResponse {
  machine_id: string;
  metrics: BackendTelemetryMetric[];
}

type MetricConfig = {
  label: string;
  unit: string;
  min: number;
  max: number;
  initial: number;
  drift: number;
};

export const METRIC_CONFIG: Record<TelemetryMetricKey, MetricConfig> = {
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

export function statusForMetric(
  key: TelemetryMetricKey,
  value: number,
): TelemetryStatus {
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

export function createInitialTelemetry(): MachineTelemetry {
  const metrics = (Object.keys(METRIC_CONFIG) as TelemetryMetricKey[]).reduce(
    (accumulator, key) => {
      const config = METRIC_CONFIG[key];
      accumulator[key] = {
        key,
        current: config.initial,
        unit: config.unit,
        label: config.label,
        status: statusForMetric(key, config.initial),
        history: buildInitialSeries(config.initial),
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
}

export function advanceTelemetrySimulation(current: MachineTelemetry): MachineTelemetry {
  const nextMetrics = (Object.keys(METRIC_CONFIG) as TelemetryMetricKey[]).reduce(
    (accumulator, key) => {
      const config = METRIC_CONFIG[key];
      const previous = current.metrics[key].current;
      const direction = Math.random() > 0.5 ? 1 : -1;
      const noise = Math.random() * config.drift;
      const trend = (Math.random() - 0.5) * config.drift * 0.45;
      const nextValue = clamp(
        previous + direction * noise + trend,
        config.min,
        config.max,
      );
      const roundedValue = Number(nextValue.toFixed(key === 'rpm' ? 0 : 1));

      accumulator[key] = {
        ...current.metrics[key],
        current: roundedValue,
        status: statusForMetric(key, roundedValue),
        history: [
          ...current.metrics[key].history.slice(-(HISTORY_LENGTH - 1)),
          {
            timestamp: Date.now(),
            value: roundedValue,
          },
        ],
      };

      return accumulator;
    },
    {} as MachineTelemetry['metrics'],
  );

  return buildTelemetryPayload(nextMetrics);
}

export function normalizeTelemetryResponse(
  response: BackendTelemetryResponse,
  previous: MachineTelemetry,
): MachineTelemetry {
  const nextMetrics = { ...previous.metrics };

  response.metrics.forEach((metric) => {
    const previousMetric = previous.metrics[metric.key];
    nextMetrics[metric.key] = {
      key: metric.key,
      current: metric.value,
      unit: metric.unit,
      label: metric.label,
      status: metric.status,
      history: [
        ...previousMetric.history.slice(-(HISTORY_LENGTH - 1)),
        {
          timestamp: Date.now(),
          value: metric.value,
        },
      ],
    };
  });

  return buildTelemetryPayload(nextMetrics);
}

function buildTelemetryPayload(
  metrics: MachineTelemetry['metrics'],
): MachineTelemetry {
  return {
    vibration: metrics.vibration.current,
    rpm: metrics.rpm.current,
    temperature: metrics.temperature.current,
    efficiency: metrics.efficiency.current,
    metrics,
  };
}
