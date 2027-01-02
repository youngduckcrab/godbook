// Γ = 2π. 왼쪽 위: 평면의 속도와 순환의 20, 40, 60, 80% 가 들어 있는 원판. 오른쪽 위: |u^Γ|. 아래: 반지름 r 인 원을 따른 순환을 Γ 로 나눈 것.
import { view, line, path, circle, dot, arrow, math, text, clip, rect, claim, near } from '../lib/fig.mjs';
const sp = (r, T) => (r < 1e-9 ? 0 : (1 - Math.exp((-r * r) / (4 * T))) / r); const cir = (r, T) => 1 - Math.exp((-r * r) / (4 * T)); // T = νt
const S0 = (() => { let a = 1; let b = 1.3; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (1 + 2 * m * m > Math.exp(m * m)) a = m; else b = m; } return a; })();
const num = (x, d = 2) => x.toFixed(d);
const arr = (p, q, c, f) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1.2) return ''; const r = Math.min(3.6, l * 0.55); const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return line(p, [q[0] - u[0] * r, q[1] - u[1] * r], c) + arrow([q[0] - u[0] * r, q[1] - u[1] * r], u, f, r); };
export default {
  height: 384,
  controls: [{ name: 't', label: '시각 t', min: 0.25, max: 4, step: 0.25, value: 1 }, { name: 'nu', label: '동점성계수 ν', min: 0.2, max: 1, step: 0.1, value: 0.5 }],
  check() {
    // 소용돌이도의 열방정식을 방사대칭 차분으로 t₀ 에서 t 까지 풀고, 적분해 순환과 속도를 얻는다
    for (const [T0, T] of [[0.25, 0.5], [0.5, 2], [1, 4]]) { const h = 0.05; const M = 400; const w0 = (r) => Math.exp((-r * r) / (4 * T0)) / (2 * T0); let w = Array.from({ length: M }, (_, i) => w0((i + 0.5) * h)); const n = Math.ceil((T - T0) / (0.4 * h * h)); const dt = (T - T0) / n;
      for (let k = 0; k < n; k++) { const z = w.slice(); for (let i = 0; i < M; i++) { const out = i + 1 < M ? (i + 1) * (w[i + 1] - w[i]) : 0; const inn = i > 0 ? i * (w[i] - w[i - 1]) : 0; z[i] = w[i] + (dt * (out - inn)) / ((i + 0.5) * h * h); } w = z; }
      let I = 0; let best = [0, 0]; for (let i = 0; i < M; i++) { I += w[i] * (i + 0.5) * h * h; const r = (i + 1) * h; claim(near(I, cir(r, T), 2e-3) && near(I / r, sp(r, T), 2e-3), `순환과 속도 (νt = ${T})`); if (I / r > best[1]) best = [r, I / r]; }
      claim(near(I, 1, 1e-3), '전체 순환'); claim(near(best[0], 2 * S0 * Math.sqrt(T), 0.06) && near(best[1], (0.5 * (1 - Math.exp(-S0 * S0))) / S0 / Math.sqrt(T), 2e-3), '가장 빠른 곳'); }
    claim(S0 > 1.12 && S0 < 1.121 && near(1 - Math.exp(-S0 * S0), 0.715, 5e-4) && near((1 - Math.exp(-S0 * S0)) / (4 * Math.PI * S0), 0.0508, 5e-5), '예시의 값'); claim(sp(2 * S0 * Math.sqrt(0.05), 0.05) < 1.5 && 2 * S0 * 2 < 5, '그림의 범위');
  },
  draw({ t, nu }) {
    const T = nu * t; const R = 2 * S0 * Math.sqrt(T); const m = sp(R, T); const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' };
    const A = view({ x: [-5, 5], y: [-5, 5], left: 12, width: 156, top: 32 }); const B = view({ x: [0, 6], y: [0, 1.5], left: 212, width: 136, top: 32, ky: 104 }); const C = view({ x: [0, 6], y: [0, 1], left: 36, width: 312, top: 244, ky: 62 }); let g = '';
    for (const c of [0.8, 0.6, 0.4, 0.2]) g += circle(A.P([0, 0]), A.k * Math.sqrt(-4 * T * Math.log(1 - c)), 'f2 none'); g += circle(A.P([0, 0]), A.k * R, 's2 dash');
    for (const r of [1, 2, 3, 4]) for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; const p = [r * Math.cos(a), r * Math.sin(a)]; const l = sp(r, T) * 2; g += arr(A.P(p), A.P([p[0] - l * Math.sin(a), p[1] + l * Math.cos(a)]), 's1', 'p1 none'); }
    let s = clip(12, 32, 156, 156, g) + rect(12, 32, 156, 156, 'sm thin'); const rs = Array.from({ length: 181 }, (_, i) => i / 30); const far = Array.from({ length: 81 }, (_, i) => 0.6 + (i / 80) * 5.4);
    s += line(B.P([0, 0]), B.P([6, 0]), 'sm') + line(B.P([0, 0]), B.P([0, 1.5]), 'sm') + line(B.P([R, 0]), B.P([R, m]), 's2 dash') + clip(212, 32, 138, 158, path(far.map((r) => B.P([r, 1 / r])), 'sm dash') + path(rs.map((r) => B.P([r, sp(r, T)])), 's1 thick')) + dot(B.P([R, m]), 'p1', 4.5);
    for (const y of [0, 0.5, 1, 1.5]) s += text([206, B.Y(y) + 4], String(y), e); for (const x of [0, 2, 4]) s += text([B.X(x), B.Y(0) + 16], String(x)) + text([C.X(x), C.Y(0) + 16], String(x)); s += math([B.X(6) - 2, B.Y(0) + 16], 'r') + math([C.X(6) - 2, C.Y(0) + 16], 'r');
    const q = 1 - Math.exp(-S0 * S0); s += line(C.P([0, 0]), C.P([6, 0]), 'sm') + line(C.P([0, 0]), C.P([0, 1]), 'sm') + line(C.P([0, 1]), C.P([6, 1]), 'sm dash') + line(C.P([0, q]), C.P([R, q]), 's2 dash') + line(C.P([R, 0]), C.P([R, q]), 's2 dash') + path(rs.map((r) => C.P([r, cir(r, T)])), 's3 thick') + dot(C.P([R, q]), 'p3', 4.5) + text([30, C.Y(0) + 4], '0', e) + text([30, C.Y(1) + 4], '1', e);
    return s + text([90, 22], '평면의 흐름 (Γ = 2π)') + line([212, 18], [230, 18], 's1 thick') + text([234, 22], '|u|', o) + line([262, 18], [280, 18], 'sm dash') + text([284, 22], 'Γ/(2πr)', o) + line([36, 228], [56, 228], 's3 thick') + text([61, 232], '반지름 r인 원을 따른 순환 ÷ Γ', o)
      + text([180, 350], `가장 빠른 곳 r = 2s₀√(νt) ≈ ${num(R)},  그곳의 빠르기 ≈ ${num(m)}`) + text([180, 374], '그 원을 따른 순환은 언제나 Γ의 약 71.5%');
  },
};
