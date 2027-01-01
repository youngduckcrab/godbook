// 반지름이 1 인 원에 내접하는 삼각형. 세 각 α, β, γ 를 3° 단위로 바꾸면 셋으로 나눈 각이 정수가 된다.
import { view, line, path, dot, math, text, claim, near } from '../lib/fig.mjs';
const rad = (x) => (x * Math.PI) / 180;
const on = (x) => [Math.cos(rad(x)), Math.sin(rad(x))];
const corners = (a, b) => { const g = 180 - a - b; return [on(270 - g), on(270 + g), on(270 + g + 2 * a)]; }; // A, B, C. 원주각의 두 배가 호이다
/** 점 p 에서 q 쪽으로 가는 반직선을 시계 반대 방향으로 t° 돌린 것의 방향 */
const turn = (p, q, t) => { const [x, y] = [q[0] - p[0], q[1] - p[1]]; const [c, s] = on(t); return [x * c - y * s, x * s + y * c]; };
const meet = (p, u, q, w) => { const k = ((q[0] - p[0]) * w[1] - (q[1] - p[1]) * w[0]) / (u[0] * w[1] - u[1] * w[0]); return [p[0] + k * u[0], p[1] + k * u[1]]; };
function morley(a, b) { // P 는 BC, Q 는 CA, X 는 AB 에 가까운 두 반직선의 교점
  const [A, B, C] = corners(a, b); const g = 180 - a - b;
  return { A, B, C, P: meet(B, turn(B, C, b / 3), C, turn(C, B, -g / 3)), Q: meet(C, turn(C, A, g / 3), A, turn(A, C, -a / 3)), X: meet(A, turn(A, B, a / 3), B, turn(B, A, -b / 3)) };
}
const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const angle = (o, p, q) => (Math.acos(((p[0] - o[0]) * (q[0] - o[0]) + (p[1] - o[1]) * (q[1] - o[1])) / (len(o, p) * len(o, q))) * 180) / Math.PI;
const side = (a, b) => 8 * Math.sin(rad(a / 3)) * Math.sin(rad(b / 3)) * Math.sin(rad((180 - a - b) / 3));
export default {
  height: 372,
  controls: [{ name: 'a', label: '각 α', min: 30, max: 102, step: 3, value: 81, unit: '°' }, { name: 'b', label: '각 β', min: 30, max: 60, step: 3, value: 39, unit: '°' }],
  check() {
    for (let a = 30; a <= 102; a += 3) for (let b = 30; b <= 60; b += 3) {
      const { A, B, C, P, Q, X } = morley(a, b); const g = 180 - a - b;
      claim(near(angle(A, B, C), a, 1e-6) && near(angle(B, C, A), b, 1e-6), '삼각형의 각');
      for (const s of [len(P, Q), len(Q, X), len(X, P)]) claim(near(s, side(a, b)), `정삼각형의 한 변 (α = ${a}, β = ${b})`);
      for (const [o, p, q, t] of [[A, X, Q, a], [B, P, X, b], [C, Q, P, g]]) claim(near(angle(o, p, q), t / 3, 1e-6), '가운데 각도 3분의 1 이다');
      claim((Q[0] - P[0]) * (X[1] - P[1]) - (Q[1] - P[1]) * (X[0] - P[0]) > 0, 'P, Q, X 의 방향은 A, B, C 와 같다');
      claim(near(len(A, Q), 8 * Math.sin(rad(b / 3)) * Math.sin(rad(g / 3)) * Math.sin(rad(60 + b / 3))), '(4)의 길이');
    }
    claim(near(side(90, 45), 2 - Math.sqrt(3)), '직각이등변삼각형의 예시');
  },
  draw({ a, b }) {
    const v = view({ x: [-1.14, 1.14], y: [-1.08, 1.1], top: 4, left: 8, width: 344 });
    const { A, B, C, P, Q, X } = morley(a, b); const g = 180 - a - b;
    const ext = (p, q, r, s) => line(v.P(p), v.P(meet(p, [q[0] - p[0], q[1] - p[1]], r, [s[0] - r[0], s[1] - r[1]])), 'sm dash');
    const mid = [(P[0] + Q[0] + X[0]) / 3, (P[1] + Q[1] + X[1]) / 3];
    const tag = (p, s) => { const l = len(p, mid); return math([v.X(p[0] + ((p[0] - mid[0]) / l) * 0.095), v.Y(p[1] + ((p[1] - mid[1]) / l) * 0.095) + 5], s); };
    const out = (p, s) => math([v.X(p[0] * 1.075), v.Y(p[1] * 1.075) + 5], s);
    return path([A, B, C].map(v.P), 's0', true)
      + ext(A, X, B, C) + ext(A, Q, B, C) + ext(B, P, C, A) + ext(B, X, C, A) + ext(C, Q, A, B) + ext(C, P, A, B)
      + [[A, X], [A, Q], [B, P], [B, X], [C, Q], [C, P]].map(([p, q]) => line(v.P(p), v.P(q), 's1')).join('')
      + path([P, Q, X].map(v.P), 's2 f2 thick', true) + [P, Q, X].map((p) => dot(v.P(p), 'p2')).join('')
      + tag(P, 'P') + tag(Q, 'Q') + tag(X, 'X') + out(A, 'A') + out(B, 'B') + out(C, 'C')
      + text([180, 344], `α, β, γ = ${a}°, ${b}°, ${g}° · 셋으로 나누면 ${a / 3}°, ${b / 3}°, ${g / 3}°`)
      + text([180, 364], `PQ, QX, XP의 길이는 모두 약 ${side(a, b).toFixed(3)} (R = 1)`);
  },
};
