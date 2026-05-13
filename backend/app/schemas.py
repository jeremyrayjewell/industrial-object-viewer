from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str = "ok"
    service: str = "industrial-object-viewer-api"


class TelemetryMetric(BaseModel):
    key: Literal["vibration", "rpm", "temperature", "efficiency"]
    label: str
    unit: str
    value: float
    status: Literal["good", "warn", "alert"]


class TelemetryResponse(BaseModel):
    machine_id: str
    metrics: list[TelemetryMetric]


class MachineDataResponse(BaseModel):
    machine_id: str
    name: str
    category: str
    summary: str
    supported_markets: list[str] = Field(default_factory=list)
