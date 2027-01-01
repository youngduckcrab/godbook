// 위: S = G ∪ J 의 0 ≤ x ≤ 1 부분. 아래: 0 ≤ x ≤ r 을 가로로 늘린 것과, 높이가 y 인 G 의 점(4 의 (i)). 한 물결의 폭이 선 굵기보다 좁아지는 왼쪽 끝은 칠한다.
import { view, line, path, rect, dot, math, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI;
// sin(1/x) = y 인 x > 0 을 큰 것부터: 1/x = asin y + 2πn 또는 π − asin y + 2πn
const roots = (y, r, lo) => { const a = Math.asin(y); const o = []; for (let n = 0; ; n++) { const c = [a + 2 * PI * n, PI - a + 2 * PI * n].filter((u) => u > 1e-9); if (1 / (2 * PI * n + PI) < lo && n > 0) break; for (const u of c) if (1 / u < r && 1 / u >= lo) o.push(1 / u); } return o.sort((p, q) => q - p); };
// x 가 r 아래로 lo 까지인 곡선. 1/x 를 고르게 나눈다.
const curve = (v, r, lo) => { const A = 1 / r; const B = 1 / lo; const n = Math.ceil((B - A) / 0.22); return Array.from({ length: n + 1 }, (_, i) => { const u = A + ((B - A) * i) / n; return v.P([1 / u, Math.sin(u)]); }); };
const lowest = (v) => Math.sqrt(2.6 / (2 * PI * v.k)); // 물결 하나의 폭 2πx² 이 2.6 단위가 되는 x
export default {
  height: 396,
  controls: [{ name: 'r', label: 'r 바꾸기', min: 0.02, max: 1, step: 0.02, value: 0.2 }, { name: 'y', label: '높이 y', min: -1, max: 1, step: 0.05, value: 0.5 }],
  check() {
    for (let i = 1; i <= 50; i++) for (let j = -20; j <= 20; j++) { const r = i / 50; const y = j / 20; const o = roots(y, r, r / 60); claim(o.length > 0 && o.every((x) => x > 0 && x < r && near(Math.sin(1 / x), y, 1e-9)), `(4)의 (i) (r = ${r}, y = ${y})`); }
    for (let n = 1; n < 6; n++) claim(near(roots(0, 1, 0.02)[n - 1], 1 / (PI * n)), '예시의 점 (1/(πn), 0)');
  },
  draw({ r, y }) {
    const v = view({ x: [0, 1], y: [-1, 1], left: 34, top: 14, width: 308, ky: 62 }); const w = view({ x: [0, r], y: [-1, 1], left: 34, top: 206, width: 308, ky: 62 });
    const part = (q, R) => { const lo = lowest(q); return rect(q.X(0), q.Y(1), q.X(lo) - q.X(0), q.Y(-1) - q.Y(1), 'f1 none') + rect(q.X(0), q.Y(1), q.X(lo) - q.X(0), q.Y(-1) - q.Y(1), 'f1 none') + path(curve(q, R, lo), 's1 thin') + line(q.P([0, -1]), q.P([0, 1]), 's2 thick'); };
    const all = roots(y, r, r / 60); const see = all.filter((x) => x >= lowest(w)); const ax = (q, R) => line(q.P([0, 0]), q.P([R, 0]), 'sm');
    const num = (x) => String(+x.toFixed(4)).replace('-', '−');
    return rect(v.X(0), v.Y(1) - 5, v.X(r) - v.X(0), 134, 'f3 none') + line([v.X(r), v.Y(1) - 5], [v.X(r), v.Y(-1) + 5], 's3 dash') + ax(v, 1) + part(v, 1)
      + line([v.X(0), v.Y(-1) + 5], [w.X(0), w.Y(1) - 5], 's3 hair') + line([v.X(r), v.Y(-1) + 5], [w.X(r), w.Y(1) - 5], 's3 hair') + ax(w, r) + part(w, r) + line([w.X(r), w.Y(1) - 5], [w.X(r), w.Y(-1) + 5], 's3 dash')
      + line(w.P([0, y]), w.P([r, y]), 's0 dash thin') + see.map((x) => dot(w.P([x, y]), 'p0', 3.4)).join('') + dot(w.P([0, y]), 'p2', 5)
      + text([22, v.Y(1) + 5], '1') + text([20, v.Y(-1) + 4], '−1') + text([22, v.Y(0) + 4], '0') + math([v.X(r) + (r > 0.95 ? 9 : 0), v.Y(-1) + 20], 'r') + (r > 0.85 ? '' : text([v.X(1), v.Y(-1) + 20], '1')) + math([w.X(r), w.Y(-1) + 20], 'r') + text([w.X(0), w.Y(-1) + 20], '0')
      + math([20, w.Y(y) + 5], 'y') + text([180, 367], `높이가 y인 G의 점은 0 < x < r에 끝없이 많다`) + text([180, 387], `y = ${num(y)}: 가장 오른쪽의 것은 x ≈ ${num(all[0])}`);
  },
};
