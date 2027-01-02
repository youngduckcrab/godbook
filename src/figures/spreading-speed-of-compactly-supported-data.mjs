// f(s) = s(1 − s), 처음 값 max(1 − ‖x‖, 0), 차원 n. 회전대칭인 해를 반지름 R 의 방정식으로 수치로 푼다(반응은 정확히, 확산은 크랭크–니컬슨, 번갈아). c* = 2.
import { view, line, path, rect, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const H = 0.2; const M = 560; const K = 0.05; const memo = new Map();
const solve = (n) => { // 시각 0, 1, …, 40 의 값
  if (memo.has(n)) return memo.get(n); let u = Array.from({ length: M + 1 }, (_, i) => Math.max(0, 1 - i * H)); const out = [u]; const E = Math.exp(K / 2); const re = (v) => { for (let i = 0; i <= M; i++) v[i] = (v[i] * E) / (1 + v[i] * (E - 1)); };
  const lo = []; const hi = []; for (let i = 0; i <= M; i++) { const a = Math.max(0, i - 0.5) ** n; const b = (i + 0.5) ** n; const vol = ((b - a) / n) * H * H; lo[i] = i ? (i - 0.5) ** (n - 1) / vol : 0; hi[i] = i < M ? (i + 0.5) ** (n - 1) / vol : 0; } const q = K / 2; const cp = []; const den = []; for (let i = 0; i <= M; i++) { den[i] = 1 + q * (lo[i] + hi[i]) - (i ? q * lo[i] * cp[i - 1] : 0); cp[i] = (q * hi[i]) / den[i]; }
  for (let s = 1; s <= 800; s++) { u = u.slice(); re(u); const g = []; for (let i = 0; i <= M; i++) { const r = u[i] + q * (lo[i] * ((u[i - 1] ?? 0) - u[i]) + hi[i] * ((u[i + 1] ?? 0) - u[i])); g[i] = (r + (i ? q * lo[i] * g[i - 1] : 0)) / den[i]; } for (let i = M - 1; i >= 0; i--) g[i] += cp[i] * g[i + 1]; u = g; re(u); if (s % 20 === 0) out.push(u); }
  memo.set(n, out); return out; };
const at = (u, x) => { const i = Math.min(M - 1, Math.floor(x / H)); const r = x / H - i; return u[i] * (1 - r) + u[i + 1] * r; }; const place = (u, v) => { let i = M; while (i > 0 && u[i] < v) i--; return i === M ? M * H : u[i] < v ? 0 : (i + (u[i] - v) / (u[i] - u[i + 1])) * H; };
const num = (x) => (x > 0.9995 ? '0.999…' : x < 0.001 ? '0.001보다 작다' : x.toFixed(3));
export default {
  height: 352,
  controls: [{ name: 't', label: '시각 t', min: 1, max: 40, step: 1, value: 20 }, { name: 'c', label: '견줄 빠르기 c', min: 0, max: 2.5, step: 0.1, value: 1.5 }, { name: 'n', label: '차원 n', min: 1, max: 3, step: 1, value: 1 }],
  check() {
    const u = solve(1); for (const [t, a, b] of [[10, 14.9, 21.4], [20, 33.8, 40.7], [40, 72.7, 79.8]]) claim(near(place(u[t], 0.5), a, 0.16) && near(place(u[t], 0.01), b, 0.16), `본문의 표 (t = ${t}): ${place(u[t], 0.5)} ${place(u[t], 0.01)}`);
    for (const n of [1, 2, 3]) { const w = solve(n); for (let t = 0; t <= 40; t += 1) { for (let i = 0; i < M; i++) { claim(w[t][i + 1] <= w[t][i] + 1e-9, '반지름을 따라 줄어든다'); claim(w[t][i] <= Math.exp(1 - i * H + 2 * t) * 1.02 + 1e-12, `진술 (5)의 어림 (n = ${n}, t = ${t})`); } } claim(at(w[40], 60) > 0.9 && at(w[40], 90) < 1e-3, `c = 1.5 와 2.25 (n = ${n})`); const v = (place(w[40], 0.5) - place(w[30], 0.5)) / 10; claim(v > 1.85 && v < 2, `빠르기 (n = ${n}): ${v}`); }
  },
  draw({ t, c, n }) {
    const v = view({ x: [0, 104], y: [0, 1], left: 30, width: 316, top: 56, ky: 170 }); const P = v.P; const all = solve(n); const u = all[t]; const o = { 'text-anchor': 'start' }; const X = c * t; const cv = (w) => { const p = []; for (let i = 0; i <= 520; i++) if (i % 2 === 0) p.push(P([i * H, w[i]])); return path(p, 'K'); }; let s = '';
    s += (Math.abs(c - 2) < 1e-9 ? '' : c < 2 ? rect(v.X(0), v.Y(1), v.k * X, v.height, 'f3 none') : rect(v.X(X), v.Y(1), v.k * (104 - X), v.height, 'f3 none')) + line(P([0, 1]), P([104, 1]), 'sm dash'); for (const k of [10, 20, 30, 40]) if (k !== t) s += cv(all[k]).replace('K', 'sm'); s += cv(all[0]).replace('K', 's0 thin');
    const b = []; for (let x = 2 * t + 1; x <= Math.min(104, 2 * t + 9); x += 0.25) b.push(P([x, Math.exp(1 - x + 2 * t)])); if (b.length > 1) s += path([P([2 * t + 1, 1]), ...b], 's2 thin');
    s += line(P([0, 0]), P([104, 0]), 'sm') + line(P([0, 0]), P([0, 1]), 'sm') + cv(u).replace('K', 's1 thick') + line(P([2 * t, 0]), P([2 * t, 1.06]), 's2 dash') + line(P([X, 0]), P([X, 1.06]), 's3') + dot(P([X, at(u, X)]), 'p3', 5);
    for (const x of [0, 20, 40, 60, 80, 100]) s += text([v.X(x), v.Y(0) + 16], String(x)); for (const y of [0, 1]) s += text([24, v.Y(y) + 4], String(y), { 'text-anchor': 'end' }); s += text([v.X(50), v.Y(0) + 32], '원점까지의 거리 ‖x‖'); const near2 = Math.abs(X - 2 * t) < 10; const sgn = X > 2 * t ? 1 : -1;
    s += Math.abs(X - 2 * t) < 1e-9 ? text([v.X(X), v.Y(1.06) - 5], 'ct = 2t') : text([v.X(2 * t) - (near2 ? sgn * 10 : 0), v.Y(1.06) - 5], '2t') + text([v.X(X) + (near2 ? sgn * 10 : 0), v.Y(1.06) - 5], 'ct');
    const w = num(at(u, X)); const eq = Math.abs(c - 2) < 1e-9; const is = w.includes('작') ? w : `≈ ${w}`;
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], `시각 ${t}의 해`, o) + line([128, 14], [148, 14], 'sm') + text([153, 18], 't = 10, 20, 30, 40', o) + line([262, 14], [282, 14], 's2 thin') + text([287, 18], '(5)의 어림', o) + text([180, 298], `‖x‖ = ${X.toFixed(1)}에서 u ${is}`.replace('≈ 0.999', '= 0.999')) + text([180, 322], eq ? 'c = 2 = c*: 정의가 아무 말도 하지 않는 경계' : c < 2 ? 'c < 2: ‖x‖ ≤ ct에서 가장 작은 값이며 1로 간다' : 'c > 2: ‖x‖ ≥ ct에서 가장 큰 값이며 0으로 간다') + text([180, 344], place(u, 0.5) ? `n = ${n},  u = ½인 거리 ÷ t ≈ ${(place(u, 0.5) / t).toFixed(2)}` : `n = ${n}: u가 아직 어디에서도 ½에 이르지 않았다`);
  },
};
