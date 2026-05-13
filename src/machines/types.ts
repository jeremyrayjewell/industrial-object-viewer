export type Vector3Tuple = [number, number, number];

export type TelemetryMetricKey =
  | 'vibration'
  | 'rpm'
  | 'temperature'
  | 'efficiency';

export type MachinePartId = string;

export interface MachineAnnotation {
  id: string;
  label: string;
  body: string;
  anchor: Vector3Tuple;
}

export interface MachinePartManifest {
  id: MachinePartId;
  meshName: string;
  label: string;
  material: string;
  summary: string;
  details: string[];
  explodeOffset: Vector3Tuple;
  telemetryKey?: TelemetryMetricKey;
  color?: string;
  annotations: MachineAnnotation[];
}

export interface MachineSummary {
  model: string;
  category: string;
  application: string;
  throughput: string;
  origin: string;
}

export interface MachineManifest {
  id: string;
  label: string;
  description: string;
  modelPath?: string;
  summary: MachineSummary;
  parts: MachinePartManifest[];
}

export type ProceduralGeometry =
  | { kind: 'box'; args: [number, number, number] }
  | { kind: 'cylinder'; args: [number, number, number, number] }
  | { kind: 'torus'; args: [number, number, number, number] };

export interface ProceduralMeshBinding {
  meshName: string;
  geometry: ProceduralGeometry;
  position: Vector3Tuple;
  rotation?: Vector3Tuple;
  color: string;
}

export interface MachineDefinition {
  manifest: MachineManifest;
  proceduralBindings?: ProceduralMeshBinding[];
}
