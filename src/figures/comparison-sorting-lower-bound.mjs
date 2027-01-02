// 비교의 횟수 넷: 삽입 정렬의 최댓값, 병합 정렬의 최댓값 W(n), 퀵 정렬의 평균, 그리고 한계 L(n!).
import { view, line, path, dot, square, triangle, math, text, clip, claim } from '../lib/fig.mjs';
const MAX = 20; const TOP = 100;
const fact = (n) => { let f = 1n; for (let i = 2n; i <= BigInt(n); i++) f *= i; return f; };
const LF = (n) => fact(n).toString(2).length - 1; const CN = (n) => { let c = 0; while (2n ** BigInt(c) < fact(n)) c++; return c; };
const W = (n) => (n < 2 ? 0 : W(Math.ceil(n / 2)) + W(Math.floor(n / 2)) + n - 1);
const A = (n) => { let h = 0; for (let k = 1; k <= n; k++) h += 1 / k; return 2 * (n + 1) * h - 4 * n; };
const I = (n) => (n * (n - 1)) / 2;
export default {
  height: 388,
  controls: [{ name: 'n', label: '배열의 길이 n', min: 1, max: MAX, step: 1, value: 10 }],
  check() {
    for (const [n, c, w] of [[2, 1, 1], [3, 3, 3], [4, 5, 5], [5, 7, 8], [6, 10, 11], [8, 16, 17], [10, 22, 25], [12, 29, 33]]) claim(CN(n) === c && W(n) === w, `예시의 표 n = ${n}`);
    claim(LF(7) === 12 && Math.abs(A(7) - 472 / 35) < 1e-9, '퀵 정렬의 평균 472/35');
    const q = [0]; for (let n = 1; n <= MAX; n++) { let s = 0; for (let j = 0; j < n; j++) s += q[j] + q[n - 1 - j]; q[n] = n - 1 + s / n; claim(Math.abs(q[n] - A(n)) < 1e-9, '평균의 점화식'); claim(W(n) >= CN(n) && I(n) >= CN(n) && CN(n) >= LF(n) && A(n) >= LF(n) - 1e-9, `(1), (2) n = ${n}`); }
  },
  draw({ n }) {
    const v = view({ x: [1, MAX], y: [0, TOP], left: 36, top: 24, width: 262, ky: 2.36 }); const N = Array.from({ length: MAX }, (_, i) => i + 1); const pts = (f) => N.map((k) => v.P([k, f(k)])); let g = ''; let t = '';
    for (let y = 0; y <= TOP; y += 20) { g += line([v.X(1), v.Y(y)], [v.X(MAX), v.Y(y)], 'sm hair'); t += text([30, v.Y(y) + 4], y, { 'text-anchor': 'end' }); }
    for (const x of [1, 5, 10, 15, 20]) t += text([v.X(x), v.Y(0) + 18], x);
    const low = pts(LF); g += path([...low, [v.X(MAX), v.Y(0)]], 'f0 none', true) + line([v.X(n), v.Y(0)], [v.X(n), v.Y(TOP)], 'sm dash');
    g += clip(v.X(1) - 3, v.Y(TOP), 270, 240, path(pts(I), 's0 thin') + path(pts(W), 's1') + path(pts(A), 's3 dash') + path(low, 's2 thick'));
    if (I(n) <= TOP) g += square(v.P([n, I(n)]), 'p0', 4.5);
    g += dot(v.P([n, W(n)]), 'p1', 5) + triangle(v.P([n, A(n)]), 'p3', 5.5) + triangle(v.P([n, LF(n)]), 'p2', 5.5).replace('<path', `<path transform="rotate(180 ${v.X(n).toFixed(1)} ${v.Y(LF(n)).toFixed(1)})"`);
    const e = v.X(MAX) + 6; const o = { 'text-anchor': 'start' };
    t += math([v.X(14.6), 17], 'n(n − 1)/2') + text([e, v.Y(A(MAX)) - 4], '퀵 평균', o) + math([e, v.Y(W(MAX)) + 11], 'W(n)', o) + math([e, v.Y(LF(MAX)) + 12], 'L(n!)', o);
    const row = (y, mark, s) => mark([30, y - 4]) + text([44, y], s, o); const a = A(n);
    return g + t + row(306, (p) => square(p, 'p0', 4.5), `삽입 정렬, 가장 많을 때: n(n − 1)/2 = ${I(n)}${I(n) > TOP ? ' (그림 밖)' : ''}`) + row(328, (p) => dot(p, 'p1', 5), `병합 정렬, 가장 많을 때: W(${n}) = ${W(n)}`)
      + row(350, (p) => triangle(p, 'p3', 5.5), `퀵 정렬의 평균: ${Math.abs(a - Math.round(a)) < 1e-9 ? Math.round(a) : `약 ${a.toFixed(2)}`}`) + row(372, ([x, y]) => triangle([x, y], 'p2', 5.5).replace('<path', `<path transform="rotate(180 ${x} ${y})"`), `내려갈 수 없는 한계: L(${n}!) = ${LF(n)}, c<tspan class="sub" dy="3.5">${n}</tspan><tspan dy="-3.5"> = ${CN(n)}</tspan>`);
  },
};
