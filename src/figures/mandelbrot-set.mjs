// c 를 300번까지 반복해 |z| > 2 가 되는지 보고, 벗어난 점은 집합까지의 거리 어림이 화소의 0.45배보다 작으면 칠한다(가는 실가닥이 끊기지 않게).
import { line, circle, dot, text, claim } from '../lib/fig.mjs';
const K = 122; const X0 = -2.14; const Y0 = 1.26; const ROWS = 308; const COLS = 340;
function inside(x, y, px) {
  let a = 0; let b = 0; let da = 0; let db = 0;
  for (let i = 0; i < 300; i++) {
    [da, db] = [2 * (a * da - b * db) + 1, 2 * (a * db + b * da)];
    [a, b] = [a * a - b * b + x, 2 * a * b + y];
    const r = a * a + b * b;
    if (r > 1e6) return (Math.sqrt(r) * Math.log(r)) / Math.hypot(da, db) / 2 < 0.45 * px;
  }
  return true;
}
export default {
  height: 330,
  check() {
    for (let t = 0; t < 360; t += 5) { const u = (t * Math.PI) / 180; claim(inside(0.25 * Math.cos(u), 0.25 * Math.sin(u), 1e-9), 'C(0, 1/4) 은 집합 안에 있다'); claim(!inside(2.001 * Math.cos(u), 2.001 * Math.sin(u), 1e-9), 'C(0, 2) 밖은 집합 밖이다'); }
    for (const [x, want] of [[-2, true], [0.25, true], [0.27, false], [-2.01, false]]) claim(inside(x, 0, 1e-9) === want, `실수 ${x}`);
  },
  draw() {
    const half = []; // 켤레 대칭((3))으로 위 절반만 계산한다
    for (let r = 0; r <= ROWS / 2; r++) { const runs = []; let s = -1; for (let c = 0; c <= COLS; c++) { const on = c < COLS && inside(X0 + (c + 0.5) / K, (ROWS / 2 - r) / K, 1 / K); if (on && s < 0) s = c; if (!on && s >= 0) { runs.push([s, c - s]); s = -1; } } half.push(runs); }
    let d = ''; half.forEach((runs, r) => { for (const [s, w] of runs) for (const y of r === ROWS / 2 ? [r] : [r, ROWS - r]) d += `M${10 + s} ${y + 8}h${w}`; });
    const X = (x) => 10 + K * (x - X0); const Y = (y) => 8 + ROWS / 2 - K * y;
    const tick = (x, y, s, o = [0, 17]) => dot([X(x), Y(y)], 'p2', 3.2) + text([X(x) + o[0], Y(y) + o[1]], s);
    return `<path class="s1 pixels" d="${d}"/>` + line([2, Y(0)], [358, Y(0)], 'sm') + line([X(0), 4], [X(0), 322], 'sm')
      + circle([X(0), Y(0)], K / 4, 's2 dash') + tick(-2, 0, '−2', [4, 18]) + tick(0.25, 0, '1/4', [18, 17]) + dot([X(0), Y(0)], 'p2', 3.2) + text([X(0) - 9, Y(0) + 15], '0') + tick(0, 1, 'i', [12, 4]) + tick(0, -1, '−i', [14, 5]);
  },
};
