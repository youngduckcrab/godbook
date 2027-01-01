// 꼭짓점이 (0, 0), (4, 0), (a, b), (2, 4), (0, 3) 인 볼록 격자다각형. a = 5, b = 2 가 항목의 예시이다.
import { view, path, circle, dot, square, math, text, claim, near } from '../lib/fig.mjs';
const poly = (a, b) => [[0, 0], [4, 0], [a, b], [2, 4], [0, 3]];
const cross = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
function points(V) { // 안쪽은 모든 변의 왼쪽, 경계는 그 가운데 어느 변 위
  const I = []; const B = []; for (let y = 0; y <= 4; y++) for (let x = 0; x <= 8; x++) { const m = Math.min(...V.map((p, i) => cross(p, V[(i + 1) % V.length], [x, y]))); if (m > 0) I.push([x, y]); else if (m === 0) B.push([x, y]); }
  return { I, B };
}
export default {
  height: 262,
  controls: [{ name: 'a', label: '꼭짓점 V의 가로 좌표', min: 4, max: 8, step: 1, value: 5 }, { name: 'b', label: '꼭짓점 V의 세로 좌표', min: 1, max: 4, step: 1, value: 2 }],
  check() {
    const gcd = (x, y) => (y ? gcd(y, x % y) : Math.abs(x));
    for (let a = 4; a <= 8; a++) for (let b = 1; b <= 4; b++) {
      const V = poly(a, b); const next = (i) => V[(i + 1) % 5]; V.forEach((p, i) => claim(cross(p, next(i), V[(i + 2) % 5]) > 0, '다섯 점은 볼록다각형의 꼭짓점이다'));
      const area = V.reduce((s, p, i) => s + p[0] * next(i)[1] - p[1] * next(i)[0], 0) / 2; const { I, B } = points(V);
      claim(B.length === V.reduce((s, p, i) => s + gcd(next(i)[0] - p[0], next(i)[1] - p[1]), 0), '경계의 격자점의 수는 최대공약수의 합이다'); claim(near(area, I.length + B.length / 2 - 1), `픽의 정리 (${a}, ${b})`);
    }
    const e = points(poly(5, 2)); claim(e.I.length === 11 && e.B.length === 10, '예시의 I 와 B');
  },
  draw({ a, b }) {
    const v = view({ x: [-0.5, 8.5], y: [-0.5, 4.5], top: 2 }); const V = poly(a, b); const { I, B } = points(V); const all = [];
    for (let y = 0; y <= 4; y++) for (let x = 0; x <= 8; x++) all.push(circle(v.P([x, y]), 1.8, 'p0 none'));
    const vol = I.length + B.length / 2 - 1;
    return all.join('') + path(V.map(v.P), 's0 f1', true) + I.map((p) => dot(v.P(p), 'p1', 5)).join('') + B.map((p) => square(v.P(p), 'p2', 4.5)).join('') + math([v.X(a) + 14, v.Y(b) + 5], 'V')
      + dot([60, 208], 'p1', 5) + text([70, 212], `내부의 격자점 ${I.length}개`, { 'text-anchor': 'start' }) + square([204, 208], 'p2', 4.5) + text([214, 212], `경계의 격자점 ${B.length}개`, { 'text-anchor': 'start' })
      + text([180, 242], `넓이 = I + B/2 − 1 = ${I.length} + ${B.length / 2} − 1 = ${vol}`);
  },
};
