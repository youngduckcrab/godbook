// 반지름이 1 인 원에 내접하는 삼각형의 구점원, 내접원, 방접원. 두 각 α, β 를 바꾼다.
import { view, line, circle, rect, dot, square, path, math, text, clip, claim, near } from '../lib/fig.mjs';
const on = (x) => [Math.cos((x * Math.PI) / 180), Math.sin((x * Math.PI) / 180)];
const corners = (a, b) => { const g = 180 - a - b; return [on(270 - g), on(270 + g), on(270 + g + 2 * a)]; };
const len = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const toLine = (z, p, q) => Math.abs((q[0] - p[0]) * (z[1] - p[1]) - (q[1] - p[1]) * (z[0] - p[0])) / len(p, q);
/** 아무 삼각형의 외심, 구점원의 중심과 내접원, 방접원(중심은 변의 길이를 무게로 한 평균, 반지름은 변까지의 거리) */
function circles(A, B, C) {
  const [a, b, c] = [len(B, C), len(C, A), len(A, B)]; const R = (a * b * c) / (4 * (toLine(C, A, B) * c) / 2);
  const mean = (x, y, z) => [0, 1].map((i) => (x * A[i] + y * B[i] + z * C[i]) / (x + y + z));
  const D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1])); const q = (p) => p[0] ** 2 + p[1] ** 2;
  const O = [(q(A) * (B[1] - C[1]) + q(B) * (C[1] - A[1]) + q(C) * (A[1] - B[1])) / D, (q(A) * (C[0] - B[0]) + q(B) * (A[0] - C[0]) + q(C) * (B[0] - A[0])) / D];
  const N = [0, 1].map((i) => (A[i] + B[i] + C[i] - O[i]) / 2);
  const make = (z) => ({ z, r: toLine(z, A, B) });
  return { O, N, R, same: Math.max(a, b, c) - Math.min(a, b, c) < 1e-9, inn: make(mean(a, b, c)), ex: [make(mean(-a, b, c)), make(mean(a, -b, c)), make(mean(a, b, -c))] };
}
const toward = (p, q, r) => { const l = len(p, q); return [p[0] + ((q[0] - p[0]) * r) / l, p[1] + ((q[1] - p[1]) * r) / l]; };
export default {
  height: 380,
  controls: [{ name: 'a', label: 'A에서의 각', min: 40, max: 100, step: 5, value: 85, unit: '°' }, { name: 'b', label: 'B에서의 각', min: 30, max: 60, step: 5, value: 35, unit: '°' }],
  check() {
    const ok = (A, B, C) => {
      const { N, R, same, inn, ex } = circles(A, B, C);
      for (const o of [inn, ...ex]) for (const [p, q] of [[A, B], [B, C], [C, A]]) claim(near(toLine(o.z, p, q), o.r), '세 변의 직선에 접한다');
      for (const [p, q] of [[A, B], [B, C], [C, A]]) claim(near(len(N, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]), R / 2), '변의 중점은 구점원 위에 있다');
      claim(near(len(N, inn.z), R / 2 - inn.r), '|N − I| = R/2 − r'); for (const o of ex) claim(near(len(N, o.z), R / 2 + o.r), '|N − I_A| = R/2 + r_A');
      return { N, R, same, inn, ex };
    };
    for (let a = 40; a <= 100; a += 5) for (let b = 30; b <= 60; b += 5) claim(ok(...corners(a, b)).same === (a === 60 && b === 60), '정삼각형인 때');
    const e = ok([0, 0], [14, 0], [5, 12]); const F = toward(e.N, e.inn.z, e.R / 2);
    claim(near(F[0], 6, 1e-6) && near(F[1], 8, 1e-6) && near(e.ex[0].z[0], 21) && near(e.ex[0].r, 14), '첫 예시의 포이어바흐 점과 방심');
    const f = ok([0, 0], [4, 0], [0, 3]); const G = toward(f.N, f.inn.z, f.R / 2); claim(near(G[0], 1) && near(G[1], 2), '둘째 예시');
  },
  draw({ a, b }) {
    const v = view({ x: [-1.6, 1.6], y: [-1.38, 1.42], top: 8 }); const h = v.height;
    const T = corners(a, b); const [A, B, C] = T; const { N, R, same, inn, ex } = circles(A, B, C); const I = inn.z;
    const long = (p, q) => line(v.P(toward(p, q, -5)), v.P(toward(p, q, 5)), 'sm');
    const g = long(A, B) + long(B, C) + long(C, A) + ex.map((o) => circle(v.P(o.z), o.r * v.k, 's3 dash')).join('') + path(T.map(v.P), 's0', true)
      + circle(v.P(N), (R / 2) * v.k, 's1 thick') + circle(v.P(I), inn.r * v.k, same ? 's2 f2 dash' : 's2 f2')
      + ex.map((o) => dot(v.P(toward(N, o.z, R / 2)), 'p3', 4.5)).join('') + (same ? '' : square(v.P(toward(N, I, R / 2)), 'p2', 4.5));
    const u = same ? [1, 0] : toward([0, 0], [I[0] - N[0], I[1] - N[1]], 1); const [n, i] = [v.P(N), v.P(I)];
    const names = same ? dot(n) + math([n[0], n[1] + 19], 'N = I') : dot(n) + dot(i, 'p2') + math([n[0] - u[0] * 13, n[1] + u[1] * 13 + 5], 'N') + math([i[0] + u[0] * 12, i[1] - u[1] * 12 + 5], 'I');
    // 꼭짓점의 이름은 두 변의 연장선 사이의 넓은 바깥쪽에 둔다. A, B 는 변 AB 의 아래쪽, C 는 구점원에서 먼 쪽이다.
    const out = (p, q, r, s) => { const e = toward([0, 0], [(q[0] - p[0]) / len(p, q) - (r[0] - p[0]) / len(p, r), (q[1] - p[1]) / len(p, q) - (r[1] - p[1]) / len(p, r)], 0.13); const [x, y] = [[p[0] + e[0], p[1] + e[1]], [p[0] - e[0], p[1] - e[1]]]; const z = s === 'C' ? (len(x, N) > len(y, N) ? x : y) : x[1] < y[1] ? x : y; return math([v.X(z[0]), v.Y(z[1]) + 5], s); };
    const y = h + 26; const left = { 'text-anchor': 'start' };
    return rect(v.left, v.top, v.width, h, 'sm') + clip(v.left, v.top, v.width, h, g + names + out(A, B, C, 'A') + out(B, C, A, 'B') + out(C, A, B, 'C'))
      + line([40, y - 4], [62, y - 4], 's1 thick') + text([67, y], '구점원', left) + line([142, y - 4], [164, y - 4], 's2') + text([169, y], '내접원', left) + line([244, y - 4], [266, y - 4], 's3 dash') + text([271, y], '방접원', left)
      + (same ? text([180, y + 24], '정삼각형: 구점원과 내접원이 같은 원이다') + text([180, y + 45], '동그라미: 구점원과 방접원의 접점')
        : text([180, y + 24], `|N − I| = R/2 − r ≈ ${len(N, I).toFixed(3)} (R = 1)`) + text([180, y + 45], '네모: 포이어바흐 점 · 동그라미: 방접원과의 접점'));
  },
};
