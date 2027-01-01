// O = (0, 0), A_1 = (1, 0), A_2 = (0, 1), A_3 = (1, 1), B_1 = (2, 0) 이고 B_2 = (0, u), B_3 = (t, t) 를 옮긴다. u = 3, t = −1 이 항목의 첫 예시이다.
import { view, line, path, rect, dot, square, math, text, clip, claim, near } from '../lib/fig.mjs';
const x3 = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; // 두 점의 직선, 두 직선의 교점
const A = [[1, 0, 1], [0, 1, 1], [1, 1, 1]]; const Bs = (u, t) => [[2, 0, 1], [0, u, 1], [t, t, 1]]; const PAIRS = [[0, 1], [0, 2], [1, 2]];
const meets = (B) => PAIRS.map(([i, j]) => x3(x3(A[i], A[j]), x3(B[i], B[j])));
const det = (p, q, r) => { const c = x3(p, q); return c[0] * r[0] + c[1] * r[1] + c[2] * r[2]; };
const same = (p, q) => x3(p, q).every((c) => near(c, 0));
const num = (x) => (Math.round(x * 100) / 100 + 0).toFixed(2).replace(/\.?0+$/, '').replace('-', '−');
const TAG = ['C_{12}', 'C_{13}', 'C_{23}'];
export default {
  height: 398,
  controls: [{ name: 't', label: 'B₃ = (t, t)의 t', min: -2, max: 3, step: 0.5, value: -1 }, { name: 'u', label: 'B₂ = (0, u)의 u', min: 1.5, max: 4, step: 0.5, value: 3 }],
  check() {
    for (let u = 1.5; u <= 4; u += 0.5) for (let t = -2; t <= 3; t += 0.5) {
      if (t === 0 || t === 1) continue; const B = Bs(u, t); const C = meets(B);
      claim(PAIRS.every(([i, j]) => !same(x3(A[i], A[j]), x3(B[i], B[j]))), '대응하는 변은 서로 다르다'); claim(near(det(...C), 0), `세 교점은 한 직선 위에 있다 (u = ${u}, t = ${t})`);
      // (2): o = a_i + b_i 인 대표. B_i = s A_i (O 가 원점) 이므로 a_i = (s/(s − 1))A_i, b_i = −(1/(s − 1))B_i 이다.
      const a = [2, u, t].map((s, i) => A[i].map((z) => (z * s) / (s - 1))); const b = [2, u, t].map((s, i) => B[i].map((z) => -z / (s - 1)));
      for (const i of [0, 1, 2]) claim([0, 0, 1].every((z, k) => near(a[i][k] + b[i][k], z)), 'o = a_i + b_i');
      PAIRS.forEach(([i, j], k) => { const e = a[i].map((z, m) => z - a[j][m]); claim(e.some((z) => !near(z, 0)) && same(e, C[k]), 'C_ij 의 대표는 a_i − a_j 이다'); });
      claim(!same(C[0], C[1]) && !same(C[0], C[2]) && !same(C[1], C[2]), '세 교점은 서로 다르다');
    }
    for (const [x, y] of meets(Bs(3, -1)).map((c) => [c[0] / c[2], c[1] / c[2]])) claim(near(8 * x + 9 * y, 5), '예시의 직선'); claim(meets(Bs(2, 2)).every((c) => c[2] === 0), '교점이 모두 무한원점인 예시');
  },
  draw({ u, t }) {
    const v = view({ x: [-3, 5.4], y: [-3.6, 4.3], top: 2 }); const h = v.height; const B = Bs(u, t); const bad = t === 0 || t === 1; const C = meets(B);
    const full = (l, c) => { const q = l[0] ** 2 + l[1] ** 2; const p = [(-l[0] * l[2]) / q, (-l[1] * l[2]) / q]; const k = 12 / Math.sqrt(q); return line(v.P([p[0] - k * l[1], p[1] + k * l[0]]), v.P([p[0] + k * l[1], p[1] - k * l[0]]), c); };
    let g = PAIRS.map(([i, j]) => full(x3(A[i], A[j]), 's1 thin dash') + full(x3(B[i], B[j]), 's2 thin dash')).join('') + full([0, 1, 0], 'sm') + full([1, 0, 0], 'sm') + full([1, -1, 0], 'sm')
      + path(A.map(v.P), 's1 f1', true) + path(B.map(v.P), 's2 f2', true);
    const rows = []; const at = C.map((c) => (near(c[2], 0) ? null : [c[0] / c[2], c[1] / c[2]]));
    const up = !bad && at[1] && at[1][1] > 0 && at[1][1] < 1; const mid = !bad && at[2] && at[2][0] > 0 && at[2][0] < 1; // 교점이 A_1 이나 A_2 의 이름 자리에 오는 때
    if (bad) rows.push(t === 0 ? 'B₃ = O이면 정리의 가정에서 벗어난다' : 'B₃ = A₃이면 정리의 가정에서 벗어난다', 't를 다른 값으로 옮겨 본다');
    else {
      const axis = at.filter(Boolean).length ? x3(...(at[0] && at[1] ? [C[0], C[1]] : [C[0], C[2]])) : null; if (axis) g += full(axis, 's3 thick');
      const inside = (p) => p && p[0] > -3 && p[0] < 5.4 && p[1] > -3.6 && p[1] < 4.3;
      at.forEach((p, k) => { if (inside(p)) g += square(v.P(p), 'p3', 5) + math([v.X(p[0]) + (p[0] < -2.2 || (k === 1 && p[1] > 0) || (k === 2 && p[0] > 1) ? 20 : k === 2 && mid ? 8 : -18), v.Y(p[1]) + (k === 2 ? -9 : k === 1 && p[1] > 0 ? 6 : p[1] < -3.2 ? -8 : 16)], TAG[k]); });
      const say = (k) => `C${['₁₂', '₁₃', '₂₃'][k]}: ${at[k] ? `(${num(at[k][0])}, ${num(at[k][1])})${inside(at[k]) ? '' : ' 그림 밖'}` : '무한원점'}`;
      rows.push(`${say(0)} · ${say(1)}`, say(2), axis ? '세 교점이 한 직선(굵은 선) 위에 있다' : '세 교점이 모두 무한원직선 위에 있다');
    }
    const lab = (p, s, dx, dy) => math([v.X(p[0]) + dx, v.Y(p[1]) + dy], s);
    g += A.map((p) => dot(v.P(p), 'p1', 4)).join('') + B.map((p) => dot(v.P(p), 'p2', 4)).join('') + dot(v.P([0, 0]), 'p0', 4)
      + lab(A[0], 'A_1', up ? 2 : 14, up ? 18 : -6) + lab(A[1], 'A_2', mid ? -13 : 14, mid ? 4 : -7) + (t === 1 ? '' : lab(A[2], 'A_3', 16, -4)) + lab(B[0], 'B_1', 15, 15) + lab(B[1], 'B_2', 15, u === 4 ? 6 : -3) + (t === 0 ? lab([0, 0], 'O = B_3', -24, 17) : lab(B[2], t === 1 ? 'A_3 = B_3' : 'B_3', t < 1 ? -14 : t === 1 ? 32 : 16, t < 1 ? 14 : 5) + lab([0, 0], 'O', -12, 16));
    return rect(v.left, v.top, v.width, h, 'sm') + clip(v.left, v.top, v.width, h, g) + rows.map((r, i) => text([180, h + 24 + 20 * i], r)).join('');
  },
};
