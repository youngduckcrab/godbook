// [0, 1] 에 파장이 q 개 들어가고(k = 2πq) 한 파장에 칸이 p 개이다. N = pq, t = kh = 2π/p. 위: 끝의 두 파장에서 cos(kx) 와 Re u_h. 아래: q 에 대한 상대 오차 𝖾 와, 𝖻 가 들어 있는 띠 [t/5, t/4].
import { view, line, path, rect, circle, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const PI = Math.PI;
const cis = (p) => [Math.cos(p), Math.sin(p)]; const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; const div = (a, b) => { const n = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; };
const fem = (t, N) => { const th = Math.acos((1 - t * t / 3) / (1 + t * t / 6)); const g = Math.sqrt(1 - t * t / 12); const r = (g - 1) / (g + 1); const z = cis(2 * N * th).map((x) => r * x); const d = [1 + z[0], z[1]]; return { th, U: Array.from({ length: N + 1 }, (_, j) => { const a = cis(j * th); const b = mul(z, [a[0], -a[1]]); return div([a[0] + b[0], a[1] + b[1]], d); }) }; };
// 𝖾: 칸마다 |u′ − u_h′|², |u − u_h|² 을 정확히 적분한다 (h = 1 로 재고 k = t)
const relErr = (t, N) => { const { U } = fem(t, N); const E = div([Math.cos(t) - 1, Math.sin(t)], [0, t]); const c = div(cis(t), [0, t]); const m = div(E, [0, t]); const Q = [c[0] - m[0], c[1] - m[1]]; const P = [E[0] - Q[0], E[1] - Q[1]]; const re = (a, b) => a[0] * b[0] + a[1] * b[1]; let s = 0; for (let j = 0; j < N; j++) { const a = U[j]; const b = U[j + 1]; const D = [b[0] - a[0], b[1] - a[1]]; const w = cis(j * t); const x = cis((j + 1) * t); s += t * t - 2 * re(D, [x[0] - w[0], x[1] - w[1]]) + re(D, D); s += t * t * (1 - 2 * (re(mul(P, w), a) + re(mul(Q, w), b)) + (re(a, a) + re(b, b) + re(a, b)) / 3); } return Math.sqrt(s / (2 * t * t * N)); };
export default {
  height: 448,
  controls: [{ name: 'q', label: '파장의 개수 k/(2π)', min: 1, max: 25, step: 1, value: 10 }, { name: 'p', label: '한 파장의 칸 수 2π/(kh)', min: 7, max: 40, step: 1, value: 12 }],
  check() {
    for (const [k, N, e] of [[10, 20, 0.116], [20, 40, 0.152], [40, 80, 0.254], [80, 160, 0.462], [160, 320, 0.867]]) claim(near(relErr(k / N, N), e, 6e-4), `표의 상대 오차 (k = ${k})`);
    claim(near(Math.hypot(fem(0.5, 320).U[320][0] - Math.cos(160), fem(0.5, 320).U[320][1] - Math.sin(160)), 1.44, 5e-3), 'k = 160 의 끝점');
    // 유한요소의 연립방정식을 소거법으로 풀어 (1)의 식과 견준다
    for (const p of [7, 12, 40]) for (const q of [1, 10, 25]) { const N = p * q; const t = (2 * PI) / p; const d = 2 - (2 * t * t) / 3; const o = -1 - (t * t) / 6; const B = [[0, 0]]; let c = [0, 0]; let y = [1, 0]; const cs = [[0, 0]]; const ys = [[1, 0]]; for (let j = 1; j <= N; j++) { const dj = j < N ? [d, 0] : [1 - (t * t) / 3, -t]; const den = [dj[0] - o * c[0], dj[1] - o * c[1]]; y = div([-o * y[0], -o * y[1]], den); c = div([o, 0], den); cs.push(c); ys.push(y); } let u = ys[N]; const U = fem(t, N).U; claim(Math.hypot(u[0] - U[N][0], u[1] - U[N][1]) < 1e-8, '끝점'); for (let j = N - 1; j > 0; j--) { const m = mul(cs[j], u); u = [ys[j][0] - m[0], ys[j][1] - m[1]]; claim(Math.hypot(u[0] - U[j][0], u[1] - U[j][1]) < 1e-8, `연립방정식의 해 (p = ${p}, q = ${q})`); }
      const e = relErr(t, N); const k = 2 * PI * q; claim(t <= 1 && e <= t / 4 + (t * t) / 11 + (k * t * t) / 24 && e >= t / 5, `(4)의 (ii) (p = ${p}, q = ${q})`); }
  },
  draw({ q, p }) {
    const N = p * q; const t = (2 * PI) / p; const k = 2 * PI * q; const { U, th } = fem(t, N); const len = Math.min(2, q); const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' };
    const v = view({ x: [q - len, q], y: [-1.3, 1.3], left: 34, width: 306, top: 32, ky: 52 }); let s = line(v.P([q - len, 0]), v.P([q, 0]), 'sm') + line(v.P([q, -1.3]), v.P([q, 1.3]), 'sm') + path(Array.from({ length: 161 }, (_, i) => q - len + (len * i) / 160).map((x) => v.P([x, Math.cos(2 * PI * x)])), 's2 dash'); const pts = []; for (let j = N - len * p; j <= N; j++) pts.push(v.P([j / p, U[j][0]])); s += path(pts, 's1 thick') + pts.map((a) => circle(a, p > 16 ? 1.8 : 3, 'p1 none')).join('');
    for (const y of [-1, 0, 1]) s += text([28, v.Y(y) + 4], String(y).replace('-', '−'), e); s += text([v.X(q - len), v.Y(-1.3) + 15], q === len ? '0' : `1 − ${len}λ`, o) + text([v.X(q), v.Y(-1.3) + 15], '1') + math([v.X(q - len / 2), v.Y(-1.3) + 15], 'x');
    const w = view({ x: [0, 25], y: [0, 2], left: 34, width: 306, top: 240, ky: 62 }); const E = []; for (let j = 1; j <= 50; j++) { const n = Math.round((j * p) / 2); E.push(w.P([n / p, relErr(t, n)])); } const er = relErr(t, N);
    s += rect(w.X(0), w.Y(t / 4), 306, w.ky * (t / 20), 'f3 none') + line(w.P([0, t / 4]), w.P([25, t / 4]), 's3 thin') + line(w.P([0, t / 5]), w.P([25, t / 5]), 's3 thin') + line(w.P([0, 0]), w.P([25, 0]), 'sm') + line(w.P([0, 0]), w.P([0, 2]), 'sm') + line(w.P([0, 1]), w.P([25, 1]), 'sm dash') + clip(34, 236, 308, 130, path(E, 's1 thick')) + line(w.P([q, 0]), w.P([q, er]), 's0 thin') + dot(w.P([q, er]), 'p1', 5);
    for (const y of [0, 1, 2]) s += text([28, w.Y(y) + 4], String(y), e); for (const x of [0, 5, 10, 15, 20]) s += text([w.X(x), w.Y(0) + 16], String(x)); s += text([w.X(25) - 10, w.Y(0) + 16], 'k/(2π)');
    return s + line([14, 14], [34, 14], 's2 dash') + text([39, 18], '본래의 해 cos kx', o) + line([166, 14], [186, 14], 's1 thick') + text([191, 18], '유한요소 해의 실수부', o) + line([14, 222], [34, 222], 's1 thick') + text([39, 226], '상대 오차 e', o) + rect(130, 217, 20, 10, 'f3 s3') + text([156, 226], '가장 좋은 상대 오차 b가 있는 띠', o)
      + text([180, 412], `k ≈ ${k.toFixed(1)}, N = ${N}, kh ≈ ${t.toFixed(3)}, k³h² ≈ ${(k * t * t).toFixed(2)}`) + text([180, 436], `e ≈ ${er.toFixed(3)},  끝에서 밀린 위상 k − kₕ ≈ ${(N * (t - th)).toFixed(3)} (라디안)`);
  },
};
