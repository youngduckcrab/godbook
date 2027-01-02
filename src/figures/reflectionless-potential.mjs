// V = −c (sech x)². c = 1 이면 진술 (3)의 ψ 를 식으로 그리고, 다른 c 는 오른쪽에서 왼쪽으로 수치로 푼다. 들어오는 파동 e^{ikx} 의 진폭이 1 이 되게 맞춘다.
import { view, line, path, math, text, clip, claim, near } from '../lib/fig.mjs';
const L = 9; const N = 900; const h = (2 * L) / N; const sech2 = (x) => 1 / Math.cosh(x) ** 2;
const exact = (k) => (x) => { const c = Math.cos(k * x); const s = Math.sin(k * x); const th = Math.tanh(x); const a = -(th * c + k * s); const b = -(th * s - k * c); const n = 1 + k * k; return [(a + k * b) / n, (b - k * a) / n]; }; // −(tanh x − ik)e^{ikx}/(1 + ik)
// ψ(L) = e^{ikL} 에서 왼쪽으로 룽게–쿠타. 왼쪽 끝에서 e^{ikx} 의 계수 A 를 읽어 ψ/A 를 돌려준다.
const solve = (k, c) => { const F = (x, y) => { const q = -k * k - 2 * c * sech2(x); return [y[2], y[3], q * y[0], q * y[1]]; }; const ad = (y, z, e) => y.map((v, i) => v + e * z[i]); let y = [Math.cos(k * L), Math.sin(k * L), -k * Math.sin(k * L), k * Math.cos(k * L)]; const r = [[L, y[0], y[1]]];
  for (let i = 0; i < N; i++) { const x = L - i * h; const a = F(x, y); const b = F(x - h / 2, ad(y, a, -h / 2)); const d = F(x - h / 2, ad(y, b, -h / 2)); const e = F(x - h, ad(y, d, -h)); y = y.map((v, j) => v - (h / 6) * (a[j] + 2 * b[j] + 2 * d[j] + e[j])); r.push([x - h, y[0], y[1]]); }
  const u = (y[0] + y[3] / k) / 2; const w = (y[1] - y[2] / k) / 2; const C = Math.cos(k * L); const S = Math.sin(k * L); const A = [u * C - w * S, w * C + u * S]; const n = A[0] ** 2 + A[1] ** 2; // e^{−ikx} 를 곱한다 (x = −L)
  return { T: 1 / n, pts: r.reverse().map(([x, a, b]) => [x, (a * A[0] + b * A[1]) / n, (b * A[0] - a * A[1]) / n]) }; };
const num = (x, d) => x.toFixed(d).replace('-', '−');
export default {
  height: 420,
  controls: [{ name: 'k', label: '파수 k', min: 0.3, max: 3, step: 0.1, value: 1 }, { name: 'c', label: '우물의 깊이 c', min: 0, max: 3, step: 0.25, value: 1 }],
  check() {
    for (const k of [0.3, 0.5, 1, 2, 3]) { const e = exact(k); const s = solve(k, 1); claim(near(s.T, 1, 1e-6) && s.pts.every(([x, a, b]) => near(a, e(x)[0], 1e-5) && near(b, e(x)[1], 1e-5)), `식과 수치 해 (k = ${k})`);
      const z = e(8); const ph = Math.atan2(z[1], z[0]) - 8 * k - 2 * Math.atan(1 / k); claim(near(Math.cos(ph), 1, 1e-6) && near(Math.hypot(...z), 1, 1e-6), '위상의 변화 2arctan(1/k)'); const y = e(-8); claim(near(y[0], Math.cos(8 * k), 1e-5) && near(y[1], -Math.sin(8 * k), 1e-5), '왼쪽에서는 e^{ikx}'); }
    claim(near(solve(0.5, 0.5).T, 0.859, 5e-4) && near(solve(0.5, 2).T, 0.846, 5e-4) && near(solve(0.5, 3).T, 1, 1e-6) && near(solve(0.7, 0).T, 1, 1e-6), '깊이를 바꾼 예시의 투과 계수');
  },
  draw({ k, c }) {
    const v = view({ x: [-8, 8], y: [-1.5, 1.5], left: 28, width: 318, top: 92, ky: 38 }); const w = view({ x: [-8, 8], y: [0, 3], left: 28, width: 318, top: 242, ky: 36.7 }); const u = view({ x: [-8, 8], y: [-3, 0], left: 28, width: 318, top: 36, ky: 14 }); const o = { 'text-anchor': 'start' };
    const one = Math.abs(c - 1) < 1e-9; const e = exact(k); const xs = Array.from({ length: 321 }, (_, i) => -8 + i / 20); let pts; let T = 1;
    if (one) pts = xs.map((x) => [x, ...e(x)]); else { const s = solve(k, c); T = s.T; pts = s.pts.filter(([x], i) => i % 2 === 0 && Math.abs(x) < 8.01); }
    let s = path([u.P([-8, 0]), ...xs.filter((_, i) => i % 2 === 0).map((x) => u.P([x, -c * sech2(x)])), u.P([8, 0])], 'f3 none', true) + path(xs.filter((_, i) => i % 2 === 0).map((x) => u.P([x, -c * sech2(x)])), 's3') + line(v.P([-8, 0]), v.P([8, 0]), 'sm') + path(xs.map((x) => v.P([x, Math.cos(k * x)])), 's2 dash') + clip(28, 88, 318, 126, path(pts.map(([x, a]) => v.P([x, a])), 's1 thick'));
    s += line(w.P([-8, 0]), w.P([8, 0]), 'sm') + line(w.P([-8, 1]), w.P([8, 1]), 's2 dash') + clip(28, 236, 318, 120, path(pts.map(([x, a, b]) => w.P([x, a * a + b * b])), 's1 thick'));
    for (const y of [0, 1, 2, 3]) s += text([21, w.Y(y) + 4], String(y), { 'text-anchor': 'end' }); for (const y of [-1, 0, 1]) s += text([21, v.Y(y) + 4], num(y, 0), { 'text-anchor': 'end' }); for (const x of [-5, 0, 5]) s += text([w.X(x), w.Y(0) + 16], num(x, 0));
    const tr = T > 0.99995 ? '1.000' : T.toFixed(3);
    return s + text([40, 54], `V = −${c === 1 ? '' : num(c, 2).replace(/0$/, '').replace(/\.0?$/, '')}(sech x)²`.replace('−0(sech x)²', '0'), o) + line([14, 16], [34, 16], 's1 thick') + text([39, 20], '우물을 지나는 파동 ψ', o) + line([196, 16], [216, 16], 's2 dash') + text([221, 20], '자유 파동 exp(ikx)', o) + text([40, 92], '실수부', o) + text([40, 234], '절댓값의 제곱', o) + math([346, w.Y(0) + 16], 'x')
      + text([180, 388], one ? '투과 계수 |t|² = 1, 되비친 파동 없음' : c === 0 ? '퍼텐셜이 없다: 투과 계수 1' : `투과 계수 약 ${tr} (수치 계산)`) + text([180, 410], one ? `오른쪽에서 위상이 2arctan(1/k) ≈ ${num(2 * Math.atan(1 / k), 3)}만큼 바뀐다` : T < 0.9995 ? '왼쪽의 물결: 되비친 파동과의 간섭' : c === 0 ? 'ψ와 자유 파동이 같다' : '되비침이 거의 없다');
  },
};
