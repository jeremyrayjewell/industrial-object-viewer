import { useEffect, useState } from 'react';
import { fetchTelemetry } from '../lib/api';
import {
  advanceTelemetrySimulation,
  createInitialTelemetry,
  normalizeTelemetryResponse,
} from '../lib/telemetry';

export function useTelemetry() {
  const [telemetry, setTelemetry] = useState(createInitialTelemetry);

  useEffect(() => {
    let cancelled = false;

    async function refreshTelemetry() {
      try {
        const response = await fetchTelemetry();
        if (cancelled) return;

        setTelemetry((current) => normalizeTelemetryResponse(response, current));
      } catch {
        if (cancelled) return;

        setTelemetry((current) => advanceTelemetrySimulation(current));
      }
    }

    void refreshTelemetry();
    const interval = window.setInterval(() => {
      void refreshTelemetry();
    }, 1800);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  return telemetry;
}
