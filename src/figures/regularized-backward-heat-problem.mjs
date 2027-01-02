// 예시의 자료 Ω = (0, π), T = 0.5, f = sin x + ½ sin 3x, M = 1.5. 잰 값의 오차는 k ≤ 12 의 계수마다 (−1)^k δ/√12 로 정했다(크기가 꼭 δ). k ≤ K 만 되돌린다.
import { view, line, path, dot, square, rect, math, text, clip, claim, near } from '../lib/fig.mjs';
const up = (s) => `<tspan class="sub" dy="-4.5">${s}</tspan><tspan dy="4.5">&#8203;</tspan>`;
const T = 0.5; const M = 1.5; const c0 = Math.sqrt(Math.PI / 2); const Q = 12; const F = (k) => (k === 1 ? c0 : k === 3 ? c0 / 2 : 0);
const G = (k, d) => Math.exp(-k * k * T) * F(k) + (k <= Q ? (k % 2 ? -1 : 1) * d / Math.sqrt(Q) : 0);
const rec = (k, t, d, K) => (k <= K ? Math.exp(k * k * (T - t)) * G(k, d) : 0); const tru = (k, t) => Math.exp(-k * k * t) * F(k);
const err = (t, d, K) => { let s = 0; for (let k = 1; k <= Q; k++) s += (rec(k, t, d, K) - tru(k, t)) ** 2; return Math.sqrt(s); };
const rule = (d) => Math.floor(Math.sqrt(Math.log(M / d) / T)); const bound = (t, d) => Math.SQRT2 * M ** (1 - t / T) * d ** (t / T);
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'; const sci = (x) => { if (x < 1e4 && x >= 0.01) return x.toFixed(x < 1 ? 3 : x < 100 ? 1 : 0); const [a, b] = x.toExponential(1).split('e'); return `${a} × 10${b < 0 ? '⁻' : ''}${String(Math.abs(b)).split('').map((i) => SUP[i]).join('')}`; };
export default {
  height: 432,
  controls: [{ name: 'K', label: '남기는 물결의 수 K', min: 1, max: 8, step: 1, value: 4 }, { name: 'l', label: '오차 log₁₀ δ', min: -6, max: -1, step: 0.25, value: -3 }, { name: 't', label: '되찾을 시각 t', min: 0, max: 0.45, step: 0.05, value: 0.05 }],
  check() {
    claim(rule(1e-3) === 3 && near(2 * Math.log(1500), 14.63, 0.01) && near(bound(0.25, 1e-3), 0.055, 5e-4), '예시의 K 와 오차의 한계'); for (const [k, a] of [[1, 1.65], [3, 90], [5, 2.68e5], [10, 5.18e21]]) claim(near(Math.exp(k * k * T) / a, 1, 5e-3), `배율 (k = ${k})`);
    { const N = 2000; let s = 0; for (let i = 0; i < N; i++) { const x = (Math.PI * (i + 0.5)) / N; s += (Math.sin(x) + Math.sin(3 * x) / 2) ** 2; } s = Math.sqrt((s * Math.PI) / N); claim(near(s, 1.4, 5e-3) && s <= M && near(s, Math.hypot(F(1), F(3)), 1e-9), '‖f‖ ≤ M'); }
    for (let i = 0; i <= 20; i++) { const d = 10 ** (-6 + i / 4); let s = 0; for (let k = 1; k <= Q; k++) s += (G(k, d) - Math.exp(-k * k * T) * F(k)) ** 2; claim(near(Math.sqrt(s), d, 1e-12), '잰 값의 오차의 크기'); const K = rule(d); claim(K >= 1 && K <= 8 && M * Math.exp(-K * K * T) >= d && M * Math.exp(-((K + 1) ** 2) * T) < d, '끊는 자리'); for (let j = 0; j <= 9; j++) claim(err(j / 20, d, K) <= bound(j / 20, d), `(2)의 한계 (δ = ${d})`); }
  },
  draw({ K, l, t }) {
    const d = 10 ** l; const S = Math.sqrt(2 / Math.PI); const v = view({ x: [0, Math.PI], y: [-1.5, 1.7], left: 30, width: 308, top: 8, ky: 58 }); const w = view({ x: [0.4, 8.6], y: [-14.5, 1], left: 38, width: 300, top: 228, ky: 7 }); const P = v.P; const o = { 'text-anchor': 'start' }; const g = Array.from({ length: 161 }, (_, i) => (Math.PI * i) / 160); const sum = (a) => { const A = Array.from({ length: Q }, (_, i) => S * a(i + 1)); return g.map((x) => { let s = 0; A.forEach((c, i) => { if (c) s += c * Math.sin((i + 1) * x); }); return s; }); };
    const C = (ys) => path(ys.map((y, i) => P([g[i], Math.max(-60, Math.min(60, y))])), 's1'); const R = rule(d); const L = (k) => Math.log10(M) - (k * k * T) / Math.LN10; const e = err(t, d, K);
    return line(P([0, 0]), P([Math.PI, 0]), 'sm') + line(P([0, -1.5]), P([0, 1.7]), 'sm') + path(sum((k) => G(k, d)).map((y, i) => P([g[i], y])), 's3 dash') + path(sum((k) => tru(k, t)).map((y, i) => P([g[i], y])), 's2 thick') + clip(30, 8, 308, v.height, C(sum((k) => rec(k, t, d, K))))
      + text([v.X(0) - 9, v.Y(1) + 4], '1') + text([v.X(0) - 9, v.Y(0) + 4], '0') + text([v.X(0) - 11, v.Y(-1) + 4], '−1') + text([v.X(Math.PI) + 10, v.Y(0) + 4], 'π')
      + line([36, 208], [58, 208], 's2 thick') + text([64, 212], '참 u(t)', o) + line([122, 208], [144, 208], 's1') + text([150, 212], '되찾은 것', o) + line([222, 208], [244, 208], 's3 dash') + text([250, 212], '잰 것 (T = 0.5)', o)
      + rect(w.X(0.5), w.top, w.k * K, w.height, 'f1 none') + line([w.X(0.5), w.Y(-14.5)], [w.X(8.6), w.Y(-14.5)], 'sm') + line(w.P([0.5, l]), w.P([8.6, l]), 's3 dash') + [1, 2, 3, 4, 5, 6, 7, 8].map((k) => (k <= R ? dot(w.P([k, L(k)]), 'p2', 4) : square(w.P([k, L(k)]), 'p0', 3.4)) + text([w.X(k), w.Y(-14.5) + 15], k)).join('') + [[0, '1'], [-6, '10⁻⁶'], [-12, '10⁻¹²']].map(([y, s]) => text([w.X(0.5) - 5, w.Y(y) + 4], s, { 'text-anchor': 'end' })).join('')
      + math([w.X(8.6) - 1, w.Y(l) - 5], 'δ', { 'text-anchor': 'end' }) + math([w.X(8.6) + 4, w.Y(-14.5) + 15], 'k')
      + dot([52, 364], 'p2', 4) + text([62, 368], `Me${up('−k²T')} ≥ δ`, o) + square([182, 364], 'p0', 3.4) + text([192, 368], `Me${up('−k²T')} &lt; δ`, o)
      + text([180, 394], `남긴 것 K = ${K},  절차가 고르는 것 K = ${R}`) + text([180, 416], `차의 크기 ${sci(e)},  K = ${R}일 때의 한계 ${sci(bound(t, d))}`);
  },
};
