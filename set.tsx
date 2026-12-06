// REVIEW set: an empty sand floor (the studio set is built elsewhere).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: unknown; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const sand = lookToon({color: '#dcc596'});
export const SetBefore: React.FC<P> = () => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} material={sand} receiveShadow><planeGeometry args={[90, 90]} /></mesh>
);
export const SetAfter: React.FC<P> = () => null;
