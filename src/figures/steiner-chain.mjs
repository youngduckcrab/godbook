// 두 원 사이의 원 m 개로 된 고리. 바깥 원은 중심 0, 반지름 10 이고 안쪽 원의 중심은 e 이다. 안쪽 반지름 r 은 s = sin(π/m) 이 되게 정한다.
// m = 6, e = 3 이면 r = 3 으로 항목의 예시이다. 항목 (3)의 P′ 을 중심으로 반전하면 중심이 같은 두 원이 되고, 바깥 반지름이 3 이 되게 한다.
import { view, line, circle, dot, arrow, math, text, claim, near } from '../lib/fig.mjs';
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
function rings(m, e, t) {
  const s = Math.sin(Math.PI / m); const s2 = s * s; const A = 1 - s2; const B = 10 * (1 + s2);
  const r = (B - Math.sqrt(B * B - A * A * (100 - e * e))) / A; // (10 − r)² − e² = s²((10 + r)² − e²) 의 작은 근
  const rho = (3 * (1 - s)) / (1 + s); // 반전한 안쪽 원의 반지름
  let p = 0; if (e > 0) { const a = (e * e + r * r - 100) / (2 * e); p = e - (a - Math.sqrt(a * a - r * r)); } // P′ (단위벡터 u 는 −1)
  const R2 = 0.3 * (p * p - 100); const c = e > 0 ? p - R2 * (p / (p * p - 100)) : 0;
  const inv = ([x, y], k) => { if (!e) return [[-x / 0.3, y / 0.3], k / 0.3]; const q = (x - p) ** 2 + y * y - k * k; return [[p + (R2 * (x - p)) / q, (R2 * y) / q], (R2 * k) / Math.abs(q)]; };
  const small = Array.from({ length: m }, (_, j) => { const w = Math.PI - ((t + (360 * j) / m) * Math.PI) / 180; return [[c + ((3 + rho) / 2) * Math.cos(w), ((3 + rho) / 2) * Math.sin(w)], (3 - rho) / 2]; });
  return { r, rho, c, inv, small, big: small.map((x) => inv(...x)) };
}
export default {
  height: 264,
  controls: [
    { name: 't', label: '주황 원의 자리', min: 0, max: 360, step: 4, value: 20, unit: '°' },
    { name: 'm', label: '원의 수 n', min: 3, max: 12, step: 1, value: 6 },
    { name: 'e', label: '중심 사이의 거리 δ', min: 0, max: 5, step: 0.5, value: 3 },
  ],
  check() {
    const x = rings(6, 3, 0); claim(near(x.r, 3) && near(x.c, 21) && near(x.rho, 1) && near(x.big[0][0][0], 8) && near(x.big[0][1], 2), '예시의 두 원, 반전, 첫 원');
    for (let m = 3; m <= 12; m++) for (let e = 0; e <= 5; e += 0.5) for (let t = 0; t < 360; t += 40) {
      const { r, c, rho, inv, big } = rings(m, e, t); claim(e < 10 - r, '가정 δ < r2 − r1');
      if (e) claim(near(inv([e, 0], r)[0][0], c, 1e-7) && near(inv([e, 0], r)[1], rho, 1e-7) && near(inv([0, 0], 10)[1], 3, 1e-7), '두 원의 반전');
      big.forEach(([z, k], j) => { const [w, l] = big[(j + 1) % m]; claim(near(dist(z, w), k + l, 1e-7) && near(dist(z, [e, 0]), k + r, 1e-7) && near(dist(z, [0, 0]), 10 - k, 1e-7), `끼였고 이웃끼리 접한다 (n = ${m}, δ = ${e}, t = ${t}, j = ${j})`); });
    }
  },
  draw({ t, m, e }) {
    const { r, rho, c, small, big } = rings(m, e, t);
    const L = view({ x: [-10, 10], y: [-10, 10], left: 8, top: 8, width: 220 });
    const S = view({ x: [c - 3, c + 3], y: [-3, 3], left: 250, top: 67, width: 102 });
    const both = (v, cs, g1, g2) => circle(v.P(g2[0]), g2[1] * v.k, 's0') + circle(v.P(g1[0]), g1[1] * v.k, 's0 f0')
      + cs.map(([z, k], j) => circle(v.P(z), k * v.k, j ? 's1 f1' : 's2 f2')).join('')
      + cs.map(([z, k], j) => { const [w, l] = cs[(j + 1) % m]; const q = k / (k + l); return dot(v.P([z[0] + q * (w[0] - z[0]), z[1] + q * (w[1] - z[1])]), 'p0', 2.5); }).join('');
    return both(L, big, [[e, 0], r], [[0, 0], 10]) + both(S, small, [[c, 0], rho], [[c, 0], 3])
      + line([232, 118], [245, 118], 'sm') + arrow([243, 118], [1, 0], 'p0', 4)
      + (r > 1.2 ? math([L.X(e), L.Y(0) + 5], 'Γ_1') : '') + math([216, 30], 'Γ_2') + text([118, 250], `안쪽 원의 반지름 ${r.toFixed(2)}`) + text([301, 190], e ? '반전한 두 원' : '중심이 같은 두 원');
  },
};
