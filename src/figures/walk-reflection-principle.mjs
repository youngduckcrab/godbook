// 스무 걸음의 경로와, 처음 높이 b 에 닿은 시각 τ 뒤를 수평선 b 에 대하여 뒤집은 경로.
import { view, line, path, dot, math, text, claim } from '../lib/fig.mjs';
const T = 20; const SEEDS = 20; const TOP = 5;
function random(seed) { let a = seed * 0x9e3779b9; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const walk = (seed) => { const r = random(seed); const s = [0]; for (let t = 1; t <= T; t++) s.push(s[t - 1] + (r() < 0.5 ? 1 : -1)); return s; };
const flip = (s, b) => { const tau = s.indexOf(b); return tau < 0 ? null : { tau, r: s.map((x, t) => (t < tau ? x : 2 * b - x)) }; };
const choose = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i; return k < 0 || k > n ? 0 : Math.round(c); }; const count = (n, k) => ((n + k) % 2 ? 0 : choose(n, (n + k) / 2));
let R; const span = () => { if (!R) { const all = Array.from({ length: SEEDS }, (_, i) => walk(i + 1)); const ys = all.flatMap((s) => [...s, ...Array.from({ length: TOP + 1 }, (_, b) => flip(s, b)?.r ?? []).flat()]); R = [Math.min(...ys), Math.max(...ys)]; } return R; };
const num = (x) => String(x).replace('-', '−');
export default {
  height: 372,
  controls: [{ name: 'b', label: '높이 b', min: 0, max: TOP, step: 1, value: 2 }, { name: 'k', label: '경로 바꾸기', min: 1, max: SEEDS, step: 1, value: 7 }],
  check() {
    // n ≤ 10 에서 경로를 모두 늘어놓아 (1)의 개수를 세고, 뒤집기가 대합인지 본다
    for (const n of [0, 1, 4, 7, 10]) { const all = Array.from({ length: 1 << n }, (_, w) => { const s = [0]; for (let t = 0; t < n; t++) s.push(s[t] + ((w >> t) & 1 ? 1 : -1)); return s; }); for (let b = 0; b <= n; b++) { const c = {}; for (const s of all) if (Math.max(...s) >= b) { c[s[n]] = (c[s[n]] ?? 0) + 1; const f = flip(s, b); if (n < 8) { const g = flip(f.r, b); claim(g.tau === f.tau && String(g.r) === String(s), '두 번 뒤집으면 처음 경로이다'); } } for (let a = -n; a <= n; a++) claim((c[a] ?? 0) === count(n, a <= b ? 2 * b - a : a), `반사 원리 (${n}, ${b}, ${a})`); } }
    for (let k = 1; k <= SEEDS; k++) for (let b = 0; b <= TOP; b++) { const f = flip(walk(k), b); if (f) claim(f.r.every((x, t) => t === 0 || Math.abs(x - f.r[t - 1]) === 1) && f.r[T] === 2 * b - walk(k)[T], '뒤집은 것도 걷기이다'); }
  },
  draw({ b, k }) {
    const s = walk(k); const f = flip(s, b); const [lo, hi] = span(); const v = view({ x: [0, T], y: [lo, hi], left: 34, top: 14, width: 268, ky: 290 / (hi - lo) }); const pts = (z, t0) => z.map((x, t) => v.P([t, x])).slice(t0);
    const a = s[T]; let o = line(v.P([0, 0]), v.P([T, 0]), 'sm') + line([v.X(0), v.Y(lo)], [v.X(0), v.Y(hi)], 'sm') + line(v.P([0, b]), [v.X(T) + 8, v.Y(b)], 's3 dash'); let t = (b ? text([v.X(0) - 12, v.Y(0) + 4], 0) : '') + math([v.X(0) - 12, v.Y(b) + 4], 'b');
    o += path(pts(s, 0), 's1 thick') + dot(v.P([T, a]), 'p1', 5);
    if (f) { const c = v.P([f.tau, b]); o += path(pts(f.r, f.tau), 's2 thick dash') + dot(v.P([T, 2 * b - a]), 'p2', 5) + dot(c, 'p0', 5); t += math([c[0] + (f.tau ? -2 : 10), c[1] - 11], 'τ') + (a === b ? '' : math([v.X(T) + 32, v.Y(2 * b - a) + 4], '2b − a')); }
    t += math([v.X(T) + 15, v.Y(a) + (a === b ? -7 : 4)], 'a');
    return o + t + text([180, 330], f ? `처음 b = ${b}에 닿은 시각 τ = ${f.tau}, 끝 위치 a = ${num(a)}, 2b − a = ${num(2 * b - a)}` : `이 경로는 높이 b = ${b}에 닿지 않는다 (끝 위치 a = ${num(a)})`)
      + text([180, 354], f ? `b에 닿고 a에서 끝나는 경로의 개수: N(20, ${num(a <= b ? 2 * b - a : a)}) = ${count(T, a <= b ? 2 * b - a : a)}` : '그래서 뒤집을 데가 없다');
  },
};
