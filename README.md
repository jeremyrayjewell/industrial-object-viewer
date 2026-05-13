# industrial-object-viewer

Browser-based interactive 3D visualization framework for industrial products, technical demonstrations, and exporter-facing product showcases using Three.js and Python.

## Project Overview

`industrial-object-viewer` is an early-stage industrial visualization framework for presenting industrial products in the browser with clear technical context.

The current repository is focused on a practical demo workflow:

- render an industrial assembly in 3D
- support part selection and exploded views
- present annotations and technical metadata alongside the model
- display lightweight telemetry overlays for operational context
- provide a clean path from authored 3D assets to an interactive browser viewer

The project is intended for industrial product presentation rather than entertainment-oriented 3D scenes. Its primary use cases are technical demonstrations, exporter-facing product presentations, trade-show follow-up materials, and web-based machine explainers where a buyer or technical reviewer needs to understand structure, subsystems, and operating context quickly.

The current viewer includes:

- industrial product visualization with orbit controls
- technical explanation through part metadata and annotations
- exploded views for subsystem inspection
- telemetry overlays for operational context
- a backend-assisted mock data path suitable for frontend-heavy demos

## Screenshots

![Overview of the industrial machine viewer](docs/images/viewer-overview.png)

![Exploded view interaction demo](docs/images/exploded-view.gif)

Use short GIFs, optimized file sizes, and restrained documentation visuals.

## Current Features

Implemented features in the current repository:

- GLTF-ready machine rendering architecture
- manifest-driven machine definitions
- metadata-driven exploded-view system
- mesh binding between manifest parts and named scene meshes
- hover and click interaction for selectable parts
- annotation overlays sourced from machine metadata
- procedural fallback renderer when a GLB asset is not available
- lightweight telemetry polling from a FastAPI backend
- frontend telemetry simulation fallback when the backend is offline
- responsive presentation-oriented UI shell for desktop and mobile review

## Technology Stack

### Frontend

- Vite
- React
- TypeScript
- Three.js
- React Three Fiber
- `@react-three/drei`
- TailwindCSS

### Backend

- FastAPI

## Architecture Overview

The viewer is organized around a machine-definition pipeline:

```text
MachineManifest
-> Renderer
-> Mesh Binding
-> Interaction Layer
-> Annotation System
```

### Machine manifest

The machine manifest defines the machine identity, model path, selectable parts, exploded-view offsets, telemetry mappings, and annotations. It is the main source of truth for viewer behavior.

### Renderer

The renderer loads either:

- a GLTF/GLB model from `public/models/`, or
- a procedural fallback assembly defined in code

This allows the application to remain usable while real product assets are still being prepared.

### Mesh binding

Mesh binding resolves the relationship between:

- manifest part definitions
- named meshes in a GLTF scene
- selection and hover behavior

This keeps interaction logic separate from hardcoded geometry construction.

### Interaction layer

The interaction layer manages:

- hovered part state
- selected part state
- exploded-view animation state

It translates mesh-level input into manifest-level part behavior.

### Annotation system

Annotations are attached to part metadata and rendered as technical callout overlays in the 3D scene. This provides a clear path for future documentation-oriented extensions without changing the rendering core.

### Repository modules

#### `src/machines/`

This directory contains the machine rendering pipeline.

- `types.ts`: machine, part, annotation, and procedural binding types
- `demoMachine.ts`: the current demo machine manifest and fallback bindings
- `meshBindings.ts`: mesh-name to manifest-part lookup utilities
- `useMachineInteraction.ts`: hover and selection coordination
- `useExplodedAssembly.ts`: exploded-view animation state
- `GltfMachine.tsx`: GLTF loader path
- `ProceduralMachine.tsx`: fallback renderer
- `MachineRenderer.tsx`: top-level machine renderer
- `MachineAnnotations.tsx`: annotation overlay rendering

#### `src/lib/`

This directory contains frontend support logic shared across the viewer.

- `api.ts`: lightweight HTTP client for backend endpoints
- `telemetry.ts`: telemetry types, normalization, and simulation fallback helpers

#### `backend/app/`

This directory contains the FastAPI backend.

- `main.py`: API entry point and route registration
- `schemas.py`: response schema definitions
- `services.py`: mock telemetry and machine-data generation

## Machine Manifest System

The machine manifest is the core description format for a machine definition.

It currently drives:

- part labels
- metadata panels
- exploded-view offsets
- telemetry association
- annotation content
- GLTF mesh binding

### Example manifest structure

The current repository uses this pattern in `src/machines/demoMachine.ts`:

