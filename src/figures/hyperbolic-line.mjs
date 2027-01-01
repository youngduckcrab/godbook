// 고정한 점 z = 1 + 2i 와 움직이는 점 w 를 지나는 쌍곡 직선. 계수는 (3)의 외적이다.
import { view, line, circle, dot, rect, math, text, clip, claim, near } from '../lib/fig.mjs';
const Z = [1, 2];
const coef = (z, w) => { const p = z[0] ** 2 + z[1] ** 2; const q = w[0] ** 2 + w[1] ** 2; return [z[0] - w[0], q - p, p * w[0] - q * z[0]]; };
const shape = ([a, b, c]) => ({ m: -b / (2 * a), R: Math.sqrt(b * b - 4 * a * c) / (2 * Math.abs(a)) });
const f = (x) => String(+x.toFixed(2)).replace('-', '−');
export default {
  height: 300,
  controls: [{ name: 'x', label: 'w의 실수부', min: -2, max: 6, step: 0.5, value: 4 }, { name: 'y', label: 'w의 허수부', min: 0.5, max: 4, step: 0.5, value: 1 }],
  check() {
    for (let x = -2; x <= 6; x += 0.5) for (let y = 0.5; y <= 4; y += 0.5) {
      const w = [x, y]; if (x === 1 && y === 2) { claim(coef(Z, w).every((t) => t === 0), '같은 점이면 식이 없다'); continue; }
      const k = coef(Z, w); const sh = Math.sinh(Math.acosh(1 + ((x - 1) ** 2 + (y - 2) ** 2) / (4 * y))); claim(near(k[1] ** 2 - 4 * k[0] * k[2], 4 * (2 * y * sh) ** 2, 1e-7), '(3)의 판별식');
      if (x === 1) claim(near(-k[2] / k[1], 1), '세로 쌍곡 직선 Re z = 1'); else { const { m, R } = shape(k); for (const p of [Z, w]) claim(near(Math.hypot(p[0] - m, p[1]), R, 1e-9), '두 점이 반원 위에 있다'); }
    }
    const { m, R } = shape(coef(Z, [4, 1])); claim(near(m, 2) && near(R * R, 5), '예시: |z − 2| = √5');
  },
  draw({ x, y }) {
    const v = view({ x: [-3, 7], y: [0, 5.2], left: 10, top: 8 }); const w = [x, y]; const k = coef(Z, w); const same = x === 1 && y === 2;
    let s = line(v.P([1, 0]), v.P([1, 9]), 'sm hair'); for (const m of [-1, 0, 1, 2, 3.5]) s += circle(v.P([m, 0]), v.k * Math.hypot(1 - m, 2), 'sm hair'); // z 를 지나는 다른 쌍곡 직선들
    let info = ['w = z이면 지나는 쌍곡 직선이 하나로 정해지지 않는다', '서로 다른 두 점을 골라야 한다']; let ends = '';
    if (!same) {
      const g = x === 1 ? null : shape(k); s += g ? circle(v.P([g.m, 0]), v.k * g.R, 's2 thick') : line(v.P([1, 0]), v.P([1, 9]), 's2 thick'); const es = g ? [g.m - g.R, g.m + g.R] : [1];
      for (const e of es) if (e > -3 && e < 7) ends += rect(v.X(e) - 4, v.Y(0) - 4, 8, 8, 's2 hole');
      if (g && g.m > -3 && g.m < 7) ends += dot(v.P([g.m, 0]), 'p0', 3);
      const r2 = g && f(g.R ** 2); info = g ? [`반원: 중심 ${f(g.m)}, 반지름 ${f(g.R)}`, `이상점(네모): 실수축의 ${f(es[0])}, ${f(es[1])}`] : ['세로 쌍곡 직선: 실수부가 1', '이상점: 실수축의 1(네모), 그리고 [1 : 0]'];
    }
    const P = v.P(w); const q = v.P(Z); const left = x < 1 || (x === 1 && y > 2);
    return clip(10, 8, 340, v.height, s) + line([10, v.Y(0)], [350, v.Y(0)], 's0') + ends + [-2, 0, 2, 4, 6].map((t) => text([v.X(t), v.Y(0) + 19], f(t))).join('')
      + dot(q, 'p1', 4.5) + (same ? '' : dot(P, 'p2', 4.5)) + math([q[0] + (left ? 12 : -12), q[1] - 6], 'z') + (same ? '' : math([P[0] + (left ? -12 : 12), P[1] - 6], 'w'))
      + text([180, 244], same ? 'w = z = 1 + 2i' : `z = 1 + 2i, w = ${x ? `${f(x)} + ` : ''}${y === 1 ? '' : f(y)}i, (a, b, c) = (${k.map(f).join(', ')})`) + text([180, 266], info[0]) + text([180, 288], info[1]);
  },
};
