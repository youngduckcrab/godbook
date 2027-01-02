// a = 1 인 단단한 공. 위: 방향마다 중심에서의 거리가 |A| 인 곡선(가장 큰 값으로 나눔). 아래: 산란 단면적을 2πa² 으로 나눈 값. 급수는 n ≤ N(k) 까지 더한다.
import { view, line, path, circle, dot, arrow, text, math, clip, claim, near } from '../lib/fig.mjs';
const PI = Math.PI;
// hₙ 을 점화식으로 올린다. 실수부 bₙ 의 반올림 오차는 |hₙ| 에 견주어 작으므로 비 bₙ/hₙ, bₙ′/hₙ′ 에는 나타나지 않는다
const ratios = (t, N) => { const h = [[Math.sin(t) / t, -Math.cos(t) / t]]; h.push([Math.sin(t) / (t * t) - Math.cos(t) / t, -Math.cos(t) / (t * t) - Math.sin(t) / t]); for (let n = 1; n <= N; n++) h.push([0, 1].map((i) => ((2 * n + 1) / t) * h[n][i] - h[n - 1][i])); const q = ([a, b]) => { const m = a * a + b * b; return [(a * a) / m, (-a * b) / m]; }; const soft = []; const hard = []; for (let n = 0; n <= N; n++) { soft.push(q(h[n])); hard.push(q([0, 1].map((i) => (n / t) * h[n][i] - h[n + 1][i]))); } return { soft, hard }; };
const NN = (t) => Math.ceil(t) + 10;
const amp = (c, k, s) => { let p = 1; let q = s; let re = 0; let im = 0; c.forEach(([a, b], n) => { re += (2 * n + 1) * a * p; im += (2 * n + 1) * b * p; const r = ((2 * n + 3) * s * q - (n + 1) * p) / (n + 2); p = q; q = r; }); return [-im / k, re / k]; };
const sig = (c, k) => ((4 * PI) / (k * k)) * c.reduce((s, [a, b], n) => s + (2 * n + 1) * (a * a + b * b), 0);
const num = (x) => (x < 0.01 ? (() => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(2)} × 10⁻${String(-e).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`; })() : x.toFixed(3)); let cache;
export default {
  height: 452,
  controls: [{ name: 'k', label: '공의 크기와 파장의 비 ka', min: 0.1, max: 12, step: 0.1, value: 2 }],
  check() {
    for (const [k, a, b] of [[1, 0.161, 1.691], [2, 0.391, 1.5], [5, 0.652, 1.301], [10, 0.785, 1.199]]) { const r = ratios(k, NN(k)); claim(near(sig(r.hard, k) / (2 * PI), a, 5e-4) && near(sig(r.soft, k) / (2 * PI), b, 5e-4), `표의 산란 단면적 (k = ${k})`); }
    for (const k of [0.1, 0.7, 2, 6.3, 12]) { const { hard } = ratios(k, NN(k)); const long = ratios(k, NN(k) + 8).hard; const S = sig(hard, k); let I = 0; const M = 1200; for (let i = 0; i <= M; i++) { const s = -1 + (2 * i) / M; const [x, y] = amp(hard, k, s); const z = amp(long, k, s); claim(Math.hypot(x - z[0], y - z[1]) < 1e-8 * Math.sqrt(S), `급수를 자른 오차 (k = ${k})`); I += (x * x + y * y) * (i === 0 || i === M ? 1 : i % 2 ? 4 : 2); }
      claim(near(((2 * PI * 2) / (3 * M)) * I / S, 1, 1e-5) && near(((4 * PI) / k) * amp(hard, k, 1)[1] / S, 1, 1e-8), `|A|² 의 적분과 에너지 (k = ${k})`); } // 에너지가 사라지지 않으면 Σ = (4π/k) Im A(d)
    const A = (s) => Math.hypot(...amp(ratios(0.1, 12).hard, 0.1, s)); claim(near(A(2 / 3), 1.1e-5, 5e-7) && near(A(-1), 8.3e-3, 5e-5), 'k = 0.1 의 두 방향');
  },
  draw({ k }) {
    const { hard } = ratios(k, NN(k)); const val = Array.from({ length: 181 }, (_, i) => { const t = (i * PI) / 180; return [t, Math.hypot(...amp(hard, k, Math.cos(t)))]; }); const mx = Math.max(...val.map((p) => p[1])); const cx = 190; const cy = 138; const R = 104; const o = { 'text-anchor': 'start' };
    const curve = (f) => { const h = val.map(([t, a]) => { const r = (f(t, a) / mx) * R; return [r * Math.cos(t), r * Math.sin(t)]; }); return [...h.map(([x, y]) => [cx + x, cy - y]), ...h.reverse().map(([x, y]) => [cx + x, cy + y])]; };
    let s = circle([cx, cy], R, 'sm dash') + circle([cx, cy], R / 2, 'sm dash') + line([cx - R - 6, cy], [cx + R + 6, cy], 'sm') + path(curve((t, a) => a), 'f1 s1 thick', true); const low = k <= 1;
    if (low) s += clip(0, 24, 360, 232, path(curve((t) => k * k * Math.abs(Math.cos(t) / 2 - 1 / 3)), 's2 dash', true)); s += dot([cx, cy], 'p0', 4);
    for (const y of [-26, 0, 26]) s += line([12, cy + y], [48, cy + y], 's3') + arrow([50, cy + y], [1, 0], 's3 p3', 5); s += math([30, cy - 36], 'd') + text([cx + R + 10, cy - 6], '앞쪽', o) + text([cx - R - 6, cy - 8], '뒤쪽', { 'text-anchor': 'end' });
    cache ??= (() => { const a = []; for (let t = 0.05; t <= 12.001; t += 0.05) { const r = ratios(t, NN(t)); a.push([t, sig(r.hard, t) / (2 * PI), sig(r.soft, t) / (2 * PI)]); } return a; })();
    const w = view({ x: [0, 12], y: [0, 2], left: 34, width: 306, top: 282, ky: 48 }); const S = sig(hard, k); s += line(w.P([0, 0]), w.P([12, 0]), 'sm') + line(w.P([0, 0]), w.P([0, 2]), 'sm') + line(w.P([0, 1]), w.P([12, 1]), 'sm dash') + path([w.P([0, 0]), ...cache.map((c) => w.P([c[0], c[1]]))], 's1 thick') + path([w.P([0, 2]), ...cache.map((c) => w.P([c[0], c[2]]))], 's2 dash') + line(w.P([k, 0]), w.P([k, S / (2 * PI)]), 's0 thin') + dot(w.P([k, S / (2 * PI)]), 'p1', 5);
    for (const y of [0, 1, 2]) s += text([28, w.Y(y) + 4], String(y), { 'text-anchor': 'end' }); for (const x of [0, 3, 6, 9]) s += text([w.X(x), w.Y(0) + 16], String(x)); s += text([w.X(12) - 4, w.Y(0) + 16], 'ka');
    const F = val[0][1]; const B = val[180][1];
    return s + line([14, 12], [34, 12], 's1 thick') + text([39, 16], '방향에 따른 |A|', o) + (low ? line([170, 12], [190, 12], 's2 dash') + text([195, 16], '주된 항 k²a³|s/2 − 1/3|', o) : '') + line([14, 264], [34, 264], 's1 thick') + text([39, 268], 'Σ/(2πa²), 단단한 공', o) + line([196, 264], [216, 264], 's2 dash') + text([221, 268], '부드러운 공', o)
      + text([180, 418], `세기 |A|²/a²: 앞쪽 ${num(F * F)}, 뒤쪽 ${num(B * B)}`) + text([180, 441], F > B ? `앞쪽이 뒤쪽의 약 ${(F * F) / (B * B) < 10 ? ((F * F) / (B * B)).toFixed(1) : ((F * F) / (B * B)).toFixed(0)}배 세다` : `뒤쪽이 앞쪽의 약 ${(B * B) / (F * F) < 10 ? ((B * B) / (F * F)).toFixed(1) : ((B * B) / (F * F)).toFixed(0)}배 세다`);
  },
};
