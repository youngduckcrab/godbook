// 표의 일곱 군을 그대로 무늬 하나에 적용한다. 칸의 값은 [행렬의 대각 성분, 평행이동의 분수 부분].
import { line, path, rect, dot, text, clip, claim, near } from '../lib/fig.mjs';
const I = [1, 1]; const J = [-1, -1]; const M = [1, -1]; const N = [-1, 1];
const GROUPS = [['p1', [[I, 0]]], ['p11g', [[I, 0], [M, 0.5]]], ['p11m', [[I, 0], [M, 0]]], ['p1m1', [[I, 0], [N, 0]]], ['p2', [[I, 0], [J, 0]]], ['p2mg', [[I, 0], [J, 0], [M, 0.5], [N, 0.5]]], ['p2mm', [[I, 0], [J, 0], [M, 0], [N, 0]]]];
const FLAG = [[0.04, 0.03], [0.04, 0.19], [0.21, 0.19], [0.21, 0.13], [0.1, 0.13], [0.1, 0.03]];
export default {
  height: 440,
  check() {
    const frac = (x) => ((x % 1) + 1) % 1;
    for (const [name, g] of GROUPS) for (const [A, s] of g) for (const [B, t] of g) claim(g.some(([C, u]) => C[0] === A[0] * B[0] && C[1] === A[1] * B[1] && near(frac(u), frac(s + A[0] * t))), `${name} 은 합성에 닫혀 있다`);
  },
  draw() {
    const u = 112; const x0 = 52; const w = 300;
    const rows = GROUPS.map(([name, g], i) => {
      const y = 28 + i * 54; const X = (x) => x0 + 38 + u * x;
      let s = '';
      for (const [A, t] of g) for (let k = -2; k <= 3; k++) {
        if (A === N) s += line([X((k + t) / 2), y - 23], [X((k + t) / 2), y + 23], 's2 dash'); // x = (k + t)/2 는 (−M, k + t) 의 거울
        s += path(FLAG.map(([p, q]) => [X(A[0] * p + k + t), y - u * A[1] * q]), A[0] * A[1] > 0 ? 's1 p1 thin' : 's1 hole', true);
      }
      const h = g.find(([A]) => A === M);
      const axis = h ? line([x0, y], [x0 + w, y], h[1] ? 's3 glide' : 's2 dash') : '';
      let c = ''; if (g.some(([A]) => A === J)) for (let k = -1; k <= 5; k++) c += dot([X(k / 2), y], 'p0', 4);
      return text([6, y + 5], name, { 'text-anchor': 'start' }) + clip(x0, y - 23, w, 46, axis + s + c);
    }).join('');
    const y = 406;
    return rows + line([10, y], [34, y], 's2 dash') + text([40, y + 4], '거울(반사축)', { 'text-anchor': 'start' })
      + line([130, y], [154, y], 's3 glide') + text([160, y + 4], '미끄럼 반사의 축', { 'text-anchor': 'start' })
      + dot([272, y], 'p0', 4) + text([281, y + 4], '180° 회전', { 'text-anchor': 'start' })
      + rect(10, y + 17, 12, 9, 's1 hole') + text([28, y + 26], '속이 빈 깃발은 뒤집힌 것', { 'text-anchor': 'start' });
  },
};
