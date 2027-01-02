// a = 1 인 고른 공. 방향의 사잇각 φ(0°–180°)에 대하여 위: 정확한 |A| 와 |A_B|, 아래: |A − A_B|. 모두 앞쪽의 A_B = k²m₀a³/3 으로 나눈다. 이때 (1)의 한계는 θ/(1 − θ), θ = (ka)²m₀/2 이다.
import { view, line, path, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const AB = 'A<tspan class="sub" dy="3">B</tspan><tspan dy="-3">&#8203;</tspan>'; const NN = (t) => Math.ceil(t * 1.5) + 10;
// b₀, …, b_N: 위에서 내려오는 점화식으로 얻고 b₀ 또는 b₁ 의 식으로 크기를 맞춘다
const bes = (x, N) => { const M = N + 20 + Math.ceil(x); const b = Array(M + 2).fill(0); b[M] = 1e-200; for (let n = M; n > 0; n--) { b[n - 1] = ((2 * n + 1) / x) * b[n] - b[n + 1]; if (Math.abs(b[n - 1]) > 1e200) for (let j = n - 1; j <= M; j++) b[j] *= 1e-300; } const b0 = Math.sin(x) / x; const b1 = b0 / x - Math.cos(x) / x; const c = Math.abs(b0) > Math.abs(b1) ? b0 / b[0] : b1 / b[1]; return b.slice(0, N + 2).map((v) => v * c); };
const neu = (x, N) => { const y = [-Math.cos(x) / x]; y.push(y[0] / x - Math.sin(x) / x); for (let n = 1; n <= N; n++) y.push(((2 * n + 1) / x) * y[n] - y[n - 1]); return y; };
const der = (b, x, n) => (n / x) * b[n] - b[n + 1];
/** 투과하는 공의 D_n 과 c_n = −Re D_n / D_n. 밀도는 같고 안의 파수는 k√(1 + m). */
const coef = (t, m, N = NN(t)) => { const g = Math.sqrt(1 + m); const y = t * g; const bt = bes(t, N); const by = bes(y, N); const yt = neu(t, N); const c = []; const D = []; for (let n = 0; n <= N; n++) { const p = g * der(by, y, n); const q = by[n]; const a = p * bt[n] - q * der(bt, t, n); const b = p * yt[n] - q * der(yt, t, n); const w = a * a + b * b; D.push([a, b]); c.push([(-a * a) / w, (a * b) / w]); } return { c, D, bt, by }; };
const amp = (c, k, s) => { let p = 1; let q = s; let re = 0; let im = 0; c.forEach(([a, b], n) => { re += (2 * n + 1) * a * p; im += (2 * n + 1) * b * p; const r = ((2 * n + 3) * s * q - (n + 1) * p) / (n + 2); p = q; q = r; }); return [im / k, -re / k]; };
const born = (k, m, s) => { const t = k * Math.sqrt(Math.max(0, 2 - 2 * s)); return k * k * m * (t < 0.02 ? 1 / 3 - (t * t) / 30 : (Math.sin(t) - t * Math.cos(t)) / t ** 3); };
const S81 = Array.from({ length: 81 }, (_, i) => -1 + i / 40);
const num = (x) => x < 0.001 ? `${(x / 10 ** Math.floor(Math.log10(x))).toFixed(1)} × 10⁻${String(-Math.floor(Math.log10(x))).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}` : x < 0.1 ? x.toFixed(4) : x < 10 ? x.toFixed(3) : x.toFixed(1);
export default {
  height: 456,
  controls: [{ name: 'k', label: '공의 크기와 파장의 비 ka', min: 0.4, max: 6, step: 0.1, value: 2 }, { name: 'm', label: '공 안의 대비 m₀', min: 0.02, max: 1, step: 0.02, value: 0.3 }],
  check() {
    for (const [k, m, A, e, b] of [[1, 0.1, 0.0341, 0.0011, 0.00175], [1, 0.01, 0.00334, 1.07e-5, 1.68e-5], [3, 0.1, 0.306, 0.0336, 0.245], [3, 0.01, 0.0301, 3.36e-4, 1.41e-3]]) { const { c } = coef(k, m); const th = (k * k * m) / 2; const z = S81.map((s) => amp(c, k, s)); claim(near(Math.max(...z.map((a) => Math.hypot(...a))) / A, 1, 5e-3) && near(Math.max(...z.map((a, i) => Math.hypot(a[0] - born(k, m, S81[i]), a[1]))) / e, 1, 5e-3) && near((2 * th * th) / (3 * (1 - th)) / b, 1, 5e-3), `예시의 표 (k = ${k}, m = ${m})`); }
    const { c: c1 } = coef(1, 0.1); claim(near(4 * PI * c1.reduce((s, [a, b], n) => s + (2 * n + 1) * (a * a + b * b), 0), 0.00997, 5e-6), '산란 단면적');
    for (const k of [0.4, 1.7, 3, 6]) for (const m of [0.02, 0.3, 1]) {
      const { c, D } = coef(k, m); const g = Math.sqrt(1 + m); const M = 200; const wt = (i) => (i === 0 || i === M ? 1 : i % 2 ? 4 : 2) / (3 * M); const nodes = Array.from({ length: M + 1 }, (_, i) => i / M); const N = Math.ceil(k) + 2; const P = nodes.map((r) => (r ? [bes(k * r, N), bes(k * g * r, N)] : null));
      // 다른 길: 진폭의 적분 (k²/4π)∫e^{−ik⟨x̂, y⟩} m u 를 차수마다 반지름으로 적분한다. 안의 파동의 계수는 −i/(k²D_n) 이므로 값은 −(i/k)c_n 이어야 한다
      for (let n = 0; n <= N; n++) { let I = 0; nodes.forEach((r, i) => { if (r) I += wt(i) * r * r * P[i][0][n] * P[i][1][n]; }); const [a, b] = D[n]; const w = (m * I) / (a * a + b * b); claim(near(-b * w, c[n][1] / k, 1e-7) && near(-a * w, -c[n][0] / k, 1e-7), `반지름의 적분 (k = ${k}, m = ${m}, n = ${n})`); }
      for (const s of [-1, -0.2, 0.7, 1]) { const q = k * Math.sqrt(2 - 2 * s); let I = 0; nodes.forEach((r, i) => { I += wt(i) * r * r * (q * r < 1e-9 ? 1 : Math.sin(q * r) / (q * r)); }); claim(near(k * k * m * I, born(k, m, s), 1e-7), '보른 진폭의 적분'); }
      const th = (k * k * m) / 2; const long = coef(k, m, NN(k) + 8).c; for (const s of S81) { const z = amp(c, k, s); const l = amp(long, k, s); claim(Math.hypot(z[0] - l[0], z[1] - l[1]) < 1e-9 * (k * k * m), '급수를 자른 오차'); if (th < 1) claim(Math.hypot(z[0] - born(k, m, s), z[1]) <= (2 * th * th) / (3 * (1 - th)), '(1)의 한계'); }
      claim(near(amp(c, k, 1)[1] / ((1 / k) * c.reduce((s, [a, b], n) => s + (2 * n + 1) * (a * a + b * b), 0)), 1, 1e-8), '광학 정리');
    }
  },
  draw({ k, m }) {
    const { c } = coef(k, m); const f = (k * k * m) / 3; const th = (k * k * m) / 2; const A = []; const B = []; const E = []; for (let i = 0; i <= 180; i++) { const s = Math.cos((i * PI) / 180); const z = amp(c, k, s); const b = born(k, m, s); A.push([i, Math.hypot(...z) / f]); B.push([i, Math.abs(b) / f]); E.push([i, Math.hypot(z[0] - b, z[1]) / f]); }
    const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' }; let s = '';
    const axes = (v) => { for (const y of [0, 0.5, 1]) s += line(v.P([0, y]), v.P([180, y]), y ? 'sm hair' : 'sm') + text([v.X(0) - 6, v.Y(y) + 4], String(y), e); s += line(v.P([0, 0]), v.P([0, 1.28]), 'sm'); for (const x of [45, 90, 135]) s += line(v.P([x, 0]), [v.X(x), v.Y(0) + 4], 'sm') + text([v.X(x), v.Y(0) + 17], `${x}°`); s += text([v.X(0) - 4, v.Y(0) + 17], '0° 앞쪽', o) + text([v.X(180) + 6, v.Y(0) + 17], '뒤쪽 180°', e); };
    const v = view({ x: [0, 180], y: [0, 1.28], left: 34, width: 312, top: 32, ky: 112 }); axes(v); s += path(A.map(v.P), 's1 thick') + path(B.map(v.P), 's2 dash thick');
    const w = view({ x: [0, 180], y: [0, 1.28], left: 34, width: 312, top: 232, ky: 112 }); axes(w); s += path(E.map(w.P), 's3 thick'); const bd = th < 1 ? th / (1 - th) : Infinity; if (bd <= 1.28) s += line(w.P([0, bd]), w.P([180, bd]), 's0 thin dash');
    const top = (a) => Math.max(...a.map((p) => p[1])) * f;
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '정확한 |A|', o) + line([140, 14], [160, 14], 's2 dash thick') + text([165, 18], `보른 근사 |${AB}|`, o) + line([14, 218], [34, 218], 's3 thick') + text([346, 18], `앞쪽의 ${AB} = 1`, e) + text([39, 222], `오차 |A − ${AB}|`, o) + (bd <= 1.28 ? line([140, 218], [160, 218], 's0 thin dash') + text([165, 222], '(1)의 한계', o) : text([140, 222], th < 1 ? '(1)의 한계는 그림 위쪽 밖에 있다' : 'θ ≥ 1: (1)은 한계를 주지 않는다', o))
      + text([180, 418], `θ = k²a²m₀/2 ≈ ${num(th)}, |A|의 최댓값 ≈ ${num(top(A))}a`) + text([180, 441], `오차의 최댓값 ≈ ${num(top(E))}a${th < 1 ? `, (1)의 한계 ≈ ${num((2 * th * th) / (3 * (1 - th)))}a` : ''}`);
  },
};
