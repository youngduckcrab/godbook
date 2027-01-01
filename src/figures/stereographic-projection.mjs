// 북극 e_3 에서 나간 직선이 구면과 만나는 점 x 와 적도 평면과 만나는 점 p_z. 위선과 경선의 상도 함께 그린다.
import { circle, dot, math, path, text, claim, near } from '../lib/fig.mjs';
import { RAD, add, ballHides, camera, curve, range, seg, spot, num } from '../lib/fig3d.mjs';
const sph = (r, a) => { const q = r * r + 1; return [(2 * r * Math.cos(a)) / q, (2 * r * Math.sin(a)) / q, (r * r - 1) / q]; };
const E3 = [0, 0, 1]; const PL = 2.7;
export default {
  height: 278,
  controls: [{ name: 'r', label: '절댓값 |z|', min: 0, max: 2.5, step: 0.1, value: 2 }, { name: 'a', label: '편각', min: 0, max: 355, step: 5, value: 60, unit: '°' }, { name: 'az', label: '보는 방향', min: 0, max: 90, step: 5, value: 20, unit: '°' }],
  check() {
    for (let i = 0; i <= 25; i++) for (let j = 0; j < 72; j++) {
      const r = i / 10; const a = 5 * j * RAD; const x = sph(r, a); const p = [r * Math.cos(a), r * Math.sin(a), 0]; claim(near(Math.hypot(...x), 1), 'x 는 구면 위에 있다');
      const t = 1 - x[2]; claim(add(E3, add(p, E3, -1), t).every((v, k) => near(v, x[k])) && near(t, 2 / (r * r + 1)), '세 점은 한 직선 위에 있다'); claim(near(x[0] / (1 - x[2]), p[0]) && near(x[1] / (1 - x[2]), p[1]), '입체사영의 값은 z');
      claim(Math.sign(Math.round(1e6 * x[2])) === Math.sign(i - 10), '아래쪽 반구는 |z| < 1');
    }
    claim(near(sph(2, 1)[2], 3 / 5) && near(sph(1 / 2, 1)[2], -3 / 5), '예시의 높이');
  },
  draw({ r, a: deg, az }) {
    const a = deg * RAD; const cam = camera({ az, el: 24, k: 62, at: [180, 88] }); const hid = ballHides(cam); const ring = (R, z = 0) => range(0, 2 * Math.PI, 72).map((t) => [R * Math.cos(t), R * Math.sin(t), z]);
    const x = sph(r, a); const p = [r * Math.cos(a), r * Math.sin(a), 0]; const u = (t, v) => cam.right.map((c, i) => c * Math.cos(t) + v[i] * Math.sin(t)); const near2 = [Math.cos(az * RAD), Math.sin(az * RAD), 0];
    const top = [...range(0, Math.PI, 36).map((t) => u(t, cam.up)), ...range(Math.PI, 0, 36).map((t) => u(t, near2))].map(cam.P);
    let s = circle(cam.P([0, 0, 0]), 62, 's1 f1') + path(ring(PL).map(cam.P), 'f3 sm', true) + path(top, 'hole none', true) + path(top, 'f1 s1', true);
    s += curve(cam, ring(1), 's1', hid);
    s += curve(cam, range(0, Math.PI, 40).map((t) => [Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), Math.cos(t)]), 's3', hid) + curve(cam, seg([0, 0, 0], [PL * Math.cos(a), PL * Math.sin(a), 0], 54), 's3', hid);
    if (r > 0) s += curve(cam, ring(Math.hypot(x[0], x[1]), x[2]), 's2', hid) + curve(cam, ring(r), 's2', hid);
    const far = add(E3, add(p, E3, -1), Math.max(1, 1 - x[2])); s += curve(cam, seg(E3, far, 60), 's0', hid, 's0 thin dash');
    const [X, Z, N] = [x, p, E3].map(cam.P); const same = Math.hypot(X[0] - Z[0], X[1] - Z[1]) < 9; const side = Z[0] >= 180 ? 1 : -1;
    s += dot(N, 'p0', 4) + spot(Z, hid(p), '0', 4.5) + spot(X, hid(x), '2') + math([N[0], N[1] - 9], 'e_3') + math([Z[0] + 15 * side, Z[1] + (r < 1 ? -5 : 15)], same ? 'x = p_z' : 'p_z', { 'text-anchor': same ? (side > 0 ? 'start' : 'end') : 'middle' }) + (same ? '' : math([X[0] + (r < 1 ? -13 * side : 13 * side), X[1] + (r < 1 ? 15 : -6)], 'x'));
    const o = { 'text-anchor': 'start' }; const where = r === 0 ? 'z = 0이면 x = (0, 0, −1)이다.' : r < 1 ? '|z| < 1: x는 아래쪽 반구에 있다.' : r === 1 ? '|z| = 1: x는 적도 위에 있고 p_z와 같다.' : '|z| > 1: x는 위쪽 반구에 있다.';
    return s + math([14, 220], `z = ${num(p[0])} ${p[1] < -0.005 ? '−' : '+'} ${num(Math.abs(p[1]))}i`, o) + math([150, 220], `x = (${x.map((v) => num(v)).join(', ')})`, o) + text([14, 244], where.replace('p_z', 'p<tspan dy="3" font-size="11">z</tspan><tspan dy="-3">&#8203;</tspan>'), o) + text([14, 266], '주황: 높이가 같은 원과 그 상 · 초록: 경선과 그 상', o);
  },
};