```ts
const machine = {
  id: 'iow-x120',
  label: 'IOV-X120 Drive Module',
  description: 'GLTF-ready industrial machine definition.',
  modelPath: '/models/demo-machine.glb',
  parts: [
    {
      id: 'motor',
      meshName: 'motor',
      label: 'Motor Core',
      material: 'Precision-machined steel',
      summary: 'Primary drive body supporting rotational performance.',
      details: [
        'Forms the central power module in the demo assembly',
        'Linked to efficiency-focused product presentation'
      ],
      explodeOffset: [1.15, 0, 0],
      telemetryKey: 'efficiency',
      annotations: [
        {
          id: 'motor-main',
          label: 'Drive module',
          body: 'Primary motor section aligned with the shaft.',
          anchor: [1.85, 0.82, 0.08]
        }
      ]
    }
  ]
};
```

### Field meanings

- `meshName`
  The name of the mesh in the GLTF scene that should map to this part. This must match the exported object name from Blender or the source DCC tool.

- `explodeOffset`
  A part-level vector used by the exploded-view animation system. This allows exploded motion to be defined in metadata instead of procedural scene logic.

- `telemetryKey`
  Associates a part with a telemetry metric such as `rpm`, `temperature`, `vibration`, or `efficiency`. This is currently used as descriptive metadata and provides a clear path for richer operational and subsystem presentation.

- `annotations`
  A list of technical callouts attached to the part. Each annotation includes a label, body text, and 3D anchor point.

## GLTF / Blender Workflow

The current asset pipeline is designed to be simple and explicit:

```text
Blender
-> GLB export
-> public/models/
-> manifest binding
-> browser viewer
```

### Blender role

Blender is the practical preparation layer for the first real machine asset. It can be used to:

- clean imported CAD geometry
- organize the scene hierarchy
- rename parts for interaction binding
- simplify materials
- export the final `.glb`

### GLTF asset location

Place exported assets in:

```text
public/models/
```

The current demo machine points to:

```text
/models/demo-machine.glb
```

If that file is not present, the application falls back to the procedural machine renderer so the viewer remains usable.

### Object naming

Object naming is important because mesh binding depends on it.

Recommended object naming for the current demo machine:

- `housing`
- `motor`
- `rotor`
- `control-module`
- `cooling-system`
- `mounting-assembly`

These names should match the `meshName` fields in the machine manifest.

### Hierarchy preservation

The GLTF loader preserves scene hierarchy and mesh names. That allows future work on:

- animation playback
- material overrides
- isolation modes
- assembly-aware interactions

### Selectable parts

Only meshes represented in the manifest are treated as meaningful interactive parts. This keeps interaction logic explicit and avoids brittle scene-wide assumptions.

### Optimization expectations

The repository is still at foundation stage, but asset preparation should already follow sensible browser constraints:

- keep object names stable
- avoid unnecessary mesh fragmentation
- keep material count modest
- use browser-appropriate polygon density
- export a clean `.glb` rather than relying on runtime reconstruction

## Development Setup

### Frontend

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Build the frontend:

```bash
npm run build
```

### Backend

Create and activate a virtual environment if needed:

```bash
python -m venv .venv
.venv\Scripts\activate
```

Install backend dependencies:

```bash
pip install -r backend/requirements.txt
```

Start the FastAPI backend:

```bash
uvicorn backend.app.main:app --reload
```

### Backend endpoints

- `GET /health`
- `GET /telemetry`
- `GET /machine`
- `GET /docs`

### Telemetry behavior

The frontend polls the backend for telemetry updates using lightweight HTTP requests.

If the backend is unavailable, the viewer falls back to local telemetry simulation so the UI remains functional during frontend-only development.

## Current Project Status

The repository is currently an MVP foundation for an industrial visualization workflow.

It is intentionally limited in scope:

- no authentication
- no CMS
- no database or persistence layer
- no admin dashboard
- no websocket infrastructure

The focus is on a stable visualization architecture:

- machine definitions
- GLTF readiness
- interaction structure
- exploded-view behavior
- annotation rendering
- telemetry presentation

## Planned Next Steps

The most realistic next steps from the current codebase are:

- integrate the first real industrial GLB asset
- add animation timeline support for operating-sequence playback
- improve annotation authoring and placement workflow
- formalize the model optimization workflow for browser delivery
- add multiple machine demo definitions using the same manifest pipeline

## Visual Direction

The current visual direction is intentionally restrained.

The design philosophy is:

- industrial
- technical
- presentation-oriented
- calm and legible
- suitable for exporter demos and trade-show review contexts

The visual design should prioritize clarity and mechanical legibility over cinematic effects.

The repository is not trying to emulate:

- game aesthetics
- sci-fi dashboard styling
- experimental creative-coding interfaces

The UI should continue to feel like serious industrial presentation software with clear technical hierarchy and minimal visual noise.

## Contributing

Contributions should preserve the current focus of the project:

- browser-based industrial visualization
- clean machine metadata architecture
- maintainable interaction systems
- GLTF-ready rendering workflow

When extending the viewer, prefer incremental improvements to the existing manifest-driven structure rather than introducing unrelated platform concerns.

## License

License information to be added.

---

## Author

Jeremy Ray Jewell  
[GitHub](https://github.com/jeremyrayjewell) · [LinkedIn](https://www.linkedin.com/in/jeremyrayjewell)
