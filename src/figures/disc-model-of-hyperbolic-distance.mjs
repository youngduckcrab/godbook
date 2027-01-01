// 위: 상반평면의 쌍곡원(중심 p)과 쌍곡 직선. 아래: Cay_p 로 옮긴 원판 모형의 같은 그림.
import { view, line, raw, circle, dot, square, math, text, clip, n as num, claim, near } from '../lib/fig.mjs';
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const div = (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
const cay = (p, z) => div([z[0] - p[0], z[1] - p[1]], [z[0] - p[0], z[1] + p[1]]);
const back = (p, w) => { const q = mul([p[0], -p[1]], w); return div([p[0] - q[0], p[1] - q[1]], [1 - w[0], -w[1]]); };
const dH = (z, w) => Math.acosh(1 + ((z[0] - w[0]) ** 2 + (z[1] - w[1]) ** 2) / (2 * z[1] * w[1]));
const dD = (u, v) => 2 * Math.atanh(Math.hypot(u[0] - v[0], u[1] - v[1]) / Math.hypot(1 - u[0] * v[0] - u[1] * v[1], u[1] * v[0] - u[0] * v[1]));
const R = [1, 2, 3];
// 단위원 위의 두 점을 잇는 쌍곡 직선을 담은 원. 지름이면 null.
function pole(a, b) { const s = 1 + a[0] * b[0] + a[1] * b[1]; if (s < 1e-9) return null; const c = [(a[0] + b[0]) / s, (a[1] + b[1]) / s]; return { c, r: Math.sqrt(c[0] ** 2 + c[1] ** 2 - 1) }; }
export default {
  height: 496,
  controls: [{ name: 'x', label: 'p의 실수부', min: -1.5, max: 1.5, step: 0.1, value: 0 }, { name: 'y', label: 'p의 허수부', min: 0.5, max: 2, step: 0.1, value: 1 }],
  check() {
    for (let x = -1.5; x < 1.6; x += 0.5) for (let y = 0.5; y < 2.1; y += 0.5) {
      const p = [x, y]; for (const r of R) for (let t = 0; t < 360; t += 15) {
        const a = (t * Math.PI) / 180; const z = [x + y * Math.sinh(r) * Math.cos(a), y * Math.cosh(r) + y * Math.sinh(r) * Math.sin(a)];
        claim(near(dH(p, z), r, 1e-8) && near(Math.hypot(...cay(p, z)), Math.tanh(r / 2), 1e-9), '(3): 쌍곡원은 반지름 tanh(r/2) 인 원으로'); claim(near(dH(z, [0.3, 0.7]), dD(cay(p, z), cay(p, [0.3, 0.7])), 1e-7), '(1): 거리를 보존한다');
      }
      for (const t of [0, 1]) { const g = pole(cay(p, [t, 0]), [1, 0]); claim((g === null) === near(x, t), '(6): p 가 직선 위에 있을 때만 지름'); for (const h of [0.2, 1, 5]) { const u = cay(p, [t, h]); claim(g ? near(Math.hypot(u[0] - g.c[0], u[1] - g.c[1]), g.r, 1e-9) : near(u[1], 0, 1e-9), '세로 직선의 상이 그린 호 위에 있다'); } }
    }
    const g = pole(cay([0, 1], [1, 0]), [1, 0]); claim(near(g.c[0], 1) && near(g.c[1], -1) && near(g.r, 1), '예시: |u − (1 − i)| = 1'); claim(near(Math.cosh(dD([0.5, 0], [0, 0.5])), 25 / 9), '예시: 25/9');
  },
  draw({ x, y }) {
    const p = [x, y]; const v = view({ x: [-3.2, 3.2], y: [0, 3.1], left: 10, top: 8 }); const O = [180, 342]; const K = 108; const D = ([a, b]) => [O[0] + K * a, O[1] - K * b];
    let h = ''; let s = '';
    for (const t of [45, 90, 135]) { // p 를 지나는 쌍곡 직선과 그 상인 지름
      const a = (t * Math.PI) / 180; const z = [Math.cos(a), Math.sin(a)]; const w = [-z[0], -z[1]]; const [e, f] = [back(p, z)[0], back(p, w)[0]]; h += circle(v.P([(e + f) / 2, 0]), (v.k * Math.abs(e - f)) / 2, 'sm hair'); s += line(D(z), D(w), 'sm hair');
    }
    h += line(v.P([x, 0]), v.P([x, 9]), 'sm hair'); s += line(D([-1, 0]), D([1, 0]), 'sm hair');
    for (const r of R) { h += circle(v.P([x, y * Math.cosh(r)]), v.k * y * Math.sinh(r), 's1 thin'); s += circle(O, K * Math.tanh(r / 2), 's1 thin'); }
    const cls = ['s2', 's3 dash'];
    [0, 1].forEach((t) => {
      h += line(v.P([t, 0]), v.P([t, 9]), cls[t]); const a = cay(p, [t, 0]); const g = pole(a, [1, 0]); const [A, B] = [D(a), D([1, 0])];
      const side = g && (1 - a[0]) * (g.c[1] - a[1]) + a[1] * (g.c[0] - a[0]) > 0 ? 0 : 1; s += g ? raw(`M${A.map(num).join(' ')}A${num(K * g.r)} ${num(K * g.r)} 0 0 ${side} ${B.map(num).join(' ')}`, cls[t]) : line(A, B, cls[t]);
    });
    const [e0, e1] = [0, 1].map((t) => cay(p, [t, 0])); const lab = (u, t) => text([O[0] + (K + 13) * u[0], O[1] - (K + 13) * u[1] + 4], t);
    const on = near(x, 0) ? '허수축' : near(x, 1) ? '직선 Re z = 1' : ''; const at = [v.X(x) + (x > 0.2 && x < 1 ? -11 : 11), v.Y(y) + 15];
    return clip(10, 8, 340, v.height, h) + line([10, v.Y(0)], [350, v.Y(0)], 's0') + text(v.P([-3.05, 2.8]), '상반평면', { 'text-anchor': 'start' }) + dot(v.P(p), 'p0', 4) + math(at, 'p')
      + square(v.P([0, 0]), 'p2') + square(v.P([1, 0]), 'p3') + text([v.X(0), v.Y(0) + 17], '0') + text([v.X(1), v.Y(0) + 17], '1')
      + circle(O, K, 's0') + s + dot(O, 'p0', 4) + square(D(e0), 'p2') + square(D(e1), 'p3') + dot(D([1, 0]), 'p0') + lab(e0, '0') + lab(e1, '1') + text([O[0] + K + 7, O[1] + 4], '[1 : 0]', { 'text-anchor': 'start' }) + text([14, 250], '원판 모형', { 'text-anchor': 'start' })
      + text([180, 488], on ? `p가 ${on} 위에 있어 그 상은 지름이다` : 'p를 지나지 않는 두 직선의 상은 둘 다 호이다');
  },
};
