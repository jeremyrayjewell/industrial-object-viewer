Place demo `.glb` or `.gltf` machine assets in this directory.

Suggested starter file:

- `demo-machine.glb`

The viewer is designed to work even when no external model is present. If the
configured `modelPath` cannot be loaded, it falls back to a procedural demo
assembly defined in `src/machines/`.
