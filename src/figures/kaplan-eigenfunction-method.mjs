// (0, π), f(s) = s², u₀ = A sin x. λ₁ = 1, y(0) = πA/4. 위: 최댓값과 y(t). 아래: 처음 크기 A 마다의 하계 1/A, 수치로 푼 T*, 상계 −ln(1 − 4/(πA)).
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const up = (A) => (A > 4 / Math.PI ? -Math.log(1 - 4 / (Math.PI * A)) : Infinity); const memo = new Map();
// 이계 차분과 룽게–쿠타(2차). 최댓값이 10⁴ 을 넘으면 남은 시간은 1/최댓값으로 어림한다. 가운데에서 대칭이므로 반만 푼다.
const run = (A, n = 24) => { const key = `${A.toFixed(4)},${n}`; if (memo.has(key)) return memo.get(key); const h = Math.PI / 2 / n; const q = 1 / (h * h); let u = new Float64Array(n + 1); let z = new Float64Array(n + 1); const sn = u.map((_, i) => Math.sin(i * h)); for (let i = 0; i <= n; i++) u[i] = A * sn[i]; const mean = () => { let s = 0; for (let i = 1; i <= n; i++) s += (i < n ? 2 : 1) * u[i] * sn[i]; return (s * h) / 2; }; let t = 0; const pts = [[0, A, mean()]]; let T = Infinity; const step = (v, k, w) => { for (let i = 1; i <= n; i++) w[i] = u[i] + k * (q * (v[i - 1] - 2 * v[i] + (i < n ? v[i + 1] : v[n - 1])) + v[i] * v[i]); }; let y = new Float64Array(n + 1);
  for (let i = 0; i < 20000 && t < 12; i++) { const m = u[n]; if (m > 1e4) { T = t + 1 / m; break; } if (m < 0.03) break; const k = Math.min(0.4 * h * h, 0.02 / m); step(u, k / 2, z); step(z, k, y); [u, y] = [y, u]; t += k; if (i % 8 === 0 || m > 5) pts.push([t, u[n], mean()]); } const r = { T, pts }; memo.set(key, r); return r; };
