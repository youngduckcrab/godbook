// 계단 자료의 해 u(x, t) = ½ erfc(−x/(2√t)). 위는 시각 t 의 온도, 아래는 x–t 평면의 길 x = 2z√t. 길 위에서 u 는 ½ erfc(−z) 로 일정하다.
import { view, line, path, circle, dot, square, math, text, claim, near } from '../lib/fig.mjs';
// 0 ≤ z < 2.5 는 양수 항의 급수, 그 위는 연분수
function erf(z) { if (z < 0) return -erf(-z); if (z > 2.5) return 1 - tail(z); let a = z; let s = z; for (let i = 1; i < 60; i++) { a *= (2 * z * z) / (2 * i + 1); s += a; } return (2 / Math.sqrt(Math.PI)) * Math.exp(-z * z) * s; }
function tail(z) { let c = z; for (let i = 80; i > 0; i--) c = z + i / 2 / c; return Math.exp(-z * z) / (Math.sqrt(Math.PI) * c); }
const u = (x, t) => (1 + erf(x / (2 * Math.sqrt(t)))) / 2;
const dec = (x, k = 3) => (Math.abs(x) < 0.5 * 10 ** -k ? '0' : x.toFixed(k)).replace('-', '−');
export default {
  height: 372,
  controls: [{ name: 'l', label: 'log₁₀ t', min: -3, max: 0, step: 0.05, value: -1 }, { name: 'z', label: '길 x = 2z√t의 z', min: -1.5, max: 1.5, step: 0.1, value: 0.5 }],
  check() {
    // (3)의 (iv): 열핵을 오른쪽 반에서 적분한 것과 같다(사다리꼴)
    for (const t of [0.001, 0.03, 0.4, 1]) for (const x of [-2, -0.3, 0, 0.1, 1.7]) { const M = 4000; const w = 12 * Math.sqrt(t); const a = Math.max(0, x - w); const b = Math.max(a, x + w); let I = 0; for (let i = 0; i <= M; i++) { const y = a + ((b - a) * i) / M; I += Math.exp(-((x - y) ** 2) / (4 * t)) * (i % M ? 1 : 0.5); } I *= (b - a) / M / Math.sqrt(4 * Math.PI * t); claim(near(I, u(x, t), 1e-5), `열핵의 적분 (${x}, ${t})`); }
    for (let i = -60; i <= 0; i++) { const t = 10 ** (i / 20); claim(u(0, t) === 0.5, 'u(0, t) = 1/2'); for (const d of [0.1, 0.5, 2]) { claim(1 - u(d, t) <= 0.5 * Math.exp((-d * d) / (4 * t)) + 1e-15 && near(u(-d, t), 1 - u(d, t), 1e-14), '(ii)의 어림'); } for (let j = -15; j <= 15; j++) { const x = (j / 5) * Math.sqrt(t); claim(near(u(x, t), u((j / 5), 1), 1e-13) && Math.abs(x) <= 3, '길 위에서 일정하다'); } }
    for (const z of [0.3, 1, 2.4, 2.6, 4]) { const e = z > 2.5 ? tail(z) : 1 - erf(z); const b = Math.exp(-z * z) / (z * Math.sqrt(Math.PI)); claim(e < b && e > b * (1 - 1 / (2 * z * z)), '(2)의 어림'); } claim(near(1 - erf(0.477), 0.5, 1e-3), 'erfc 0.477 = 1/2');
  },
  draw({ l, z }) {
    const t = 10 ** l; const r = Math.sqrt(t); const x0 = 2 * z * r; const val = u(x0, t); const v = view({ x: [-4, 4], y: [-0.08, 1.12], left: 22, width: 316, top: 12, ky: 118 }); const w = view({ x: [-4, 4], y: [0, 1.08], left: 22, width: 316, top: 196, ky: 98 }); const P = v.P; const o = { 'text-anchor': 'start' };
    // 가파른 곳까지 매끄럽도록 x/√t 로 점을 고른다
    const xs = [-4, ...Array.from({ length: 161 }, (_, i) => ((i - 80) / 80) * 9 * r).filter((x) => Math.abs(x) < 4), 4];
    const pr = Array.from({ length: 41 }, (_, i) => (i / 40)).map((s) => w.P([2 * z * s, s * s]));
    return line(P([-4, 0]), P([4, 0]), 'sm') + line(P([-4, 1]), P([4, 1]), 'sm dash') + line(P([0, -0.08]), P([0, 1.12]), 'sm')
      + line(P([-4, 0]), P([0, 0]), 's2 thick') + line(P([0, 1]), P([4, 1]), 's2 thick') + circle(P([0, 0]), 3.5, 's2 hole') + circle(P([0, 1]), 3.5, 's2 hole')
      + path(xs.map((x) => P([x, u(x, t)])), 's1') + line(P([x0, val]), w.P([x0, t]), 'sm dash') + square(P([0, 0.5]), 'p0') + dot(P([x0, val]), 'p3', 4.5)
      + text([v.X(0) + (z > 0 ? -8 : 8), v.Y(0.5) + (z > 0 ? -6 : 14)], '½', { 'text-anchor': z > 0 ? 'end' : 'start' }) + text([v.X(0) - 9, v.Y(1) + 4], '1', { 'text-anchor': 'end' }) + text([v.X(0) + 9, v.Y(0) + 15], '0', o) + math([v.X(4) + 9, v.Y(0) + 4], 'x')
      + line([30, 48], [50, 48], 's2 thick') + text([56, 52], '처음 온도', o) + line([30, 68], [50, 68], 's1') + text([56, 72], '시각 t의 온도', o)
      + line(w.P([-4, 0]), w.P([4, 0]), 'sm') + line(w.P([0, 0]), w.P([0, 1.08]), 'sm') + path(pr, 's3') + line(w.P([-4, t]), w.P([4, t]), 's1 thin') + dot(w.P([x0, t]), 'p3', 4.5) + circle(w.P([0, 0]), 3.5, 's0 hole')
      + math([v.X(4) + 9, w.Y(0) + 4], 'x') + math([w.X(0) + (z > 0 ? -9 : 9), w.Y(1.08) - 2], 't') + [-4, -2, 2, 4].map((x) => text([w.X(x), w.Y(0) + 16], dec(x, 0))).join('') + text([w.X(0), w.Y(0) + 16], '0')
      + text([180, 340], `t = ${+t.toPrecision(3)}에서 점 x = 2z√t = ${dec(x0)}`) + text([180, 361], `이 점의 온도 ½ erfc(−z) = ${dec(val, 4)}`);
  },
};
