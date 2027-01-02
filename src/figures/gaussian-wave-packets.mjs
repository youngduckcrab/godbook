// 자유 가우스 파동묶음. 위: |u(x,t)|² 과 처음 밀도, 가운데 pt 와 pt ± σ(t). 아래: Re u 와 ±|u|. 해의 식은 진술의 u 를 그대로 쓴다.
import { view, line, path, dot, math, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const X0 = -7; const X1 = 25;
const sigma = (t, s) => Math.sqrt((s * s / 2) * (1 + t * t / s ** 4)); const dens = (x, t, p, s) => Math.exp(-((x - p * t) ** 2) / (2 * sigma(t, s) ** 2)) / (Math.sqrt(2 * PI) * sigma(t, s));
// u = (πs²)^{-1/4} z^{-1/2} exp(−(x−pt)²/(2s²z) + ipx − ip²t/2), z = 1 + it/s²
const wave = (x, t, p, s) => { const y = t / (s * s); const m = 1 + y * y; const a = (x - p * t) ** 2 / (2 * s * s); const r = (PI * s * s) ** -0.25 * m ** -0.25 * Math.exp(-a / m); const h = -Math.atan(y) / 2 + (a * y) / m + p * x - (p * p * t) / 2; return [r * Math.cos(h), r * Math.sin(h)]; };
const num = (x, d = 2) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
export default {
  height: 412,
  controls: [{ name: 't', label: '시각 t', min: 0, max: 4, step: 0.1, value: 2 }, { name: 'p', label: '운동량 p', min: 0, max: 4, step: 0.5, value: 3 }, { name: 's', label: '처음 폭 s', min: 1, max: 4, step: 0.5, value: 1 }],
  check() {
    // 자유 전파의 핵 (2πit)^{-1/2} e^{i(x−y)²/2t} 로 처음 상태를 적분한 값과 견준다
    for (const [t, p, s] of [[1, 2, 1], [2, 3, 1], [4, 1, 2], [4, 4, 4], [0.5, 0, 1.5]]) for (const x of [p * t - 1.3, p * t, p * t + 2.1]) {
      let a = 0; let b = 0; const h = 0.004; for (let y = -9 * s; y <= 9 * s; y += h) { const r = (PI * s * s) ** -0.25 * Math.exp((-y * y) / (2 * s * s)) * h; const th = (x - y) ** 2 / (2 * t) + p * y - PI / 4; a += r * Math.cos(th); b += r * Math.sin(th); }
      const c = Math.sqrt(2 * PI * t); const [u, v] = wave(x, t, p, s); claim(near(a / c, u, 1e-6) && near(b / c, v, 1e-6), `핵으로 적분한 해 (t = ${t}, p = ${p}, s = ${s})`); claim(near(u * u + v * v, dens(x, t, p, s), 1e-12), '|u|²의 식');
    }
    const mom = (t, p, s) => { let n = 0; let m = 0; let w = 0; for (let x = p * t - 60; x < p * t + 60; x += 0.01) { const [u, v] = wave(x, t, p, s); const d = (u * u + v * v) * 0.01; n += d; m += x * d; w += (x - p * t) ** 2 * d; } return [n, m, w]; };
    for (const [s, w] of [[1, 8.5], [4, 8.5], [2, 4]]) { const r = mom(4, 1.5, s); claim(near(r[0], 1, 1e-8) && near(r[1], 6, 1e-7) && near(r[2], w, 1e-7), `T = 4의 분산 (s = ${s})`); }
    claim(near(sigma(Math.sqrt(3), 1), 2 * sigma(0, 1)), '폭이 두 배가 되는 시각 √3');
  },
  draw({ t, p, s }) {
    const v = view({ x: [X0, X1], y: [0, 0.6], left: 20, width: 326, top: 34, ky: 210 }); const w = view({ x: [X0, X1], y: [-0.78, 0.78], left: 20, width: 326, top: 198, ky: 84 }); const P = v.P; const Q = w.P; const c = p * t; const S = sigma(t, s);
    const xs = (a, b, h) => Array.from({ length: Math.round((b - a) / h) + 1 }, (_, i) => a + i * h); const env = xs(X0, X1, 0.15).map((x) => [x, Math.sqrt(dens(x, t, p, s))]); const o = { 'text-anchor': 'start' };
    const cur = xs(X0, X1, 0.1).map((x) => P([x, dens(x, t, p, s)])); let g = '';
    for (const x of [-5, 0, 5, 10, 15, 20]) g += line(P([x, 0]), [v.X(x), v.Y(0) + 4], 'sm') + text([v.X(x), v.Y(0) + 17], num(x, 0));
    return path([P([X0, 0]), ...cur, P([X1, 0])], 'f1 none', true) + line(P([X0, 0]), P([X1, 0]), 'sm') + path(xs(X0, X1, 0.1).map((x) => P([x, dens(x, 0, p, s)])), 'sm dash') + path(cur, 's1 thick')
      + line(P([c - S, 0.02]), P([c + S, 0.02]), 's2 thick') + line(P([c - S, 0]), P([c - S, 0.04]), 's2') + line(P([c + S, 0]), P([c + S, 0.04]), 's2') + dot(P([c, 0.02]), 'p2', 4) + g + math([352, v.Y(0) + 5], 'x')
      + line(Q([X0, 0]), Q([X1, 0]), 'sm') + path(env.map(Q), 'sm dash') + path(env.map(([x, y]) => Q([x, -y])), 'sm dash') + path(xs(X0, X1, 0.06).map((x) => Q([x, wave(x, t, p, s)[0]])), 's3')
      + line([14, 16], [34, 16], 's1 thick') + text([39, 20], '|u(x, t)|²', o) + line([116, 16], [136, 16], 'sm dash') + text([141, 20], '처음의 |u|²', o) + line([224, 16], [244, 16], 's2 thick') + text([249, 20], 'pt − σ 부터 pt + σ', o)
      + line([14, 344], [34, 344], 's3') + text([39, 348], 'Re u(x, t)', o) + line([136, 344], [156, 344], 'sm dash') + text([161, 348], '±|u(x, t)|', o)
      + text([180, 376], `가운데 pt = ${num(c)},  σ(t) = ${num(S, 3)}  (처음 ${num(sigma(0, s), 3)})`) + text([180, 398], `위치와 운동량의 분산의 곱 = ${num((1 + t * t / s ** 4) / 4, 3)}${t === 0 ? ' (가장 작은 값 ¼)' : ''}`);
  },
};
