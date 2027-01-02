// n = 2, c = 1, R = 1. 처음 자료는 ‖x‖ ≤ 1 에만 있다. 위: p = (p₁, 0) 을 지나는 단면 x₂ = 0 의 빛원뿔 Γ(p, t₀). 아래: 평면 t = 0 의 밑면과 자료.
import { view, line, path, circle, dot, math, text, claim } from '../lib/fig.mjs';
const free = (p, s) => Math.abs(p) >= 1 + s - 1e-9;
export default {
  height: 424,
  controls: [{ name: 'p', label: '꼭짓점의 자리 p₁', min: -4, max: 4, step: 0.1, value: 2.8 }, { name: 's', label: '꼭짓점의 시각 t₀', min: 0.2, max: 3, step: 0.1, value: 1.4 }],
  check() {
    // 처음 속도 g = (1 − ‖x‖²)³ 인 해를 평면의 푸아송 공식으로 계산한다: 밑면의 안쪽이 자료와 만나지 않을 때에만 0 이다
    const u = (p, s) => { let I = 0; const M = 60; for (let i = 0; i < M; i++) { const r = s * Math.sin(((i + 0.5) / M) * (Math.PI / 2)); for (let j = 0; j < 120; j++) { const a = (j * Math.PI) / 60; I += Math.max(0, 1 - (p + r * Math.cos(a)) ** 2 - (r * Math.sin(a)) ** 2) ** 3 * r; } } return I; };
    for (let i = -8; i <= 8; i++) for (const s of [0.2, 0.7, 1, 1.5, 2.3, 3]) { const p = i / 2; if (Math.abs(Math.abs(p) - 1 - s) > 0.15) claim((u(p, s) === 0) === free(p, s), `꼭짓점 (${p}, ${s})의 값`); else if (free(p, s)) claim(u(p, s) === 0, '맞닿을 때'); }
    for (const [p, s] of [[3, 1], [2, 1], [-2.5, 1.5], [1, 2]]) { let hit = false; for (let x = -1; x <= 1; x += 0.01) for (let y = -1; y <= 1; y += 0.01) if (x * x + y * y <= 1 && (x - p) ** 2 + y * y < s * s - 1e-9) hit = true; claim(hit === !free(p, s), '밑면과 자료의 만남'); }
  },
  draw({ p, s }) {
    const v = view({ x: [-7, 7], y: [0, 3.5], left: 8, width: 344, top: 10, ky: 40 }); const w = view({ x: [-7, 7], y: [-3.1, 3.1], left: 8, width: 344, top: 186 }); const P = v.P; const Q = w.P; const ok = free(p, s); const o = { 'text-anchor': 'start' };
    return path([[-1, 0], [1, 0], [4.5, 3.5], [-4.5, 3.5]].map(P), 'f2 none', true) + line(P([1, 0]), P([4.5, 3.5]), 's2 dash') + line(P([-1, 0]), P([-4.5, 3.5]), 's2 dash') + line(P([-7, 0]), P([7, 0]), 'sm')
      + path([[p - s, 0], [p + s, 0], [p, s]].map(P), 'f1 s1', true) + line(P([-1, 0]), P([1, 0]), 's2 thick') + line(P([p - s, 0]), P([p + s, 0]), 's1 thick') + dot(P([p, s]), 'p1', 5)
      + text(P([p > 0 ? -2 : 2, 3.15]), 'u ≠ 0일 수 있는 곳') + text(P([5.6, 2.5]), 'u = 0') + text(P([-5.6, 2.5]), 'u = 0') + text([v.X(p) + (p > 0 ? 9 : -9), v.Y(s) - 2], '(p, t₀)', { 'text-anchor': p > 0 ? 'start' : 'end' }) + math([v.X(7) - 6, v.Y(0) + 16], 'x_1') + math([14, v.Y(3.3) + 4], 't')
      + line([w.X(p), v.Y(0)], [w.X(p), w.Y(0)], 'sm dash')
      + circle(Q([0, 0]), w.k, 'f2 s2') + circle(Q([p, 0]), w.k * s, 'f1 s1') + dot(Q([p, 0]), 'p1', 3.5) + text([14, 200], '평면 t = 0', o) + math([w.X(p) + (p < 0 ? -9 : 9), w.Y(0) + 15], 'p')
      + line([22, 352], [42, 352], 's2 thick') + text([48, 356], '자료: ‖x‖ ≤ 1', o) + line([176, 352], [196, 352], 's1 thick') + text([202, 356], `밑면: 반지름 ct₀ = ${s.toFixed(1)}`, o)
      + text([180, 384], `‖p‖ = ${Math.abs(p).toFixed(1)}  ${ok ? '≥' : '<'}  R + ct₀ = ${(1 + s).toFixed(1)}`) + text([180, 406], ok ? '열린 밑면이 자료와 만나지 않는다: u(p, t₀) = 0' : '밑면이 자료와 만난다: u(p, t₀)는 0이 아닐 수 있다');
  },
};
