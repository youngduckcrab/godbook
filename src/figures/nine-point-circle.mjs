// 꼭짓점 0, 14, t + hi 인 삼각형의 아홉 점과 구점원. t = 5, h = 12 가 항목의 예시이다.
import { view, line, path, circle, dot, square, triangle, math, text, claim, near } from '../lib/fig.mjs';
const points = (t, h) => {
  const A = [0, 0]; const B = [14, 0]; const C = [t, h];
  const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const foot = (p, a, b) => { const u = [b[0] - a[0], b[1] - a[1]]; const k = ((p[0] - a[0]) * u[0] + (p[1] - a[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2); return [a[0] + k * u[0], a[1] + k * u[1]]; };
  const H = [t, (t * (14 - t)) / h];
  const O = [7, (t * t - 14 * t + h * h) / (2 * h)]; // |O - A| = |O - C|
  return { A, B, C, H, O, N: mid(O, H), R: Math.hypot(...O),
    nine: [['M_A', mid(B, C)], ['M_B', mid(C, A)], ['M_C', mid(A, B)], ['F_A', foot(A, B, C)], ['F_B', foot(B, C, A)], ['F_C', foot(C, A, B)], ['H_A', mid(A, H)], ['H_B', mid(B, H)], ['H_C', mid(C, H)]] };
};
export default {
  height: 376,
  controls: [{ name: 't', label: 'C의 가로 좌표 t', min: -2, max: 16, step: 0.5, value: 5 }, { name: 'h', label: 'C의 높이 h', min: 8, max: 13, step: 0.5, value: 12 }],
  check() {
    for (let h = 8; h <= 13; h += 0.5) for (let t = -2; t <= 16; t += 0.5) {
      const { N, R, C, O, nine } = points(t, h);
      claim(near(Math.hypot(C[0] - O[0], C[1] - O[1]), R), 'O 는 외심이다');
      for (const [name, p] of nine) claim(near(Math.hypot(p[0] - N[0], p[1] - N[1]), R / 2), `${name} 은 구점원 위에 있다 (t = ${t})`);
    }
    claim(near(points(5, 12).N[1], 63 / 16) && near(points(5, 12).R, 65 / 8), '예시의 중심과 반지름');
  },
  draw({ t, h }) {
    const v = view({ x: [-3.4, 17.4], y: [-4.6, 13.9], top: 6 });
    const { A, B, C, H, N, R, nine } = points(t, h);
    const at = Object.fromEntries(nine);
    const far = (p, q) => (Math.hypot(p[0] - q[0], p[1] - q[1]));
    const alt = [[A, at.F_A], [B, at.F_B], [C, at.F_C]].map(([p, f]) => {
      const pts = [p, f, H].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      return line(v.P(pts[0]), v.P(pts[2]), 'sm dash');
    }).join('');
    const side = [[B, C, at.F_A], [C, A, at.F_B], [A, B, at.F_C]].map(([p, q, f]) => line(v.P(far(p, f) < far(q, f) ? p : q), v.P(f), 'sm dash')).join('');
    const out = (p, r) => { const u = [p[0] - N[0], p[1] - N[1]]; const l = Math.hypot(...u) || 1; const [x, y] = v.P(p); return [x + (u[0] / l) * r, y - (u[1] / l) * r + 4]; };
    // 겹친 점은 "M_C = F_C" 처럼 이름을 묶고, 꼭짓점과 겹친 점의 이름은 적지 않는다.
    const right = [A, B].some((p) => far(p, H) < 1e-9); const groups = [];
    for (const [name, p] of nine) { if ([A, B, C].some((q) => far(p, q) < 1e-9)) continue; const g = groups.find((x) => far(x.p, p) < 1e-9); if (g) g.names.push(name); else groups.push({ p, names: [name] }); }
    const spots = groups.map(({ p, names }) => ({ p, s: names.join(' = '), at: out(p, names.length > 1 ? 22 : 15) }));
    // 두 점이 가까우면 이름이 겹치지 않게 두 점을 잇는 방향으로 이름을 벌린다.
    spots.forEach((a, i) => spots.slice(i + 1).forEach((b) => {
      const gap = Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]); if (gap >= 25) return;
      const [p, q] = [v.P(a.p), v.P(b.p)]; const l = Math.hypot(q[0] - p[0], q[1] - p[1]); const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; const m = (25 - gap) / 2;
      a.at = [a.at[0] - u[0] * m, a.at[1] - u[1] * m]; b.at = [b.at[0] + u[0] * m, b.at[1] + u[1] * m];
    }));
    const labels = spots.map((x) => math(x.at, x.s)).join('');
    const mark = { M: (p) => dot(p, 'p1'), F: (p) => square(p, 'p2'), H: (p) => triangle(p, 'p3') };
    return path([A, B, C].map(v.P), 's0', true) + side + alt + circle(v.P(N), (R / 2) * v.k, 's1 f1')
      + nine.map(([name, p]) => mark[name[0]](v.P(p))).join('')
      + dot(v.P(H), 'p0', 3) + dot(v.P(N), 'p0', 3)
      + labels
      + math([v.X(A[0]) - 10, v.Y(A[1]) + 14], far(A, H) < 1e-9 ? 'A = H' : 'A') + math([v.X(B[0]) + 10, v.Y(B[1]) + 14], far(B, H) < 1e-9 ? 'B = H' : 'B') + math([v.X(C[0]), v.Y(C[1]) - 6], 'C')
      + (right ? '' : math([v.X(H[0]) - 10, v.Y(H[1]) + 16], 'H')) + math([v.X(N[0]) + 13, v.Y(N[1]) + 4], 'N')
      + dot([32, 362], 'p1') + text([41, 366], '변의 중점', { 'text-anchor': 'start' })
      + square([128, 362], 'p2') + text([137, 366], '수선의 발', { 'text-anchor': 'start' })
      + triangle([222, 362], 'p3') + text([231, 366], 'H와 꼭짓점의 중점', { 'text-anchor': 'start' });
  },
};
