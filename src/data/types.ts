export type Vector3Tuple = [number, number, number];

export type PartId =
  | 'housing'
  | 'shaft'
  | 'rotor'
  | 'cooling-ring'
  | 'service-panel'
  | 'base-frame';

export interface PartMetadata {
  id: PartId;
  name: string;
  material: string;
  summary: string;
  details: string[];
  callout: string;
  anchor: Vector3Tuple;
  basePosition: Vector3Tuple;
  explodeOffset: Vector3Tuple;
  rotation?: Vector3Tuple;
  color: string;
}

export interface MachineSummary {
  model: string;
  category: string;
  application: string;
  throughput: string;
  origin: string;
}

export interface TelemetryPoint {
  timestamp: number;
  value: number;
}

export interface MetricSeries {
  current: number;
  unit: string;
  label: string;
  status: 'good' | 'warn' | 'alert';
  history: TelemetryPoint[];
}

export interface MachineTelemetry {
  vibration: number;
  rpm: number;
  temperature: number;
  efficiency: number;
  metrics: Record<'vibration' | 'rpm' | 'temperature' | 'efficiency', MetricSeries>;
}
