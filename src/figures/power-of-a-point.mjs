// 반지름 5 인 원과 가로축 위의 점 P = p. 가로 할선과 각 θ 만큼 기운 할선을 견준다. p = 3, p = 13 이 항목의 예시이다.
import { view, line, circle, rect, dot, square, triangle, math, text, clip, claim, near } from '../lib/fig.mjs';
/** P 를 지나는 방향 (cos θ, sin θ) 의 직선과 원의 두 교점. 중심에서 내린 수선의 발에서 양쪽으로 간다. 만나지 않으면 null */
function cut(p, deg) {
  const t = (deg * Math.PI) / 180; const u = [Math.cos(t), Math.sin(t)]; const m = -p * u[0]; const d = p * u[1]; let q = 25 - d * d;
  if (Math.abs(q) < 1e-9) q = 0; if (q < 0) return null;
  return [m + Math.sqrt(q), m - Math.sqrt(q)].map((k) => [p + k * u[0], k * u[1]]).concat([[u[0], u[1]]]);
}
const num = (x) => String(+x.toFixed(2)).replace('-', '−');
export default {
  height: 330,
  controls: [{ name: 'p', label: '점 P의 자리 p', min: 0, max: 13, step: 0.5, value: 3 }, { name: 't', label: '할선의 기울기 θ', min: 0, max: 90, step: 1, value: 60, unit: '°' }],
  check() {
    for (let p = 0; p <= 13; p += 0.5) for (let t = 0; t <= 90; t++) {
      const s = cut(p, t); if (!s) { claim(p > 5, '안쪽의 점을 지나는 직선은 원과 만난다'); continue; }
      const [X, Y] = s; claim(near(Math.hypot(...X), 5) && near(Math.hypot(...Y), 5) && near((X[0] - p) * Y[1] - X[1] * (Y[0] - p), 0, 1e-8), 'X, Y 는 원 위에 있고 P 와 한 직선 위에 있다');
      claim(near((X[0] - p) * (Y[0] - p) + X[1] * Y[1], p * p - 25, 1e-8), `dot(X − P, Y − P) = pw(P) (p = ${p}, θ = ${t})`);
      if (p > 5) { const T = [25 / p, -(5 / p) * Math.sqrt(p * p - 25)]; claim(near(Math.hypot(...T), 5) && near(T[0] * (T[0] - p) + T[1] * T[1], 0) && near((T[0] - p) ** 2 + T[1] ** 2, p * p - 25), '접선의 길이의 제곱'); }
    }
    claim(near(cut(3, 90)[0][1], 4), '세로 할선의 예시');
  },
  draw({ p, t }) {
    const v = view({ x: [-6, 14], y: [-6.3, 6.3], top: 8 }); const h = v.height; const P = [p, 0]; const s = cut(p, t); const pw = p * p - 25;
    const u = [Math.cos((t * Math.PI) / 180), Math.sin((t * Math.PI) / 180)]; const axis = t === 0;
    let g = circle(v.P([0, 0]), 5 * v.k, 's0') + line(v.P([-7, 0]), v.P([15, 0]), 's3 dash') + line(v.P([p - 30 * u[0], -30 * u[1]]), v.P([p + 30 * u[0], 30 * u[1]]), 's1');
    const T = p > 5 ? [25 / p, -(5 / p) * Math.sqrt(pw)] : null; if (T) g += line(v.P(P), v.P(T), 's2') + triangle(v.P(T), 'p2', 6) + (s && Math.hypot(s[0][0] - T[0], s[0][1] - T[1]) < 1e-6 ? '' : math([v.X(T[0] * 1.17), v.Y(T[1] * 1.17) + 5], 'T'));
    g += dot(v.P([0, 0]), 'p0', 3) + (p ? math([v.X(0), v.Y(0) + 17], 'M') : '');
    const touch = s && Math.hypot(s[0][0] - s[1][0], s[0][1] - s[1][1]) < 1e-9;
    const lab = (z, n) => (Math.hypot(z[0] - p, z[1]) < 1e-9 ? '' : math(touch ? [v.X(z[0] * 1.24), v.Y(z[1] * 1.24) + 5] : [v.X(z[0] - 0.85 * u[1] + z[0] * 0.05), v.Y(z[1] + 0.85 * u[0] + z[1] * 0.05) + 5], n)); // 할선의 한쪽에 둔다
    g += [[5, 0], [-5, 0]].map((z) => square(v.P(z), 'p3')).join('');
    if (s && !axis) g += s.slice(0, touch ? 1 : 2).map((z) => dot(v.P(z), 'p1', 4.5)).join('') + (touch ? lab(s[0], 'X = Y = T') : lab(s[0], 'X') + lab(s[1], 'Y'));
    g += dot(v.P(P), 'p2', 5) + math([v.X(p) + (p > 12.5 ? -2 : 11), v.Y(0) + 18], p ? 'P' : 'P = M');
    const d = s && [s[0], s[1]].map((z) => Math.hypot(z[0] - p, z[1])); const ab = num(Math.abs(pw));
    const rows = [`방멱 |P − M|² − r² = ${num(p * p)} − 25 = ${num(pw)}`, `가로 할선: ${num(Math.abs(5 - p))} × ${num(5 + p)} = ${ab}`,
      axis ? '기운 할선이 가로 할선과 겹친다' : !s ? '기운 직선은 원과 만나지 않는다' : touch ? (p === 5 ? '기운 직선은 P에서 원에 접한다' : `기운 직선은 접선이고 |P − X|² = ${ab}`) : `기운 할선: |P − X||P − Y| ${d.every((x) => near(x, +x.toFixed(2))) ? '=' : '≈'} ${num(d[0])} × ${num(d[1])}, 곱 ${ab}`,
      p > 5 ? `접선의 길이의 제곱: |P − T|² = ${ab}` : p === 5 ? 'P가 원 위에 있으면 방멱은 0이다' : 'P가 안쪽에 있으면 방멱은 음수이다'];
    return rect(v.left, v.top, v.width, h, 'sm') + clip(v.left, v.top, v.width, h, g) + rows.map((r, i) => text([180, h + 30 + 21 * i], r)).join('');
  },
};
