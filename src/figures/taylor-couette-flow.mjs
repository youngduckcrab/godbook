// a = 1, b = 2. 왼쪽: 축에 수직인 단면의 속도. 오른쪽: v(r) = Ar + B/r 과 각속도 v(r)/r.
import { view, line, path, circle, arrow, dot, square, math, text, claim, near } from '../lib/fig.mjs';
const a = 1; const b = 2; const co = (p, q) => [(b * b * q - a * a * p) / (b * b - a * a), (a * a * b * b * (p - q)) / (b * b - a * a)];
const num = (x, d = 2) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
const arr = (p, q, c, f) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1.2) return ''; const r = Math.min(3.6, l * 0.55); const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return line(p, [q[0] - u[0] * r, q[1] - u[1] * r], c) + arrow([q[0] - u[0] * r, q[1] - u[1] * r], u, f, r); };
export default {
  height: 318,
  controls: [{ name: 'p', label: '안쪽의 각속도 Ω₁', min: -2, max: 2, step: 0.25, value: 1.5 }, { name: 'q', label: '바깥쪽의 각속도 Ω₂', min: -2, max: 2, step: 0.25, value: -0.5 }],
  check() {
    // v″ + v′/r − v/r² = 0 의 경계값 문제를 차분으로 풀어 비교하고, 소용돌이도와 돌림힘을 그 답에서 잰다
    const N = 200; const h = (b - a) / N;
    for (const [p, q] of [[1.5, -0.5], [1, 0], [2, 0.5], [1, 1], [-2, 2], [0, -1.25]]) {
      const r = Array.from({ length: N + 1 }, (_, i) => a + i * h); const c = [0]; const d = [a * p]; for (let i = 1; i < N; i++) { const lo = 1 / (h * h) - 1 / (2 * h * r[i]); const up = 1 / (h * h) + 1 / (2 * h * r[i]); const m = -2 / (h * h) - 1 / r[i] ** 2 - lo * c[i - 1]; c[i] = up / m; d[i] = (-lo * d[i - 1]) / m; }
      const v = []; v[N] = b * q; for (let i = N - 1; i >= 0; i--) v[i] = d[i] - c[i] * v[i + 1]; const [A, B] = co(p, q);
      for (let i = 1; i < N; i++) { claim(near(v[i], A * r[i] + B / r[i], 1e-4), `속도 (Ω₁ = ${p}, Ω₂ = ${q})`); const D = (f) => (f(i + 1) - f(i - 1)) / (2 * h); claim(near(D((j) => r[j] * v[j]) / r[i], 2 * A, 2e-3), '소용돌이도'); claim(near(2 * Math.PI * r[i] ** 3 * D((j) => v[j] / r[j]), -4 * Math.PI * B, 2e-2), '돌림힘'); claim((v[i + 1] / r[i + 1] - v[i] / r[i]) * (q - p) >= -1e-12, '각속도는 단조롭다'); } }
  },
  draw({ p, q }) {
    const [A, B] = co(p, q); const c = [92, 130]; const k = 37; const u = (r) => A * r + B / r; let s = circle(c, k * b, 'f1 none') + circle(c, k * b + 3, 'sm thick') + circle(c, k * a, 'f0 s0');
    const flip = p * q < 0; const r0 = flip ? Math.sqrt(-B / A) : 0; if (flip) s += circle(c, k * r0, 's3 dash');
    for (let i = 0; i < 8; i++) { const t = (i * Math.PI) / 4; const e = [Math.cos(t), -Math.sin(t)]; const n = [-Math.sin(t), -Math.cos(t)]; for (const r of [1, 4 / 3, 5 / 3, 2]) { const g = [c[0] + k * r * e[0], c[1] + k * r * e[1]]; const l = 9 * u(r); s += arr(g, [g[0] + l * n[0], g[1] + l * n[1]], 's1', 'p1 none'); } }
    s += dot(c, 'p0', 2.5) + math([c[0], c[1] - 9], 'Ω_1') + math([c[0] + k * b * 0.71 + 14, c[1] + k * b * 0.71 + 14], 'Ω_2');
    const v = view({ x: [1, 2], y: [-4, 4], left: 214, width: 130, top: 46, ky: 21 }); const rs = Array.from({ length: 61 }, (_, i) => 1 + i / 60); s += line(v.P([1, 0]), v.P([2, 0]), 'sm') + line(v.P([1, -4]), v.P([1, 4]), 'sm') + line(v.P([2, -4]), v.P([2, 4]), 'sm');
    s += path(rs.map((r) => v.P([r, u(r) / r])), 's2 dash') + path(rs.map((r) => v.P([r, u(r)])), 's1 thick') + dot(v.P([1, u(1)]), 'p1', 4) + dot(v.P([2, u(2)]), 'p1', 4) + square(v.P([1, p]), 'p2', 3) + square(v.P([2, q]), 'p2', 3) + (flip ? line(v.P([r0, -4]), v.P([r0, 4]), 's3 dash') : '');
    for (const y of [-4, -2, 0, 2, 4]) s += text([206, v.Y(y) + 4], String(y).replace('-', '−'), { 'text-anchor': 'end' }); s += math([v.X(1), v.Y(-4) + 18], 'a') + math([v.X(2), v.Y(-4) + 18], 'b') + math([v.X(1.5), v.Y(-4) + 18], 'r');
    const o = { 'text-anchor': 'start' }; const word = p === 0 && q === 0 ? '두 원기둥이 모두 멈춰 있다' : p === q ? 'Ω₁ = Ω₂: 굳은 물체처럼 돌고 돌림힘이 없다' : Math.abs(A) < 1e-9 ? 'b²Ω₂ = a²Ω₁: v = a²Ω₁/r, 소용돌이도가 0이다' : flip ? `초록 점선 r ≈ ${num(r0)}에서 멈추고 안팎이 반대로 돈다` : '각속도가 Ω₁에서 Ω₂로 단조롭게 간다';
    return s + text([92, 24], 'a = 1, b = 2인 단면') + line([214, 20], [234, 20], 's1 thick') + math([250, 24], 'v(r)') + line([274, 20], [294, 20], 's2 dash') + math([299, 24], 'v(r)/r', o)
      + text([180, 258], word) + text([180, 282], `A ≈ ${num(A)},  B ≈ ${num(B)},  소용돌이도 2A ≈ ${num(2 * A)}`) + text([180, 306], `돌림힘: 안쪽 −M, 바깥쪽 M, M = 4πμB ${p === q ? '= 0' : `≈ ${num(4 * Math.PI * B)}μ`}`);
  },
};
