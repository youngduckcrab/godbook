// 위: g(x) = μx(1 − x) 의 거미줄 그림. 아래: n 에 따른 gⁿ(x₀). x₀ 에서 시작해 24 번까지.
import { view, line, path, dot, math, text, claim, near } from '../lib/fig.mjs';
const g = (m, x) => m * x * (1 - x); const K = 24;
const iter = (m, x, k) => { const o = [x]; for (let i = 0; i < k; i++) o.push((x = g(m, x))); return o; };
export default {
  height: 426,
  controls: [{ name: 'm', label: 'μ 바꾸기', min: 0, max: 4, step: 0.05, value: 2.6 }, { name: 'x0', label: '출발점 x₀', min: 0, max: 1, step: 0.01, value: 0.1 }],
  check() {
    for (let i = 0; i <= 80; i++) for (const x of [0, 0.01, 0.3, 0.5, 0.77, 1]) {
      const m = i / 20; const o = iter(m, x, 3000); claim(o.every((y) => y >= 0 && y <= 1), '[0, 1] 은 불변');
      const lim = m <= 1 || x === 0 || x === 1 ? 0 : 1 - 1 / m; if (m <= 3) claim(near(o[3000], lim, m === 1 || i === 60 ? 2e-2 : 1e-6), `극한 (μ = ${m}, x₀ = ${x})`);
    }
    const o = iter(2, 0.25, 3); claim(o.every((y, n) => near(y, (1 - 0.5 ** (2 ** n)) / 2)), 'μ = 2 의 식'); claim(near(iter(2.5, 0.2, 2)[2], 0.6) && near(iter(3, 0.5, 8)[8], 0.5971, 1e-4), '예시의 값');
  },
  draw({ m, x0 }) {
    const v = view({ x: [0, 1], y: [0, 1], left: 52, top: 10, width: 256 }); const o = iter(m, x0, K); const p = 1 - 1 / m;
    const web = [[x0, 0]]; for (let i = 0; i < K; i++) web.push([o[i], o[i + 1]], [o[i + 1], o[i + 1]]);
    let s = line(v.P([0, 0]), v.P([1, 0]), 'sm') + line(v.P([0, 0]), v.P([0, 1]), 'sm') + line(v.P([0, 0]), v.P([1, 1]), 's0 thin') + path(Array.from({ length: 81 }, (_, i) => v.P([i / 80, g(m, i / 80)])), 's0') + path(web.map(v.P), 's1 thin');
    const w = view({ x: [0, K], y: [0, 1], left: 52, width: 290, top: 306, ky: 66 });
    s += line(w.P([0, 0]), w.P([K, 0]), 'sm') + line(w.P([0, 0]), w.P([0, 1]), 'sm');
    let fate;
    if (m > 1 + 1e-9) {
      s += line(v.P([p, p]), v.P([p, 0]), 's2 thin dash') + dot(v.P([p, p]), 'p2', 4.5) + (Math.abs(p - x0) < 0.055 ? '' : math([v.X(p), v.Y(0) + 16], 'p')) + line(w.P([0, p]), w.P([K, p]), 's2 dash') + math([w.X(0) - 12, w.Y(p) + 4], 'p');
      const val = `p = 1 − 1/μ ${near(p * 1000, Math.round(p * 1000), 1e-6) ? '=' : '≈'} ${+p.toFixed(3)}`;
      fate = `${val}: ${m > 3 + 1e-9 ? '밀어내는 고정점' : x0 === 0 || x0 === 1 ? '이 출발점에서는 0에 머문다' : 'gⁿ(x₀)이 p로 수렴한다'}`;
      if (x0 === 1 && m <= 3 + 1e-9) fate = `${val}: 이 출발점에서는 g(x₀) = 0`;
    } else fate = m < 1 - 1e-9 && m > 0 ? 'gⁿ(x₀)이 0으로 수렴한다' : m === 0 ? 'μ = 0: 한 번에 0이 된다' : 'μ = 1: gⁿ(x₀)이 0으로 수렴한다';
    s += path(o.map((y, i) => w.P([i, y])), 's1 hair') + o.map((y, i) => dot(w.P([i, y]), 'p1', 3)).join('') + dot(v.P([0, 0]), 'p2', 4);
    const inside = m / 4 > 0.93;
    return s + dot(v.P([x0, 0]), 'p1', 4.8) + math([v.X(x0) + (x0 < 0.05 ? 6 : 0), v.Y(0) + 17], 'x_0') + text([v.X(0) - 11, v.Y(0) + 4], '0') + text([v.X(1) + 10, v.Y(0) + 4], '1') + text([v.X(0) - 11, v.Y(1) + 9], '1')
      + math(inside ? [v.X(0.15), v.Y(0.93)] : [v.X(0.5), v.Y(m / 4) - 8], 'y = g(x)') + math([v.X(1) + 25, v.Y(1) + 6], 'y = x')
      + text([w.X(0) - 11, w.Y(1) + 6], '1') + text([w.X(0), w.Y(0) + 15], '0') + text([w.X(K), w.Y(0) + 15], String(K)) + math([w.X(K / 2), w.Y(0) + 15], 'n') + math([w.X(K) - 16, w.Y(1) - 7], 'gⁿ(x_0)') + text([180, 416], fate);
  },
};
