from __future__ import annotations

from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: str = "ok"
    service: str = "industrial-object-viewer-api"


class TelemetryMetric(BaseModel):
    label: str
    unit: str
    value: float
    status: str


class TelemetryResponse(BaseModel):
    machine_id: str
    metrics: list[TelemetryMetric]


class MachineDataResponse(BaseModel):
    machine_id: str
    name: str
    category: str
    summary: str
    supported_markets: list[str] = Field(default_factory=list)
