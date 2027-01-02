// 단위구면(a = 1)의 고윳값 τₙ = ik hₙ(k)(k bₙ′(k) − iη bₙ(k)). 위: 차수마다 |τₙ|. 아래: 모든 차수에 걸친 하한을 k 의 함수로. n ≤ 40 을 셈하고, 그 위에서는 극한 ½ 만 견준다.
import { view, line, path, dot, square, math, text, clip, claim, near } from '../lib/fig.mjs';
const N = 40; let cache = {};
// bₙ 은 차수를 내리며(밀러의 방법), yₙ 은 올리며 셈한다. 돌려주는 것은 [kbₙ′, bₙ, |k hₙ|]
const table = (k, N) => { const L = N + 20 + Math.ceil(k); const b = new Array(L + 2).fill(0); b[L] = 1e-280; for (let n = L; n > 0; n--) { b[n - 1] = ((2 * n + 1) / k) * b[n] - b[n + 1]; if (Math.abs(b[n - 1]) > 1e200) for (let j = n - 1; j <= L; j++) b[j] *= 1e-200; } const s0 = Math.sin(k) / k; const s1 = Math.sin(k) / k ** 2 - Math.cos(k) / k; const c = Math.abs(s0) > Math.abs(s1) ? s0 / b[0] : s1 / b[1]; const y = [-Math.cos(k) / k, -Math.cos(k) / k ** 2 - Math.sin(k) / k]; for (let n = 1; n < N; n++) y.push(((2 * n + 1) / k) * y[n] - y[n - 1]); return Array.from({ length: N + 1 }, (_, n) => [c * (n * b[n] - k * b[n + 1]), c * b[n], k * Math.hypot(c * b[n], y[n])]); };
const tau = (T, k, r) => T.map(([d, b, h]) => h * Math.hypot(d, r * k * b)); // η = rk
const inf = (a) => Math.min(0.5, ...a);
const min = (a) => a.reduce((m, x, i) => (x < a[m] ? i : m), 0);
const num = (x) => (x < 0.01 ? x.toFixed(4) : x.toFixed(3));
export default {
  height: 448,
  controls: [{ name: 'k', label: '파수 k', min: 0.5, max: 12, step: 0.05, value: 4.5 }, { name: 'r', label: '결합 상수의 비 η/k', min: 0.25, max: 2, step: 0.25, value: 1 }],
  check() {
    for (const [k, a, A, b] of [[1, 0.458, 0.894, 0.301], [Math.PI, 0.494, 1.244, 0.104], [5, 0.498, 1.353, 0.283], [10, 0.499, 1.659, 0.005]]) { const T = table(k, N); const t = tau(T, k, 1); claim(near(inf(t), a, 1.1e-3) && near(Math.max(...t), A, 6e-4) && near(Math.min(...tau(T, k, 0)), b, 6e-4), `표의 값 (k = ${k})`); }
    for (const k of [0.5, 3, 7.7, 12]) { const S = table(k, N); const L = table(k, 90); for (const r of [0, 0.25, 1, 2]) claim(near(inf(tau(S, k, r)), inf(tau(L, k, r)), 2e-3) && Math.max(...tau(L, k, r)) < 4 && near(tau(L, k, r)[90], 0.5, 2e-2), `차수를 40 에서 자른 오차 (k = ${k}, η/k = ${r})`); }
    // n = 0 의 고윳값을 구면 위의 적분으로 직접 얻는다: 구면의 한 점에서 핵 e^{iks}/(4πs) 와 그 법선 미분. 면적 요소는 2πs ds (0 < s < 2)
    for (const k of [1, 2.7, 4.5]) { const M = 2000; let a = 0; let b = 0; let c = 0; let d = 0; for (let i = 0; i <= M; i++) { const s = (2 * i) / M; const w = ((i === 0 || i === M ? 1 : i % 2 ? 4 : 2) * 2) / (3 * M); a += (w * Math.cos(k * s)) / 2; b += (w * Math.sin(k * s)) / 2; const C = Math.cos(k * s); const S = Math.sin(k * s); c += (w * (-C - k * s * S)) / 4; d += (w * (-S + k * s * C)) / 4; } const t = Math.hypot(0.5 + c + k * b, d - k * a); claim(near(t, tau(table(k, 2), k, 1)[0], 1e-6), `τ₀ (k = ${k})`); }
  },
  draw({ k, r }) {
    const T = table(k, N); const t1 = tau(T, k, r); const t0 = tau(T, k, 0); const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' };
    const v = view({ x: [0, 20], y: [0, 4], left: 34, width: 306, top: 32, ky: 35 }); let s = line(v.P([0, 0]), v.P([20, 0]), 'sm') + line(v.P([0, 0]), v.P([0, 4]), 'sm') + line(v.P([0, 0.5]), v.P([20, 0.5]), 'sm dash'); for (let n = 20; n >= 0; n--) s += square(v.P([n, t0[n]]), 'p2', 4); for (let n = 20; n >= 0; n--) s += dot(v.P([n, t1[n]]), 'p1', 4);
    for (const y of [0, 1, 2, 3, 4]) s += text([28, v.Y(y) + 4], String(y), e); s += text([v.X(20) + 2, v.Y(0.5) + 15], '½'); for (const n of [0, 5, 10, 15]) s += text([v.X(n), v.Y(0) + 17], String(n)); s += math([v.X(20), v.Y(0) + 17], 'n');
    const run = (r) => cache[r] ??= (() => { const a = []; for (let i = 0; i <= 1150; i++) { const k = 0.5 + i / 100; a.push([k, inf(tau(table(k, N), k, r))]); } return a; })();
    const w = view({ x: [0, 12], y: [0, 0.6], left: 34, width: 306, top: 242, ky: 220 }); const A = run(0); const B = run(r).filter((_, i) => i % 5 === 0);
    s += line(w.P([0, 0]), w.P([12, 0]), 'sm') + line(w.P([0, 0]), w.P([0, 0.6]), 'sm') + line(w.P([0, 0.5]), w.P([12, 0.5]), 'sm dash') + path(A.map(w.P), 's2') + path(B.map(w.P), 's1 thick') + line(w.P([k, 0]), w.P([k, 0.6]), 's0 thin'); const i1 = min(t1); const i0 = min(t0); s += square(w.P([k, t0[i0]]), 'p2', 5) + dot(w.P([k, Math.min(0.5, t1[i1])]), 'p1', 5);
    s += text([28, w.Y(0) + 4], '0', e) + text([28, w.Y(0.5) + 4], '½', e); for (const x of [0, 3, 6, 9]) s += text([w.X(x), w.Y(0) + 17], String(x)); s += math([w.X(12), w.Y(0) + 17], 'k');
    return s + dot([22, 14], 'p1', 4) + text([32, 18], `결합 방정식의 |τₙ|, η = ${r === 1 ? '' : r}k`, o) + square([218, 14], 'p2', 4) + text([228, 18], 'η = 0의 |τₙ|', o) + line([14, 224], [34, 224], 's1 thick') + text([39, 228], `|τₙ|의 하한, η = ${r === 1 ? '' : r}k`, o) + line([180, 224], [200, 224], 's2') + text([205, 228], 'η = 0일 때의 하한', o)
      + text([180, 418], `k = ${k.toFixed(2)}, η = ${r === 1 ? '' : r}k: |τₙ|의 하한 ≈ ${inf(t1).toFixed(t1[i1] < 0.48 ? 3 : 2)}`) + text([180, 441], `η = 0: |τₙ|의 하한 ≈ ${num(t0[i0])} (n = ${i0})${t0[i0] < 0.03 ? ', 가짜 공명 가까이' : ''}`);
  },
};
