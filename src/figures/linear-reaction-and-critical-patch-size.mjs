// 구간 (0, L) 에서 ∂ₜu = u″ + ru, 끝값 0, 처음 값 sin θ + ½ sin 2θ (θ = πx/L). 위: 시각 t 의 해와 첫째 고유함수의 몫. 아래: (L, r) 평면과 문턱 r = λ₁ = (π/L)².
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const lam1 = (l) => 1 / (l * l); // L = lπ 이면 λ₁ = 1/l²
const u = (th, l, r, t) => Math.exp((r - lam1(l)) * t) * Math.sin(th) + 0.5 * Math.exp((r - 4 * lam1(l)) * t) * Math.sin(2 * th);
const num = (x, d = 2) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
export default {
  height: 432,
  controls: [{ name: 'l', label: '길이 L (π의 배수)', min: 0.5, max: 2.5, step: 0.1, value: 1.4 }, { name: 'r', label: '성장률 r', min: 0.1, max: 2, step: 0.05, value: 1 }, { name: 't', label: '시각 t', min: 0, max: 4, step: 0.1, value: 1.6 }],
  check() {
    // 방정식을 차분으로 직접 풀어(크랭크–니컬슨) 급수의 해와 견준다
    for (const [l, r] of [[0.7, 1], [1, 1], [1.4, 1], [2, 0.25], [2.5, 2], [0.5, 2]]) {
      const N = 80; const L = l * Math.PI; const h = L / N; const k = 0.005; const q = k / (2 * h * h); let v = Array.from({ length: N + 1 }, (_, i) => u((i * Math.PI) / N, l, r, 0)); const a = 1 + 2 * q - (k * r) / 2;
      for (let s = 0; s < 400; s++) { const g = v.map((x, i) => (i && i < N ? x + q * (v[i - 1] - 2 * x + v[i + 1]) + (k * r * x) / 2 : 0)); const c = [0]; for (let i = 1; i < N; i++) { const w = a - q * c[i - 1]; c[i] = q / w; g[i] = (g[i] + q * g[i - 1]) / w; } for (let i = N - 2; i > 0; i--) g[i] += c[i] * g[i + 1]; v = g; }
      for (const i of [10, 30, 40, 65]) claim(near(v[i], u((i * Math.PI) / N, l, r, 2), 3e-3 * (1 + Math.abs(v[i]))), `시각 2 의 해 (L = ${l}π, r = ${r})`);
      const big = u(1, l, r, 60); claim(r > lam1(l) + 1e-9 ? big > 50 : r < lam1(l) - 1e-9 ? big < 1e-2 : near(big, Math.sin(1), 1e-9), '오랜 뒤의 세 경우');
    }
    for (let i = 0; i <= 200; i++) claim(u((i * Math.PI) / 200, 1, 1, 0) >= -1e-12, '처음 값은 음이 아니다');
    claim(near(Math.PI * Math.sqrt(0.1 / 0.4), 1.57, 2e-3), '예시의 구간');
  },
  draw({ l, r, t }) {
    const L = l * Math.PI; const v = view({ x: [0, 8], y: [0, 3], left: 30, width: 316, top: 32, ky: 42 }); const w = view({ x: [0, 2.6], y: [0, 2.1], left: 30, width: 316, top: 228, ky: 56 }); const P = v.P; const Q = w.P; const o = { 'text-anchor': 'start' };
    const th = Array.from({ length: 101 }, (_, i) => (i * Math.PI) / 100); const at = (f) => th.map((x) => P([(x / Math.PI) * L, Math.min(30, f(x))])); const e = r - lam1(l); const eq = Math.abs(e) < 1e-9; const g = Math.exp(e * t); const top = Math.max(...th.map((x) => u(x, l, r, t)));
    let s = line(P([0, 0]), P([8, 0]), 'sm') + line(P([0, 0]), P([0, 3]), 's0 thin') + line(P([L, 0]), P([L, 3]), 's0 thin') + clip(30, 30, 318, 130, path(at((x) => u(x, l, r, 0)), 'sm') + path(at((x) => g * Math.sin(x)), 's2 dash') + path(at((x) => u(x, l, r, t)), 's1 thick')) + line(P([0, 0]), P([L, 0]), 's0');
    for (const y of [0, 1, 2, 3]) s += text([24, v.Y(y) + 4], String(y), { 'text-anchor': 'end' }); s += text([v.X(0), v.Y(0) + 16], '0') + math([v.X(L), v.Y(0) + 16], 'L') + (L < 7.3 ? math([v.X(8) - 2, v.Y(0) + 16], 'x') : '');
    const cur = []; for (let a = 1 / Math.sqrt(2.1); a <= 2.6; a += 0.02) cur.push(Q([a, 1 / (a * a)])); cur.push(Q([2.6, 1 / 6.76]));
    s += path([...cur, Q([2.6, 2.1])], 'f3 none', true) + path(cur, 's3 thick') + line(Q([0, 0]), Q([2.6, 0]), 'sm') + line(Q([0, 0]), Q([0, 2.1]), 'sm') + line(Q([l, 0]), Q([l, r]), 's0 thin dash') + dot(Q([l, r]), 'p1', 5);
    for (const [x, n] of [[0, '0'], [1, 'π'], [2, '2π']]) s += text([w.X(x), w.Y(0) + 16], n); for (const y of [0, 1, 2]) s += text([24, w.Y(y) + 4], String(y), { 'text-anchor': 'end' }); s += math([w.X(2.6) - 4, w.Y(0) + 16], 'L') + math([14, w.Y(1.5) + 4], 'r');
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '시각 t의 해', o) + line([116, 14], [136, 14], 'sm') + text([141, 18], '처음 값', o) + line([200, 14], [220, 14], 's2 dash') + text([225, 18], '첫째 고유함수의 몫', o) + line([14, 208], [34, 208], 's3 thick') + text([39, 212], '문턱 r = λ₁. 위에서는 커지고 아래에서는 사라진다', o)
      + text([180, 388], `λ₁ = ${num(lam1(l), 3)},  임계 길이 π/√r ≈ ${num(Math.PI / Math.sqrt(r))},  L ≈ ${num(L)}`) + text([180, 412], `${eq ? 'r = λ₁: 첫째 고유함수의 몫으로 다가간다' : e < 0 ? 'r < λ₁: 고르게 0으로 간다' : 'r > λ₁: 안쪽의 모든 점에서 ∞로 간다'} (지금 최댓값 ${top > 99.5 ? Math.round(top) : num(top, top < 0.1 ? 3 : 2)})`);
  },
};
