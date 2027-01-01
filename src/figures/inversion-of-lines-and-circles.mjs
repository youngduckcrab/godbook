// 원 |Z − M| = 2 에 대한 반전(M = 0). 위는 직선 x = q, 아래는 중심이 k, 반지름이 r 인 원 Γ 와 그것을 반전한 도형.
import { view, line, circle, rect, raw, dot, square, math, text, clip, n as num, claim, near } from '../lib/fig.mjs';
const R = 2; const inv = ([x, y]) => { const t = (R * R) / (x * x + y * y); return [t * x, t * y]; };
// (3): 직선 x = R²/(2k). (4): 중심 R²k/p, 반지름 R²r/|p|.
const image = (k, r) => { const p = k * k - r * r; return p === 0 ? { line: (R * R) / (2 * k) } : { c: (R * R * k) / p, r: (R * R * r) / Math.abs(p), p }; };
const f = (x) => String(+x.toFixed(2)).replace('-', '−');
export default {
  height: 510,
  controls: [{ name: 'q', label: '직선 x = q의 q', min: 0, max: 4, step: 0.5, value: 1 }, { name: 'k', label: '원 Γ의 중심 k', min: 0, max: 4, step: 0.25, value: 3 }, { name: 'r', label: '원 Γ의 반지름 r', min: 0.5, max: 3, step: 0.25, value: 1 }],
  check() {
    for (let q = 0.5; q <= 4; q += 0.5) for (const y of [-7, -1, 0, 0.3, 4]) { const [a, b] = inv([q, y]); claim(near(Math.hypot(a - 2 / q, b), 2 / q), '(2): 직선의 반전점은 M 과 Q′ 을 지름의 양 끝으로 하는 원 위에 있다'); }
    for (let k = 0; k <= 4; k += 0.25) for (let r = 0.5; r <= 3; r += 0.25) { const g = image(k, r); for (let t = 7; t < 360; t += 23) { const a = (t * Math.PI) / 180; const [x, y] = inv([k + r * Math.cos(a), r * Math.sin(a)]); claim('line' in g ? near(x, g.line, 1e-9) : near(Math.hypot(x - g.c, y), g.r, 1e-7), '(3), (4): 원의 반전점'); } if (k && g.p) claim(!near(g.c, 4 / k), '중심은 중심으로 가지 않는다'); }
    claim(near(image(3, 1).c, 1.5) && near(image(3, 1).r, 0.5) && near(image(1, 2).c, -4 / 3) && near(image(1, 2).r, 8 / 3), '예시의 두 원');
  },
  draw({ q, k, r }) {
    const panel = (top) => view({ x: [-4.5, 5.5], y: [-2.6, 2.6], left: 10, top }); const base = (v) => circle(v.P([0, 0]), v.k * R, 's0 dash') + line(v.P([-9, 0]), v.P([9, 0]), 'sm hair');
    const a = panel(8); const b = panel(258); const M = (v) => dot(v.P([0, 0]), 'p0') + math([v.X(0) - 11, v.Y(0) + 15], 'M');
    const lab = (v, x, s, up) => math([v.X(x), v.Y(0) + (up ? -9 : 18)], s);
    let s = base(a) + line(a.P([q, -9]), a.P([q, 9]), 's1'); let t1 = 'q = 0: M을 뺀 직선의 상은 자기 자신이다';
    if (q) { const Q = 4 / q; s += circle(a.P([Q / 2, 0]), (a.k * Q) / 2, 's2') + square(a.P([q, 0]), 'p1'); if (Q < 5.5) s += square(a.P([Q, 0]), 'p2'); s += q === 2 ? lab(a, 2.78, 'Q = Q′') : lab(a, q + (q < 2 ? 0.36 : 0.32), 'Q', true) + (Q < 5.2 ? lab(a, Q + (Q < 2 ? -0.32 : 0.32), 'Q′', false) : ''); t1 = `상은 중심 ${f(Q / 2)}, 반지름 ${f(Q / 2)}인 원에서 M을 뺀 것`; }
    s += M(a);
    const g = image(k, r); const ring = (c, u) => { const [x, y] = b.P([c, 0]); const h = num(u * b.k); return `M${num(x - u * b.k)} ${num(y)}a${h} ${h} 0 1 0 ${num(2 * u * b.k)} 0a${h} ${h} 0 1 0 ${num(-2 * u * b.k)} 0z`; };
    let z = base(b) + circle(b.P([k, 0]), b.k * r, 's1 f1'); let t2; let t3;
    if ('line' in g) { z += rect(b.X(g.line), 0, 900, 900, 'f2') + line(b.P([g.line, -9]), b.P([g.line, 9]), 's2'); t2 = `k = r: Γ가 M을 지나므로 상은 직선 x = ${f(g.line)}`; t3 = 'Γ의 안쪽은 이 직선의 오른쪽으로 간다'; } else {
      z += g.p > 0 ? circle(b.P([g.c, 0]), b.k * g.r, 's2 f2') : `<path class="f2" fill-rule="evenodd" d="M0 200h400v400h-400z${ring(g.c, g.r)}"/>` + circle(b.P([g.c, 0]), b.k * g.r, 's2');
      t2 = `M은 Γ의 ${g.p > 0 ? '바깥쪽' : '안쪽'}: Γ′의 중심 ${f(g.c)}, 반지름 ${f(g.r)}`; t3 = g.p > 0 ? 'Γ의 안쪽은 Γ′의 안쪽으로 간다' : 'Γ의 안쪽(M은 뺌)은 Γ′의 바깥쪽으로 간다';
      if (g.c > -4.3 && g.c < 5.3 && k) z += square(b.P([g.c, 0]), 'p2');
    }
    if (k) { z += dot(b.P([k, 0]), 'p1') + lab(b, k, 'K', true); const K = 4 / k; if (K < 5.3) z += dot(b.P([K, 0]), 'hole s1') + circle(b.P([K, 0]), 3.5, 's1 hole') + (k === 2 ? '' : lab(b, K, 'K′', false)); t3 += k === 2 ? ', K′ = K' : `, K′ = ${f(K)}`; }
    z += M(b);
    return clip(10, 8, 340, a.height, s) + text([180, 206], t1) + text([180, 226], '파랑: 직선, 주황: 상, 점선: 반전의 원(반지름 2)') + clip(10, 258, 340, b.height, z) + text([180, 456], t2) + text([180, 476], t3) + text([180, 496], k && !('line' in g) ? '주황 네모: Γ′의 중심, 속이 빈 점: K의 반전점' : k ? '속이 빈 점: K의 반전점' : 'k = 0: K = M이므로 Γ′의 중심도 M이다');
  },
};
