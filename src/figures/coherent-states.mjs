// 퍼텐셜 ½x² 의 가우스 상태. 진술 (5)에서 κ = 1, g = 0, q = q₀cos t, z = s cos t + (i/s) sin t: |u|² = (√π |z|)^{-1} exp(−(x−q)²/|z|²). s = 1 이 결맞은 상태이다.
import { view, line, path, dot, math, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const num = (x, d = 2) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
const Zn = (t, s) => Math.hypot(s * Math.cos(t), Math.sin(t) / s); const dens = (x, t, q0, s) => { const z = Zn(t, s); return Math.exp(-(((x - q0 * Math.cos(t)) / z) ** 2)) / (Math.sqrt(PI) * z); };
export default {
  height: 430,
  controls: [{ name: 'T', label: '시각 t ÷ π', min: 0, max: 2, step: 0.05, value: 0.25 }, { name: 'q', label: '출발한 자리 q₀', min: -4, max: 4, step: 0.5, value: 3 }, { name: 's', label: '처음 너비 s', min: 0.5, max: 2, step: 0.1, value: 1 }],
  check() {
    // 다른 길: 처음 상태를 에르미트 함수로 펼치고 준위마다 e^{−i(n+½)t} 를 곱해 더한다
    const M = 90; const herm = (x) => { const r = [PI ** -0.25 * Math.exp((-x * x) / 2)]; r.push(Math.SQRT2 * x * r[0]); for (let n = 1; n < M; n++) r.push(Math.sqrt(2 / (n + 1)) * x * r[n] - Math.sqrt(n / (n + 1)) * r[n - 1]); return r; };
    const c = (q0, s) => { const r = new Array(M + 1).fill(0); for (let x = -12; x <= 12; x += 0.05) { const f = (PI * s * s) ** -0.25 * Math.exp(-((x - q0) ** 2) / (2 * s * s)) * 0.05; herm(x).forEach((y, n) => { r[n] += f * y; }); } return r; };
    for (const [q0, s] of [[3, 1], [-4, 1], [3, 0.7], [2, 1.5], [0, 2], [1, 2]]) { const k = c(q0, s); for (const t of [0, 0.4, PI / 2, 2.3, 5]) for (const x of [-2, 0.3, 1.9]) { let a = 0; let b = 0; herm(x).forEach((y, n) => { a += k[n] * y * Math.cos((n + 0.5) * t); b += k[n] * y * Math.sin((n + 0.5) * t); }); claim(near(a * a + b * b, dens(x, t, q0, s), 1e-6), `준위의 합 (q₀ = ${q0}, s = ${s}, t = ${t})`); } }
    const k = c(5, 1).map((y) => y * y); claim(near(k[12], 0.113, 1e-3) && k.every((y) => y <= k[12] + 1e-12) && near(k.slice(9, 17).reduce((a, b) => a + b), 0.744, 1e-3) && near(k.reduce((a, y, n) => a + (n + 0.5) * y, 0), 13, 1e-6), 'q₀ = 5 의 준위의 분포');
    claim(near(Zn(0, 2) ** 2 / 2, 2) && near(Zn(PI / 2, 2) ** 2 / 2, 1 / 8) && near(Zn(PI, 2) ** 2 / 2, 2), '압착 상태의 분산');
  },
  draw({ T, q, s }) {
    const t = T * PI; const c = q * Math.cos(t); const z = Zn(t, s); const sd = z / Math.SQRT2; const one = Math.abs(s - 1) < 1e-9; const o = { 'text-anchor': 'start' };
    const v = view({ x: [-6.5, 6.5], y: [0, 1.2], left: 14, width: 318, top: 32, ky: 128 }); const w = view({ x: [-6.5, 6.5], y: [-2, 0], left: 14, width: 318, top: 212, ky: 74 }); const P = v.P; const Q = (x, T) => w.P([x, -T]);
    const pot = (x) => x * x / 2 / 18; const xs = Array.from({ length: 261 }, (_, i) => -6.5 + i / 20); // 퍼텐셜은 세로를 1/18 로 줄여 겹쳐 그린다
    const cur = xs.map((x) => P([x, dens(x, t, q, s)])); let g = '';
    g += path([P([-6.5, 0]), ...cur, P([6.5, 0])], 'f1 none', true) + line(P([-6.5, 0]), P([6.5, 0]), 'sm') + path(xs.filter((_, i) => i % 4 === 0).map((x) => P([x, pot(x)])), 's3') + path(cur, 's1 thick') + dot(P([c, pot(c)]), 'p2', 5);
    for (const x of [-4, -2, 0, 2, 4]) g += line(P([x, 0]), [v.X(x), v.Y(0) + 4], 'sm') + text([v.X(x), v.Y(0) + 17], num(x, 0));
    const ts = Array.from({ length: 81 }, (_, i) => i / 40); const edge = (e) => ts.map((r) => Q(q * Math.cos(r * PI) + (e * Zn(r * PI, s)) / Math.SQRT2, r));
    g += path([...edge(-1), ...edge(1).reverse()], 'f1 none', true) + path(edge(0), 's2') + path(edge(-1), 's1 thin') + path(edge(1), 's1 thin') + line(Q(0, 0), Q(0, 2), 'sm') + line(Q(-6.5, T), Q(6.5, T), 's0 dash') + dot(Q(c, T), 'p2', 4.5);
    for (const [r, l] of [[0, '0'], [1, 'π'], [2, '2π']]) g += line(Q(-6.5, r), [w.X(-6.5) + 5, Q(0, r)[1]], 'sm') + text([w.X(6.5) + 12, Q(0, r)[1] + 4], l);
    if (Math.abs(T) > 0.15 && Math.abs(T - 1) > 0.15 && Math.abs(T - 2) > 0.15) g += math([w.X(6.5) + 12, Q(0, T)[1] + 4], 't');
    return g + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '|u(x, t)|²', o) + dot([130, 14], 'p2', 5) + text([139, 18], '고전역학의 구슬 q(t)', o) + line([272, 14], [292, 14], 's3') + text([297, 18], '½x²', o) + math([344, v.Y(0) + 5], 'x')
      + text([180, 388], `q(t) = ${num(c)},  분산 = ${num(sd * sd, 3)}`) + text([180, 414], one ? '결맞은 상태: 너비가 변하지 않는다' : `s ≠ 1: 분산이 ${num(Math.min(s * s, 1 / (s * s)) / 2, 3)}부터 ${num(Math.max(s * s, 1 / (s * s)) / 2, 3)}까지를 오간다`);
  },
};
