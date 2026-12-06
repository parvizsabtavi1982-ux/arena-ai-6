// REVIEW camera: one locked setup per beat (no moves) so every still is a clean read.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
import {ROW, ACT_WHO, ACT_A, ACT_B} from './stage';
export const PROPS: Props = {};
const Q = {push: 1.0, settle: [0, 0] as [number, number]};
export const TAKES: Take[] = [
  {name: 'front', why: 'staff line-up, front view (+ tracker for scale)', keys: [K(R.front, ROW, 'FS', 0, 5, 30, Q)]},
  {name: 'three', why: 'same row, faces turned 3/4, camera swung', keys: [K(R.three, ROW, 'FS', 22, 5, 30, Q)]},
  {name: 'side', why: 'same row in side view', keys: [K(R.side, ROW, 'FS', 24, 6, 30, Q)]},
  {name: 'back', why: 'same row from behind', keys: [K(R.back, ROW, 'FS', 0, 5, 30, Q)]},
  {name: 'closeA', why: 'artist / mascot / measurer at phone size', keys: [K(R.closeA, ['artist', 'mascot', 'measurer'], 'MS', 0, 4, 32, Q)]},
  {name: 'closeB', why: 'builder / lighter / director at phone size', keys: [K(R.closeB, ['builder', 'lighter', 'director'], 'MS', 0, 4, 32, Q)]},
  {name: 'closeC', why: 'inspector / judge at phone size', keys: [K(R.closeC, ['inspector', 'judge'], 'MS', 0, 4, 32, Q)]},
  {name: 'hero', why: 'the mascot alone (the star)', keys: [K(R.hero, ['mascot'], 'MS', 0, 3, 30, Q)]},
  {name: 'acts', why: 'new acts, front: write / hammer / raise2 / megaphone / reject', keys: [K(R.acts, ACT_WHO, 'FS', 0, 6, 30, Q)]},
  {name: 'acts3q', why: 'new acts, faces 3/4', keys: [K(R.acts3q, ACT_WHO, 'FS', 18, 6, 30, Q)]},
  {name: 'actsSide', why: 'new acts, side view', keys: [K(R.actsSide, ACT_WHO, 'FS', 22, 7, 30, Q)]},
  {name: 'actsA', why: 'write / hammer / raise2 at phone size', keys: [K(R.actsA, ACT_A, 'FS', 0, 5, 30, Q)]},
  {name: 'actsB', why: 'megaphone / reject at phone size', keys: [K(R.actsB, [...ACT_B, 'hand:inspector'], 'FS', 0, 5, 30, Q)]},
  {name: 'sideA', why: 'write / hammer / raise2, side view', keys: [K(R.sideA, ACT_A, 'FS', 20, 6, 30, Q)]},
  {name: 'sideB', why: 'megaphone / reject, side view', keys: [K(R.sideB, [...ACT_B, 'hand:inspector'], 'FS', 20, 6, 30, Q)]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
