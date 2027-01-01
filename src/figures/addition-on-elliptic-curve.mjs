// y² = x³ − 4x + 1 (항목의 예시와 같은 곡선). 왼쪽: 서로 다른 두 점. 오른쪽: 같은 점, 접선.
import { view, line, path, rect, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const f = (x) => x ** 3 - 4 * x + 1;
function add([x1, y1], [x2, y2]) { const l = x1 === x2 ? (3 * x1 * x1 - 4) / (2 * y1) : (y2 - y1) / (x2 - x1); const x3 = l * l - x1 - x2; return [x3, -y1 - l * (x3 - x1)]; }
const root = (a, b) => { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
const [r1, r2, r3] = [root(-3, -1), root(-1, 1), root(1, 3)];
const P1 = [-2, 1]; const Q1 = [0, -1]; const P2 = [-1, 2];
export default {
  height: 286,
  check() {
    const S = add(P1, Q1); const D = add(P2, P2);
    claim(near(S[0], 3) && near(S[1], 4) && near(D[0], 33 / 16), '합의 좌표');
    for (const p of [P1, Q1, P2, S, D]) claim(near(p[1] ** 2, f(p[0])), '점은 곡선 위에 있다');
    for (const [p, q, s] of [[P1, Q1, S]]) claim(near((q[1] - p[1]) * (s[0] - p[0]), (-s[1] - p[1]) * (q[0] - p[0])), '셋째 점은 직선 위에 있다');
  },
  draw() {
    const panel = (left, P, Q, title) => {
      const v = view({ x: [-2.7, 3.7], y: [-5.3, 5.3], left, width: 166, top: 6, ky: 23 }); const S = add(P, Q); const T = [S[0], -S[1]];
      const k = P === Q ? (3 * P[0] ** 2 - 4) / (2 * P[1]) : (Q[1] - P[1]) / (Q[0] - P[0]); const L = (x) => [x, P[1] + k * (x - P[0])];
      const oval = Array.from({ length: 81 }, (_, i) => { const a = (2 * Math.PI * i) / 80; const x = (r1 + r2) / 2 + ((r2 - r1) / 2) * Math.cos(a); return [x, Math.sign(Math.sin(a)) * Math.sqrt(Math.max(0, f(x)))]; });
      const arm = Array.from({ length: 81 }, (_, i) => { const t = (i - 40) / 40; const x = r3 + 2 * t * t; return [x, Math.sign(t) * Math.sqrt(Math.max(0, f(x)))]; });
      const pt = (p, s, dx, dy, c) => dot(v.P(p), c, 4) + math([v.X(p[0]) + dx, v.Y(p[1]) + dy], s);
      return rect(left, 6, 166, v.height, 'sm') + clip(left, 6, 166, v.height, line(v.P([-2.7, 0]), v.P([3.7, 0]), 'sm') + path(oval.map(v.P), 's1', true) + path(arm.map(v.P), 's1') + line(v.P(L(-4)), v.P(L(5)), 's0 thin') + line(v.P(S), v.P(T), 's2 dash'))
        + (P === Q ? pt(P, 'P', -2, -10, 'p0') + pt(T, '−(P + P)', -23, -22, 'hole s1') + pt(S, 'P + P', -27, 12, 'p2')
          : pt(P, 'P', -9, 16, 'p0') + pt(Q, 'Q', 12, -5, 'p0') + pt(T, '−(P + Q)', -38, 6, 'hole s1') + pt(S, 'P + Q', -28, 2, 'p2'))
        + text([left + 83, 270], title);
    };
    return panel(10, P1, Q1, '서로 다른 두 점: 현') + panel(184, P2, P2, '같은 점: 접선');
  },
};
