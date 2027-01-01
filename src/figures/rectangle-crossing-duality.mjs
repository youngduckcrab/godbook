// 직사각형 R(6, 4) 의 한 배열. 변마다 정한 난수가 p 보다 작으면 열린 변이다.
import { line, path, dot, text, claim, near } from '../lib/fig.mjs';
function random(seed) { let a = seed * 0x9e3779b9; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** 변의 이름: h_{i,j} 와 v_{i,j} */
const names = (a, b) => [...Array.from({ length: a * (b + 1) }, (_, t) => `h${(t % a) + 1},${Math.floor(t / a)}`), ...Array.from({ length: (a + 1) * b }, (_, t) => `v${t % (a + 1)},${Math.floor(t / (a + 1)) + 1}`)];
function search(starts, next, goal) { const from = new Map(starts.map((s) => [String(s), null])); const q = [...starts]; for (const x of q) { if (goal(x)) { const p = []; for (let y = x; y; y = from.get(String(y))) p.push(y); return p.reverse(); } for (const y of next(x)) if (!from.has(String(y))) { from.set(String(y), x); q.push(y); } } return null; }
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const crossing = (a, b, open) => search(range(0, b).map((j) => [0, j]), ([i, j]) => [i < a && open(`h${i + 1},${j}`) && [i + 1, j], i > 0 && open(`h${i},${j}`) && [i - 1, j], j < b && open(`v${i},${j + 1}`) && [i, j + 1], j > 0 && open(`v${i},${j}`) && [i, j - 1]].filter(Boolean), (x) => x[0] === a);
const dual = (a, b, open) => search(range(1, a).map((i) => [i, 0]), ([i, j]) => [j <= b && !open(`h${i},${j}`) && [i, j + 1], j > 0 && !open(`h${i},${j - 1}`) && [i, j - 1], i < a && j >= 1 && j <= b && !open(`v${i},${j}`) && [i + 1, j], i > 1 && j >= 1 && j <= b && !open(`v${i - 1},${j}`) && [i - 1, j]].filter(Boolean), (x) => x[1] === b + 1);
const A = 6; const B = 4; const config = (p, seed) => { const r = random(seed); const u = new Map(names(A, B).map((e) => [e, r()])); return (e) => u.get(e) < p; };
export default {
  height: 318,
  controls: [{ name: 'p', label: '열릴 확률 p', min: 0, max: 1, step: 0.02, value: 0.5 }, { name: 'k', label: '난수 바꾸기', min: 1, max: 20, step: 1, value: 4 }],
  check() {
    const poly = (a, b) => { const N = names(a, b); const cnt = Array(N.length + 1).fill(0); for (let w = 0; w < 1 << N.length; w++) { const on = new Set(N.filter((_, i) => (w >> i) & 1)); const open = (e) => on.has(e); const c = !!crossing(a, b, open); claim(c !== !!dual(a, b, open), '둘 중 정확히 하나'); if (c) cnt[on.size]++; } return (p) => cnt.reduce((s, c, k) => s + c * p ** k * (1 - p) ** (N.length - k), 0); };
    const P21 = poly(2, 1); const P11 = poly(1, 1); const P20 = poly(2, 0); const P22 = poly(2, 2); const P31 = poly(3, 1);
    for (const p of [0, 0.2, 0.5, 0.7, 1]) claim(near(P21(p), p * (1 - (1 - p) ** 2) ** 2 + (1 - p) * (1 - (1 - p * p) ** 2)) && near(P21(p) + P21(1 - p), 1) && near(P11(p), 1 - (1 - p) ** 2) && near(P11(p) + P20(1 - p), 1) && near(P22(p) + P31(1 - p), 1), '확률의 등식과 예시의 값');
    for (let k = 1; k <= 20; k++) for (let p = 0; p <= 1.001; p += 0.02) { const o = config(p, k); claim(!!crossing(A, B, o) !== !!dual(A, B, o), '그림의 배열에서 정확히 하나'); }
  },
  draw({ p, k }) {
    const open = config(p, k); const c = 44; const P = ([i, j]) => [48 + c * i, 226 - c * j]; const Q = ([i, j]) => [48 + c * (i - 0.5), 226 - c * (j - 0.5)];
    let s = ''; for (const e of names(A, B)) { const [i, j] = e.slice(1).split(',').map(Number); s += line(P(e[0] === 'h' ? [i - 1, j] : [i, j - 1]), P([i, j]), open(e) ? 's0' : 'sm hair dash'); }
    const w = crossing(A, B, open); const d = dual(A, B, open); if (w) s += path(w.map(P), 's1 strand');
    for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) s += dot(P([i, j]), 'p0', 3.5);
    if (d) s += path(d.map(Q), 's2 strand dash'); for (let i = 1; i <= A; i++) for (let j = 0; j <= B + 1; j++) { const [x, y] = Q([i, j]); s += path([[x - 3, y], [x, y - 3], [x + 3, y], [x, y + 3]], 'p2 none', true); }
    return s + text([180, 282], `LR(6, 4)가 ${w ? '일어난다' : '일어나지 않는다'}`) + text([180, 304], w ? '굵은 실선: 가로 건너기 하나' : '굵은 점선: 닫힌 쌍대 건너기 하나');
  },
};
