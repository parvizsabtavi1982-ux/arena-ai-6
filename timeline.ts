// REVIEW timeline for the studio STAFF cast line-up (no voice). One 1.5 s beat per review shot; captions off (CAPS empty).
export const FPS = 30;
const NAMES = ['front', 'three', 'side', 'back', 'closeA', 'closeB', 'closeC', 'hero', 'acts', 'acts3q', 'actsSide', 'actsA', 'actsB', 'sideA', 'sideB'];
const BEAT = 1.5;
export const OLD_TOTAL = NAMES.length * BEAT * 30;
export const WORDS: [string, number, number][] = NAMES.map((n, i) => [n, i * BEAT + 0.1, i * BEAT + 0.5]);
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = Object.fromEntries(NAMES.map((n, i) => [n, i * BEAT * 30]));
export const SHOT_REAL: Record<string, number> = Object.fromEntries(NAMES.map((n, i) => [n, i * BEAT]));
export const WORDS_REAL = WORDS;
export const END_REAL = NAMES.length * BEAT;
export const VOICE_END = END_REAL;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
