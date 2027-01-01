// 격자 ℤ² 와, 반너비가 a, b 이고 φ 만큼 기운 닫힌 직사각형 S. 0 이 아닌 격자점 g 가 S 에 들면 ½S 와 ½S + g 가 겹친다.
import { view, path, dot, circle, math, text, rect, clip, claim, near } from '../lib/fig.mjs';
const LAT = []; for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) LAT.push([x, y]);
const box = (a, b, f, k = 1, g = [0, 0]) => { const t = (f * Math.PI) / 180; const [c, s] = [Math.cos(t), Math.sin(t)]; return [[a, b], [-a, b], [-a, -b], [a, -b]].map(([x, y]) => [g[0] + k * (x * c - y * s), g[1] + k * (x * s + y * c)]); };
/** 점이 닫힌 직사각형에 드는지: 기울기를 되돌린 좌표로 본다(경계의 점도 든다). */
const has = (a, b, f, [x, y]) => { const t = (f * Math.PI) / 180; return Math.abs(x * Math.cos(t) + y * Math.sin(t)) <= a + 1e-9 && Math.abs(y * Math.cos(t) - x * Math.sin(t)) <= b + 1e-9; };
const found = (a, b, f) => LAT.filter((g) => (g[0] || g[1]) && has(a, b, f, g));
const num = (x) => String(+x.toFixed(2));
export default {
  height: 394,
  controls: [{ name: 'a', label: 'S의 반너비 a', min: 0.4, max: 3, step: 0.05, value: 1.6 }, { name: 'b', label: 'S의 반너비 b', min: 0.3, max: 1.3, step: 0.05, value: 0.7 }, { name: 'f', label: '기울기', min: 0, max: 90, step: 5, value: 20, unit: '°' }],
  check() {
    let none = 0; const [A, B] = [53, 21];
    for (let i = 0; i < A; i++) for (let j = 0; j < B; j++) for (let f = 0; f <= 90; f += 5) {
      const a = +(0.4 + i * 0.05).toFixed(2); const b = +(0.3 + j * 0.05).toFixed(2); const n = found(a, b, f).length; if (n === 0) none = Math.max(none, 4 * a * b);
      if (4 * a * b >= 4 - 1e-9) claim(n > 0, `넓이가 4 이상이면 0 이 아닌 격자점이 있다 (${a}, ${b}, ${f}°)`);
      if (f % 30 === 0) { const V = box(a, b, f); claim(near(V.reduce((s, p, k) => s + p[0] * V[(k + 1) % 4][1] - p[1] * V[(k + 1) % 4][0], 0) / 2, 4 * a * b), '넓이는 4ab 이다'); }
    }
    claim(none > 3.5 && none < 4 && found(1, 1, 0).length === 8 && found(0.95, 0.95, 0).length === 0, '(3): 닫힌 정사각형은 경계에서만 격자점을 만난다');
  },
  draw({ a, b, f }) {
    const v = view({ x: [-3.4, 3.4], y: [-3.2, 3.2], top: 2 }); const h = v.height; const G = found(a, b, f).sort((p, q) => Math.hypot(...p) - Math.hypot(...q) || q[0] - p[0] || q[1] - p[1]); const g0 = G[0]; const vol = 4 * a * b; const big = vol >= 4 - 1e-9;
    const g = path(box(a, b, f).map(v.P), 's1 f1', true) + path(box(a, b, f, 0.5).map(v.P), 's2 f2 dash', true) + (g0 ? path(box(a, b, f, 0.5, g0).map(v.P), 's3 f3 dash', true) : '')
      + LAT.map((p) => circle(v.P(p), 2, 'sm p0')).join('') + G.map((p) => dot(v.P(p), 'p3', 5)).join('') + dot(v.P([0, 0]), 'p0', 4.5) + math([v.X(0) - 2, v.Y(0) + 20], '0') + (g0 ? math([v.X(g0[0]) + 13, v.Y(g0[1]) + 18], 'g') : '');
    return rect(v.left, v.top, v.width, h, 'sm') + clip(v.left, v.top, v.width, h, g)
      + text([180, h + 24], `실선: S · 점선: 절반으로 줄인 것${g0 ? '과 그것을 g만큼 옮긴 것' : ''}`) + text([180, h + 45], `넓이 4ab = ${num(vol)}${big ? ' (4 이상)' : ' (4보다 작다)'}`) + text([180, h + 66], G.length ? `S 안의 0이 아닌 격자점 ${G.length}개` : 'S 안에 0이 아닌 격자점이 없다');
  },
};
