// 한 상 스테판 문제의 닮음해. ℓ₀ 은 √π ℓ e^{ℓ²} erf ℓ = B 의 근(이분법). 위는 시각 t 의 온도와 자유경계에서의 접선, 아래는 경계 s(t) = 2ℓ₀√t 와 직선 어림 √(2Bt).
import { view, line, path, dot, square, rect, math, text, claim, near } from '../lib/fig.mjs';
function erf(z) { let a = z; let s = z; for (let i = 1; i < 60; i++) { a *= (2 * z * z) / (2 * i + 1); s += a; } return (2 / Math.sqrt(Math.PI)) * Math.exp(-z * z) * s; }
function root(B) { let a = 0; let b = Math.sqrt(B / 2) + 1e-9; for (let i = 0; i < 50; i++) { const c = (a + b) / 2; if (Math.sqrt(Math.PI) * c * Math.exp(c * c) * erf(c) < B) a = c; else b = c; } return (a + b) / 2; }
const dec = (x, k = 3) => x.toFixed(k).replace('-', '−');
export default {
  height: 398,
  controls: [{ name: 'B', label: '스테판 수 B', min: 0.05, max: 3, step: 0.05, value: 1 }, { name: 't', label: '시각 t', min: 0.1, max: 4, step: 0.1, value: 1 }],
  check() {
    for (const [B, l] of [[0.05, 0.156821], [0.1, 0.220016], [0.5, 0.464786], [1, 0.620063], [2, 0.800601]]) claim(near(root(B), l, 1e-6), `예시의 표 (B = ${B})`);
    let p = 0; for (let i = 1; i <= 60; i++) { const B = i / 20; const l = root(B); claim(l > p && l <= Math.sqrt(B / 2) && l >= Math.sqrt(B / 2) * Math.exp(-B / 4), '(2)의 어림과 순증가'); p = l;
      for (const t of [0.1, 1, 4]) { // 방정식과 스테판 조건을 차분으로 확인한다
        const s = (q) => 2 * l * Math.sqrt(q); const u = (x, q) => 1 - erf(x / (2 * Math.sqrt(q))) / erf(l); const e = 1e-4 * s(t); const ux = -(3 * u(s(t), t) - 4 * u(s(t) - e, t) + u(s(t) - 2 * e, t)) / (2 * e); claim(near((s(t * 1.0001) - s(t * 0.9999)) / (0.0002 * t), B * ux, 1e-4 * B * ux), `스테판 조건 (B = ${B})`); claim(near(u(s(t), t), 0, 1e-12) && s(t) < 4.9, '경계의 온도');
        const x = s(t) / 2; const d = 1e-3 * s(t); const ut = (u(x, t * 1.001) - u(x, t * 0.999)) / (0.002 * t); const uxx = (u(x + d, t) - 2 * u(x, t) + u(x - d, t)) / (d * d); claim(near(ut, uxx, 1e-3 * Math.abs(ut) + 1e-6), '열방정식'); } }
  },
  draw({ B, t }) {
    const l = root(B); const r = Math.sqrt(t); const s = 2 * l * r; const E = erf(l); const u = (x) => 1 - erf(x / (2 * r)) / E; const g = l / r / B; // g = −∂₁u(s(t), t)
    const v = view({ x: [0, 5], y: [0, 1.06], left: 28, width: 312, top: 10, ky: 130 }); const w = view({ x: [0, 5], y: [0, 4.2], left: 28, width: 312, top: 190, ky: 30 }); const P = v.P; const o = { 'text-anchor': 'start' }; const len = Math.min(s, 0.8 / g); const sq = Array.from({ length: 41 }, (_, i) => i / 20);
    return rect(v.X(0), v.Y(1), v.k * s, v.Y(0) - v.Y(1), 'f1 none') + line(P([0, 0]), P([5, 0]), 'sm') + line(P([0, 0]), P([0, 1.06]), 'sm')
      + line(P([s, 0]), P([s - len, g * len]), 's2 dash thick') + path(Array.from({ length: 61 }, (_, i) => (s * i) / 60).map((x) => P([x, u(x)])), 's1') + line(P([s, 0]), w.P([s, t]), 'sm dash') + dot(P([s, 0]), 'p1', 4.5)
      + text([v.X(0) - 9, v.Y(1) + 4], '1') + text([v.X(0) - 9, v.Y(0) + 4], '0') + math([v.X(5) + 9, v.Y(0) + 4], 'x') + math([v.X(s) + 8, v.Y(0) - 9], 's(t)', o)
      + line([206, 24], [228, 24], 's1') + text([234, 28], '온도 u(x, t)', o) + line([206, 44], [228, 44], 's2 dash thick') + text([234, 48], '경계에서의 접선', o)
      + line(w.P([0, 0]), w.P([5, 0]), 'sm') + line(w.P([0, 0]), w.P([0, 4.2]), 'sm') + line(w.P([0, t]), w.P([5, t]), 'sm') + path(sq.map((q) => w.P([Math.sqrt(2 * B) * q, q * q])), 's3 dash') + path(sq.map((q) => w.P([2 * l * q, q * q])), 's1') + dot(w.P([s, t]), 'p1', 4.5) + square(w.P([Math.sqrt(2 * B * t), t]), 'p3')
      + [1, 2, 3, 4].map((k) => text([w.X(0) - 9, w.Y(k) + 4], k)).join('') + math([w.X(0) - 9, w.Y(4.2) - 4], 't') + [0, 1, 2, 3, 4, 5].map((k) => text([w.X(k), w.Y(0) + 15], k)).join('')
      + line([72, 343], [94, 343], 's1') + text([100, 347], 's(t) = 2ℓ₀√t', o) + line([200, 343], [222, 343], 's3 dash') + text([228, 347], '√(2Bt)', o)
      + text([180, 368], `ℓ₀ = ${dec(l)},  √(B/2) = ${dec(Math.sqrt(B / 2))},  s(t) = ${dec(s)}`) + text([180, 389], `∂₁u(s(t), t) = ${dec(-g)},  s′(t) = −B ∂₁u = ${dec(l / r)}`);
  },
};
