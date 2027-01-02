// 처음 온도가 1 인 막대의 로뱅 해 u = erf(x/2√t) + e^{hx + h²t} erfc(x/2√t + h√t). 끝의 조건 ∂₁u = hu 는 x = 0 의 접선이 (−1/h, 0) 을 지난다는 말이다.
import { view, line, path, dot, square, rect, math, text, claim, near } from '../lib/fig.mjs';
// X(z) = e^{z²} erfc z (z ≥ 0). 큰 z 에서도 넘치지 않는다.
const X = (z) => { if (z > 2.5) { let c = z; for (let i = 80; i > 0; i--) c = z + i / 2 / c; return 1 / (Math.sqrt(Math.PI) * c); } let a = z; let s = z; for (let i = 1; i < 60; i++) { a *= (2 * z * z) / (2 * i + 1); s += a; } return Math.exp(z * z) - (2 / Math.sqrt(Math.PI)) * s; };
const dir = (x, t) => 1 - Math.exp((-x * x) / (4 * t)) * X(x / (2 * Math.sqrt(t)));
const rob = (x, t, h) => dir(x, t) + Math.exp((-x * x) / (4 * t)) * X(x / (2 * Math.sqrt(t)) + h * Math.sqrt(t)); // (x/2√t + h√t)² = x²/4t + hx + h²t
const sig = (x) => String(+x.toPrecision(3)); const s4 = (x) => x.toPrecision(4); // 부등식의 두 쪽은 같은 유효 자리로 적는다
export default {
  height: 334,
  controls: [{ name: 'l', label: 'log₁₀ h', min: -2, max: 2, step: 0.1, value: 0 }, { name: 't', label: '시각 t', min: 0.05, max: 2, step: 0.05, value: 1 }],
  check() {
    for (const [a, b] of [[0.01, 0.8965], [1, 0.4276], [4, 0.2554], [100, 0.0561]]) claim(near(rob(0, a, 1), b, 6e-5) && near(rob(0, 1, Math.sqrt(a)), b, 6e-5), `예시의 표 (h²t = ${a})`);
    // (1)의 핵을 수치로 적분한 것과 견준다: ∫ R_h dy = ∫(K(x−y) + K(x+y))dy − 2h∬ … 에서 셋째 항은 2∫_0^∞ (1 − e^{−hs}) K(x+s) ds
    for (const h of [0.1, 1, 5]) for (const [x, t] of [[0, 1], [0.7, 0.3], [2, 2]]) { const M = 6000; const L = 14 * Math.sqrt(t); let I = 0; for (let i = 0; i <= M; i++) { const s = (L * i) / M; I += (1 - Math.exp(-h * s)) * Math.exp(-((x + s) ** 2) / (4 * t)) * (i % M ? 1 : 0.5); } I *= (2 * L) / M / Math.sqrt(4 * Math.PI * t); claim(near(1 - I, rob(x, t, h), 1e-5), `핵의 적분 (h = ${h})`); }
    for (let i = -20; i <= 20; i++) { const h = 10 ** (i / 10); for (const t of [0.05, 0.5, 1, 2]) { const e = 1e-4 / (1 + h); const g = (4 * rob(e, t, h) - 3 * rob(0, t, h) - rob(2 * e, t, h)) / (2 * e); claim(near(g, h * rob(0, t, h), 1e-3 * g + 1e-5), `끝의 조건 (h = ${h})`); for (const x of [0, 0.3, 1, 4]) { const u = rob(x, t, h); claim(u > dir(x, t) - 1e-12 && u < 1 + 1e-12 && 1 - u <= 2 * h * Math.sqrt(t / Math.PI) + 1e-12 && u - dir(x, t) <= 1 / (h * Math.sqrt(Math.PI * t)), '(3), (4)의 어림'); } } }
  },
  draw({ l, t }) {
    const h = 10 ** l; const u0 = rob(0, t, h); const v = view({ x: [-2.6, 5], y: [0, 1.12], left: 10, width: 336, top: 10, ky: 190 }); const P = v.P; const o = { 'text-anchor': 'start' }; const xs = Array.from({ length: 121 }, (_, i) => 5 * (i / 120) ** 1.6); const R = Math.min(0.9, (1.06 - u0) / (h * u0)); const inside = 1 / h <= 2.5; const A = inside ? [-1 / h, 0] : [-2.6, u0 * (1 - 2.6 * h)];
    return rect(v.X(0), v.top, v.X(5) - v.X(0), v.height, 'f1 none') + line(P([-2.6, 0]), P([5, 0]), 'sm') + line(P([0, 0]), P([0, 1.12]), 'sm')
      + line(P([0, 1]), P([5, 1]), 's2 dash') + path(xs.map((x) => P([x, dir(x, t)])), 's3 dash') + line(P(A), P([R, u0 * (1 + h * R)]), 's0 thin') + path(xs.map((x) => P([x, rob(x, t, h)])), 's1 thick') + dot(P([0, u0]), 'p1', 4.5) + (inside ? square(P(A), 'p0', 4) : '')
      + (inside ? (1 / h > 0.65 ? text([v.X(-1 / h), v.Y(0) + 17], '−1/h') : text([v.X(0) - 9, v.Y(0) + 17], '−1/h', { 'text-anchor': 'end' })) : text([v.X(-2.6) + 2, v.Y(0) + 17], '← −1/h', o)) + text([v.X(0) + 2, v.Y(0) + 17], '0') + [1, 2, 3, 4].map((k) => text([v.X(k), v.Y(0) + 17], k)).join('') + math([v.X(5) - 2, v.Y(0) + 17], 'x') + text([v.X(0) - 9, v.Y(1) - 7], '1')
      + line([22, 252], [44, 252], 's1 thick') + math([50, 256], 'u_h', o) + line([92, 252], [114, 252], 's2 dash') + math([120, 256], 'u_+', o) + line([162, 252], [184, 252], 's3 dash') + math([190, 256], 'u_−', o) + line([232, 252], [254, 252], 's0 thin') + text([260, 256], '끝에서의 접선', o)
      + text([180, 284], `h = ${sig(h)},  1/h = ${sig(1 / h)},  h²t = ${sig(h * h * t)}`) + text([180, 305], `끝의 온도 u(0, t) = ${s4(u0)}`) + text([180, 326], h * h * t > 1 - 1e-9 ? `(3)의 상한 1/(h√(πt)) = ${s4(1 / (h * Math.sqrt(Math.PI * t)))}` : `단열된 끝과의 차 ${s4(1 - u0)} ≤ 2h√(t/π) = ${s4(2 * h * Math.sqrt(t / Math.PI))}`);
  },
};
