// 진술의 g(x) = x₁³/(x₁² + x₂²) 의 그래프와, 편도함수 ∂₁g(0) = 1, ∂₂g(0) = 0 이 정하는 평면 높이 = x₁. 방향 v = (cos φ, sin φ).
import { dot, line, math, text, claim, near } from '../lib/fig.mjs';
import { RAD, camera, curve, grid, num, occluder, paint, range } from '../lib/fig3d.mjs';
const S = 1.35; const g = (x, y) => (x || y ? x ** 3 / (x * x + y * y) : 0); const on = (r, t) => { const [x, y] = [r * Math.cos(t), r * Math.sin(t)]; return [x, y, r * Math.cos(t) ** 3]; };
export default {
  height: 352,
  controls: [{ name: 'q', label: '방향 v의 각', min: 0, max: 180, step: 5, value: 45, unit: '°' }, { name: 'az', label: '보는 방향', min: -150, max: -90, step: 5, value: -115, unit: '°' }],
  check() {
    for (let q = 0; q <= 180; q += 5) { const v = [Math.cos(q * RAD), Math.sin(q * RAD)]; const t = 1e-6; const slope = (g(t * v[0], t * v[1]) - g(0, 0)) / t; claim(near(slope, v[0] ** 3, 1e-9) && near(on(1, q * RAD)[2], g(...v)), '방향의 미분계수'); const linear = near(slope, v[0], 1e-9); claim(linear === (q % 90 === 0), '편도함수의 일차식과 같은 것은 좌표축의 방향에서뿐이다'); }
    claim(near(g(1, 1), 1 / 2) && near(g(1e-6, 0) / 1e-6, 1) && near(g(0, 1e-6), 0), '대각선 방향 1/2, ∂₁g(0) = 1, ∂₂g(0) = 0');
  },
  draw({ q, az }) {
    const cam = camera({ az, el: 28, k: 66, at: [180, 130] }); const TAU = 2 * Math.PI; const F = grid(on, range(0, S, 4), range(0, TAU, 48)); const P = grid((r, t) => [r * Math.cos(t), r * Math.sin(t), r * Math.cos(t)], [0, S], range(0, TAU, 24));
    // 평면 높이 = x₁ 에서 보는 사람 쪽에 있는 조각을 평면보다 나중에 그린다. 조각마다 한쪽에만 있다(차는 −cos φ sin²φ).
    const mine = cam.dir[2] - cam.dir[0] > 0; const front = (f) => f.q.reduce((s, p) => s + p[2] - p[0], 0) > 0 === mine; const tint = [0.12, 0.55];
    const a = q * RAD; const [A, B] = [on(S, a), on(S, a + Math.PI)]; const [C, D] = [A, B].map((p) => [p[0], p[1], p[0]]); const hid = occluder(cam, F, 0.03);
    let s = paint(cam, F.filter((f) => !front(f)), { tint }) + P.map((f) => f.q).map((t) => paint(cam, [{ q: [t[0], t[1], t[2]] }], { c: 'f3', line: 'none', clear: true, tint: [0.3, 0.3] })).join('') + curve(cam, range(0, TAU, 72).map((t) => [S * Math.cos(t), S * Math.sin(t), S * Math.cos(t)]), 's3 thin') + paint(cam, F.filter(front), { tint });
    const ax = (x, y) => [-1, 1].map((t) => cam.P([x * t * 1.55, y * t * 1.55, 0])); for (const [x, y, l] of [[1, 0, 'x_1'], [0, 1, 'x_2']]) { const [u, w] = ax(x, y); s += line(u, w, 'sm dash') + math([w[0] + (w[0] > 180 ? 12 : -12), w[1] + 5], l); }
    s += line(cam.P(C), cam.P(D), 's3 thick dash') + curve(cam, [...range(-S, 0, 20), ...range(0, S, 20).slice(1)].map((r) => on(r, a)), 's2 thick', hid) + line(cam.P(A), cam.P(C), 's0 thin') + dot(cam.P(A), 'p2', 4.5) + dot(cam.P(C), 'p3', 4.5) + dot(cam.P([0, 0, 0]), 'p0', 4);
    const o = { 'text-anchor': 'start' }; const [c, d] = [Math.cos(a), Math.sin(a)];
    return s + math([14, 278], `v = (${num(c)}, ${num(d)})`, o) + line([14, 298], [34, 298], 's2 thick') + text([42, 302], `v 방향의 미분계수 ${num(c ** 3)}`, o) + line([14, 320], [34, 320], 's3 thick dash') + text([42, 324], `편도함수의 일차식 1·(${num(c)}) + 0·(${num(d)}) = ${num(c)}`, o) + text([14, 346], q % 90 === 0 ? '좌표축의 방향에서는 둘이 같다.' : '둘이 다르므로 g는 원점에서 미분가능하지 않다.', o);
  },
};
