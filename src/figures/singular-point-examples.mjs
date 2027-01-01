// (1) y² = x³ + x² 과 (2) y² = x³ 의 실수점. 원점을 지나는 직선 y = mx 를 돌리면 접선에서만 O 에서의 중복도가 3 이 된다.
import { view, line, path, rect, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
/** y² = x³ + c x² 에 y = mx 를 넣으면 x²(x − (m² − c)) = 0 이다. 기울기로 곡선을 매개하기도 한다. */
const other = (c, m) => { const x = m * m - c; return Math.abs(x) < 1e-9 ? null : [x, m * x]; };
const num = (x) => (Math.round(x * 1000) / 1000 + 0).toFixed(3).replace(/\.?0+$/, '').replace('-', '−');
export default {
  height: 336,
  controls: [{ name: 'm', label: '직선 y = mx의 기울기 m', min: -1.4, max: 1.4, step: 0.1, value: 0.5 }],
  check() {
    for (const c of [1, 0]) for (let i = -14; i <= 14; i++) {
      const m = i / 10; const f = (x) => x ** 3 + c * x * x - (m * x) ** 2; const e = 1e-4; const order = Math.abs(f(e)) < 10 * e ** 3 ? 3 : 2; const z = other(c, m); // 원점 가까이의 크기로 중복도를 읽는다
      claim(order === (z ? 2 : 3) && (z === null) === (c ? Math.abs(i) === 10 : i === 0), `접선에서만 중복도가 3 이다 (c = ${c}, m = ${m})`); if (z) claim(near(f(z[0]), 0) && near(z[1] ** 2, z[0] ** 3 + c * z[0] ** 2), '나머지 교점');
    }
  },
  draw({ m }) {
    const panel = (c, left, title) => {
      const v = view({ x: [-1.45, 2.35], y: [-3, 3], left, width: 166, top: 24 }); const h = v.height; const z = other(c, m);
      const curve = path(Array.from({ length: 121 }, (_, i) => { const t = ((i - 60) / 60) * 1.9; const x = t * t - c; return v.P([x, t * x]); }), 's1 thick');
      const g = line(v.P([-2, 0]), v.P([3, 0]), 'sm') + line(v.P([0, -4]), v.P([0, 4]), 'sm') + (c ? [1, -1] : [0]).map((k) => line(v.P([-3, -3 * k]), v.P([3, 3 * k]), 's3 dash')).join('') + curve + line(v.P([-3, -3 * m]), v.P([3, 3 * m]), 's2')
        + dot(v.P([0, 0]), 'p0', 4.5) + (z ? dot(v.P(z), 'p2', 5) : '') + math([v.X(0) - (c ? 2 : 11), v.Y(0) + (c ? 22 : 18)], 'O');
      const mid = left + 83; return text([mid, 15], title) + rect(left, 24, 166, h, 'sm') + clip(left, 24, 166, h, g) + text([mid, h + 46], z ? 'O에서의 중복도 2' : 'O에서의 중복도 3: 접선') + text([mid, h + 66], z ? `나머지 점 (${num(z[0])}, ${num(z[1])})` : 'O에서만 만난다');
    };
    return panel(1, 10, '마디점: y² = x³ + x²') + panel(0, 184, '첨점: y² = x³');
  },
};
