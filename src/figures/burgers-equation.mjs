// 예시의 초깃값 f(x) = 1/(1 + x²). 위: (x, t) 평면의 특성직선. 아래: 시각 t 에 점 (σ_t(ξ), f(ξ)) 가 그리는 곡선. 띠 위의 해는 T ≤ 8√3/9 일 때만 있다.
import { view, line, path, circle, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const f = (x) => 1 / (1 + x * x); const fp = (x) => (-2 * x) / (1 + x * x) ** 2; const TS = (8 * Math.sqrt(3)) / 9; const sig = (t, a) => a + t * f(a);
const X0 = -2.6; const X1 = 3.4;
export default {
  height: 430,
  controls: [{ name: 't', label: '시각 t', min: 0, max: 2.5, step: 0.05, value: 1 }, { name: 'a', label: '출발한 자리 ξ', min: -2, max: 2, step: 0.1, value: 0 }],
  check() {
    let m = 0; let at = 0; for (let i = -40000; i <= 40000; i++) { const x = i / 10000; if (fp(x) < m) { m = fp(x); at = x; } } claim(near(-1 / m, TS, 1e-7) && near(at, 1 / Math.sqrt(3), 1e-3), '해가 있는 가장 큰 T');
    for (let i = 0; i <= 50; i++) { const t = i / 20; let mono = true; for (let x = -6; x < 6; x += 0.005) if (sig(t, x + 0.005) <= sig(t, x)) mono = false; claim(mono === t < TS, `σ_t 가 순증가인가 (t = ${t})`); }
    // 해의 식 ∂₁u = f′/(1 + tf′), ∂₂u = −u∂₁u 를 차분으로
    const u = (x, t) => { let a = x - 1.1 * t - 1e-9; let b = x; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (sig(t, c) < x) a = c; else b = c; } return f((a + b) / 2); }; const h = 1e-4;
    for (const [x, t] of [[0.5, 0.5], [1.3, 1], [-1, 1.2], [2, 0.7]]) { const ux = (u(x + h, t) - u(x - h, t)) / (2 * h); const ut = (u(x, t + h) - u(x, t - h)) / (2 * h); claim(near(ut + u(x, t) * ux, 0, 1e-5), '버거스 방정식'); }
  },
  draw({ t, a }) {
    const v = view({ x: [X0, X1], y: [0, 2.6], left: 26, top: 8, width: 318, ky: 72 }); const w = view({ x: [X0, X1], y: [0, 1.15], left: 26, top: 232, width: 318, ky: 118 }); const P = v.P; const Q = w.P; let g = '';
    for (let i = -24; i <= 17; i++) { const x = i / 5; g += line(P([x, 0]), P([sig(2.6, x), 2.6]), 'sm hair'); }
    g += line(P([a, 0]), P([sig(2.6, a), 2.6]), 's2 dash thin') + line(P([a, 0]), P([sig(t, a), t]), 's2 thick');
    const late = t > TS; const pts = Array.from({ length: 281 }, (_, i) => -7 + i / 20).map((x) => Q([sig(t, x), f(x)]));
    let s = clip(26, 8, 318, v.height, g) + line(P([X0, 0]), P([X1, 0]), 'sm') + line(P([X0, TS]), P([X1, TS]), 's0 dash') + line(P([X0, t]), P([X1, t]), 's1 thick') + dot(P([a, 0]), 'p2', 4) + dot(P([sig(t, a), t]), 'p2', 4.8);
    s += line(Q([X0, 0]), Q([X1, 0]), 'sm') + clip(26, 226, 318, w.height + 6, path(Array.from({ length: 121 }, (_, i) => X0 + i / 20).map((x) => Q([x, f(x)])), 'sm dash') + path(pts, late ? 's1 dash' : 's1 thick'));
    s += line(Q([a, f(a)]), Q([sig(t, a), f(a)]), 's2 thin') + circle(Q([a, f(a)]), 3.6, 's2 hole') + dot(Q([sig(t, a), f(a)]), 'p2', 4.8);
    const o = { 'text-anchor': 'start' };
    return s + math([14, v.Y(t) + 4], 't') + text([v.X(X1) - 2, v.Y(TS) + (Math.abs(t - TS) < 0.3 && t < TS ? -6 : t >= TS && t < TS + 0.35 ? 14 : -6)], '8√3/9 ≈ 1.54', { 'text-anchor': 'end' }) + math([v.X(a) + (a < 0 ? -2 : 2), v.Y(0) + 16], 'ξ') + math([v.X(X1) - 4, v.Y(0) + 16], 'x')
      + text([w.X(-1), w.Y(0) + 15], '−1') + text([w.X(0), w.Y(0) + 15], '0') + text([w.X(1), w.Y(0) + 15], '1') + text([w.X(2), w.Y(0) + 15], '2') + text([w.X(3), w.Y(0) + 15], '3')
      + line([26, 246], [46, 246], 'sm dash') + math([52, 250], 'f', o) + line([26, 268], [46, 268], late ? 's1 dash' : 's1 thick') + text([52, 272], late ? '옮긴 점들' : 'u(x, t)', o)
      + text([185, 402], late ? '곡선이 접혀 x 하나에 값이 셋인 곳이 있다' : t === 0 ? 't = 0: u(x, 0) = f(x)' : `ξ에서 나온 값 f(ξ) = ${+f(a).toFixed(3)}은 변하지 않는다`) + text([185, 422], late ? '이 시각까지 이어지는 해는 없다' : `가장 가파른 내리막의 기울기 약 ${(fp(1 / Math.sqrt(3)) / (1 + t * fp(1 / Math.sqrt(3)))).toFixed(2).replace('-', '−')}`);
  },
};
