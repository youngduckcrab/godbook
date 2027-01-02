// θ-방법의 증폭 인자 γ_ν (J = 10, ν = 1..9)와, 가운데 점에만 1 이 있는 초깃값에서 m 걸음 뒤의 값. 값은 삼중대각 방정식을 풀어 얻고 증폭 인자로 확인한다.
import { view, line, path, dot, square, rect, triangle, math, text, claim, near } from '../lib/fig.mjs';
const sub = (s) => `<tspan class="sub" dy="3">${s}</tspan><tspan dy="-3">&#8203;</tspan>`;
const J = 10; const hh = Math.PI / J; const amp = (q, r, s) => (1 - 4 * r * (1 - q) * s) / (1 + 4 * r * q * s); const sn = (xi) => Math.sin(xi / 2) ** 2;
function steps(q, r, m) { let U = Array.from({ length: J + 1 }, (_, j) => (j === J / 2 ? 1 : 0)); for (let i = 0; i < m; i++) { const b = U.map((u, j) => (j && j < J ? u + r * (1 - q) * (U[j + 1] - 2 * u + U[j - 1]) : 0)); const c = []; const y = []; for (let j = 1; j < J; j++) { const d = 1 + 2 * r * q + (j > 1 ? r * q * c[j - 1] : 0); c[j] = (-r * q) / d; y[j] = (b[j] + (j > 1 ? r * q * y[j - 1] : 0)) / d; } const V = Array(J + 1).fill(0); for (let j = J - 1; j > 0; j--) V[j] = y[j] - (j < J - 1 ? c[j] * V[j + 1] : 0); U = V; } return U; }
const dec = (x, k = 3) => (Math.abs(x) < 0.5 * 10 ** -k ? '0' : Math.abs(x) >= 1e5 ? x.toExponential(1).replace(/e\+(\d+)/, (_, e) => ` × 10${[...e].map((i) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[i]).join('')}`) : x.toFixed(Math.abs(x) >= 100 ? 0 : k)).replace('-', '−');
export default {
  height: 430,
  controls: [{ name: 'q', label: '무게 θ', min: 0, max: 1, step: 0.05, value: 0.5 }, { name: 'r', label: '격자비 r', min: 0.1, max: 10, step: 0.1, value: 3 }, { name: 'm', label: '걸음 수 m', min: 0, max: 6, step: 1, value: 1 }],
  check() {
    for (const [nu, ...g] of [[1, 0.9021, 0.9067, 0.9108], [5, -1, 0, 0.3333], [9, -2.9021, -0.3223, 0.204]]) g.forEach((x, i) => claim(near(amp(i / 2, 1, sn(nu * hh)), x, 6e-5), `예시의 표 (ν = ${nu})`));
    for (let a = 0; a <= 20; a++) for (const r of [0.1, 0.5, 1, 1.5, 3, 10]) { const q = a / 20; const g = Array.from({ length: J - 1 }, (_, i) => amp(q, r, sn((i + 1) * hh)));
      for (const m of [1, 4]) { const U = steps(q, r, m); for (let j = 0; j <= J; j++) { let s = 0; g.forEach((x, i) => { s += (2 / J) * Math.sin(((i + 1) * Math.PI) / 2) * x ** m * Math.sin((i + 1) * hh * j); }); claim(near(s, U[j], 1e-9 * (1 + Math.max(...g.map(Math.abs)) ** m)), `사인 성분의 합 (θ = ${q}, r = ${r})`); } }
      claim((2 * r * (1 - 2 * q) * Math.cos(hh / 2) ** 2 <= 1 + 1e-9) === (Math.max(...g.map(Math.abs)) <= 1 + 1e-9), '(3)의 (ii)'); if (2 * r * (1 - q) <= 1) claim(steps(q, r, 1).every((u) => u >= -1e-12 && u <= 1 + 1e-12), '(2)의 (ii)');
      if (q > 0) { const s = Math.sqrt(1 + 4 * q * r); const p = (1 + 2 * q * r - s) / (2 * q * r); claim(near(steps(q, r, 1)[J / 2], ((1 - p ** J) / (s * (1 + p ** J)) - (1 - q)) / q, 1e-10), '(5)의 식'); } } claim(steps(0.5, 1.5, 1)[J / 2] < 0, 'r = 3/2 이면 음수');
  },
  draw({ q, r, m }) {
    const lo = -3.1; const v = view({ x: [0, Math.PI], y: [lo, 1.25], left: 34, width: 304, top: 8, ky: 37 }); const w = view({ x: [0, J], y: [-1.15, 1.15], left: 34, width: 304, top: 214, ky: 50 }); const P = v.P; const o = { 'text-anchor': 'start' }; const pi = Math.PI;
    const cut = []; for (let i = 0; i <= 200; i++) { const x = (pi * i) / 200; const g = amp(q, r, sn(x)); if (g < lo) { let a = (pi * (i - 1)) / 200; let b = x; for (let k = 0; k < 30; k++) { const c = (a + b) / 2; if (amp(q, r, sn(c)) < lo) b = c; else a = c; } cut.push([a, lo]); break; } cut.push([x, g]); }
    const pts = Array.from({ length: J - 1 }, (_, i) => [(i + 1) * hh, amp(q, r, sn((i + 1) * hh))]); const U = steps(q, r, m); const C = (y) => Math.max(-1.15, Math.min(1.15, y)); const out = (y) => Math.abs(y) > 1.15; const c2 = 2 * r * (1 - 2 * q) * Math.cos(hh / 2) ** 2; const c1 = 2 * r * (1 - q); const big = U.reduce((a, u) => Math.max(a, Math.abs(u)), 0);
    const down = ([x, y], c) => path([[x, y + 5], [x + 4.4, y - 3.2], [x - 4.4, y - 3.2]], `${c} dot`, true);
    return rect(v.X(0), v.Y(1), v.width, 2 * v.ky, 'f3 none') + line(P([0, 0]), P([pi, 0]), 'sm') + line(P([0, lo]), P([0, 1.25]), 'sm') + path(Array.from({ length: 81 }, (_, i) => (pi * i) / 80).map((x) => P([x, Math.exp(-r * x * x)])), 's2 dash') + path(cut.map(P), 's1') + pts.map(([x, g]) => (g < lo ? down(P([x, lo]), 'p1') : dot(P([x, g]), 'p1', 4))).join('')
      + [1, 0, -1, -2, -3].map((y) => text([v.X(0) - 8, v.Y(y) + 4], dec(y, 0), { 'text-anchor': 'end' })).join('') + [1, 3, 5, 7, 9].map((k) => text([v.X(k * hh), v.Y(lo) + 16], k)).join('') + math([v.X(pi) + 6, v.Y(lo) + 16], 'ν')
      + dot([40, 202], 'p1', 4) + math([50, 206], 'γ_ν', o) + line([84, 202], [104, 202], 's2 dash') + text([110, 206], '참해의 배율', o)
      + line(w.P([0, 0]), w.P([J, 0]), 'sm') + line(w.P([0, -1.15]), w.P([0, 1.15]), 'sm') + path(U.map((y, j) => w.P([j, C(y)])), 's1 thin') + U.map((y, j) => { const p = w.P([j, C(y)]); return out(y) ? (y > 0 ? triangle(p, 'p2', 5) : down(p, 'p2')) : (y < -1e-12 ? square(p, 'p2', 3.8) : dot(p, 'p1', 4)); }).join('')
      + [1, 0, -1].map((y) => text([w.X(0) - 8, w.Y(y) + 4], dec(y, 0), { 'text-anchor': 'end' })).join('') + [0, 5, 10].map((k) => text([w.X(k), w.Y(-1.15) + 15], k)).join('') + math([w.X(8), w.Y(-1.15) + 15], 'j') + text([w.X(J), w.Y(1.15) - 7], `${m}걸음 뒤의 값`, { 'text-anchor': 'end' })
      + text([180, 368], `가운데 값 ${dec(U[J / 2])},  가장 큰 절댓값 ${dec(big)}`) + text([180, 392], `2r(1 − θ) = ${dec(c1)} ${c1 <= 1 + 1e-9 ? '≤ 1: 값이 0과 1 사이에 남는다' : '> 1: 최댓값 쪽의 보장이 없다'}`) + text([180, 414], c2 <= 1 + 1e-9 ? `모든 |γ${sub('ν')}| ≤ 1: 제곱합은 늘지 않는다` : `|γ${sub('ν')}| > 1인 ν가 있다: 그 성분은 걸음마다 자란다`);
  },
};
