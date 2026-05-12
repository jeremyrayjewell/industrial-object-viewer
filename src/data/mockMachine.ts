import type { MachineSummary, PartMetadata } from './types';

export const machineSummary: MachineSummary = {
  model: 'IOV-X120 Modular Drive Assembly',
  category: 'Industrial Power Transmission',
  application: 'Exporter-facing pump, compressor, and production-line demos',
  throughput: '4,800 rpm operational envelope',
  origin: 'Configured for technical showcase workflows',
};

export const objectParts: PartMetadata[] = [
  {
    id: 'housing',
    name: 'Primary Housing',
    material: 'Anodized structural alloy',
    summary:
      'Main protective enclosure balancing rigidity, thermal shielding, and clean presentation surfaces.',
    details: [
      'Optimized for cross-market product demonstrations',
      'Flat technical faces support easy branding and labeling',
      'Prepared for future GLTF swap with consistent part IDs',
    ],
    callout: 'Primary enclosure with thermal shielding and structural mounting points.',
    anchor: [0.15, 0.9, 1.02],
    basePosition: [0, 0.55, 0],
    explodeOffset: [0, 0, 0],
    color: '#4c6075',
  },
  {
    id: 'shaft',
    name: 'Drive Shaft',
    material: 'Precision-machined steel',
    summary:
      'Central mechanical transfer element intended for torque, alignment, and service storytelling.',
    details: [
      'Selected for clear demonstration of moving internals',
      'Supports exploded-view inspection of internal architecture',
      'Can later map directly to imported CAD-derived geometry',
    ],
    callout: 'Torque transfer core aligned with the rotor and bearing channels.',
    anchor: [2.15, 0.58, 0],
    basePosition: [1.2, 0.55, 0],
    explodeOffset: [1.4, 0, 0],
    rotation: [0, 0, Math.PI / 2],
    color: '#9aa6b2',
  },
  {
    id: 'rotor',
    name: 'Rotor Stack',
    material: 'Composite steel laminations',
    summary:
      'Visual center of the assembly, highlighting rotational performance and efficiency characteristics.',
    details: [
      'Animated to imply high-precision rotational equipment',
      'Useful anchor for telemetry narratives in sales demos',
      'Color treatment intentionally restrained for a professional aesthetic',
    ],
    callout: 'Rotational assembly linked to throughput, efficiency, and vibration monitoring.',
    anchor: [-1.65, 0.95, 0.15],
    basePosition: [-0.9, 0.55, 0],
    rotation: [0, 0, Math.PI / 2],
    explodeOffset: [-1.2, 0.2, 0],
    color: '#73879b',
  },
  {
    id: 'cooling-ring',
    name: 'Cooling Ring',
    material: 'Thermally conductive alloy',
    summary:
      'Supplementary thermal-management component used to communicate reliability and operating envelope.',
    details: [
      'Supports temperature-focused technical callouts',
      'Keeps the visual silhouette industrial rather than decorative',
      'Readable from mobile and desktop camera distances',
    ],
    callout: 'Thermal-management ring supporting stable operating temperature under load.',
    anchor: [0, 1.8, -0.2],
    basePosition: [0, 1.15, 0],
    explodeOffset: [0, 0.9, 0],
    rotation: [Math.PI / 2, 0, 0],
    color: '#597089',
  },
  {
    id: 'service-panel',
    name: 'Service Access Panel',
    material: 'Sealed inspection cover',
    summary:
      'Removable access point positioned to support maintenance storytelling and subsystem review.',
    details: [
      'Placed for easy selection and hover demonstration',
      'Works well for future documentation-linked overlays',
      'Supports maintenance and export support narratives',
    ],
    callout: 'Inspection access point for maintenance demonstrations and support workflows.',
    anchor: [0, 0.35, 1.8],
    basePosition: [0, 0.55, 0.88],
    explodeOffset: [0, 0, 0.9],
    color: '#6f8194',
  },
  {
    id: 'base-frame',
    name: 'Base Frame',
    material: 'Powder-coated support steel',
    summary:
      'Foundational mounting geometry that grounds the object in an industrial presentation context.',
    details: [
      'Broad footprint improves readability in orbit interaction',
      'Provides stable visual reference during exploded transitions',
      'Works as a reusable chassis for future product variants',
    ],
    callout: 'Mounting platform designed for transport, anchoring, and stable demonstration framing.',
    anchor: [0.2, -0.2, -1.55],
    basePosition: [0, -0.2, 0],
    explodeOffset: [0, -0.25, 0],
    color: '#32414f',
  },
];
