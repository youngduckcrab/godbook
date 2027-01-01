// g(x) = μx(1 − x) 의 거미줄 그림. x₀ 에서 출발한다(항목의 예시는 μ = 16/5, x₀ = 0.2).
import { view, line, path, dot, math, text, claim, near } from '../lib/fig.mjs';
const g = (m, x) => m * x * (1 - x);
const pair = (m) => { const s = Math.sqrt((m + 1) * (m - 3)); return [(m + 1 - s) / (2 * m), (m + 1 + s) / (2 * m)]; };
export default {
  height: 372,
  controls: [{ name: 'm', label: 'μ 바꾸기', min: 2.5, max: 4, step: 0.01, value: 3.2 }, { name: 'x0', label: '출발점 x₀', min: 0, max: 1, step: 0.01, value: 0.2 }],
  check() {
    for (let m = 3.01; m <= 4; m += 0.01) { const [a, b] = pair(m); claim(near(g(m, a), b) && near(g(m, b), a) && near(m * m * (1 - 2 * a) * (1 - 2 * b), 4 + 2 * m - m * m, 1e-8), `주기 2인 두 점과 곱셈인자 (μ = ${m})`); }
    let x = 0.2; for (let i = 0; i < 1000; i++) x = g(3.2, x); claim(pair(3.2).some((p) => near(p, x)), 'μ = 3.2 에서 궤도가 두 점에 다가간다');
  },
  draw({ m, x0 }) {
    const v = view({ x: [0, 1], y: [0, 1], left: 40, top: 10, width: 292 });
    const web = (x, k) => { const pts = [[x, x]]; for (let i = 0; i < k; i++) { const y = g(m, x); pts.push([x, y], [y, y]); x = y; } return pts.map(v.P); };
    const start = [v.P([x0, 0]), ...web(x0, 24)];
    let s = line(v.P([0, 0]), v.P([1, 0]), 'sm') + line(v.P([0, 0]), v.P([0, 1]), 'sm') + line(v.P([0, 0]), v.P([1, 1]), 's0 thin')
      + path(Array.from({ length: 81 }, (_, i) => v.P([i / 80, g(m, i / 80)])), 's0') + path(start, 's1 thin');
    let note = '주기 2인 점이 없다';
    if (m > 3) {
      const [a, b] = pair(m); const k = 4 + 2 * m - m * m;
      s += path([[a, a], [a, b], [b, b], [b, a]].map(v.P), 's2 thick', true) + line(v.P([a, a]), v.P([a, 0]), 's2 thin dash') + line(v.P([b, a]), v.P([b, 0]), 's2 thin dash')
        + dot(v.P([a, 0]), 'p2') + dot(v.P([b, 0]), 'p2') + math([v.X(a) - 2, v.Y(0) + 18], 'p_−') + math([v.X(b) + 2, v.Y(0) + 18], 'p_+');
      note = `곱셈인자 ${k.toFixed(3).replace('-', '−')}: 주기 2인 궤도가 ${Math.abs(k) < 1 ? '끌어당긴다' : '밀어낸다'}`;
    }
    return s + dot(v.P([x0, 0]), 'p1', 4.5) + math([v.X(x0) + (x0 > 0.9 ? -13 : 13), v.Y(0) - 7], 'x_0') + text([v.X(0) - 8, v.Y(0) + 16], '0') + text([v.X(1), v.Y(0) + 16], '1') + text([v.X(0) - 12, v.Y(1) + 10], '1')
      + math([v.X(0.15), v.Y(g(m, 0.26)) - 8], 'y = g(x)') + math([v.X(0.36), v.Y(0.25)], 'y = x')
      + text([186, 350], note);
  },
};
