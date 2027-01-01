// 꼭짓점 v1 = (0, 0), v2 = (1, 0), v3 = (t, √3/2) 의 삼각형에서 시작한 n 번째 단계. 첫 글자에 따라 세 조각으로 칠한다.
import { n as num, view, raw, math, text, claim, near } from '../lib/fig.mjs';
const H = Math.sqrt(3) / 2;
const corners = (t) => [[0, 0], [1, 0], [t, H]];
const level = (V, k) => { let ts = [V]; for (let i = 0; i < k; i++) ts = V.flatMap((v) => ts.map((t) => t.map((p) => [(p[0] + v[0]) / 2, (p[1] + v[1]) / 2]))); return ts; };
const area = ([a, b, c]) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
export default {
  height: 318,
  controls: [{ name: 'k', label: '단계 n', min: 0, max: 7, step: 1, value: 5 }, { name: 't', label: '꼭짓점 v₃ 옮기기', min: 0, max: 1, step: 0.05, value: 0.5 }],
  check() { for (const t of [0, 0.35, 0.5, 1]) for (let k = 0; k <= 7; k++) { const V = corners(t); claim(near(level(V, k).reduce((s, x) => s + area(x), 0), 0.75 ** k * area(V)), `단계 ${k} 의 넓이`); } },
  draw({ k, t }) {
    const v = view({ x: [0, 1], y: [0, H], left: 42, top: 26, width: 276 }); const V = corners(t); const all = level(V, k); const q = all.length / 3;
    const tri = (ts, c) => raw(ts.map((z) => 'M' + z.map((p) => v.P(p).map(num).join(' ')).join('L') + 'Z').join(''), `${c} none`);
    return (k ? [0, 1, 2].map((i) => tri(all.slice(i * q, (i + 1) * q), `p${i + 1}`)).join('') : tri(all, 'p0'))
      + math([28, 272], 'v_1') + math([334, 272], 'v_2') + math([v.X(t), 18], 'v_3')
      + text([180, 290], `작은 삼각형 ${3 ** k}개`) + text([180, 310], `넓이는 처음의 ${k ? (0.75 ** k * 100).toFixed(1) : 100}%`);
  },
};
