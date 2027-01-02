// Γ = 2π. 평면 x₂ = 0 에서 위부터: S 의 화살표, 도는 속도(x₂ 방향의 성분), 소용돌이도 ω₃. 점선은 |v| 가 가장 큰 r = 2s₀√(ν/α).
import { view, line, path, rect, dot, arrow, math, text, claim, near } from '../lib/fig.mjs';
const v1 = (r, k) => (r < 1e-9 ? 0 : (1 - Math.exp((-k * r * r) / 4)) / r); const om = (r, k) => (k / 2) * Math.exp((-k * r * r) / 4); // k = α/ν
const S0 = (() => { let a = 1; let b = 1.3; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (1 + 2 * m * m > Math.exp(m * m)) a = m; else b = m; } return a; })();
const num = (x, d = 2) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
const arr = (p, q, c, f) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); const r = Math.min(4, l * 0.5); const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return line(p, [q[0] - u[0] * r, q[1] - u[1] * r], c) + arrow([q[0] - u[0] * r, q[1] - u[1] * r], u, f, r); };
export default {
  height: 428,
  controls: [{ name: 'al', label: '늘이는 세기 α', min: 0.5, max: 2, step: 0.1, value: 1 }, { name: 'nu', label: '동점성계수 ν', min: 0.2, max: 1, step: 0.05, value: 0.4 }],
  check() {
    // 소용돌이도를 r 로 적분해 속도를 얻고, 세 효과의 균형은 차분으로, 마찰의 합은 수치 적분(r > 14 에서는 v = 1/r)으로 확인한다
    for (const [al, nu] of [[1, 0.4], [0.5, 1], [2, 0.2], [1.3, 0.7]]) { const k = al / nu; const h = 0.002; let I = 0; let best = [0, 0]; let E = 0; const d = 1e-3;
      for (let i = 1; i * h < 14; i++) { const r = i * h; I += h * (r - h / 2) * om(r - h / 2, k); const v = I / r; if (i % 50 === 0) claim(near(v, v1(r, k), 1e-5), '속도와 소용돌이도'); if (v > best[1]) best = [r, v]; const g = (v1(r + d, k) / (r + d) - v1(r - d, k) / (r - d)) / (2 * d); if (r > 2 * d) E += 2 * Math.PI * nu * (r * g) ** 2 * r * h; }
      claim(near(best[0], 2 * S0 * Math.sqrt(nu / al), 2 * h), '가장 빠른 곳'); E += (4 * Math.PI * nu) / 14 ** 2; claim(near(E, ((2 * Math.PI) ** 2 * al) / (8 * Math.PI), 2e-3), '더해진 마찰');
      for (const r of [0.3, 1, 2.2]) { const o1 = (om(r + d, k) - om(r - d, k)) / (2 * d); const o2 = (om(r + d, k) - 2 * om(r, k) + om(r - d, k)) / (d * d); claim(near((-al * r * o1) / 2, al * om(r, k) + nu * (o2 + o1 / r), 1e-4), '세 효과의 균형'); } }
    claim(S0 > 1.12 && S0 < 1.121, 's₀의 범위'); claim(2 * S0 * Math.sqrt(2) < 4 && om(0, 10) <= 5 && v1(2 * S0 / Math.sqrt(10), 10) < 1.1, '그림의 범위');
  },
  draw({ al, nu }) {
    const k = al / nu; const R = (2 * S0) / Math.sqrt(k); const g = { left: 32, width: 312 }; const A = view({ x: [-4, 4], y: [-1.25, 1.25], top: 32, ...g }); const B = view({ x: [-4, 4], y: [-1.1, 1.1], top: 162, ky: 36, ...g }); const C = view({ x: [-4, 4], y: [0, 5], top: 276, ky: 14.4, ...g }); const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' };
    let s = rect(A.X(-R), A.top, 2 * R * A.k, A.height, 'f2 none') + line(A.P([0, -1.25]), A.P([0, 1.25]), 'sm dash') + line(A.P([-4, 0]), A.P([4, 0]), 'sm');
    const q = 0.3; for (let x = -3.5; x <= 3.5; x += 1) for (const z of [-1, -0.5, 0.5, 1]) { const u = [(-al / 2) * x * q, al * z * q]; s += arr(A.P([x - u[0] / 2, z - u[1] / 2]), A.P([x + u[0] / 2, z + u[1] / 2]), 's3', 'p3 none'); }
    const xs = Array.from({ length: 241 }, (_, i) => -4 + i / 30); s += line(B.P([-4, 0]), B.P([4, 0]), 'sm') + line(B.P([0, -1.1]), B.P([0, 1.1]), 'sm') + line(C.P([-4, 0]), C.P([4, 0]), 'sm') + line(C.P([0, 0]), C.P([0, 5]), 'sm');
    for (const x of [-R, R]) s += line([A.X(x), A.top], [A.X(x), A.top + A.height], 's2 dash') + line([B.X(x), B.top], [B.X(x), B.top + B.height], 's2 dash') + line([C.X(x), C.top], [C.X(x), C.top + C.height], 's2 dash');
    s += path(xs.map((x) => B.P([x, Math.sign(x) * v1(Math.abs(x), k)])), 's1 thick') + dot(B.P([R, v1(R, k)]), 'p1', 4) + dot(B.P([-R, -v1(R, k)]), 'p1', 4) + path(xs.map((x) => C.P([x, om(Math.abs(x), k)])), 's2 thick');
    for (const y of [-1, 0, 1]) s += text([26, B.Y(y) + 4], num(y, 0), e) + text([26, A.Y(y) + 4], num(y, 0), e); for (const y of [0, 2, 4]) s += text([26, C.Y(y) + 4], String(y), e); for (const x of [-4, -2, 0, 2]) s += text([C.X(x), C.Y(0) + 16], num(x, 0)); s += math([C.X(4) - 4, C.Y(0) + 16], 'x_1') + math([21, A.Y(0.5) + 4], 'x_3');
    return s + line([14, 17], [34, 17], 's3') + text([39, 21], '축으로 모여 축을 따라 빠지는 흐름 S', o) + line([38, 151], [58, 151], 's1 thick') + text([63, 155], '도는 속도 (x₂ 방향의 성분)', o) + line([38, 265], [58, 265], 's2 thick') + text([63, 269], '소용돌이도 ω₃', o)
      + text([180, 392], `가장 빠른 곳 r = 2s₀√(ν/α) ≈ ${num(R)},  축에서 ω₃ = ${num(om(0, k))}`) + text([180, 416], `더해진 마찰의 합 ρΓ²α/(8π) ≈ ${num((Math.PI * al) / 2)}ρ (ν와 무관)`);
  },
};
