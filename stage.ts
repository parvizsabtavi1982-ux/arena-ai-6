// REVIEW staging: the 8 STAFF characters in a row (+ the tracker for scale): front, 3/4, side, back, close groups, the mascot alone,
// then the 5 new acts (raise2 / hammer / megaphone / reject / write) in front, 3/4 and side views.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP, seq, type ActName} from '../../engine/chars/rig';
import type {Who, Expr, Tool} from '../../engine/chars/charparts';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

export const ROW: Who[] = ['tracker', 'artist', 'measurer', 'builder', 'mascot', 'lighter', 'director', 'inspector', 'judge'];
const DX = 0.75, X0 = -((ROW.length - 1) / 2) * DX;
export const rowX = (i: number) => X0 + i * DX;
/** acts beat: who does which new act, with which hand tool */
export const ACT_ROW: {who: Who; act: ActName; tool?: Tool; expr?: Expr; lf: number}[] = [
  {who: 'measurer', act: 'write', tool: 'pencil', lf: 30},
  {who: 'builder', act: 'hammer', tool: 'hammer', expr: 'stern', lf: 30},
  {who: 'judge', act: 'raise2', tool: 'card', lf: 30},
  {who: 'director', act: 'megaphone', tool: 'megaphone', lf: 30},
  {who: 'inspector', act: 'reject', expr: 'angry', lf: 7},
];
export const ACT_WHO = ACT_ROW.map((a) => a.who);
export const ACT_A: Who[] = ['measurer', 'builder', 'judge'], ACT_B: Who[] = ['director', 'inspector'];
const ADX = 0.85, AX0 = -((ACT_ROW.length - 1) / 2) * ADX;

const SIDE_EX: Partial<Record<Who, Expr>> = {mascot: 'cheeky', builder: 'stern', lighter: 'neutral', director: 'smug', judge: 'stern'};

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const at = (x: number, z = 0): V3 => [x, 0, z];
  const acts = (view: 'front' | 'side', turn?: number, only?: Who[]) => {
    const list = only ? ACT_ROW.filter((a) => only.includes(a.who)) : ACT_ROW, dx = only ? 1.0 : ADX, x0 = -((list.length - 1) / 2) * dx;
    list.forEach((a, i) => P.push({who: a.who, p: at(x0 + i * dx), ...seq(lf + a.lf, [[0, a.act, a.expr]]),
      tool: a.tool, card: a.who === 'judge' ? '9.5' : undefined, view, dir: 1, turn, look: turn !== undefined ? turn * 1.5 : undefined}));
  };
  switch (s.name) {
    case 'front': ROW.forEach((w, i) => P.push({who: w, p: at(rowX(i)), act: 'idle', view: 'front', gaze: 'cam'})); break;
    case 'three': ROW.forEach((w, i) => P.push({who: w, p: at(rowX(i)), act: 'idle', view: 'front', turn: 0.55, look: 0.85})); break;
    case 'side': ROW.forEach((w, i) => P.push({who: w, p: at(rowX(i)), act: 'idle', expr: SIDE_EX[w], view: 'side', dir: 1})); break;
    case 'back': ROW.forEach((w, i) => P.push({who: w, p: at(rowX(i)), act: 'idle', view: 'back'})); break;
    case 'closeA':
      P.push({who: 'artist', p: at(-0.8), act: 'idle', view: 'front', gaze: [0, 1, 0]});
      P.push({who: 'mascot', p: at(0), act: 'talk', view: 'front', gaze: 'cam', talk: true});
      P.push({who: 'measurer', p: at(0.8), act: 'idle', view: 'front', gaze: [0, 1, 0]}); break;
    case 'closeB':
      P.push({who: 'builder', p: at(-0.8), act: 'cross', lf, view: 'front', gaze: [0, 1, 0]});
      P.push({who: 'lighter', p: at(0), act: 'idle', view: 'front', gaze: 'cam'});
      P.push({who: 'director', p: at(0.8), act: 'point', lf, view: 'front', gaze: [-0.8, 1, 0]}); break;
    case 'closeC':
      P.push({who: 'inspector', p: at(-0.45), act: 'idle', view: 'front', gaze: [0.45, 1, 0]});
      P.push({who: 'judge', p: at(0.45), act: 'idle', view: 'front', gaze: 'cam'}); break;
    case 'hero': P.push({who: 'mascot', p: at(0), act: 'wink', lf: lf + 10, view: 'front', gaze: 'cam'}); break;
    case 'acts': acts('front'); break;
    case 'acts3q': acts('front', 0.5); break;
    case 'actsSide': acts('side'); break;
    case 'actsA': acts('front', undefined, ACT_A); break;
    case 'actsB': acts('front', undefined, ACT_B); break;
    case 'sideA': acts('side', undefined, ACT_A); break;
    case 'sideB': acts('side', undefined, ACT_B); break;
  }
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 12, nStoryCars: 0};
}
