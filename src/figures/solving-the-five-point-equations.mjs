// 위: (3), (4)의 스펙트럼 반지름을 ω 의 함수로. 아래: G_ω 의 고윳값 z² (z² − ωμz + ω − 1 = 0, μ = (cos πmh + cos πkh)/2).
import { view, line, path, circle, dot, square, math, text, claim, near } from '../lib/fig.mjs';
const star = (N) => 2 / (1 + Math.sin(Math.PI / N));
const radius = (N, w) => { const m = Math.cos(Math.PI / N); const d = w * w * m * m - 4 * (w - 1); return w >= star(N) - 1e-12 || d < 0 ? w - 1 : ((w * m + Math.sqrt(d)) / 2) ** 2; };
const steps = (r) => r < 1e-12 ? 1 : Math.ceil(Math.log(1e-6) / Math.log(r) - 1e-9);
/** 야코비 방법의 고윳값 가운데 0 이상인 것. μ 와 −μ 는 같은 z² 을 준다. */
function mus(N) { const s = new Map(); for (let m = 1; m < N; m++) for (let k = m; k <= N - m; k++) { const u = (Math.cos((Math.PI * m) / N) + Math.cos((Math.PI * k) / N)) / 2; s.set(Math.abs(u).toFixed(12), Math.abs(u)); } return [...s.values()].sort((a, b) => b - a); }
function eigen(N, w) { const s = new Map(); for (const m of mus(N)) { const b = w * m; const d = b * b - 4 * (w - 1); const zs = d >= 0 ? [[((b + Math.sqrt(d)) / 2) ** 2, 0], [((b - Math.sqrt(d)) / 2) ** 2, 0]] : [1, -1].map((e) => [(b * b + d) / 4, (e * b * Math.sqrt(-d)) / 2]); for (const z of zs) { const key = `${z[0].toFixed(3)},${z[1].toFixed(3)}`; if (!s.has(key)) s.set(key, z); } } return [...s.values()]; }
/** 행렬 G_ω 를 직접 만들어 ‖G^{2^j}‖^{1/2^j} 로 스펙트럼 반지름을 잰다(위의 식을 쓰지 않는 확인). */
function measured(N, w) {
  const n = (N - 1) ** 2; const id = (i, j) => (j - 1) * (N - 1) + i - 1; const G = Array.from({ length: n }, () => new Float64Array(n));
  for (let c = 0; c < n; c++) { const x = new Float64Array(n); x[c] = 1; for (let j = 1; j < N; j++) for (let i = 1; i < N; i++) { const at = (a, b) => a < 1 || b < 1 || a >= N || b >= N ? 0 : x[id(a, b)]; x[id(i, j)] = (1 - w) * x[id(i, j)] + (w / 4) * (at(i - 1, j) + at(i + 1, j) + at(i, j - 1) + at(i, j + 1)); } for (let q = 0; q < n; q++) G[q][c] = x[q]; }
  let A = G; let lg = 0; let J = 14; for (let t = 0; t <= J; t++) { const s = Math.max(...A.map((q) => q.reduce((a, b) => a + Math.abs(b), 0))); if (s === 0) return 0; lg += Math.log(s) / 2 ** t; if (t === J) break; const B = A.map((q) => q.map((z) => z / s)); A = B.map((q) => { const o = new Float64Array(n); q.forEach((z, k) => { if (z) for (let c = 0; c < n; c++) o[c] += z * B[k][c]; }); return o; }); }
  return Math.exp(lg);
}
const dec = (x) => x > 0.99 ? x.toFixed(4) : x.toFixed(3);
export default {
  height: 470,
  controls: [{ name: 'N', label: 'N (간격 h = 1/N)', min: 2, max: 32, step: 1, value: 8 }, { name: 'w', label: '이완 매개변수 ω', min: 0.1, max: 1.95, step: 0.01, value: 1 }],
  check() {
    for (const N of [3, 4, 5]) for (const w of [0.4, 1, 1.3, 1.7, star(N)]) claim(near(measured(N, w), radius(N, w), 3e-3), `반지름 (N = ${N}, ω = ${w}): ${measured(N, w)} ${radius(N, w)}`);
    for (let N = 2; N <= 32; N++) for (let i = 10; i <= 195; i += 5) { const w = i / 100; claim(near(Math.max(...eigen(N, w).map((z) => Math.hypot(...z))), radius(N, w), 1e-9), `가장 큰 고윳값 (N = ${N}, ω = ${w})`); claim(radius(N, w) >= star(N) - 1 - 1e-12 && radius(N, w) < 1, '(4): ω* 에서 가장 작다'); }
    for (const [N, j, gs, so] of [[8, 175, 88, 18], [16, 713, 357, 35], [32, 2863, 1432, 71]]) claim(steps(Math.cos(Math.PI / N)) === j && steps(radius(N, 1)) === gs && steps(star(N) - 1) === so, `걸음 수의 표 ${N}`);
    claim(near(radius(64, 1.446), 0.9937, 1e-4), '매개변수를 그대로 둔 예');
  },
  draw({ N, w }) {
    const v = view({ x: [0, 2], y: [0, 1], left: 34, top: 22, width: 306, ky: 130 }); const s0 = star(N); const J = Math.cos(Math.PI / N); const r = radius(N, w); const o = { 'text-anchor': 'start' };
    const xs = [...Array.from({ length: 100 }, (_, i) => (s0 * (i + 1)) / 101), ...Array.from({ length: 40 }, (_, i) => s0 - (s0 / 101) * (1 - i / 40) ** 2), s0, 2];
    let s = line(v.P([0, 0]), v.P([2, 0]), 's0 thin') + line(v.P([0, 0]), v.P([0, 1]), 's0 thin') + line(v.P([0, 1]), v.P([2, 1]), 'sm') + line(v.P([0, J]), v.P([2, J]), 's3 dash') + line(v.P([s0, 0]), v.P([s0, 1]), 'sm dash') + path([[0, 1], ...xs.map((x) => [x, radius(N, x)])].map(v.P), 's1')
      + square(v.P([1, J * J]), 'p3', 4) + dot(v.P([w, r]), 'p2', 5.5) + text([24, v.Y(0) + 4], '0') + text([24, v.Y(1) + 4], '1') + text([v.X(1), v.Y(0) + 16], s0 < 1.1 ? '' : '1') + text([340, v.Y(0) + 16], '2') + math([v.X(s0), v.Y(0) + 17], 'ω_*')
      + text([34, 14], '스펙트럼 반지름', o) + line([168, 10], [190, 10], 's3 dash') + text([196, 14], '야코비', o) + square([254, 10], 'p3', 4) + text([264, 14], '가우스–자이델', o);
    const c = [96, 282]; const R = 78; const P = ([x, y]) => [c[0] + R * x, c[1] - R * y];
    s += circle(c, R, 's0 f0') + line([c[0] - R - 6, c[1]], [c[0] + R + 6, c[1]], 'sm') + line([c[0], c[1] - R - 6], [c[0], c[1] + R + 6], 'sm') + circle(c, R * r, 's2 dash') + eigen(N, w).map((z) => `<circle class="p1" cx="${P(z)[0].toFixed(1)}" cy="${P(z)[1].toFixed(1)}" r="2.2"/>`).join('');
    s += text([192, 222], '왼쪽: 고윳값(파란 점)과', o) + text([192, 240], '단위원, 가장 먼 것을', o) + text([192, 258], '지나는 원(점선)', o) + text([192, 292], `ω = ${w.toFixed(2)}`, o) + text([192, 312], `ω* = ${s0.toFixed(3)}`, o);
    const row = (y, name, x, z) => text([20, y], name, o) + text([250, y], dec(z), { 'text-anchor': 'end' }) + text([340, y], String(steps(z)), { 'text-anchor': 'end' });
    return s + text([250, 384], '반지름', { 'text-anchor': 'end' }) + text([340, 384], '걸음 수', { 'text-anchor': 'end' }) + line([16, 390], [344, 390], 'sm') + row(406, '야코비', 0, J) + row(424, `이완, 지금의 ω = ${w.toFixed(2)}`, 0, r) + row(442, '이완, ω*', 0, s0 - 1) + text([180, 464], '걸음 수: 반지름의 거듭제곱이 10⁻⁶ 이하가 되는 때');
  },
};
