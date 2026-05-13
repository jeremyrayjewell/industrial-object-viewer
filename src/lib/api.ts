import type { BackendTelemetryResponse } from './telemetry';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

export interface BackendMachineDataResponse {
  machine_id: string;
  name: string;
  category: string;
  summary: string;
  supported_markets: string[];
}

async function requestJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Request failed for ${path}: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export function fetchTelemetry() {
  return requestJson<BackendTelemetryResponse>('/telemetry');
}

export function fetchMachineData() {
  return requestJson<BackendMachineDataResponse>('/machine');
}
