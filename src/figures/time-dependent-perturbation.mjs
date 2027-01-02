// 진술 (4)의 두 준위. 위: 시각에 따른 정확한 확률(라비의 공식)과 일차의 확률 g²|I_t(Δ)|². 아래: 정한 시각 t 에서 Δ 에 따른 두 확률.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const exact = (t, g, D) => { const W = Math.hypot(2 * g, D); return ((4 * g * g) / (W * W)) * Math.sin((W * t) / 2) ** 2; }; const first = (t, g, D) => g * g * (Math.abs(D) < 1e-12 ? t : Math.sin((D * t) / 2) / (D / 2)) ** 2;
const num = (x, d = 3) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
export default {
  height: 428,
  controls: [{ name: 't', label: '시각 t', min: 0, max: 30, step: 0.5, value: 10 }, { name: 'D', label: '어긋남 Δ = ω − ν', min: -1, max: 1, step: 0.05, value: 0.2 }, { name: 'g', label: '세기 g', min: 0.02, max: 0.3, step: 0.02, value: 0.1 }],
  check() {
    // iu′ = (A + B(t))u 를 룽게–쿠타로 풀고, 일차의 진폭은 적분을 그대로 더한다 (ω = 2)
    for (const g of [0.02, 0.1, 0.3]) for (const D of [-1, 0, 0.2, 0.65]) {
      const om = 2; const nu = om - D; const F = (t, [a, b, c, d]) => { const C = Math.cos(nu * t); const S = Math.sin(nu * t); const x = g * (C * c - S * d); const y = g * (C * d + S * c); const z = om * c + g * (C * a + S * b); const w = om * d + g * (C * b - S * a); return [y, -x, w, -z]; };
      const ad = (u, v, e) => u.map((x, i) => x + e * v[i]); let u = [1, 0, 0, 0]; const h = 0.02; let p = 0; let q = 0;
      for (let i = 0; i < 1500; i++) { const t = i * h; const a = F(t, u); const b = F(t + h / 2, ad(u, a, h / 2)); const c = F(t + h / 2, ad(u, b, h / 2)); const d = F(t + h, ad(u, c, h)); u = u.map((x, j) => x + (h / 6) * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); p += g * h * Math.cos(D * (t + h / 2)); q += g * h * Math.sin(D * (t + h / 2));
        if ((i + 1) % 100 === 0) { const T = t + h; const P = u[2] ** 2 + u[3] ** 2; claim(near(P, exact(T, g, D), 1e-6) && near(p * p + q * q, first(T, g, D), 1e-3), `두 확률 (g = ${g}, Δ = ${D}, t = ${T})`); claim(Math.abs(P - p * p - q * q) <= (g * T) ** 3 + 1e-3, '오차의 한계 (gt)³'); } }
    }
    for (const [D, t, a, b] of [[0, 2, 0.039, 0.04], [0, 15, 0.995, 2.25], [0.2, 10, 0.488, 0.708]]) claim(near(exact(t, 0.1, D), a, 5.1e-4) && near(first(t, 0.1, D), b, 5.1e-4), '예시의 표');
  },
  draw({ t, D: D0, g }) {
    const D = Math.round(D0 * 100) / 100; const v = view({ x: [0, 30], y: [0, 1.3], left: 30, width: 312, top: 34, ky: 104 }); const w = view({ x: [-1, 1], y: [0, 1.3], left: 30, width: 312, top: 214, ky: 104 }); const o = { 'text-anchor': 'start' };
    const a = exact(t, g, D); const b = first(t, g, D); let s = '';
    const panel = (V, x0, x1, f1, f2, x) => { const N = 300; const xs = Array.from({ length: N + 1 }, (_, i) => x0 + ((x1 - x0) * i) / N); s += line(V.P([x0, 0]), V.P([x1, 0]), 'sm') + line([30, V.Y(0)], [30, V.Y(1.3)], 'sm') + line(V.P([x0, 1]), V.P([x1, 1]), 'sm dash') + clip(30, V.top - 2, 313, V.height + 4, path(xs.map((y) => V.P([y, Math.min(f2(y), 9)])), 's2 dash') + path(xs.map((y) => V.P([y, f1(y)])), 's1 thick')) + line(V.P([x, 0]), V.P([x, 1.3]), 's0 thin') + (b <= 1.3 ? dot(V.P([x, b]), 'p2', 4.2) : '') + dot(V.P([x, a]), 'p1', 4.8) + text([24, V.Y(1) + 4], '1', { 'text-anchor': 'end' }) + text([24, V.Y(0) + 4], '0', { 'text-anchor': 'end' }); };
    panel(v, 0, 30, (x) => exact(x, g, D), (x) => first(x, g, D), t); panel(w, -1, 1, (x) => exact(t, g, x), (x) => first(t, g, x), D);
    for (const x of [0, 10, 20]) s += text([v.X(x), v.Y(0) + 16], String(x)); for (const x of [-1, -0.5, 0, 0.5]) s += text([w.X(x), w.Y(0) + 16], num(x, x % 1 ? 1 : 0));
    return s + math([v.X(30) - 3, v.Y(0) + 16], 't') + text([w.X(1) - 4, w.Y(0) + 16], 'Δ') + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '정확한 확률', o) + line([136, 14], [156, 14], 's2 dash') + text([161, 18], '일차의 확률', o)
      + text([180, 394], `정확한 확률 ${num(a)},  일차의 확률 ${num(b)}${b > 1 ? ' (1을 넘는다)' : ''}`) + text([180, 418], `오차의 한계 (gt)³ = ${num((g * t) ** 3)}${g * t >= 1 ? ': 쓸모가 없다' : ''}`);
  },
};
