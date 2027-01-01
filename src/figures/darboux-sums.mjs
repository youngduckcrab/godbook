// [−2, 2] 에서 f(x) = x³ − 3x + 3. 작은 구간의 상한·하한은 끝점과 극점 ±1 에서 나온다. 적분은 12.
import { view, line, path, rect, math, text, claim } from '../lib/fig.mjs';
const f = (x) => x ** 3 - 3 * x + 3;
const parts = (N) => Array.from({ length: N }, (_, i) => { const a = -2 + (4 * i) / N; const b = -2 + (4 * (i + 1)) / N; const c = [f(a), f(b), ...[-1, 1].filter((t) => t > a && t < b).map(f)]; return { a, b, m: Math.min(...c), M: Math.max(...c) }; });
const sums = (N) => parts(N).reduce(([l, u], p) => [l + p.m * (p.b - p.a), u + p.M * (p.b - p.a)], [0, 0]);
export default {
  height: 322,
  controls: [{ name: 'N', label: '작은 구간의 수', min: 1, max: 40, step: 1, value: 8 }],
  check() {
    for (let N = 1; N <= 40; N++) { const [L, U] = sums(N); claim(L <= 12 && 12 <= U, `하합 ≤ 12 ≤ 상합 (N = ${N})`); for (const p of parts(N)) for (let i = 0; i <= 50; i++) { const y = f(p.a + ((p.b - p.a) * i) / 50); claim(y >= p.m - 1e-9 && y <= p.M + 1e-9, '하한과 상한'); } }
  },
  draw({ N }) {
    const v = view({ x: [-2.2, 2.2], y: [0, 5.3], left: 14, width: 336, top: 6, ky: 46 }); const [L, U] = sums(N); let s = '';
    for (const p of parts(N)) s += rect(v.X(p.a), v.Y(p.m), v.X(p.b) - v.X(p.a), v.Y(0) - v.Y(p.m), 's1 f1 thin') + rect(v.X(p.a), v.Y(p.M), v.X(p.b) - v.X(p.a), v.Y(p.m) - v.Y(p.M), 's2 f2 thin');
    return s + line(v.P([-2.2, 0]), v.P([2.2, 0]), 's0 thin') + path(Array.from({ length: 101 }, (_, i) => v.P([-2 + i / 25, f(-2 + i / 25)])), 's0 thick')
      + text([v.X(-2), v.Y(0) + 17], '−2') + text([v.X(0), v.Y(0) + 17], '0') + text([v.X(2), v.Y(0) + 17], '2') + math([v.X(0.62), v.Y(3.1)], 'y = f(x)')
      + rect(20, 286, 12, 12, 's1 f1 thin') + text([38, 297], `하합 L = ${L.toFixed(2)}`, { 'text-anchor': 'start' })
      + rect(160, 286, 12, 12, 's2 f2 thin') + text([178, 297], `차 U − L = ${(U - L).toFixed(2)}`, { 'text-anchor': 'start' })
      + text([38, 316], `상합 U = ${U.toFixed(2)}`, { 'text-anchor': 'start' });
  },
};
