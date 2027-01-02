// n = 3, R = 1, y = (a, 0, 0), y* = (1/a, 0, 0) 을 지나는 단면. 등위선은 y 에서 나가는 반직선마다 이분법으로 찾는다.
import { view, line, path, circle, rect, dot, square, triangle, math, text, claim, near } from '../lib/fig.mjs';
/** 4π𝔊 의 두 항: −1/|x − y| 와 (R/|y|)/|x − y*| */
const terms = (a, [x, y]) => [1 / Math.hypot(x - a, y), 1 / a / Math.hypot(x - 1 / a, y)];
const G4 = (a, p) => { const [u, w] = terms(a, p); return w - u; };
const LEVELS = [-0.25, -0.5, -1, -2, -4];
const ray = (a, t) => { const b = a * Math.cos(t); return -b + Math.sqrt(b * b + 1 - a * a); }; // y 에서 구면까지의 거리
function level(a, L, K = 72) {
  return Array.from({ length: K }, (_, i) => { const t = (2 * Math.PI * i) / K; const q = (s) => [a + s * Math.cos(t), s * Math.sin(t)]; let [lo, hi] = [1e-6, ray(a, t)]; for (let j = 0; j < 36; j++) { const s = (lo + hi) / 2; if (G4(a, q(s)) < L) lo = s; else hi = s; } return q((lo + hi) / 2); });
}
const place = (rho, deg) => [rho * Math.cos((deg * Math.PI) / 180), rho * Math.sin((deg * Math.PI) / 180)];
const num = (x, d = 2) => { const s = x.toFixed(d); return (+s === 0 ? (0).toFixed(d) : s).replace('-', '−'); };
export default {
  height: 344,
  controls: [{ name: 'a', label: '극의 거리 ‖y‖', min: 0.4, max: 0.9, step: 0.05, value: 0.5 }, { name: 'rho', label: '점 x의 거리 ‖x‖', min: 0.1, max: 1, step: 0.05, value: 1 }, { name: 'deg', label: '점 x의 각', min: 0, max: 180, step: 5, value: 75, unit: '°' }],
  check() {
    for (let i = 8; i <= 18; i++) {
      const a = i / 20;
      for (let d = 0; d <= 180; d += 15) {
        const p = place(1, d); claim(near(G4(a, p), 0, 1e-12) && near(Math.hypot(p[0] - a, p[1]) / Math.hypot(p[0] - 1 / a, p[1]), a, 1e-12), '구면에서 0 이고 거리의 비가 ‖y‖/R');
        for (let j = 2; j < 20; j++) { const q = place(j / 20, d); if (d === 0 && j === i) continue; const g = 1 - 2 * q[0] * a + (j / 20) ** 2 * a * a; claim(G4(a, q) < 0 && near(G4(a, q), 1 / Math.sqrt(g) - 1 / Math.hypot(q[0] - a, q[1]), 1e-9), '안에서 음수, γ 로 적은 식과 같다'); }
      }
      // 반직선을 따라 단조이므로 이분법이 등위선 전체를 준다
      for (let t = 0; t < 6.28; t += 0.3) { let prev = -Infinity; for (let j = 1; j <= 40; j++) { const s = (ray(a, t) * j) / 40; const g = G4(a, [a + s * Math.cos(t), s * Math.sin(t)]); claim(g > prev, '반직선에서 증가'); prev = g; } }
    }
    claim(near(G4(0.5, [0, 0]), -1) && near(terms(0.5, [1, 0])[0], 2) && near(terms(0.5, [-1, 0])[0], 2 / 3), '예시의 값');
  },
  draw({ a, rho, deg }) {
    const v = view({ x: [-1.08, 2.66], y: [-1.05, 1.05], left: 8, top: 8, width: 344 }); const p = place(rho, deg); const P = v.P(p); const Y = v.P([a, 0]); const S = v.P([1 / a, 0]);
    const pole = near(rho, a) && deg === 0; const on = near(rho, 1);
    let s = circle(v.P([0, 0]), v.k, 's0 f1') + LEVELS.map((L) => path(level(a, L).map(v.P), 'sm', true)).join('') + line(v.P([0, 0]), S, 'sm dash') + dot(v.P([0, 0]), 'p0', 2.6) + text([v.X(0) - 9, v.Y(0) + 5], '0');
    if (!pole) s += line(P, S, 's2 thick') + line(P, Y, 's1 thick');
    s += dot(Y, 'p1', 5) + square(S, 'p2', 4.6) + math([Y[0] + (a > 0.82 ? -7 : 2), Y[1] + 20], 'y') + math([S[0] + 4, S[1] + 21], 'y*') + triangle(P, 'p0', 6);
    const ang = (deg * Math.PI) / 180; s += math([P[0] - 15 * Math.cos(ang) - (deg === 0 ? 3 : 0), P[1] + (deg < 20 || deg > 160 ? -10 : 15 * Math.sin(ang) + 5)], 'x');
    const o = { 'text-anchor': 'start' }; if (pole) return s + text([180, 260], 'x = y에서는 그린 함수를 정하지 않는다');
    const [u, w] = terms(a, p); const k = 165 / 6; const bar = (y, z, c, label) => text([8, y + 10], label, o) + rect(104, y, Math.min(6, z) * k, 13, c) + text([104 + Math.min(6, z) * k + 6, y + 11], num(z) + (z > 6 ? ' (잘림)' : ''), o);
    return s + bar(222, u, 'p1 none', '1/‖x − y‖') + bar(246, w, 'p2 none', '(1/‖y‖)/‖x − y*‖')
      + text([180, 288], `‖x − y‖ ÷ ‖x − y*‖ = ${num(Math.hypot(p[0] - a, p[1]) / Math.hypot(p[0] - 1 / a, p[1]), 3)},  ‖y‖ = ${a.toFixed(2)}`)
      + text([180, 310], `4π × 그린 함수 = 주황 − 파랑 = ${num(w - u)}`) + text([180, 332], on ? 'x가 구면 위에 있다: 두 막대의 길이가 같다' : 'x가 공 안에 있다: 파란 막대가 더 길다');
  },
};
