// 첫 예시의 나선 h(t) = (2cos t, 2sin t, t) 위의 프레네 틀. ε = −1 이면 h(s) = −s 로 거꾸로 지난 곡선의 틀이다.
import { arrow, dot, line, math, text, claim, near } from '../lib/fig.mjs';
import { add, camera, cross, curve, dot3, num, range, unit, vector } from '../lib/fig3d.mjs';
const h = (t) => [2 * Math.cos(t), 2 * Math.sin(t), t]; const q = Math.sqrt(5);
const frame = (t, e) => [[-2 * Math.sin(t), 2 * Math.cos(t), 1].map((v) => (e * v) / q), [-Math.cos(t), -Math.sin(t), 0], [Math.sin(t), -Math.cos(t), 2].map((v) => (e * v) / q)];
export default {
  height: 342,
  controls: [{ name: 't', label: '매개변수 t', min: 0, max: 6.2, step: 0.1, value: 1 }, { name: 'e', label: '방향 ε (−1: 거꾸로)', min: -1, max: 1, step: 2, value: 1 }, { name: 'az', label: '보는 방향', min: -90, max: 90, step: 5, value: -10, unit: '°' }],
  check() {
    const H = 1e-3; for (const e of [1, -1]) for (let i = 0; i <= 62; i++) { // 정의대로: 곡선을 수치로 두 번 미분한다
      const t0 = i / 10; const g = (s) => h(e * s); const s = e * t0; const T = (u) => unit(add(g(u + H), g(u - H), -1)); const n = unit(add(T(s + H), T(s - H), -1)); const b = cross(T(s), n); const F = frame(t0, e);
      [T(s), n, b].forEach((v, k) => claim(Math.hypot(...add(v, F[k], -1)) < 1e-4, `틀의 ${k + 1}째 벡터 (t = ${t0}, ε = ${e})`)); claim(near(dot3(cross(F[0], F[1]), F[2]), 1), 'det F = 1');
    }
    claim(near(frame(1, 1)[2][2], 2 / q) && near(frame(1, -1)[2][2], -2 / q), '종법벡터의 셋째 성분');
  },
  draw({ t, e, az }) {
    const cam = camera({ az, el: 40, k: 30, at: [104, 172], center: [0, 0, 3.1] }); const back = (p) => p[0] * cam.dir[0] + p[1] * cam.dir[1] < 0; const p = h(t); const P = cam.P(p); const [T, N, B] = frame(t, e);
    let s = line(cam.P([0, 0, -3]), cam.P([0, 0, 9.2]), 'sm dash'); const pts = range(-2.7, 8.9, 190).map(h); s += curve(cam, pts, 's0', back, 's0 thin');
    for (const u of [-1.2, 0.6, 7.3]) { const a = add(h(u + e * 0.02), h(u), -1); if (Math.abs(u - t) > 0.8) s += arrow(cam.P(h(u)), [dot3(a, cam.right), -dot3(a, cam.up)], 'p0', 5); }
    const V = [[T, '1', 't'], [N, '2', 'n'], [B, '3', 'b']].map(([v, c, l]) => ({ v: v.map((x) => 1.6 * x), c, l, z: cam.D(v) })).sort((a, b) => a.z - b.z); const tips = [];
    for (const { v, c } of V) s += vector(cam, p, v, `s${c} thick`, `p${c}`, 6); s += dot(P, 'p0', 4.5);
    for (const { v, c, l } of V) { const w = cam.P(add(p, v)); const len = Math.hypot(w[0] - P[0], w[1] - P[1]); const k = len > 6 ? (len + 11) / len : 0; let g = k ? [P[0] + (w[0] - P[0]) * k, P[1] + (w[1] - P[1]) * k + 4] : [P[0] - 14, P[1] + 16]; while (tips.some((u) => Math.hypot(u[0] - g[0], u[1] - g[1]) < 13)) g = [g[0] + 7, g[1] + 9]; tips.push(g); s += text(g, l, { 'font-weight': 700, 'font-size': 14 }); }
    const o = { 'text-anchor': 'start' }; const row = (y, c, l, v) => line([214, y - 4], [232, y - 4], `s${c} thick`) + text([238, y], l, { ...o, 'font-weight': 700 }) + text([238, y + 18], `(${v.map((x) => num(x)).join(', ')})`, { ...o, 'font-size': 12 });
    return s + math([214, 40], `t = ${num(t, 1)}`, o) + math([276, 40], `ε = ${num(e, 0)}`, o) + row(80, 1, 't', T) + row(132, 2, 'n', N) + row(184, 3, 'b', B) + text([214, 236], e > 0 ? '위로 올라가며 지난다.' : '거꾸로 내려가며 지난다.', o) + text([214, 258], e > 0 ? 'n은 축을 향한다.' : 'n은 그대로이고', o) + (e > 0 ? '' : text([214, 276], 't와 b만 뒤집혔다.', o));
  },
};
