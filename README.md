# industrial-object-viewer

Browser-based interactive 3D visualization framework for industrial products, technical demonstrations, and exporter-facing product showcases using Three.js and Python.

## Overview

This MVP provides a production-minded starting point for an industrial product viewer that combines:

- React, Vite, TypeScript, and TailwindCSS for the frontend shell
- Three.js, React Three Fiber, and Drei for interactive 3D presentation
- FastAPI for lightweight mock telemetry and machine-data services

The current implementation focuses on a procedural industrial assembly that supports selection, hover highlighting, exploded view transitions, technical overlays, and simulated telemetry panels. The structure is intentionally modular so the placeholder geometry can later be replaced with GLTF/CAD-derived assets.

## Project Structure

```text
industrial-object-viewer/
├─ backend/
│  ├─ app/
│  │  ├─ main.py
│  │  ├─ schemas.py
│  │  └─ services.py
│  └─ requirements.txt
├─ src/
│  ├─ components/
│  ├─ data/
│  ├─ hooks/
│  ├─ scenes/
│  ├─ styles/
│  └─ ui/
├─ index.html
├─ package.json
├─ tailwind.config.ts
├─ tsconfig.json
└─ vite.config.ts
```

## Features

- Interactive 3D industrial object viewer with orbit controls
- Exploded-view toggle for assembly storytelling
- Hover and click highlighting for component inspection
- Technical information side panel with part metadata
- Simulated live telemetry cards with animated sparkline charts
- FastAPI mock endpoints for health, telemetry, and machine metadata
- Mobile-aware responsive layout with presentation-focused styling

## Getting Started

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload
```

## API Endpoints

- `GET /health` returns service status
- `GET /telemetry` returns mock telemetry metrics
- `GET /machine` returns mock machine metadata

## Next Steps

- Replace placeholder meshes with GLTF-based product assemblies
- Connect telemetry panels to the FastAPI endpoints
- Add annotation management and richer technical callout authoring
- Introduce product presets for multiple exporter/demo scenarios
