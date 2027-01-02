// Z = 1. 위: w_{N,l,m} 에서 거리 r 의 확률밀도 r²·r^{2l}e^{−2r/N}Lag(2r/N)²/∫ (구면조화함수 부분은 1 로 적분된다). 아래: 준위 E_N = −1/(2N²).
import { view, line, path, dot, math, text, claim, near } from '../lib/fig.mjs';
const fact = (n) => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
const lag = (j, a, x) => { let p = 1; let q = 1 + a - x; if (j === 0) return p; for (let i = 1; i < j; i++) [p, q] = [q, ((2 * i + 1 + a - x) * q - (i + a) * p) / (i + 1)]; return q; };
const R = (N, l, r) => r ** (l + 1) * Math.exp(-r / N) * lag(N - l - 1, 2 * l + 1, (2 * r) / N); // v(r) = r·(지름 부분)
const norm = (N, l) => (N / 2) ** (2 * l + 3) * ((2 * N * fact(N + l)) / fact(N - l - 1)); // 진술 (2)의 노름의 제곱을 4π 로 나눈 것
const dens = (N, l, r) => R(N, l, r) ** 2 / norm(N, l);
const info = (N, l) => { let m = 0; let best = 0; let at = 0; let z = 0; let I = 0; const h = (N * N) / 400; for (let r = h / 2; r < 2 * N * N + 30 * N; r += h) { const d = dens(N, l, r); I += d * h; m += r * d * h; if (d > best) { best = d; at = r; } if (R(N, l, r) * R(N, l, r + h) < 0) z++; } return { I, m, best, at, z }; };
export default {
  height: 400,
  controls: [{ name: 'N', label: '주양자수 N', min: 1, max: 5, step: 1, value: 2 }, { name: 'l', label: 'l', min: 0, max: 4, step: 1, value: 0 }],
  check() {
    for (let N = 1; N <= 5; N++) for (let l = 0; l < N; l++) { const a = info(N, l); claim(near(a.I, 1, 1e-4) && a.z === N - l - 1, `노름과 0 이 되는 거리의 수 (N = ${N}, l = ${l})`);
      const h = 1e-3; for (const r of [0.7, 2.3, 6, 15]) { const v = R(N, l, r); const d2 = (R(N, l, r + h) - 2 * v + R(N, l, r - h)) / (h * h); claim(near(-d2 / 2 + ((l * (l + 1)) / (2 * r * r) - 1 / r) * v, -v / (2 * N * N), 1e-4 * (1 + Math.abs(v))), `반지름 방정식 (N = ${N}, l = ${l})`); }
      for (let M = N + 1; M <= 5; M++) { let I = 0; for (let r = 0.01; r < 200; r += 0.02) I += R(N, l, r) * R(M, l, r) * 0.02; claim(Math.abs(I) / Math.sqrt(norm(N, l) * norm(M, l)) < 1e-6, '직교'); } }
    const g = info(1, 0); claim(near(g.m, 1.5, 1e-4) && near(g.at, 1, 5e-3) && near(dens(1, 0, 0.8), 4 * 0.64 * Math.exp(-1.6)), '바닥 상태'); claim(near(R(2, 0, 2), 0), '(2 − r)e^{−r/2} 의 0');
  },
  draw({ N, l: l0 }) {
    const l = Math.min(l0, N - 1); const a = info(N, l); const end = 2 * N * N + 4 * N + 1; const top = a.best * 1.12; const o = { 'text-anchor': 'start' };
    const v = view({ x: [0, end], y: [0, top], left: 24, width: 312, top: 34, ky: 170 / top }); const P = v.P; const pts = Array.from({ length: 313 }, (_, i) => (end * i) / 312).map((r) => P([r, dens(N, l, r)]));
    let s = path([P([0, 0]), ...pts, P([end, 0])], 'f1 none', true) + line(P([0, 0]), P([end, 0]), 'sm') + line(P([0, 0]), P([0, top]), 'sm') + line(P([a.m, 0]), P([a.m, top]), 's2 dash') + path(pts, 's1 thick');
    const st = [1, 2, 5, 10, 10][N - 1]; for (let r = 0; r <= end - st * 0.4; r += st) s += line(P([r, 0]), [v.X(r), v.Y(0) + 4], 'sm') + text([v.X(r), v.Y(0) + 17], String(r));
    const e = view({ x: [-0.5, 0], y: [0, 1], left: 30, width: 300, top: 262, ky: 30 }); s += line(e.P([-0.5, 0]), e.P([0, 0]), 'sm') + line(e.P([0, 0]), e.P([0, 1]), 's0 dash');
    for (let M = 1; M <= 14; M++) s += line(e.P([-1 / (2 * M * M), 0]), e.P([-1 / (2 * M * M), 1]), M === N ? 's1 thick' : 'sm'); s += dot(e.P([-1 / (2 * N * N), 1]), 'p1', 4.5);
    for (const M of [1, 2, 3]) s += text([e.X(-1 / (2 * M * M)), e.Y(0) + 16], `E${'₀₁₂₃'[M]}`);
    return s + text([e.X(0) + 2, e.Y(0) + 16], '0') + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '거리 r의 확률밀도', o) + line([196, 14], [216, 14], 's2 dash') + text([221, 18], '거리의 평균', o) + math([346, v.Y(0) + 5], 'r') + text([30, 250], '준위 (에너지의 축)', o)
      + text([180, 338], `N = ${N}, l = ${l}${l0 > l ? ` (l은 N − 1 = ${N - 1}까지만 있다)` : ''}`) + text([180, 361], `E = −1/${2 * N * N},  고유공간의 차원 N² = ${N * N}`) + text([180, 384], `거리의 평균 ${N === 1 ? '3/2' : `약 ${a.m.toFixed(1)}`},  밀도가 0이 되는 r > 0: ${a.z}개`);
  },
};
