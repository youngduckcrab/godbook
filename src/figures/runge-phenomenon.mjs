// f(x) = 1/(1 + 25x²) 의 2m 개 마디에서의 보간다항식. 마디는 (1 − λ)·(등간격 마디) + λ·(체비쇼프 마디) 이다. λ = 0 이면 P_m, λ = 1 이면 Q_{2m−1}.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const f = (x) => 1 / (1 + 25 * x * x);
const nodes = (m, l) => Array.from({ length: 2 * m }, (_, i) => (1 - l) * (-1 + (2 * i) / (2 * m - 1)) - l * Math.cos(((2 * i + 1) * Math.PI) / (4 * m)));
// 무게중심 꼴
function poly(X) { const w = X.map((x, i) => X.reduce((a, y, j) => (i === j ? a : a / (2 * (x - y))), 1)); return (x) => { let a = 0; let b = 0; for (let i = 0; i < X.length; i++) { const e = x - X[i]; if (Math.abs(e) < 1e-13) return f(X[i]); a += (w[i] * f(X[i])) / e; b += w[i] / e; } return a / b; }; }
const grid = Array.from({ length: 401 }, (_, i) => -1 + i / 200);
// 마디가 0 에 대해 대칭이므로 [0, 1] 만 본다([−1, 1] 의 점 4001 개와 같다)
const err = (p) => { let a = 0; for (let i = 0; i <= 2000; i++) a = Math.max(a, Math.abs(f(i / 2000) - p(i / 2000))); return a; };
export default {
  height: 352,
  controls: [{ name: 'm', label: 'm 바꾸기 (마디 2m개)', min: 1, max: 10, step: 1, value: 5 }, { name: 'l', label: '마디를 옮긴 정도 λ', min: 0, max: 1, step: 0.05, value: 0 }],
  check() {
    for (let m = 1; m <= 15; m++) { const p = poly(nodes(m, 0)); const q = (s) => { let r = 1; for (let j = 1; j <= m; j++) r *= s - ((2 * j - 1) / (2 * m - 1)) ** 2; return r; }; for (const x of [0.013, 0.37, 0.71, 1 - 1 / (2 * m - 1)]) { const e = q(x * x) / (q(-1 / 25) * (1 + 25 * x * x)); claim(near(f(x) - p(x), e, 1e-7 * (1 + Math.abs(e))), `오차의 식 (m = ${m})`); } }
    for (const [m, e] of [[5, 0.26], [10, 6.0], [15, 205]]) { const x = 1 - 1 / (2 * m - 1); claim(near(Math.abs(f(x) - poly(nodes(m, 0))(x)), e, e * 0.02), `예시의 오차 (m = ${m})`); }
    claim(near(poly(nodes(1, 0))(0.3), 1 / 26), 'm = 1'); let a = 1; for (let m = 2; m <= 10; m++) { const e = err(poly(nodes(m, 1))); claim(e < a, '체비쇼프 마디의 오차가 줄어든다'); a = e; } claim(a < 0.05 && err(poly(nodes(10, 0))) > 6, 'm = 10 의 두 오차');
    for (let m = 1; m <= 10; m++) for (let j = 0; j <= 20; j++) { const X = nodes(m, j / 20); claim(X.every((x, i) => Math.abs(x) <= 1 && (i === 0 || X[i - 1] < x)), '마디가 서로 다르고 [−1, 1] 에 든다'); }
  },
  draw({ m, l }) {
    const v = view({ x: [-1, 1], y: [-0.75, 1.55], left: 26, top: 8, width: 308, ky: 110 }); const P = v.P; const X = nodes(m, l); const p = poly(X); const e = err(p);
    const which = l === 0 ? ['등간격 마디', `P_{${m}}`] : near(l, 1) ? ['체비쇼프 마디', `Q_{${2 * m - 1}}`] : ['사이에 놓은 마디', '보간다항식']; const o = { 'text-anchor': 'start' };
    return line(P([-1, 0]), P([1, 0]), 'sm') + line(P([0, -0.75]), P([0, 1.55]), 'sm') + path(grid.filter((_, i) => i % 4 === 0).map((x) => P([x, f(x)])), 's0') + clip(20, 8, 320, v.height, path(grid.map((x) => P([x, Math.max(-9, Math.min(9, p(x)))])), 's1'))
      + X.map((x) => line(P([x, 0]), [v.X(x), v.Y(0) + 5], 's2') + dot(P([x, f(x)]), 'p2', 3.8)).join('')
      + text([v.X(-1), v.Y(0) + 20], '−1') + text([v.X(1), v.Y(0) + 20], '1') + text([v.X(0) + 9, v.Y(0) + 20], '0') + text([v.X(0) + 10, v.Y(1) - 7], '1')
      + line([30, 282], [52, 282], 's0') + math([58, 286], 'f', o) + line([86, 282], [108, 282], 's1') + (which[1][1] === '_' ? math([114, 286], which[1], o) : text([114, 286], which[1], o)) + dot([200, 282], 'p2', 3.8) + text([210, 286], which[0], o)
      + text([180, 318], `마디 ${2 * m}개, 차수 ${2 * m - 1} 이하`) + text([180, 340], `[−1, 1]에서의 가장 큰 오차: 약 ${e < 0.1 ? e.toFixed(3) : e.toFixed(2)}`);
  },
};
