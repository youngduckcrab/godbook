// R = 1, x = (r, 0, …, 0). ω 와 x 사이의 각이 φ 일 때 Poi_1(x, ω) = (1 − r²)/(1 − 2r cos φ + r²)^{n/2}.
// 아래 그래프의 가로는 φ 가 아니라 "x 쪽에서부터 센 표면의 비율" p = m{각 ≤ φ} 이다. 그러면 그래프 아래의 넓이가 평균 m(Poi) = 1 이다.
import { view, line, path, circle, rect, dot, math, text, claim, near } from '../lib/fig.mjs';
const M = 900; const TOP = 6;
const poi = (n, r, f) => (1 - r * r) / (1 - 2 * r * Math.cos(f) + r * r) ** (n / 2);
/** φ 의 눈금마다 표면의 비율 p, 핵의 값 k, 거기까지의 무게 w. 0 가까이를 촘촘히 잡는다(사다리꼴). */
function table(n, r) {
  const f = Array.from({ length: M + 1 }, (_, i) => Math.PI * (i / M) ** 2); const k = f.map((x) => poi(n, r, x)); const s = f.map((x) => Math.sin(x) ** (n - 2));
  const p = [0]; const w = [0];
  for (let i = 1; i <= M; i++) { const h = (f[i] - f[i - 1]) / 2; p.push(p[i - 1] + h * (s[i] + s[i - 1])); w.push(w[i - 1] + h * (s[i] * k[i] + s[i - 1] * k[i - 1])); }
  const T = p[M]; let j = w.findIndex((x) => x / T >= 0.5); const u = (T / 2 - w[j - 1]) / (w[j] - w[j - 1]);
  return { f, k, p: p.map((x) => x / T), total: w[M] / T, half: f[j - 1] + u * (f[j] - f[j - 1]), share: (p[j - 1] + u * (p[j] - p[j - 1])) / T, j };
}
const num = (x) => x >= 100 ? String(Math.round(x)) : x >= 10 ? x.toFixed(1) : x.toFixed(2);
export default {
  height: 392,
  controls: [{ name: 'r', label: '중심에서의 거리 ‖x‖', min: 0, max: 0.95, step: 0.05, value: 0.5 }, { name: 'n', label: '차원 n', min: 2, max: 5, step: 1, value: 3 }],
  check() {
    for (let n = 2; n <= 5; n++) for (let i = 0; i < 20; i++) {
      const r = i / 20; const t = table(n, r); claim(near(t.total, 1, 2e-4), `평균이 1 (n = ${n}, r = ${r}): ${t.total}`);
      // n = 2, 3 에서는 무게의 절반이 되는 각을 원시함수로 안다.
      if (n === 2) claim(near(Math.tan(t.half / 2), (1 - r) / (1 + r), 1e-4), '원판의 절반'); 
      if (n === 3 && r > 0) { const F = (s) => ((1 - r * r) / (2 * r)) / Math.sqrt(1 - 2 * r * s + r * r); claim(near(F(1) - F(Math.cos(t.half)), 0.5, 2e-4), '공의 절반'); }
      if (i) claim(t.share < table(n, r - 0.05).share, '절반이 실리는 표면이 줄어든다');
    }
    // 예시: n = 3, x = (0, 0, 1/2), 경계값 s² 의 해는 1/2
    let I = 0; for (let i = 0; i < 4000; i++) { const s = -1 + (i + 0.5) / 2000; I += (0.75 * s * s) / (1.25 - s) ** 1.5 / 4000; } claim(near(I, 0.5, 1e-5), '예시의 값');
  },
  draw({ r, n }) {
    const t = table(n, r); const c = [96, 92]; const R = 76; const at = (a, q = R) => [c[0] + q * Math.cos(a), c[1] - q * Math.sin(a)];
    const arc = Array.from({ length: 61 }, (_, i) => at(t.half * (i / 30 - 1)));
    const o = { 'text-anchor': 'start' }; const pc = 100 * t.share;
    let s = circle(c, R, 's1 f1') + path(arc, 's2 strand') + dot(c, 'p0', 2.6) + text([c[0] - 10, c[1] + 4], '0') + dot(at(0, R * r), 'p0', 4.4) + math([at(0, R * r)[0] - (r > 0.8 ? 9 : 0), c[1] - 9], 'x')
      + line([196, 50], [216, 50], 's2 strand') + text([224, 54], '무게의 절반이', o) + text([224, 71], '실린 표면', o) + text([196, 100], `전체 표면의 ${pc < 1 ? pc.toPrecision(2) : pc.toFixed(1)}%`, o) + text([196, 124], `x 쪽 끝의 값 ${num(poi(n, r, 0))}`, o) + text([196, 142], `반대쪽 끝의 값 ${poi(n, r, Math.PI).toPrecision(2)}`, o);
    const v = view({ x: [0, 1], y: [0, TOP], left: 34, top: 204, width: 306, ky: 23 }); const pt = (i) => v.P([t.p[i], Math.min(TOP, t.k[i])]); const h = v.P([t.share, Math.min(TOP, poi(n, r, t.half))]);
    const idx = Array.from({ length: M / 3 + 1 }, (_, i) => 3 * i); const L = [...idx.filter((i) => i < t.j).map(pt), h]; const Q = [h, ...idx.filter((i) => i >= t.j).map(pt)];
    s += path([v.P([0, 0]), ...L, v.P([t.share, 0])], 'f2 none', true) + path([v.P([t.share, 0]), ...Q, v.P([1, 0])], 'f1 none', true) + line(v.P([t.share, 0]), h, 's2 thin')
      + line(v.P([0, 1]), v.P([1, 1]), 's0 thin dash') + line(v.P([0, 0]), v.P([1, 0]), 's0 thin') + line(v.P([0, 0]), v.P([0, TOP]), 's0 thin') + path([...L, ...Q], 's1')
      + text([24, v.Y(1) + 4], '1') + text([24, v.Y(0) + 4], '0') + text([24, v.Y(TOP) + 5], String(TOP)) + text([34, 192], '핵의 값', o)
      + text([34, v.Y(0) + 17], '0', {}) + text([187, v.Y(0) + 17], 'x 쪽에서부터 센 표면의 비율') + text([340, v.Y(0) + 17], '1')
      + text([187, 382], poi(n, r, 0) > TOP ? '위가 6에서 잘렸다. 자르지 않은 넓이는 언제나 1' : '그래프 아래의 넓이는 언제나 1');
    return s;
  },
};
