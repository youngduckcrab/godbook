// R = 1 인 두 원 사이의 현수면과, 거리에 따른 I 의 값. s/cosh s = h 의 두 근이 얕은 현수선과 깊은 현수선이다.
import { dot, line, math, path, text, claim, near } from '../lib/fig.mjs';
import { camera, curve, grid, num, occluder, paint, range } from '../lib/fig3d.mjs';
const bis = (f, a, b) => { for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(m) > 0 === f(a) > 0) a = m; else b = m; } return a; };
const s0 = bis((s) => s * Math.sinh(s) - Math.cosh(s), 1, 2); const rho0 = s0 / Math.cosh(s0); const root = (h, deep) => bis((s) => s / Math.cosh(s) - h, deep ? s0 : 1e-9, deep ? 12 : s0);
const area = (s) => (s + Math.sinh(s) * Math.cosh(s)) / Math.cosh(s) ** 2; const sStar = bis((s) => area(s) - 1, 0.1, s0); const rhoStar = sStar / Math.cosh(sStar); // c = 1/cosh s
export default {
  height: 420,
  controls: [{ name: 'h', label: '거리의 반 h (R = 1)', min: 0.1, max: 0.9, step: 0.01, value: 0.5 }, { name: 'az', label: '보는 방향', min: 10, max: 60, step: 5, value: 30, unit: '°' }],
  check() {
    claim(near(rho0, 0.6627, 6e-5) && near(rhoStar, 0.5277, 6e-5), 'ρ₀ ≈ 0.6627, ρ∗ ≈ 0.5277');
    const I = (h, s) => { const c = h / s; const N = 2000; let t = 0; for (let i = 0; i < N; i++) { const x = -h + (2 * h * (i + 0.5)) / N; t += ((c * Math.cosh(x / c) * Math.sqrt(1 + Math.sinh(x / c) ** 2)) * 2 * h) / N; } return t; };
    for (let i = 10; i <= 66; i += 4) for (const deep of [false, true]) { const h = i / 100; const s = root(h, deep); claim(near((h / s) * Math.cosh(s), 1, 1e-9) && near(I(h, s), area(s), 1e-3), `양 끝의 높이와 I 의 공식 (h = ${h})`); if (!deep) claim(area(s) <= 1 === h <= rhoStar, '1 과의 비교'); }
    claim(near(area(root(0.5)), 0.9536, 6e-5) && near(area(root(0.6)), 1.114, 6e-4) && near(area(root(0.5, true)), 1.09, 6e-4) && near(root(0.5, true), 2.127, 6e-4), '예시의 값');
  },
  draw({ h, az }) {
    const cam = camera({ az, el: 14, k: 78, at: [180, 100] }); const TAU = 2 * Math.PI; const has = h < rho0; const ring = (x) => range(0, TAU, 60).map((t) => [Math.cos(t), x, Math.sin(t)]); const disc = (x) => path(ring(x).map(cam.P), 's3 f3', true); let s = '';
    if (has) {
      const a = root(h); const c = h / a; const deep = root(h, true); const e = h / deep; const F = grid((x, t) => [c * Math.cosh(x / c) * Math.cos(t), x, c * Math.cosh(x / c) * Math.sin(t)], range(-h, h, 10), range(0, TAU, 32)); const hid = occluder(cam, F, 0.06);
      s += paint(cam, F, { tint: [0.1, 0.5] }) + curve(cam, ring(-h), 's0 thick', hid) + curve(cam, ring(h), 's0 thick', hid); const pr = (q, sg) => range(-h, h, 60).map((x) => [0, x, sg * q * Math.cosh(x / q)]); // 깊은 현수선은 축을 지나는 세로 단면에 그린다
      for (const g of [1, -1]) s += path(pr(c, g).map(cam.P), 's1 thick') + path(pr(e, g).map(cam.P), 's2 dash');
    } else s += disc(-h) + disc(h);
    s += line(cam.P([0, -1.25, 0]), cam.P([0, -h, 0]), 'sm dash') + line(cam.P([0, h, 0]), cam.P([0, 1.25, 0]), 'sm dash');
    // 아래: 가로 h/R, 세로 I/R²
    const X = (x) => 44 + 320 * x; const Y = (y) => 350 - 105 * y; const pts = (a, b) => range(a, b, 80).map((u) => [X(u / Math.cosh(u)), Y(area(u))]); s += line([X(0), Y(0)], [X(0.95), Y(0)], 's0 thin') + line([X(0), Y(0)], [X(0), Y(1.32)], 's0 thin');
    s += line([X(0), Y(1)], [X(0.95), Y(1)], 's3') + path(pts(0.001, s0), 's1 thick') + path(pts(s0, 6), 's2 dash') + line([X(rhoStar), Y(0)], [X(rhoStar), Y(1)], 'sm dash') + line([X(rho0), Y(0)], [X(rho0), Y(area(s0))], 'sm dash') + line([X(h), Y(0)], [X(h), Y(1.3)], 's0');
    if (has) s += dot([X(h), Y(area(root(h)))], 'p1', 5) + dot([X(h), Y(area(root(h, true)))], 'p2', 4); s += dot([X(h), Y(1)], 'p3', 4);
    s += math([X(rhoStar) - 4, Y(0) + 17], 'ρ_∗') + math([X(rho0) + 4, Y(0) + 17], 'ρ_0') + math([X(0.93), Y(0) + 17], 'h/R') + math([X(0) - 6, Y(1.32) + 8], 'I/R²', { 'text-anchor': 'end' }) + text([X(0) - 8, Y(1) + 4], '1', { 'text-anchor': 'end' }) + text([X(0) - 8, Y(0) + 4], '0', { 'text-anchor': 'end' }) + text([X(0.83), Y(1) + 16], '두 원판') + text([X(0.27), Y(0.3)], '얕은 현수선', { 'text-anchor': 'start' }) + text([X(0.06), Y(1) - 12], '깊은 현수선', { 'text-anchor': 'start' });
    const o = { 'text-anchor': 'start' }; const v = has ? num(area(root(h)), 3) : '';
    return s + text([14, 392], has ? `얕은 현수면: I = ${v}, 두 원판에 해당하는 값: 1` : '두 원을 잇는 현수면이 없다. 두 원판만 그렸다.', o) + text([14, 412], h < rhoStar ? '얕은 현수선이 전역 최소이다.' : has ? '얕은 현수선은 강한 극소이지만 전역 최소는 없다.' : '극값곡선이 없고, 전역 최소도 없다.', o);
  },
};
