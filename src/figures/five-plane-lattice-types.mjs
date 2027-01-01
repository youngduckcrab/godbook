// 유형마다 격자 하나: 점, 기저가 정하는 칸, 전체 점군의 반사축.
import { view, line, path, circle, rect, text, clip, claim, near } from '../lib/fig.mjs';
const LAT = [
  ['빗꼴', [1, 0], [0.36, 0.86], 2],
  ['직사각 유형', [1.15, 0], [0, 0.75], 4],
  ['마름모 유형', [0.72, 0.48], [0.72, -0.48], 4],
  ['정사각 유형', [0.9, 0], [0, 0.9], 8],
  ['육각 유형', [1, 0], [0.5, Math.sqrt(3) / 2], 12],
];
const comb = (a, b, i, j) => [i * a[0] + j * b[0], i * a[1] + j * b[1]];
// 전체 점군: 기저를 길이와 내적이 같은 격자점 쌍으로 보내는 것 전체. 반사(행렬식 −1)이면 축의 방향도 구한다.
function group(a, b) {
  const pts = []; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) pts.push(comb(a, b, i, j));
  const dt = (p, q) => p[0] * q[0] + p[1] * q[1]; const cr = (p, q) => p[0] * q[1] - p[1] * q[0];
  const same = (p, q) => pts.filter((x) => near(dt(x, x), dt(p, p), 1e-6) && (!q || true));
  let size = 0; const axes = [];
  for (const u of same(a)) for (const w of same(b)) if (near(dt(u, w), dt(a, b), 1e-6)) {
    size++;
    if (cr(u, w) * cr(a, b) < 0) { let s = [a[0] + u[0], a[1] + u[1]]; if (near(Math.hypot(...s), 0, 1e-6)) s = [-a[1], a[0]]; axes.push(s); }
  }
  return { size, axes };
}
export default {
  height: 318,
  check() { for (const [name, a, b, size] of LAT) { const g = group(a, b); claim(g.size === size && g.axes.length === (size === 2 ? 0 : size / 2), `${name} 의 전체 점군의 원소는 ${size}개 (셈: ${g.size})`); } },
  draw() {
    return LAT.map(([name, a, b, size], i) => {
      const w = 108; const x = i < 3 ? 8 + i * 118 : 67 + (i - 3) * 118; const y = i < 3 ? 8 : 166;
      const v = view({ x: [-1.8, 1.8], y: [-1.8, 1.8], left: x, top: y, width: w });
      let s = path([[0, 0], a, comb(a, b, 1, 1), b].map(v.P), 's1 f1', true);
      for (const u of group(a, b).axes) { const k = 3 / Math.hypot(...u); s += line(v.P([u[0] * k, u[1] * k]), v.P([-u[0] * k, -u[1] * k]), 's2 thin dash'); }
      for (let p = -6; p <= 6; p++) for (let q = -6; q <= 6; q++) { const z = comb(a, b, p, q); if (Math.max(Math.abs(z[0]), Math.abs(z[1])) < 1.9) s += circle(v.P(z), 2.6, 'p0'); }
      return rect(x, y, w, w, 'sm') + clip(x, y, w, w, s) + text([x + w / 2, y + w + 17], name) + text([x + w / 2, y + w + 34], `점군의 원소 ${size}개`);
    }).join('');
  },
};
