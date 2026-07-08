// Type declarations for @react-three/fiber 8.x
// The published npm package ships with a broken .d.ts file that
// re-exports from a non-existent "./declarations/src/index" directory.
// This file provides the correct type declarations via tsconfig paths mapping.

import * as THREE from 'three';
import { ReactNode } from 'react';

// ============ Hooks ============
export function useFrame(callback: (state: RootState, delta: number) => void, priority?: number): void;
export function useThree(): RootState;
export function useLoader<T>(loader: any, url: string | string[]): T;

// ============ Root State ============
export interface RootState {
  gl: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera | THREE.OrthographicCamera;
  clock: THREE.Clock & { elapsedTime: number };
  size: { width: number; height: number };
  viewport: { width: number; height: number; factor: number; distance: number };
  mouse: THREE.Vector2;
  pointer: THREE.Vector2;
  raycaster: THREE.Raycaster;
  frameloop: 'always' | 'demand' | 'never';
  [key: string]: any;
}

// ============ Canvas ============
export const Canvas: React.FC<{
  children?: ReactNode;
  camera?: Partial<THREE.PerspectiveCamera> | Partial<THREE.OrthographicCamera>;
  gl?: Partial<THREE.WebGLRenderer>;
  shadows?: boolean | Partial<THREE.WebGLShadowMap>;
  style?: React.CSSProperties;
  className?: string;
  dpr?: [number, number] | number;
  frameloop?: 'always' | 'demand' | 'never';
  onCreated?: (state: RootState) => void;
  onPointerMissed?: () => void;
  [key: string]: any;
}>;

// ============ Three.js JSX Elements ============
declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      group: any;
      pointLight: any;
      ambientLight: any;
      directionalLight: any;
      spotLight: any;
      planeGeometry: any;
      boxGeometry: any;
      sphereGeometry: any;
      cylinderGeometry: any;
      torusGeometry: any;
      circleGeometry: any;
      ringGeometry: any;
      meshBasicMaterial: any;
      meshStandardMaterial: any;
      meshPhysicalMaterial: any;
      meshTransmissionMaterial: any;
      shaderMaterial: any;
      [key: string]: any;
    }
  }
}

export {};