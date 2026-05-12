from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .schemas import HealthResponse, MachineDataResponse, TelemetryResponse
from .services import get_mock_machine, get_mock_telemetry

app = FastAPI(
    title="Industrial Object Viewer API",
    description="Mock API for industrial product telemetry and machine metadata.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse()


@app.get("/telemetry", response_model=TelemetryResponse)
def telemetry() -> TelemetryResponse:
    return get_mock_telemetry()


@app.get("/machine", response_model=MachineDataResponse)
def machine() -> MachineDataResponse:
    return get_mock_machine()
