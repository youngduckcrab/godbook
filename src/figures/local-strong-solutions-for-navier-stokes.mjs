// g = ‖u₀‖₁. 파랑: (3)이 주는 위쪽 어림 B(t) = (g⁻⁴ − 27t/(8ν³))^(−1/4). 초록: 예시의 정확한 해 u = e^{−νt}u₀ 의 ‖u(t)‖₁.
import { view, line, path, rect, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const T0 = (g, nu) => (8 * nu ** 3) / (27 * g ** 4); const B = (t, g, nu) => (g ** -4 - (27 * t) / (8 * nu ** 3)) ** -0.25; const num = (x) => x.toFixed(x < 0.1 ? 3 : 2);
export default {
  height: 330,
  controls: [{ name: 'g', label: '처음 기울기 ‖u₀‖₁', min: 0.6, max: 1.6, step: 0.05, value: 0.75 }, { name: 'nu', label: '점성 ν', min: 0.8, max: 1.2, step: 0.05, value: 1 }],
  check() {
    // y′ = 27y³/(16ν³), y(0) = g² 을 룽게–쿠타로 풀어 B² 과 비교하고, 커지는 시각이 T₀ 인지 본다
    for (const [g, nu] of [[0.75, 1], [0.6, 1.2], [1.6, 0.8], [1, 1]]) { const c = 27 / (16 * nu ** 3); const T = T0(g, nu); let y = g * g; const n = 2000; const h = (0.95 * T) / n; const F = (z) => c * z ** 3; for (let i = 1; i <= n; i++) { const a = F(y); const b = F(y + (h * a) / 2); const d = F(y + (h * b) / 2); y += (h / 6) * (a + 2 * b + 2 * d + F(y + h * d)); if (i % 100 === 0) claim(near(Math.sqrt(y) / B(i * h, g, nu), 1, 1e-6), `위쪽 어림 (‖u₀‖₁ = ${g}, ν = ${nu})`); }
      claim(near(1 / (2 * c * y * y) + 0.95 * T, T, 1e-6), '무한대로 가는 시각'); claim(near(T0(g, nu) / T0(2 * g, nu), 16, 1e-9), '기울기가 두 배이면 16분의 1'); for (let i = 0; i < 20; i++) { const t = (T * i) / 20; claim(Math.exp(-nu * t) * g <= B(t, g, nu) + 1e-12, '정확한 해는 어림의 아래'); } }
    claim(near(T0(1, 1), 8 / 27), '예시의 보장되는 시간');
  },
  draw({ g, nu }) {
    const T = T0(g, nu); const v = view({ x: [0, 4], y: [0, 4], left: 34, width: 312, top: 38, ky: 50 }); const P = v.P; const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' }; const t1 = T * (1 - (g / 5) ** 4); // B(t1) = 5
    const pts = Array.from({ length: 121 }, (_, i) => 5 * (1 - i / 120) + g * (i / 120)).map((b) => P([T * (1 - (g / b) ** 4), b])).reverse(); const box = (q) => clip(34, 38, 312, 200, q); const on = T < 4;
    let s = box(path([...pts, P([t1, 5]), P([T, 5]), P([T, 0]), P([0, 0])], 'f1 none', true)) + line(P([0, 0]), P([4, 0]), 'sm') + line(P([0, 0]), P([0, 4]), 'sm') + (on ? line(P([T, 0]), P([T, 4]), 's2 dash') : '') + path(Array.from({ length: 81 }, (_, i) => i / 20).map((t) => P([t, g * Math.exp(-nu * t)])), 's3') + box(path(pts, 's1 thick')) + dot(P([0, g]), 'p0', 4.5);
    for (const t of [0, 1, 2, 3]) s += text([v.X(t), v.Y(0) + 16], String(t)); for (const y of [0, 1, 2, 3, 4]) s += text([28, v.Y(y) + 4], String(y), e); s += math([v.X(4) - 4, v.Y(0) + 16], 't');
    if (on) s += T < 2.2 ? text([v.X(T) + 6, v.Y(3.5) + 4], '점선의 뒤는 어림이 없다', o) : text([v.X(T) - 30, v.Y(3.5) + 4], '점선의 뒤는 어림이 없다', e);
    return s + line([14, 16], [34, 16], 's1 thick') + text([39, 20], '강한 해의 ‖u(t)‖₁의 상한', o) + line([204, 16], [224, 16], 's3') + text([229, 20], '정확한 해 e^(−νt)u₀', o)
      + text([180, 286], `어림이 있는 시간 8ν³/(27‖u₀‖₁⁴) ≈ ${num(T)}${on ? '' : ' (그림의 오른쪽 밖)'}`) + text([180, 312], `‖u₀‖₁이 두 배이면 16분의 1인 약 ${Number((T / 16).toPrecision(2))}`);
  },
};
