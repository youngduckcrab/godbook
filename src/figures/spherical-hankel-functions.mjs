// 위: x bₙ(x), x yₙ(x) 와 그 둘레 ±x|hₙ(x)|. 아래: 차수마다 x|hₙ(x)| (로그 눈금). 값은 진술 (1)(i)의 유한합과 (3)의 계수로 계산한다.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const NM = 8; const X0 = 0.3; const XM = 20;
// x hₙ(x) = (−i)^{n+1} e^{ix} Σ …
const xh = (n, x) => { let re = 0; let im = 0; let t = 1; for (let j = 0; j <= n; j++) { const q = j % 4; if (q === 0) re += t; else if (q === 1) im += t; else if (q === 2) re -= t; else im -= t; t *= ((n + j + 1) * (n - j)) / ((j + 1) * 2 * x); } const p = x - ((n + 1) * Math.PI) / 2; const C = Math.cos(p); const S = Math.sin(p); return [re * C - im * S, re * S + im * C]; };
const coef = Array.from({ length: NM + 1 }, (_, n) => { const c = [1]; for (let j = 0; j < n; j++) c.push((c[j] * (2 * j + 1) * (n - j) * (n + j + 1)) / (2 * (j + 1))); return c; });
const mod = (n, x) => Math.sqrt(coef[n].reduce((s, c, j) => s + c / x ** (2 * j), 0));
const big = (v) => (v < 100 ? v.toFixed(3) : v < 1e5 ? v.toFixed(0) : `${(v / 10 ** Math.floor(Math.log10(v))).toFixed(1)} × 10${String(Math.floor(Math.log10(v))).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`);
export default {
  height: 446,
  controls: [{ name: 'n', label: '차수 n', min: 0, max: NM, step: 1, value: 4 }, { name: 'x', label: '거리 x = kr', min: 0.5, max: 20, step: 0.5, value: 2.5 }],
  check() {
    for (let n = 0; n <= NM; n++) for (const x of [0.5, 1, 2.5, 6, 12, 20]) { const [a, b] = xh(n, x);
      // bₙ 의 거듭제곱급수(베셀 함수의 정의에서)와 견준다
      let t = 1; for (let j = 1; j <= n; j++) t *= x / (2 * j + 1); let s = 0; for (let j = 0; j < 90; j++) { s += t; t *= (-x * x) / (2 * (j + 1) * (2 * n + 2 * j + 3)); } claim(near(a, x * s, 1e-7 + 1e-13 * mod(n, x)), `실수부 bₙ (n = ${n}, x = ${x})`); claim(near(Math.hypot(a, b) / mod(n, x), 1, 1e-9), `크기의 제곱 (n = ${n}, x = ${x})`);
      if (x < n) continue; // 론스키안 x²(b y′ − b′y) = 1 (가까운 쪽에서는 두 수의 크기가 너무 달라 차분으로 셈할 수 없다)
      const h = 1e-4 * Math.min(1, x); const f = (z) => xh(n, z).map((v) => v / z); const p = f(x + h); const m = f(x - h); const c = f(x); claim(near(x * x * (c[0] * (p[1] - m[1]) - c[1] * (p[0] - m[0])) / (2 * h), 1, 1e-4), `론스키안 (n = ${n}, x = ${x})`); }
    claim(near(mod(1, 1) ** 2, 2) && near(mod(2, 1) ** 2, 13) && near(mod(2, 10) ** 2, 1.0309) && coef[8][8] === (15 * 13 * 11 * 9 * 7 * 5 * 3) ** 2, '예시의 값');
  },
  draw({ n, x }) {
    const v = view({ x: [0, XM], y: [-3, 3], left: 34, width: 312, top: 30, ky: 25 }); const w = view({ x: [0, XM], y: [0, 6], left: 34, width: 312, top: 226, ky: 22 }); const P = v.P; const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' };
    const xs = []; for (let t = X0; t <= XM + 1e-9; t += 0.1) xs.push(t); const cut = (y) => Math.max(-9, Math.min(9, y)); const vals = xs.map((t) => xh(n, t)); const env = xs.map((t) => cut(mod(n, t)));
    let s = line(P([0, 0]), P([XM, 0]), 'sm') + line(P([0, -3]), P([0, 3]), 'sm') + clip(34, 30, 313, 150, path(xs.map((t, i) => P([t, env[i]])), 's3') + path(xs.map((t, i) => P([t, -env[i]])), 's3') + path(xs.map((t, i) => P([t, cut(vals[i][0])])), 's1 thick') + path(xs.map((t, i) => P([t, cut(vals[i][1])])), 's2 dash'));
    if (n) s += line(P([n, -3]), P([n, 3]), 'sm dash') + line(w.P([n, 0]), w.P([n, 6]), 'sm dash') + text([w.X(n) + 4, w.Y(6) + 12], `x = n = ${n}`, o);
    s += line(P([x, -3]), P([x, 3]), 's0 thin'); for (const y of [-2, -1, 0, 1, 2]) s += text([28, v.Y(y) + 4], String(y).replace('-', '−'), e);
    let g = ''; for (let m = 0; m <= NM; m++) if (m !== n) g += path(xs.map((t) => w.P([t, Math.min(14, Math.log10(mod(m, t)))])), 'sm'); g += path(xs.map((t) => w.P([t, Math.min(14, Math.log10(mod(n, t)))])), 's3 thick');
    const y = Math.log10(mod(n, x)); s += line(w.P([0, 0]), w.P([XM, 0]), 'sm') + line(w.P([0, 0]), w.P([0, 6]), 'sm') + clip(34, 224, 313, 138, g) + line(w.P([x, 0]), w.P([x, Math.min(6, y)]), 's0 thin') + (y <= 6 ? dot(w.P([x, y]), 'p3', 5) : '');
    [[0, '1'], [2, '100'], [4, '10⁴'], [6, '10⁶']].forEach(([a, b]) => { s += text([29, w.Y(a) + 4], b, e); }); for (const t of [0, 5, 10, 15, 20]) s += text([w.X(t), w.Y(0) + 16], String(t)); s += math([w.X(17.5), w.Y(0) + 16], 'x');
    const M = mod(n, x); const word = n === 0 ? 'n = 0: 모든 거리에서 x|h₀(x)| = 1' : M > 1.5 ? `가까운 쪽: 멀리에서의 크기 1 의 ${big(M)}배` : M > 1.05 ? '크기가 1 로 내려가는 곳' : '먼 쪽: 차수에 거의 상관없이 크기가 1 이다';
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], 'x bₙ(x)', o) + line([104, 14], [124, 14], 's2 dash') + text([129, 18], 'x yₙ(x)', o) + line([194, 14], [214, 14], 's3') + text([219, 18], '둘레 ±x|hₙ(x)|', o) + line([14, 206], [34, 206], 's3 thick') + text([39, 210], `x|hₙ(x)|, n = ${n}`, o) + line([176, 206], [196, 206], 'sm') + text([201, 210], `다른 차수 (0부터 ${NM}까지)`, o)
      + text([180, 412], `n = ${n}, x = ${x.toFixed(1)}:  x|hₙ(x)| ≈ ${big(M)}`) + text([180, 436], word);
  },
};
