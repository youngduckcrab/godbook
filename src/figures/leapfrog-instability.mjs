// ℓ = c = 1, 처음 모양 f(x) = min{x, 1 − x}, 처음 속도 0 인 도약법(r ≤ 1 과 r > 1)을 달랑베르 식의 값과 견준다.
import { view, line, path, circle, text, clip, claim, near } from '../lib/fig.mjs';
const f = (x) => Math.min(x, 1 - x); const fo = (x) => { let y = ((x % 2) + 2) % 2; return y <= 1 ? f(y) : -f(2 - y); }; const ex = (x, t) => (fo(x + t) + fo(x - t)) / 2;
const run = (F, r, J) => { const N = F.length - 1; const d2 = (V, i) => V[i + 1] - 2 * V[i] + V[i - 1]; let a = F.slice(); if (J === 0) return a; let b = F.map((y, i) => (i && i < N ? y + (r * r * d2(F, i)) / 2 : 0)); for (let j = 1; j < J; j++) { const n = b.map((y, i) => (i && i < N ? 2 * y - a[i] + r * r * d2(b, i) : 0)); a = b; b = n; } return b; };
const mx = (V) => Math.max(...V.map(Math.abs)); const steps = (T, r, N) => Math.floor((T * N) / r + 1e-9); const tent = (N) => Array.from({ length: N + 1 }, (_, i) => f(i / N)); const aN = (r, N) => r * Math.cos(Math.PI / 2 / N); const chi = (a) => 2 * Math.log(a + Math.sqrt(a * a - 1));
const sup = (n) => String(n).replace(/./g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]); const big = (x) => { if (x < 1000) return +x.toPrecision(3) === 0 ? '0' : x.toFixed(x < 10 ? 4 : 1); const k = Math.floor(Math.log10(x)); return `${(x / 10 ** k).toFixed(1)} × 10${sup(k)}`; };
export default {
  height: 342,
  controls: [{ name: 'r', label: '쿠란트 수 r', min: 0.5, max: 1.3, step: 0.05, value: 1.1 }, { name: 'N', label: '칸의 수 N', min: 4, max: 60, step: 2, value: 20 }, { name: 'T', label: '시각 T', min: 0, max: 1.25, step: 0.05, value: 0.35 }],
  check() {
    for (const [N, a, b] of [[20, 0.2623, 1.3e9], [40, 0.2584, 5.2e20]]) { const g = (r) => mx(run(tent(N), r, steps(1.25, r, N))); claim(near(g(0.5), a, 6e-5) && near(g(1), 0.25, 1e-9) && near(g(1.25) / b, 1, 0.05), `예시의 표 (N = ${N})`); }
    for (const r of [1.05, 1.1, 1.2, 1.3]) for (const N of [4, 10, 20, 60]) { const a = aN(r, N); if (a <= 1) continue; const J = steps(1.25, r, N); claim(mx(run(tent(N), r, J)) >= (Math.cosh(J * chi(a)) / (2 * N * N)) * (1 - 1e-6), '(4)의 아래 한계'); const s = Array.from({ length: N + 1 }, (_, i) => (i % N ? Math.sin(((N - 1) * Math.PI * i) / N) : 0)); const U = run(s, r, 5); claim(U.every((y, i) => near(y, -Math.cosh(5 * chi(a)) * s[i], 1e-7 * Math.cosh(5 * chi(a)))), '(1)의 식'); }
    for (const N of [4, 20, 60]) for (const T of [0.3, 0.75, 1.25]) { const J = steps(T, 1, N); run(tent(N), 1, J).forEach((y, i) => claim(near(y, ex(i / N, J / N), 1e-9), 'r = 1 이면 정확하다')); for (const r of [0.5, 0.8, 0.95]) { const V = run(tent(N), r, steps(T, r, N)); claim(V.reduce((s, y) => s + y * y, 0) <= tent(N).reduce((s, y) => s + y * y, 0) + 1e-9, 'r ≤ 1 의 안정성'); } }
  },
  draw({ r, N, T }) {
    const J = steps(T, r, N); const tj = (J * r) / N; const U = run(tent(N), r, J); const v = view({ x: [0, 1], y: [-0.85, 0.85], left: 34, width: 306, top: 10, ky: 118 }); const P = v.P; const o = { 'text-anchor': 'start' }; const a = aN(r, N); const grow = a > 1; const m = mx(U); const out = U.some((y) => Math.abs(y) > 0.85);
    const pts = U.map((y, i) => P([i / N, Math.max(-50, Math.min(50, y))])); const one = Math.abs(r - 1) < 1e-9;
    return line(P([0, 0]), P([1, 0]), 'sm') + line(P([0, -0.85]), P([0, 0.85]), 'sm') + line(P([1, -0.85]), P([1, 0.85]), 'sm') + [-0.5, 0.5].map((y) => line(P([0, y]), P([1, y]), 'sm hair') + text([28, v.Y(y) + 4], y < 0 ? '−0.5' : '0.5', { 'text-anchor': 'end' })).join('') + text([28, v.Y(0) + 4], '0', { 'text-anchor': 'end' })
      + clip(30, 10, 314, v.height, path(Array.from({ length: 201 }, (_, i) => i / 200).map((x) => P([x, ex(x, tj)])), 's2 thick') + path(pts, 's1 thin') + pts.map((p) => circle(p, N > 24 ? 1.9 : 2.7, 'p1')).join(''))
      + line([40, 226], [62, 226], 's2 thick') + text([68, 230], '달랑베르 식의 값', o) + line([190, 226], [212, 226], 's1 thin') + circle([201, 226], 2.7, 'p1') + text([218, 230], '도약법의 값 (격자점)', o)
      + text([180, 256], `${J}걸음, 시각 t_J = ${tj.toFixed(3)}`.replace('t_J', 't<tspan class="sub" dy="3">J</tspan><tspan dy="-3">&#8203;</tspan>')) + text([180, 279], `격자에서 가장 큰 절댓값 ${big(m)}${out ? ' (그림 밖으로 나간다)' : ''}`)
      + text([180, 302], grow ? `r > 1이고 r cos(π/2N) = ${a.toFixed(3)} > 1` : one ? 'r = 1: 격자점에서 달랑베르 식의 값과 같다' : r > 1 ? `r > 1이지만 r cos(π/2N) = ${a.toFixed(3)} ≤ 1` : 'r < 1: 노름 ‖·‖ₕ가 처음 값의 노름을 넘지 않는다') + text([180, 325], grow ? `걸음 수가 늘면 가장 잔 떨림이 걸음마다 약 ${Math.exp(chi(a)).toFixed(2)}배로 커진다` : r > 1 && !one ? '이 성긴 격자에는 커지는 떨림이 없다' : 'N을 키워도 그렇다');
  },
};
