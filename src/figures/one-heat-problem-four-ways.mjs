// 왼쪽 끝을 1 로 데운 막대의 해 u 와, 사인 급수를 ν ≤ K 에서 끊은 S_K, 영상의 합을 j < N 에서 끊은 I_N. 아래는 x 의 201 개 점에서 잰 가장 큰 차(로그 눈금).
import { view, line, path, rect, math, text, dot, square, claim, near } from '../lib/fig.mjs';
function erfc(z) { if (z > 2.5) { let c = z; for (let i = 80; i > 0; i--) c = z + i / 2 / c; return Math.exp(-z * z) / (Math.sqrt(Math.PI) * c); } let a = z; let s = z; for (let i = 1; i < 60; i++) { a *= (2 * z * z) / (2 * i + 1); s += a; } return 1 - (2 / Math.sqrt(Math.PI)) * Math.exp(-z * z) * s; }
const sub = (s) => `<tspan class="sub" dy="3">${s}</tspan><tspan dy="-3">&#8203;</tspan>`;
const pi = Math.PI; const S = (x, t, K) => { let s = 1 - x; for (let k = 1; k <= K; k++) s -= (2 / (k * pi)) * Math.exp(-k * k * pi * pi * t) * Math.sin(k * pi * x); return s; };
const I = (x, t, N) => { let s = 0; const r = 2 * Math.sqrt(t); for (let j = 0; j < N; j++) s += erfc((2 * j + x) / r) - erfc((2 * j + 2 - x) / r); return s; };
const u = (x, t) => (t < 0.15 ? I(x, t, 4) : S(x, t, 6)); // 빠뜨린 항은 10⁻¹³ 보다 작다
const grid = Array.from({ length: 201 }, (_, i) => i / 200); const sup = (f, t) => grid.reduce((a, x) => Math.max(a, Math.abs(u(x, t) - f(x))), 0);
const bS = (t, K) => ((2 / ((K + 1) * pi)) * Math.exp(-((K + 1) ** 2) * pi * pi * t)) / (1 - Math.exp(-(2 * K + 3) * pi * pi * t));
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'; const sci = (x) => { if (x < 1e-12) return '10⁻¹² 아래'; if (x >= 0.01) return x.toFixed(3); const [a, b] = x.toExponential(1).split('e-'); return `${a} × 10⁻${b.split('').map((i) => SUP[i]).join('')}`; };
export default {
  height: 370,
  controls: [{ name: 'l', label: 'log₁₀ t', min: -3, max: 0, step: 0.05, value: -2 }, { name: 'K', label: '사인 항의 수 K', min: 0, max: 20, step: 1, value: 3 }, { name: 'N', label: '영상 쌍의 수 N', min: 0, max: 5, step: 1, value: 1 }],
  check() {
    for (const [t, a] of [[0.01, 0.033894854], [0.1, 0.502191295], [1, 0.699973361]]) claim(near(S(0.3, t, 60), a, 1e-9) && near(I(0.3, t, 8), a, 1e-9) && near(u(0.3, t), a, 1e-9), `예시의 값 (t = ${t})`); claim(near(I(0.3, 0.001, 1) / 1.97e-11, 1, 5e-3), 't = 0.001');
    for (const [t, K, N] of [[0.001, 31, 0], [0.01, 9, 1], [0.1, 3, 1], [1, 1, 4]]) { const a = S(0.3, t, 90); claim(Math.abs(S(0.3, t, K) - a) < 1e-6 && Math.abs(S(0.3, t, K - 1) - a) >= 1e-6 && Math.abs(I(0.3, t, N) - a) < 1e-6 && (N === 0 || Math.abs(I(0.3, t, N - 1) - a) >= 1e-6), `예시의 표의 항의 수 (t = ${t})`); }
    for (let i = 0; i <= 12; i++) { const t = 10 ** (-3 + i / 4); for (const x of [0, 0.05, 0.4, 0.9, 1]) { claim(near(u(x, t), S(x, t, 80), 1e-12), `두 식이 같다 (t = ${t})`); claim(u(x, t) >= -1e-15 && u(x, t) <= 1 - x + 1e-12, '0 ≤ u ≤ 1 − x'); for (let K = 0; K <= 20; K += 4) claim(Math.abs(u(x, t) - S(x, t, K)) <= bS(t, K) + 1e-12, '(4)의 급수'); for (let N = 1; N <= 5; N++) { const e = u(x, t) - I(x, t, N); claim(e >= -1e-12 && e <= Math.exp((-N * N) / t) + 1e-12, '(4)의 영상'); } } }
  },
  draw({ l, K, N }) {
    const t = 10 ** l; const v = view({ x: [0, 1], y: [-0.3, 1.08], left: 32, width: 306, top: 8, ky: 142 }); const P = v.P; const o = { 'text-anchor': 'start' }; const eS = sup((x) => S(x, t, K), t); const eI = sup((x) => I(x, t, N), t); const X = (e) => 52 + 23 * Math.min(12, Math.max(0, -Math.log10(Math.max(e, 1e-13)))); const c = (f, k) => path(grid.map((x) => P([x, f(x)])), k);
    const row = (y, e, name, cls, mark) => math([26, y + 4], name) + line([52, y], [X(e), y], `${cls} thick`) + mark([X(e), y]);
    return line(P([0, 0]), P([1, 0]), 'sm') + line(P([0, -0.3]), P([0, 1.08]), 'sm') + line(P([0, 1]), P([1, 0]), 'sm dash')
      + `<g opacity=".45"><path class="s3" style="stroke-width:7" d="M${grid.filter((_, i) => i % 2 === 0).map((x) => `${v.X(x).toFixed(1)} ${v.Y(u(x, t)).toFixed(1)}`).join('L')}"/></g>` + c((x) => S(x, t, K), 's1') + c((x) => I(x, t, N), 's2 dash')
      + text([v.X(0) - 9, v.Y(1) + 4], '1') + text([v.X(0) - 9, v.Y(0) + 4], '0') + text([v.X(1), v.Y(0) + 16], '1') + math([v.X(1) + 10, v.Y(0) + 4], 'x')
      + `<g opacity=".45"><path class="s3" style="stroke-width:7" d="M226 24L248 24"/></g>` + text([254, 28], `u (t = ${+t.toPrecision(3)})`, o) + line([226, 44], [248, 44], 's1') + math([254, 48], `S_{${K}}`, o) + line([226, 64], [248, 64], 's2 dash') + math([254, 68], `I_{${N}}`, o)
      + text([52, 234], '가장 큰 차', o) + [0, 3, 6, 9, 12].map((k) => line([52 + 23 * k, 244], [52 + 23 * k, 288], 'sm') + text([52 + 23 * k, 303], k ? `10⁻${String(k).split('').map((i) => SUP[i]).join('')}` : '1')).join('')
      + row(255, eS, `S_{${K}}`, 's1', (p) => dot(p, 'p1', 4.5)) + row(277, eI, `I_{${N}}`, 's2', (p) => square(p, 'p2', 4.2)) + text([180, 334], `u와 S${sub(K)}의 가장 큰 차: ${sci(eS)}`) + text([180, 358], `u와 I${sub(N)}의 가장 큰 차: ${sci(eI)}`);
  },
};
