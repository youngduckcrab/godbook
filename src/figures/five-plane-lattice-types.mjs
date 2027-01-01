// 유형마다 격자 하나, 그리고 기저 a, b 를 바꾸어 만드는 격자 하나: 점, 기저가 정하는 칸, 전체 점군의 반사축.
import { view, line, path, circle, rect, math, text, clip, claim, near } from '../lib/fig.mjs';
const LAT = [
  ['빗꼴', [1, 0], [0.36, 0.86], 2],
  ['직사각 유형', [1.15, 0], [0, 0.75], 4],
  ['마름모 유형', [0.72, 0.48], [0.72, -0.48], 4],
  ['정사각 유형', [0.9, 0], [0, 0.9], 8],
  ['육각 유형', [1, 0], [0.5, Math.sqrt(3) / 2], 12],
];
const comb = (a, b, i, j) => [i * a[0] + j * b[0], i * a[1] + j * b[1]];
const dt = (p, q) => p[0] * q[0] + p[1] * q[1]; const cr = (p, q) => p[0] * q[1] - p[1] * q[0];
// 전체 점군: 기저를 길이와 내적이 같은 격자점 쌍으로 보내는 것 전체. 반사(행렬식 −1)이면 축의 방향도 구한다.
function group(a, b) {
  const pts = []; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) pts.push(comb(a, b, i, j));
  const same = (p) => pts.filter((x) => near(dt(x, x), dt(p, p), 1e-6));
  let size = 0; const axes = [];
  for (const u of same(a)) for (const w of same(b)) if (near(dt(u, w), dt(a, b), 1e-6)) {
    size++;
    if (cr(u, w) * cr(a, b) < 0) { let s = [a[0] + u[0], a[1] + u[1]]; if (near(Math.hypot(...s), 0, 1e-6)) s = [-a[1], a[0]]; axes.push(s); }
  }
  return { size, axes };
}
// 원소가 4개이면, 축 위의 가장 짧은 격자점 둘이 격자 전체를 만들 때 직사각, 아니면 마름모이다.
function type(a, b) {
  const { size, axes } = group(a, b); if (size !== 4) return { 2: 0, 8: 3, 12: 4 }[size];
  const [p, q] = axes.map((s) => { let best = null; for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) { const z = comb(a, b, i, j); const l = Math.hypot(...z); if (l > 1e-9 && near(cr(z, s), 0, 1e-6) && (!best || l < Math.hypot(...best))) best = z; } return best; });
  return near(Math.abs(cr(p, q)), Math.abs(cr(a, b)), 1e-6) ? 1 : 2;
}
const second = (r, w) => [r * Math.cos((w * Math.PI) / 180), r * Math.sin((w * Math.PI) / 180)];
export default {
  height: 318,
  controls: [{ name: 'r', label: 'b의 길이', min: 0.7, max: 1.5, step: 0.05, value: 1.2 }, { name: 'w', label: 'a와 b 사이의 각', min: 40, max: 140, step: 5, value: 75, unit: '°' }],
  check() {
    LAT.forEach(([name, a, b, size], i) => { const g = group(a, b); claim(g.size === size && g.axes.length === (size === 2 ? 0 : size / 2) && type(a, b) === i, `${name} 의 전체 점군의 원소는 ${size}개 (셈: ${g.size})`); });
    for (let w = 40; w <= 140; w += 5) for (let k = 14; k <= 30; k++) { const r = k / 20; const i = type([1, 0], second(r, w)); claim(i !== undefined, '유형이 정해진다'); if (w === 90) claim(i === (k === 20 ? 3 : 1), '(4)의 (i)'); if (k === 20) claim(i === (w === 90 ? 3 : w === 60 || w === 120 ? 4 : 2), '길이가 같은 기저'); }
  },
  draw({ r, w: deg }) {
    const mine = [[1, 0], second(r, deg)]; const now = type(...mine);
    return [...LAT, [LAT[now][0], ...mine, LAT[now][3]]].map(([name, a, b, size], i) => {
      const w = 108; const x = 8 + (i % 3) * 118; const y = i < 3 ? 8 : 166; const own = i === 5;
      const v = view({ x: [-1.8, 1.8], y: [-1.8, 1.8], left: x, top: y, width: w });
      let s = path([[0, 0], a, comb(a, b, 1, 1), b].map(v.P), own ? 's2 f2' : 's1 f1', true);
      for (const u of group(a, b).axes) { const k = 3 / Math.hypot(...u); s += line(v.P([u[0] * k, u[1] * k]), v.P([-u[0] * k, -u[1] * k]), 's2 thin dash'); }
      for (let p = -7; p <= 7; p++) for (let q = -7; q <= 7; q++) { const z = comb(a, b, p, q); if (Math.max(Math.abs(z[0]), Math.abs(z[1])) < 1.9) s += circle(v.P(z), 2.6, 'p0'); }
      if (own) s += math([v.X(a[0]) + 4, v.Y(0) + 16], 'a') + math([v.X(b[0]) - 9, v.Y(b[1]) - 5], 'b');
      return rect(x, y, w, w, own ? 's2 thick' : 'sm') + clip(x, y, w, w, s) + text([x + w / 2, y + w + 17], own ? `a, b → ${name}` : name) + text([x + w / 2, y + w + 34], `점군의 원소 ${size}개`);
    }).join('');
  },
};
