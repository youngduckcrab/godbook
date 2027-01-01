// Γ1: 중심 3, 반지름 3. Γ2: 중심 0, 반지름 10 (항목의 예시). 30 을 중심으로 제곱 반지름 240 으로 반전하면 중심 21, 반지름 1 과 3 이다.
import { view, line, circle, dot, arrow, math, text, claim, near } from '../lib/fig.mjs';
const inv = ([x, y], r) => { const q = (x - 30) ** 2 + y * y - r * r; return [[30 + (240 * (x - 30)) / q, (240 * y) / q], (240 * r) / Math.abs(q)]; };
const ring = (t) => Array.from({ length: 6 }, (_, j) => { const a = Math.PI - ((t + 60 * j) * Math.PI) / 180; return [[21 + 2 * Math.cos(a), 2 * Math.sin(a)], 1]; });
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
export default {
  height: 264,
  controls: [{ name: 't', label: '주황 원 옮기기', min: 0, max: 360, step: 4, value: 20, unit: '°' }],
  check() {
    claim(near(inv([3, 0], 3)[0][0], 21) && near(inv([3, 0], 3)[1], 1) && near(inv([0, 0], 10)[0][0], 21) && near(inv([0, 0], 10)[1], 3), '두 원의 반전');
    const first = inv(...ring(0)[0]); claim(near(first[0][0], 8) && near(first[1], 2), '예시의 첫 원');
    for (let t = 0; t <= 360; t += 4) {
      const c = ring(t).map((x) => inv(...x));
      c.forEach(([z, r], j) => { const [w, s] = c[(j + 1) % 6]; claim(near(dist(z, w), r + s) && near(dist(z, [3, 0]), r + 3) && near(dist(z, [0, 0]), 10 - r), `끼였고 이웃끼리 접한다 (t = ${t}, j = ${j})`); });
    }
  },
  draw({ t }) {
    const L = view({ x: [-10, 10], y: [-10, 10], left: 8, top: 8, width: 220 });
    const S = view({ x: [18, 24], y: [-3, 3], left: 250, top: 67, width: 102 });
    const both = (v, cs, g1, g2) => circle(v.P(g2[0]), g2[1] * v.k, 's0') + circle(v.P(g1[0]), g1[1] * v.k, 's0 f0')
      + cs.map(([z, r], j) => circle(v.P(z), r * v.k, j ? 's1 f1' : 's2 f2')).join('')
      + cs.map(([z, r], j) => { const [w, s] = cs[(j + 1) % 6]; const k = r / (r + s); return dot(v.P([z[0] + k * (w[0] - z[0]), z[1] + k * (w[1] - z[1])]), 'p0', 2.5); }).join('');
    const big = ring(t).map((x) => inv(...x));
    return both(L, big, [[3, 0], 3], [[0, 0], 10]) + both(S, ring(t), [[21, 0], 1], [[21, 0], 3])
      + line([232, 118], [245, 118], 'sm') + arrow([243, 118], [1, 0], 'p0', 4)
      + math([L.X(3), L.Y(0) + 5], 'Γ_1') + math([216, 30], 'Γ_2') + text([118, 250], '원래의 두 원') + text([301, 190], '반전한 두 원');
  },
};
