import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Vector3Tuple } from './types';

export function useExplodedAssembly(exploded: boolean) {
  const factorRef = useRef(exploded ? 1 : 0);

  useFrame((_, delta) => {
    const target = exploded ? 1 : 0;
    factorRef.current += (target - factorRef.current) * (1 - Math.exp(-delta * 5));
  });

  return factorRef;
}

export function scaleOffset(offset: Vector3Tuple, factor: number): Vector3Tuple {
  return [offset[0] * factor, offset[1] * factor, offset[2] * factor];
}
