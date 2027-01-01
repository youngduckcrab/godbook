// 값이 p, q 인 계단함수(p = 1, q = −1 이면 항목의 예시의 h)와 부분합 s_N. 계수는 홀수 k 에서만 0 이 아니고 p = 1, q = −1 이면 s_N(h; x) = Σ 4/(πk) sin kx, 일반으로는 (p + q)/2 + (p − q)/2 · s_N(h; x).
import { view, line, path, circle, dot, math, text, claim, near } from '../lib/fig.mjs';
const sum = (N, x) => { let s = 0; for (let k = 1; k <= N; k += 2) s += (4 / (Math.PI * k)) * Math.sin(k * x); return s; };
export default {
  height: 286,
  controls: [{ name: 'N', label: 'N 바꾸기', min: 1, max: 41, step: 2, value: 7 }, { name: 'p', label: '오른쪽 값 c₊', min: -1.2, max: 1.2, step: 0.1, value: 1 }, { name: 'q', label: '왼쪽 값 c₋', min: -1.2, max: 1.2, step: 0.1, value: -1 }],
  check() {
    // 계수를 적분으로 다시 구한다: h 의 k 번째 사인 계수 = (2/π)∫_0^π sin kx dx
    for (let k = 1; k < 12; k++) { const M = 4000; let I = 0; for (let i = 0; i < M; i++) I += Math.sin((k * Math.PI * (i + 0.5)) / M) * (Math.PI / M); claim(near((2 / Math.PI) * I, k % 2 ? 4 / (Math.PI * k) : 0, 1e-4), `계수 ${k}`); }
    claim(sum(41, 0) === 0 && Math.abs(sum(41, 1) - 1) < 0.05, '0 에서 0, 1 에서는 1 에 가깝다');
  },
  draw({ N, p, q }) {
    const S = (x) => (p + q) / 2 + ((p - q) / 2) * sum(N, x); const mid = (p + q) / 2; const dec = (x) => String(Math.round(x * 100) / 100).replace('-', '−');
    const v = view({ x: [-4.1, 4.1], y: [-1.45, 1.45], left: 8, width: 344, top: 8, ky: 74 }); const pi = Math.PI;
    const seg = (a, b, y) => line(v.P([a, y]), v.P([b, y]), 's2 thick');
    const open = (x, y) => circle(v.P([x, y]), 3.5, 's2 hole'); const full = (x, y) => dot(v.P([x, y]), 'p2', 4.2);
    return line(v.P([-4.1, 0]), v.P([4.1, 0]), 'sm') + line(v.P([0, -1.45]), v.P([0, 1.45]), 'sm')
      + seg(-4.1, -pi, p) + seg(-pi, 0, q) + seg(0, pi, p) + seg(pi, 4.1, q)
      + path(Array.from({ length: 821 }, (_, i) => -4.1 + i / 100).map((x) => v.P([x, S(x)])), 's1')
      + (p === q ? '' : open(-pi, p) + full(-pi, q) + open(0, q) + full(0, p) + open(pi, p) + full(pi, q))
      + [-pi, 0, pi].map((x) => dot(v.P([x, mid]), 'p0', 4)).join('')
      + text([v.X(-pi) - 13, v.Y(0) + 17], '−π') + text([v.X(pi) + 11, v.Y(0) + 17], 'π') + text([v.X(0) + 10, v.Y(0) + 17], '0') + math([v.X(0) - 15, v.Y(p) + 4], 'c_+') + math([v.X(0) + 17, v.Y(q) + 5], 'c_−') + text([180, 276], `0과 ±π에서의 극한 (c₊ + c₋)/2 = ${dec(mid)}`)
      + line([98, 246], [120, 246], 's2 thick') + math([132, 250], 'f') + line([190, 246], [212, 246], 's1') + math([220, 250], `s_{${N}}`, { 'text-anchor': 'start' });
  },
};
