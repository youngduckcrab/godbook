// F(s) = s²/2, 초깃값은 [0, 1) 에서 1, 나머지에서 0. 꼭짓점이 x 에 있는 포물선 c − (x − y)²/(2t) 를 h 의 그래프에 닿을 때까지 올리면 꼭짓점의 높이가 w(x, t), 닿는 점이 최소점이다.
import { view, line, path, dot, circle, math, text, clip, claim, near } from '../lib/fig.mjs';
const h = (y) => Math.min(Math.max(y, 0), 1);
/** 최소점 전체와 최솟값. 후보는 세 조각의 정류점과 꺾인 점 0 이다. */
function mins(x, t) { const c = [0]; if (x < 0) c.push(x); if (x >= 1) c.push(x); if (x - t >= 0 && x - t <= 1) c.push(x - t); const k = (y) => (x - y) ** 2 / (2 * t) + h(y); const m = Math.min(...c.map(k)); return [[...new Set(c.filter((y) => k(y) < m + 1e-9).map((y) => +y.toFixed(9)))].sort((p, q) => p - q), m]; }
const sol = (x, t) => (x < 0 ? 0 : t <= 2 ? (x < t ? x / t : x < 1 + t / 2 ? 1 : 0) : x < Math.sqrt(2 * t) ? x / t : 0); const sg = (v) => (+v.toFixed(3) === 0 ? '0' : String(+v.toFixed(3)).replace('-', '−')); const X0 = -1.5; const X1 = 5;
export default {
  height: 378,
  controls: [{ name: 'x', label: '자리 x', min: -1, max: 4.5, step: 0.05, value: 1.5 }, { name: 't', label: '시각 t', min: 0.2, max: 6, step: 0.1, value: 1 }],
  check() {
    for (const [x, t, a] of [[1.5, 1, [0.5, 1.5]], [2, 2, [0, 2]], [3, 4.5, [0, 3]], [0.5, 1, [0]], [-0.5, 3, [-0.5]]]) { const [m] = mins(x, t); claim(m.length === a.length && m.every((y, i) => near(y, a[i], 1e-7)), `최소점 (${x}, ${t})`); }
    for (let i = 0; i <= 29; i++) for (let j = 0; j <= 55; j += 3) { const t = 0.2 + i / 5; const x = -1 + j / 10; const [m, c] = mins(x, t); let b = 9; for (let y = x - 2 * t; y <= x + 0.001; y += 0.004) b = Math.min(b, (x - y) ** 2 / (2 * t) + h(y)); claim(b >= c - 1e-9 && b < c + 1e-2, `최솟값 (${x}, ${t})`); claim(near((x - m.at(-1)) / t, sol(x, t), 1e-7) || m.length > 1, `엔트로피 해의 값 (${x}, ${t})`); }
  },
  draw({ x, t }) {
    const v = view({ x: [X0, X1], y: [-1.15, 1.45], left: 14, width: 332, top: 8, ky: 66 }); const w = view({ x: [X0, X1], y: [0, 1.1], left: 14, width: 332, top: 208, ky: 62 }); const [m, c] = mins(x, t); const par = (e) => Array.from({ length: 131 }, (_, i) => X0 + (i * (X1 - X0)) / 130).map((y) => v.P([y, c - e - (x - y) ** 2 / (2 * t)])).filter((p) => p[1] < 240);
    let o = line(v.P([X0, 0]), v.P([X1, 0]), 'sm') + clip(14, 8, 332, v.height, path(par(0.45), 's2 dash thin') + path([v.P([X0, 0]), v.P([0, 0]), v.P([1, 1]), v.P([X1, 1])], 's1 thick') + path(par(0), 's2 thick')) + line(v.P([x, c]), [v.X(x), w.Y(0)], 'sm dash');
    for (const y of m) o += dot(v.P([y, h(y)]), 'p3', 5.2); o += circle(v.P([x, c]), 3.4, 's2 hole');
    o += math([v.X(4.6), v.Y(1) - 8], 'h(y)') + math([v.X(X1) - 5, v.Y(0) + 15], 'y') + text([v.X(0) - 7, v.Y(0) - 6], '0');
    const s = t <= 2 ? [[X0, 0], [0, 0], [t, 1], [1 + t / 2, 1]] : [[X0, 0], [0, 0], [Math.sqrt(2 * t), Math.sqrt(2 / t)]]; const e = s.at(-1)[0];
    o += line(w.P([X0, 0]), w.P([X1, 0]), 'sm') + path(s.map(w.P), 's1 thick') + line(w.P(s.at(-1)), w.P([e, 0]), 's1 dash') + line(w.P([e, 0]), w.P([X1, 0]), 's1 thick'); for (const y of m) o += dot(w.P([x, (x - y) / t]), 'p3', 5); for (let k = -1; k <= 4; k++) o += line(w.P([k, 0]), [w.X(k), w.Y(0) + 4], 'sm') + text([w.X(k), w.Y(0) + 17], String(k).replace('-', '−'));
    o += math([w.X(X1) - 5, w.Y(0) + 17], 'x') + text([w.X(X0) + 2, w.Y(1) + 4], `시각 ${+t.toFixed(1)}의 u`, { 'text-anchor': 'start' });
    const T = (i, q) => text([180, 316 + 20 * i], q); const U = (y) => sg((x - y) / t);
    return o + T(0, m.length > 1 ? `두 점 y⁻ = ${sg(m[0])}, y⁺ = ${sg(m.at(-1))}에서 함께 닿는다` : `한 점 y⁻ = y⁺ = ${sg(m[0])}에서 닿는다`) + T(1, m.length > 1 ? `기울기가 ${U(m[0])}과 ${U(m.at(-1))}: u가 여기서 뛴다`.replace(/([2459])과/, '$1와') : `u = (x − y⁺)/t = ${U(m[0])}`) + T(2, `꼭짓점의 높이 w(x, t) = ${sg(c)}`);
  },
};
