// 외접원의 반지름이 1 인 삼각형의 외심 O, 무게중심 G, 수심 H. 두 각 α, β 를 바꾼다.
import { view, line, path, circle, dot, square, triangle, math, text, claim, near } from '../lib/fig.mjs';
const on = (x) => [Math.cos((x * Math.PI) / 180), Math.sin((x * Math.PI) / 180)];
const corners = (a, b) => { const g = 180 - a - b; return [on(270 - g), on(270 + g), on(270 + g + 2 * a)]; };
const centers = (A, B, C, O = [0, 0]) => ({ G: [0, 1].map((i) => (A[i] + B[i] + C[i]) / 3), H: [0, 1].map((i) => A[i] + B[i] + C[i] - 2 * O[i]) });
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const foot = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]]; const k = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2); return [a[0] + k * u[0], a[1] + k * u[1]]; };
const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const dotp = (p, q, r, s) => (q[0] - p[0]) * (s[0] - r[0]) + (q[1] - p[1]) * (s[1] - r[1]);
const area = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
export default {
  height: 402,
  controls: [{ name: 'a', label: '각 α', min: 30, max: 110, step: 5, value: 80, unit: '°' }, { name: 'b', label: '각 β', min: 30, max: 60, step: 5, value: 35, unit: '°' }],
  check() {
    const ok = (A, B, C, O) => {
      const { G, H } = centers(A, B, C, O); claim(near(len(O, A), len(O, B)) && near(len(O, A), len(O, C)), 'O 는 외심이다');
      for (const [p, q, r] of [[A, B, C], [B, C, A], [C, A, B]]) { claim(near(dotp(p, H, q, r), 0), 'H 는 높이선 위에 있다'); claim(near(area(p, mid(q, r), G), 0), 'G 는 중선 위에 있다'); }
      claim(near(area(O, G, H), 0) && near(len(H, G), 2 * len(G, O)), '한 직선 위에 1 : 2 로 놓인다'); return { G, H };
    };
    for (let a = 30; a <= 110; a += 5) for (let b = 30; b <= 60; b += 5) {
      const T = corners(a, b); const g = 180 - a - b; const { H } = ok(...T, [0, 0]); const s = [area(T[1], T[2], H), area(T[2], T[0], H), area(T[0], T[1], H)];
      claim(Math.max(a, g) < 90 ? Math.min(...s) > 1e-9 : Math.max(a, g) === 90 ? near(Math.min(...s.map(Math.abs)), 0) : Math.min(...s) < -1e-9, '수심의 자리');
      claim((len([0, 0], H) < 1e-9) === (a === 60 && b === 60), '세 점이 모이는 것은 정삼각형일 때뿐이다');
    }
    const e = ok([0, 0], [14, 0], [5, 12], [7, 33 / 8]); claim(near(e.H[1], 15 / 4) && near(e.G[0], 19 / 3), '첫 예시'); claim(near(ok([4, 2], [0, 0], [8, 0], [4, -3]).H[1], 8), '둔각 예시');
  },
  draw({ a, b }) {
    const v = view({ x: [-1.75, 1.75], y: [-1.56, 2.08], top: 4 }); const g = 180 - a - b;
    const [A, B, C] = corners(a, b); const O = [0, 0]; const { G, H } = centers(A, B, C);
    const one = len(O, H) < 1e-9; const right = a === 90 ? 'A' : g === 90 ? 'C' : '';
    const sides = [[A, B, C], [B, C, A], [C, A, B]];
    const med = sides.map(([p, q, r]) => line(v.P(p), v.P(mid(q, r)), 's3 thin')).join('');
    const alt = one ? '' : sides.map(([p, q, r]) => { const f = foot(p, q, r); const s = [p, f, H].sort((x, y) => x[0] - y[0] || x[1] - y[1]); const e = len(q, f) < len(r, f) ? q : r; return line(v.P(s[0]), v.P(s[2]), 'sm dash') + (dotp(f, q, f, r) > 1e-9 ? line(v.P(e), v.P(f), 'sm dash') : ''); }).join('');
    const u = one ? [1, 0] : [H[0] / len(O, H), H[1] / len(O, H)]; const on2 = (k) => [u[0] * k, u[1] * k];
    const at = (p, s, along, side) => math([v.X(p[0]) + u[0] * along - u[1] * side, v.Y(p[1]) - u[1] * along - u[0] * side + 5], s);
    const euler = one ? '' : line(v.P(on2(-0.45)), v.P(on2(len(O, H) + 0.2)), 's2 thick');
    const pts = one ? dot(v.P(O), 'p2', 5) + math([v.X(0), v.Y(0) + 24], 'O = G = H')
      : dot(v.P(O), 'p0', 4.5) + triangle(v.P(G), 'p3', 6) + square(v.P(H), 'p2', 4.5) + at(O, 'O', -5, -14) + at(G, 'G', 0, 15) + (right ? '' : at(H, 'H', 5, -14));
    const out = (p, s) => { const e = s === right ? [p[0] - 0.32, p[1] + (s === 'A' ? 0.02 : 0.1)] : [p[0] * 1.13, p[1] * 1.13]; return math([v.X(e[0]), v.Y(e[1]) + 5], s === right ? `${s} = H` : s); };
    const kind = one ? ['정삼각형: 세 점이 한 점에 모인다', '오일러 직선을 정하지 않는다'] : [`O에서 G까지와 G에서 H까지의 거리의 비는 1 : 2`, right ? `직각삼각형: H = ${right}` : a > 90 || g > 90 ? '둔각삼각형: H는 삼각형의 바깥에 있다' : '예각삼각형: H는 삼각형의 안쪽에 있다'];
    return circle(v.P(O), v.k, 'sm') + path([A, B, C].map(v.P), 's0', true) + med + alt + euler + pts + out(A, 'A') + out(B, 'B') + out(C, 'C')
      + text([180, 374], kind[0]) + text([180, 394], kind[1]);
  },
};
