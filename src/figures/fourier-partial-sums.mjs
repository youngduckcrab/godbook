// 톱니 모양 함수 r(기본 함수의 푸리에 계수의 (4))와 부분합 s_N(r; x) = Σ 2(−1)^{n+1}/n · sin nx. 아래는 x 를 고정하고 N 을 늘린 값 s_0, …, s_30.
import { view, line, path, circle, dot, math, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const b = (n) => (2 * (n % 2 ? 1 : -1)) / n;
const sum = (N, x) => { let s = 0; for (let n = 1; n <= N; n++) s += b(n) * Math.sin(n * x); return s; };
const M = 30; const dec = (x) => { const t = x.toFixed(2); return (+t === 0 ? '0.00' : t).replace('-', '−'); };
export default {
  height: 408,
  controls: [{ name: 'N', label: 'N 바꾸기', min: 0, max: 30, step: 1, value: 4 }, { name: 'x', label: 'x 바꾸기', min: -3, max: 3, step: 0.1, value: 2 }],
  check() {
    // 계수를 적분으로 다시 구한다: (1/π)∫_{−π}^{π} t sin nt dt, 코사인 계수는 0
    for (let n = 1; n <= 8; n++) { const K = 4000; let S = 0; let C = 0; for (let i = 0; i < K; i++) { const t = -PI + (2 * PI * (i + 0.5)) / K; S += (t * Math.sin(n * t) * 2) / K; C += (t * Math.cos(n * t) * 2) / K; } claim(near(S, b(n), 1e-4) && near(C, 0, 1e-9), `계수 ${n}`); }
    claim(sum(0, 1) === 0 && near(sum(30, PI), 0, 1e-12) && Math.abs(sum(2000, 2) - 2) < 2e-3, '부분합의 값');
  },
  draw({ N, x }) {
    const v = view({ x: [-5, 5], y: [-3.9, 3.9], left: 8, top: 6, width: 344, ky: 29 }); const P = v.P; const y = sum(N, x);
    let s = line(P([-5, 0]), P([5, 0]), 'sm') + line(P([0, -3.9]), P([0, 3.9]), 'sm') + line(P([-PI, -PI]), P([PI, PI]), 's2') + line(P([-5, 2 * PI - 5]), P([-PI, PI]), 's2') + line(P([PI, -PI]), P([5, 5 - 2 * PI]), 's2');
    for (const c of [-PI, PI]) s += circle(P([c, PI]), 3.4, 's2 hole') + circle(P([c, -PI]), 3.4, 's2 hole') + dot(P([c, 0]), 'p2', 4);
    const xs = Array.from({ length: 501 }, (_, i) => -5 + i / 50);
    if (N > 0) s += path(xs.map((t) => P([t, b(N) * Math.sin(N * t)])), 's3 thin dash');
    s += path(xs.map((t) => P([t, sum(N, t)])), 's1') + line(P([x, 0]), P([x, y]), 's1 thin dash') + dot(P([x, y]), 'p1', 4.8) + circle(P([x, 0]), 2.4, 's0 f0');
    const w = view({ x: [0, M], y: [-4, 4], left: 34, top: 276, width: 312, ky: 11.5 });
    s += line(w.P([0, 0]), w.P([M, 0]), 'sm') + line(w.P([0, -4]), w.P([0, 4]), 'sm') + (near(x, 0) ? '' : line(w.P([0, x]), w.P([M, x]), 's2'));
    for (let k = 0; k <= M; k++) s += dot(w.P([k, sum(k, x)]), 'p1', k === N ? 5.5 : 2.8);
    const o = { 'text-anchor': 'start' };
    return s + text([v.X(-PI) - 13, v.Y(0) + 16], '−π') + text([v.X(PI) + 11, v.Y(0) + 16], 'π') + text([v.X(0) + 9, v.Y(0) + 16], '0') + math([v.X(x) + (near(x, 0) ? -10 : 0), v.Y(0) + (y > 0 || near(x, 0) ? 16 : -7)], 'x')
      + line([30, 250], [52, 250], 's2') + math([58, 254], 'r', o) + line([86, 250], [108, 250], 's1') + math([114, 254], `s_{${N}}`, o) + (N > 0 ? line([156, 250], [178, 250], 's3 thin dash') + text([184, 254], `마지막에 더한 항 (n = ${N})`, o) : text([156, 254], '빈 합: 값이 0인 함수', o))
      + text([w.X(0) - 9, w.Y(0) + 4], '0') + text([w.X(0) - 9, w.Y(3) + 4], '3') + text([w.X(0) - 12, w.Y(-3) + 4], '−3') + math([w.X(M) - 4, w.Y(0) + (x > 0 ? 16 : -7)], 'N')
      + text([180, 394], `x = ${x.toFixed(1).replace('-', '−')}에서 r(x) = ${near(x, 0) ? '0' : x.toFixed(1).replace('-', '−')}, 지금의 부분합은 ${dec(y)}`);
  },
};
