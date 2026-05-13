from __future__ import annotations

import random

from .schemas import MachineDataResponse, TelemetryMetric, TelemetryResponse


def get_mock_telemetry() -> TelemetryResponse:
    return TelemetryResponse(
        machine_id="IOV-X120",
        metrics=[
            TelemetryMetric(
                key="vibration",
                label="Vibration",
                unit="mm/s",
                value=round(random.uniform(3.0, 5.1), 2),
                status="good",
            ),
            TelemetryMetric(
                key="rpm",
                label="RPM",
                unit="rpm",
                value=round(random.uniform(3980, 4720), 0),
                status="good",
            ),
            TelemetryMetric(
                key="temperature",
                label="Temperature",
                unit="°C",
                value=round(random.uniform(74, 89), 1),
                status="warn",
            ),
            TelemetryMetric(
                key="efficiency",
                label="Efficiency",
                unit="%",
                value=round(random.uniform(87, 94), 1),
                status="good",
            ),
        ],
    )


def get_mock_machine() -> MachineDataResponse:
    return MachineDataResponse(
        machine_id="IOV-X120",
        name="Modular Drive Assembly",
        category="Industrial Product Demonstration Asset",
        summary=(
            "Mock machine profile for exporter-facing demos, technical presentations, "
            "and interactive product visualization workflows."
        ),
        supported_markets=["Pumps", "Compressors", "Packaging Lines", "Process Equipment"],
    )
