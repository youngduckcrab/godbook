// 현수면 k 에서 나선면 y 로 가는 휘기: cosθ·k + sinθ·y° (y° 는 y 를 셋째 축 둘레로 −90° 돌린 것)를 축 둘레로 θ 만큼 돌렸다. θ = 90° 에서 정확히 y 이다.
import { math, text, claim, near } from '../lib/fig.mjs';
import { RAD, add, camera, cross, curve, dot3, grid, num, occluder, paint, range, spot, unit } from '../lib/fig3d.mjs';
const k = (u, v) => [Math.cosh(u) * Math.cos(v), Math.cosh(u) * Math.sin(v), u]; const y = (u, v) => [Math.sinh(u) * Math.cos(v), Math.sinh(u) * Math.sin(v), v];
const family = (deg) => { const [c, s] = [Math.cos(deg * RAD), Math.sin(deg * RAD)]; return (u, v) => { const a = k(u, v); const b = y(u, v); const p = c * a[0] + s * b[1]; const q = c * a[1] - s * b[0]; return [c * p - s * q, s * p + c * q, c * a[2] + s * b[2]]; }; };
const U = 1.2;
function panel(deg, p1, az, at) {
  const f = family(deg); const cam = camera({ az, el: 18, k: 30, at }); const us = range(-U, U, 8); const vs = range(-Math.PI, Math.PI, 24); const F = grid(f, us, vs); const hid = occluder(cam, F, 0.12); const P = f(p1, 0);
  return paint(cam, F, { tint: [0.08, 0.5] }) + curve(cam, range(-Math.PI, Math.PI, 72).map((t) => f(0, t)), 's2 thick', hid) + curve(cam, range(-U, U, 40).map((t) => f(t, 0)), 's3 thick', hid) + spot(cam.P(P), hid(P));
}
export default {
  height: 322,
  controls: [{ name: 'q', label: '휘는 각 θ', min: 0, max: 90, step: 5, value: 90, unit: '°' }, { name: 'p', label: '점의 p₁', min: -1.2, max: 1.2, step: 0.1, value: 0.8 }, { name: 'az', label: '보는 방향', min: -60, max: 60, step: 5, value: -35, unit: '°' }],
  check() {
    const h = 1e-3; const far = (a, b) => Math.hypot(...add(a, b, -1));
    for (let q = 0; q <= 90; q += 5) { const f = family(q); for (const u of [-1.2, -0.5, 0, 0.8]) for (const v of [-2.5, 0, 1.1]) {
      const fu = add(f(u + h, v), f(u - h, v), -1).map((t) => t / 2 / h); const fv = add(f(u, v + h), f(u, v - h), -1).map((t) => t / 2 / h); const m = unit(cross(fu, fv)); const C = Math.cosh(u) ** 2;
      claim(near(dot3(fu, fu), C, 1e-4) && near(dot3(fv, fv), C, 1e-4) && near(dot3(fu, fv), 0, 1e-4), `E = G = cosh² p₁, F = 0 (θ = ${q})`);
      const mid = f(u, v); const L = dot3(add(add(f(u + h, v), f(u - h, v)), mid, -2), m) / h / h; const N = dot3(add(add(f(u, v + h), f(u, v - h)), mid, -2), m) / h / h; const M = dot3(add(add(f(u + h, v + h), f(u - h, v - h)), add(f(u + h, v - h), f(u - h, v + h)), -1), m) / 4 / h / h;
      claim(near((L * N - M * M) / C / C, -1 / C / C, 1e-4) && near(L + N, 0, 1e-4), `K 와 H (θ = ${q})`); if (q === 0) claim(near(L, -1, 1e-4) && near(N, 1, 1e-4) && near(M, 0, 1e-4), '현수면의 L, M, N'); if (q === 90) claim(near(M, -1, 1e-4) && near(L, 0, 1e-4) && near(N, 0, 1e-4), '나선면의 L, M, N');
      if (q === 90) claim(far(mid, y(u, v)) < 1e-9, 'θ = 90° 는 나선면 y'); if (q === 0) claim(far(mid, k(u, v)) < 1e-9, 'θ = 0° 는 현수면 k');
    } const c = range(-Math.PI, Math.PI, 2000).map((t) => f(0, t)); claim(near(c.slice(1).reduce((s, a, i) => s + far(a, c[i]), 0), 2 * Math.PI, 1e-4), '허리 곡선의 길이는 2π'); }
  },
  draw({ q, p, az }) {
    const o = { 'text-anchor': 'start' };
    return panel(0, p, az, [88, 128]) + panel(q, p, az, [262, 128]) + text([88, 252], '현수면') + text([262, 252], q === 90 ? '나선면' : q === 0 ? '현수면 (θ = 0°)' : `θ = ${q}°만큼 휜 중간 곡면`)
      + math([14, 278], `p_1 = ${num(p, 1)}`, o) + text([96, 278], '검은 점에서 두 곡면 모두', o) + math([240, 278], `K = ${num(-1 / Math.cosh(p) ** 4, 3)}`, o) + text([14, 300], '주황 곡선의 길이는 두 곡면에서 모두 2π이다.', o) + text([14, 318], '초록 곡선의 길이도 두 곡면에서 같다.', o);
  },
};
