// 반사율 |ϱ_n^{(j)}|, j = 0, 1, 2. (2)와 (6)의 식은 x = kR 과 n 만으로 정해진다. 위: n 을 고정하고 kR 에 대하여. 아래: kR 을 고정하고 n 에 대하여. 세로는 로그 눈금.
import { view, line, path, circle, square, triangle, text, clip, claim, near } from '../lib/fig.mjs';
// h_n = b_n + i y_n 을 점화식으로 올린다. |ϱ| 에는 z_n = n − x h_{n+1}/h_n 만 든다
const zed = (x, N) => { let p = [Math.sin(x) / x, -Math.cos(x) / x]; let q = [Math.sin(x) / (x * x) - Math.cos(x) / x, -Math.cos(x) / (x * x) - Math.sin(x) / x]; const z = []; for (let n = 0; n <= N; n++) { const m = p[0] ** 2 + p[1] ** 2; z.push([n - (x * (q[0] * p[0] + q[1] * p[1])) / m, 1 / (x * m)]); const r = [0, 1].map((i) => ((2 * n + 3) / x) * q[i] - p[i]); p = q; q = r; } return z; }; // Im z_n = 1/(x|h_n|²)
const gam = (x, n, j) => { if (j === 0) return [0, x]; if (j === 1) return [-1, x]; const c = (n * (n + 1)) / (2 * (1 + x * x)); return [-1 - c, x - c * x]; };
const refl = (z, x, n, j) => { if (n < j) return 0; const g = gam(x, n, j); return Math.hypot(z[0] - g[0], z[1] - g[1]) / Math.hypot(z[0] - g[0], -z[1] - g[1]); }; // ϱ_0^{(1)} = ϱ_0^{(2)} = ϱ_1^{(2)} = 0
const SUP = (k) => String(k).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const num = (x) => { if (x === 0) return '0'; if (x >= 0.001) return x.toFixed(x < 0.1 ? 4 : 3); const k = Math.floor(Math.log10(x)); return `${(x / 10 ** k).toFixed(1)} × 10${SUP(k)}`; };
const LO = -7; const HI = 1; const XM = 40; const NM = 30; const lg = (r) => Math.max(LO - 1, Math.log10(r));
export default {
  height: 502,
  controls: [{ name: 'x', label: '경계까지의 거리 kR', min: 2, max: 40, step: 0.5, value: 10 }, { name: 'n', label: '차수 n', min: 0, max: 20, step: 1, value: 3 }],
  check() {
    for (const [x, j, v] of [[10, 0, [0.0499, 0.0509, 0.0632, 0.149, 0.584]], [10, 1, [0, 0.005, 0.0315, 0.131, 0.565]], [10, 2, [0, 0, 8e-4, 0.0157, 0.316]], [40, 0, [0.0125, 0.0125, 0.0127, 0.0144, 0.0221]], [40, 1, [0, 3.1e-4, 0.0019, 0.0066, 0.0178]], [40, 2, [0, 0, 2.9e-6, 4.2e-5, 3.1e-4]]]) [0, 1, 3, 6, 10].forEach((n, i) => { const r = refl(zed(x, n)[n], x, n, j); claim(v[i] === 0 ? r === 0 : near(r / v[i], 1, 0.02), `예시의 표 (kR = ${x}, n = ${n}, ${j}차)`); });
    // 다른 길: h_n 의 유한합의 식과 그 도함수로 ϱ 를 구해, h + ϱh̄ 가 R∂_r u = γu 를 만족하는 ϱ 의 크기와 견준다
    for (const x of [2, 7.5, 10, 23, 40]) { const Z = zed(x, 30); for (const n of [0, 1, 2, 3, 8, 14, 20, 30]) { let t = [1, 0]; let h = [1, 0]; let d = [-1, x]; for (let m = 1; m <= n; m++) { const c = ((n + m) * (n - m + 1)) / (2 * x * m); t = [-t[1] * c, t[0] * c]; h = [h[0] + t[0], h[1] + t[1]]; d = [d[0] - (m + 1) * t[0] - x * t[1], d[1] - (m + 1) * t[1] + x * t[0]]; }
      for (const j of [0, 1, 2]) { const g = gam(x, n, j); const u = [d[0] - g[0] * h[0] + g[1] * h[1], d[1] - g[0] * h[1] - g[1] * h[0]]; const w = [d[0] - g[0] * h[0] - g[1] * h[1], -d[1] + g[0] * h[1] - g[1] * h[0]]; const r = Math.hypot(...u) / Math.hypot(...w); claim(near(r, refl(Z[n], x, n, j), 1e-9 * Math.max(1, r)), `경계 조건을 바로 넣은 값 (kR = ${x}, n = ${n}, ${j}차)`); }
      const nu = n * (n + 1); const [r0, r1, r2] = [0, 1, 2].map((j) => refl(Z[n], x, n, j)); claim(r0 < 1 + 1e-12 && r1 < 1 + 1e-12 && r0 <= (1 + (Math.SQRT2 * nu) / x) / x && r1 <= (Math.SQRT2 * nu) / (x * x), '(2)의 (i), (iii)'); claim(near(r2, 1, 1e-10) || r2 > 1 === nu > 2 * (1 + x * x), '(6)의 (iii)'); } }
    for (const n of [0, 2, 3]) { const x = 400; const nu = n * (n + 1); const z = zed(x, n)[n]; claim(near(2 * x * refl(z, x, n, 0), 1, 1e-2) && near(4 * x * x * refl(z, x, n, 1), nu, 1e-2 * nu + 1e-9) && near(16 * x ** 4 * refl(z, x, n, 2), nu * Math.abs(nu - 2), 2e-2 * nu * nu + 1e-9), '(3)과 (6)의 (ii)의 극한'); }
  },
  draw({ x, n }) {
    const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' }; const cl = ['s1 thick', 's2 thick dash', 's3 thick']; const mk = [(p, r = 3.6) => circle(p, r + 0.8, 's1'), (p, r = 3.6) => square(p, 'p2', r - 0.6), (p, r = 3.6) => triangle(p, 'p3', r + 1.2)]; let s = '';
    const frame = (v, X) => { for (let y = LO; y <= HI; y++) s += line(v.P([0, y]), v.P([X, y]), y === 0 ? 's0 thin' : 'sm hair') + (y % 2 === 0 ? text([v.X(0) - 6, v.Y(y) + 4], y ? `10${SUP(y)}` : '1', e) : ''); s += line(v.P([0, LO]), v.P([0, HI]), 'sm'); };
    const v = view({ x: [0, XM], y: [LO, HI], left: 42, width: 304, top: 48, ky: 20 }); frame(v, XM); let g = '';
    for (const j of [0, 1, 2]) if (n >= j) { const p = []; for (let a = 0.5; a <= XM; a += 0.25) p.push(v.P([a, lg(refl(zed(a, n)[n], a, n, j))])); g += path(p, cl[j]); } s += clip(42, 46, 306, 164, g) + line(v.P([x, LO]), v.P([x, HI]), 's0 thin'); const Z = zed(x, NM); const R = [0, 1, 2].map((j) => refl(Z[n], x, n, j)); R.forEach((r, j) => { if (r > 10 ** LO) s += mk[j](v.P([x, lg(r)]), 4.6); });
    for (const a of [0, 10, 20, 30]) s += text([v.X(a), v.Y(LO) + 16], String(a)); s += text([v.X(XM), v.Y(LO) + 16], 'kR', e) + text([v.X(0), 41], `n = ${n}일 때 kR에 따라`, o);
    const w = view({ x: [0, NM], y: [LO, HI], left: 42, width: 304, top: 260, ky: 20 }); frame(w, NM); const left = x > 24 || (x > 5 && n > x && n < x + 5); if (x <= NM) s += line(w.P([x, LO]), w.P([x, HI]), 'sm dash') + text([w.X(x) + (left ? -4 : 4), w.Y(LO) - 5], 'n = kR', left ? e : o);
    s += line(w.P([n, LO]), w.P([n, HI]), 's0 thin'); g = ''; for (const j of [0, 1, 2]) for (let m = j; m <= NM; m++) { const r = lg(refl(Z[m], x, m, j)); if (r >= LO) g += mk[j](w.P([m, r]), m === n ? 5 : 3); } s += g;
    for (const a of [0, 10, 20]) s += text([w.X(a), w.Y(LO) + 16], String(a)); s += text([w.X(NM), w.Y(LO) + 16], '차수 n', e) + text([w.X(0), 253], `kR = ${x}일 때 차수 n에 따라`, o);
    return s + mk[0]([22, 10]) + text([30, 14], '0차', o) + mk[1]([78, 10]) + text([86, 14], '1차', o) + mk[2]([134, 10]) + text([142, 14], '2차', o) + text([346, 14], '세로: 반사율 (로그 눈금)', e)
      + text([180, 464], `n = ${n}, kR = ${x}의 반사율`) + text([180, 487], `0차 ${num(R[0])},  1차 ${num(R[1])},  2차 ${num(R[2])}`);
  },
};