const num = (x, d = 3) => x.toFixed(d);
export default {
  height: 440,
  controls: [{ name: 'A', label: '처음 크기 A', min: 0.8, max: 4, step: 0.1, value: 2 }],
  check() {
    for (const [A, l, T, b] of [[1.5, 0.667, 1.449, 1.889], [2, 0.5, 0.831, 1.012], [4, 0.25, 0.316, 0.383]]) { claim(near(run(A).T, T, 0.006), `계산한 T* (A = ${A}): ${run(A).T}`); claim(near(1 / A, l, 1e-3) && near(up(A), b, 1e-3), `하계와 상계 (A = ${A})`); } claim(near(run(1.2, 32).T, 3.5, 0.06), `A = 1.2: ${run(1.2, 32).T}`);
    for (const A of [1.3, 1.7, 2.5, 3.3]) { const r = run(A); claim(1 / A < r.T && r.T < up(A), '하계 < T* < 상계'); claim(near(r.pts[0][2], (Math.PI * A) / 4, 1e-9), 'y(0) = πA/4'); // 상계는 y′ = y² − y 가 폭발하는 시각이다
      let y = (Math.PI * A) / 4; let t = 0; while (y < 1e6) { const k = 0.002 / y; const z = y + (k / 2) * (y * y - y); y += k * (z * z - z); t += k; } claim(near(t, up(A), 1e-3), '상미분방정식의 폭발 시각'); for (const [s, , m] of r.pts) if (s < up(A)) claim(m >= 1 / (1 - (1 - 4 / (Math.PI * A)) * Math.exp(s)) - 0.01 * m * m, '평균은 상미분방정식의 해 위에 있다'); }
    claim(run(0.8).T === Infinity && run(1).T === Infinity, '작은 처음 값');
  },
  draw({ A }) {
    const v = view({ x: [0, 4], y: [0, 8], left: 30, width: 316, top: 34, ky: 17 }); const w = view({ x: [0.8, 4.1], y: [0, 4], left: 30, width: 316, top: 238, ky: 32 }); const P = v.P; const Q = w.P; const o = { 'text-anchor': 'start' }; const { T, pts } = run(A); const U = up(A); const blow = T < Infinity; const thin = pts.filter((_, i) => pts.length < 260 || i % Math.ceil(pts.length / 260) === 0 || i > pts.length - 40).filter((p) => p[1] < 400);
    let s = line(P([0, 0]), P([4, 0]), 'sm') + line(P([0, 0]), P([0, 8]), 'sm') + line(P([0, 1]), P([4, 1]), 'sm dash') + line(P([1 / A, 0]), P([1 / A, 8]), 's0 thin dash') + (blow ? line(P([T, 0]), P([T, 8]), 's1') : '') + (U < 4 ? line(P([U, 0]), P([U, 8]), 's2 dash') : '') + clip(30, 32, 318, 140, path(thin.map((p) => P([p[0], p[2]])), 's3 thick') + path(thin.map((p) => P([p[0], p[1]])), 's1 thick'));
    for (const x of [0, 1, 2, 3]) s += text([v.X(x), v.Y(0) + 16], String(x)); s += math([v.X(4) - 2, v.Y(0) + 16], 't'); for (const y of [0, 4, 8]) s += text([24, v.Y(y) + 4], String(y), { 'text-anchor': 'end' }); s += text([24, v.Y(1) + 4], '1', { 'text-anchor': 'end' });
    const cu = (f, a, b, c) => { const p = []; for (let x = a; x < b + 1e-9; x += x < 1.3 ? 0.02 : x < 1.8 ? 0.04 : 0.15) p.push(Q([x, Math.min(f(x), 9)])); return clip(30, 236, 318, 132, path(p, c)); }; const th = 4 / Math.PI;
    s += line(Q([0.8, 0]), Q([4.1, 0]), 'sm') + line(Q([0.8, 0]), Q([0.8, 4]), 'sm') + line(Q([th, 0]), Q([th, 4]), 'sm dash') + cu((x) => 1 / x, 0.8, 4.1, 's0 thin dash') + cu(up, 1.275, 4.1, 's2 dash') + cu((x) => run(x).T, 1.18, 4.1, 's1 thick'); s += dot(Q([A, 1 / A]), 'p0', 4) + (blow && T < 4 ? dot(Q([A, T]), 'p1', 5) : '') + (U < 4 ? dot(Q([A, U]), 'p2', 4) : '');
    for (const x of [2, 3, 4]) s += text([w.X(x), w.Y(0) + 16], String(x)); s += text([w.X(th) + 6, w.Y(0) + 16], '4/π') + math([w.X(3.6), w.Y(0) + 16], 'A'); for (const y of [0, 2, 4]) s += text([24, w.Y(y) + 4], String(y), { 'text-anchor': 'end' }); const y0 = (Math.PI * A) / 4;
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '해의 최댓값', o) + line([122, 14], [142, 14], 's3 thick') + text([147, 18], '평균 y(t)', o) + line([14, 212], [34, 212], 's0 thin dash') + text([39, 216], '하계 1/A', o) + line([106, 212], [126, 212], 's1 thick') + text([131, 216], '계산한 T*', o) + line([206, 212], [226, 212], 's2 dash') + text([231, 216], '상계', o)
      + text([180, 408], `y(0) = πA/4 ≈ ${num(y0)} ${y0 > 1 ? '> 1: 폭발한다' : '≤ 1: 이 방법으로는 결론이 없다'}`) + text([180, 432], U < Infinity ? `${num(1 / A)} ≤ T* ≈ ${num(T, 2)} ≤ ${num(U)}` : blow ? `계산하면 시각 약 ${num(T, 1)}에 폭발한다` : '계산하면 해가 0으로 줄어든다');
  },
};
