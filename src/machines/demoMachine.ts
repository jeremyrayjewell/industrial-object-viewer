import type { MachineDefinition } from './types';

export const demoMachine: MachineDefinition = {
  manifest: {
    id: 'iow-x120',
    label: 'IOV-X120 Drive Module',
    description:
      'GLTF-ready industrial machine definition for exporter demos and technical visualization workflows.',
    modelPath: '/models/demo-machine.glb',
    summary: {
      model: 'IOV-X120 Modular Drive Assembly',
      category: 'Industrial Power Transmission',
      application: 'Exporter-facing pump, compressor, and automation-line demos',
      throughput: '4,800 rpm operational envelope',
      origin: 'Configured for technical showcase workflows',
    },
    parts: [
      {
        id: 'housing',
        meshName: 'housing',
        label: 'Primary Housing',
        material: 'Anodized structural alloy',
        summary:
          'Main protective enclosure balancing rigidity, thermal shielding, and presentation-grade surface clarity.',
        details: [
          'Acts as the main visible body for technical product storytelling',
          'Sized to support future material swaps and branded finish variants',
          'Designed to map directly to a future CAD-derived outer shell mesh',
        ],
        explodeOffset: [0, 0, 0],
        color: '#4c6075',
        annotations: [
          {
            id: 'housing-main',
            label: 'Structural enclosure',
            body: 'Protective housing with thermal shielding, mounting faces, and service-safe external geometry.',
            anchor: [0.2, 1.15, 1.08],
          },
        ],
      },
      {
        id: 'motor',
        meshName: 'motor',
        label: 'Motor Core',
        material: 'Precision-machined steel',
        summary:
          'Primary drive body supporting rotational performance, alignment, and power-delivery narratives in product demos.',
        details: [
          'Forms the central power module in the demo assembly',
          'Will map cleanly to imported motor housings or stator casings later',
          'Linked to efficiency-focused technical storytelling',
        ],
        explodeOffset: [1.15, 0, 0],
        telemetryKey: 'efficiency',
        color: '#8c9baa',
        annotations: [
          {
            id: 'motor-main',
            label: 'Drive module',
            body: 'Primary motor section aligned with the shaft and optimized for exporter-facing performance demonstrations.',
            anchor: [1.85, 0.82, 0.08],
          },
        ],
      },
      {
        id: 'rotor',
        meshName: 'rotor',
        label: 'Rotor Assembly',
        material: 'Composite steel laminations',
        summary:
          'Rotational component highlighted for throughput, balance, and dynamic operating demonstrations.',
        details: [
          'Positioned to communicate motion-centric product value',
          'Supports future animation playback or section views',
          'Intended to be one of the main selectable internal subsystems',
        ],
        explodeOffset: [-1.05, 0.18, 0],
        telemetryKey: 'rpm',
        color: '#73879b',
        annotations: [
          {
            id: 'rotor-main',
            label: 'Rotational core',
            body: 'Assembly segment associated with throughput, vibration control, and balanced rotation.',
            anchor: [-1.55, 0.95, 0.12],
          },
        ],
      },
      {
        id: 'control-module',
        meshName: 'control-module',
        label: 'Control Module',
        material: 'Sealed instrumentation enclosure',
        summary:
          'Supervisory control block used to frame telemetry, diagnostics, and future digital integration narratives.',
        details: [
          'Provides a natural anchor for signal and monitoring features',
          'Well suited for future material or branding variants',
          'Can later host animated indicator materials in a GLTF asset',
        ],
        explodeOffset: [0, 0.55, 0.35],
        telemetryKey: 'temperature',
        color: '#5f7388',
        annotations: [
          {
            id: 'control-module-main',
            label: 'Monitoring enclosure',
            body: 'Control and instrumentation block prepared for telemetry-linked annotations and diagnostics overlays.',
            anchor: [0.78, 1.98, 0.72],
          },
        ],
      },
      {
        id: 'cooling-system',
        meshName: 'cooling-system',
        label: 'Cooling System',
        material: 'Thermally conductive alloy',
        summary:
          'Thermal management element used to explain reliability, sustained operation, and heat dissipation.',
        details: [
          'Supports temperature-oriented technical callouts',
          'Deliberately restrained visually to keep the design industrial',
          'Ready for replacement by fans, fins, or ducts in a future GLB',
        ],
        explodeOffset: [0, 0.92, -0.1],
        telemetryKey: 'temperature',
        color: '#597089',
        annotations: [
          {
            id: 'cooling-system-main',
            label: 'Thermal regulation',
            body: 'Cooling assembly supporting stable operating temperatures under sustained load conditions.',
            anchor: [0, 1.88, -0.18],
          },
        ],
      },
      {
        id: 'mounting-assembly',
        meshName: 'mounting-assembly',
        label: 'Mounting Assembly',
        material: 'Powder-coated structural steel',
        summary:
          'Foundation frame that anchors the machine visually and mechanically for transport and installation narratives.',
        details: [
          'Provides scale reference during orbit and exploded transitions',
          'Supports future packaging, transport, and installation stories',
          'Acts as the stable base layer for the procedural fallback model',
        ],
        explodeOffset: [0, -0.25, 0],
        telemetryKey: 'vibration',
        color: '#32414f',
        annotations: [
          {
            id: 'mounting-assembly-main',
            label: 'Support frame',
            body: 'Mounting base designed for stability, transport handling, and installation-ready presentation framing.',
            anchor: [0.18, -0.08, -1.62],
          },
        ],
      },
    ],
  },
  proceduralBindings: [
    {
      meshName: 'housing',
      geometry: { kind: 'box', args: [2.8, 1.18, 1.72] },
      position: [0, 0.62, 0],
      color: '#4c6075',
    },
    {
      meshName: 'motor',
      geometry: { kind: 'cylinder', args: [0.54, 0.54, 1.68, 40] },
      position: [1.1, 0.62, 0],
      rotation: [0, 0, Math.PI / 2],
      color: '#8c9baa',
    },
    {
      meshName: 'rotor',
      geometry: { kind: 'cylinder', args: [0.24, 0.24, 3.45, 40] },
      position: [-0.45, 0.62, 0],
      rotation: [0, 0, Math.PI / 2],
      color: '#73879b',
    },
    {
      meshName: 'control-module',
      geometry: { kind: 'box', args: [0.92, 0.52, 0.72] },
      position: [0.76, 1.46, 0.28],
      color: '#5f7388',
    },
    {
      meshName: 'cooling-system',
      geometry: { kind: 'torus', args: [0.88, 0.12, 22, 56] },
      position: [0, 1.18, 0],
      rotation: [Math.PI / 2, 0, 0],
      color: '#597089',
    },
    {
      meshName: 'mounting-assembly',
      geometry: { kind: 'box', args: [3.7, 0.3, 2.55] },
      position: [0, -0.22, 0],
      color: '#32414f',
    },
  ],
};
