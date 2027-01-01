// c 를 300번까지 반복해 |z| > 2 가 되는지 보고, 벗어난 점은 집합까지의 거리 어림이 화소의 0.45배보다 작으면 칠한다(가는 실가닥이 끊기지 않게).
import { line, path, circle, rect, dot, math, text, clip, claim } from '../lib/fig.mjs';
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
// 위 그림은 c 와 상관없으므로 한 번만 계산한다. 켤레 대칭((3))으로 위 절반만 계산한다.
let cache;
function mandel() {
  if (cache) return cache; cache = '';
  for (let r = 0; r <= ROWS / 2; r++) { let s = -1; for (let c = 0; c <= COLS; c++) { const on = c < COLS && inside(X0 + (c + 0.5) / K, (ROWS / 2 - r) / K, 1 / K); if (on && s < 0) s = c; if (!on && s >= 0) { for (const y of r === ROWS / 2 ? [r] : [r, ROWS - r]) cache += `M${10 + s} ${y + 8}h${c - s}`; s = -1; } } }
  return cache;
}
export default {
  height: 612,
  controls: [{ name: 'a', label: 'c의 실수부', min: -2.1, max: 0.6, step: 0.01, value: -0.12 }, { name: 'b', label: 'c의 허수부', min: -1.2, max: 1.2, step: 0.01, value: 0.74 }],
  check() {
    for (let t = 0; t < 360; t += 5) { const u = (t * Math.PI) / 180; claim(inside(0.25 * Math.cos(u), 0.25 * Math.sin(u), 1e-9), 'C(0, 1/4) 은 집합 안에 있다'); claim(!inside(2.001 * Math.cos(u), 2.001 * Math.sin(u), 1e-9), 'C(0, 2) 밖은 집합 밖이다'); }
    for (const [x, want] of [[-2, true], [0.25, true], [0.27, false], [-2.01, false]]) claim(inside(x, 0, 1e-9) === want, `실수 ${x}`);
  },
  draw({ a, b }) {
    const X = (x) => 10 + K * (x - X0); const Y = (y) => 8 + ROWS / 2 - K * y;
    const tick = (x, y, t, o = [0, 17]) => dot([X(x), Y(y)], 'p0', 3.2) + text([X(x) + o[0], Y(y) + o[1]], t);
    // 아래: z 의 평면의 채워진 줄리아 집합(60번 반복)과 0 의 궤도. K_c 는 z ↦ −z 에 대칭이므로 위 절반만 계산한다.
    const k = 84; const cx = 180; const cy = 464; const W = 169; const V = 118; let d = '';
    for (let r = 0; r <= V; r++) { let s = -1; for (let q = -W; q <= W + 1; q++) { let on = false; if (q <= W) { let x = q / k; let y = r / k; let i = 0; for (; i < 60 && x * x + y * y <= 4; i++) { const t = x * x - y * y + a; y = 2 * x * y + b; x = t; } on = i === 60; } if (on && s === -1) s = q + W; if (!on && s >= 0) { const e = q + W; d += `M${cx - W + s} ${cy - r}h${e - s}`; if (r) d += `M${cx + W - e + 1} ${cy + r}h${e - s}`; s = -1; } } }
    const orbit = [[0, 0]]; let out = -1; for (let i = 1; i <= 300 && out < 0; i++) { const [x, y] = orbit.at(-1); const z = [x * x - y * y + a, 2 * x * y + b]; orbit.push(z); if (Math.hypot(...z) > 2 + 1e-9) out = i; }
    const Z = ([x, y]) => [cx + k * x, cy - k * y];
    const pts = orbit.slice(0, 40).map(Z);
    const num = (x) => x.toFixed(2).replace('-', '−'); const c = `c = ${num(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b).toFixed(2)}i`;
    return `<path class="s1 pixels" d="${mandel()}"/>` + line([2, Y(0)], [358, Y(0)], 'sm') + line([X(0), 4], [X(0), 322], 'sm')
      + circle([X(0), Y(0)], K / 4, 's0 thin dash') + tick(-2, 0, '−2', [4, 18]) + tick(0.25, 0, '1/4', [18, 17]) + tick(0, 1, 'i', [12, 4]) + tick(0, -1, '−i', [14, 5])
      + dot([X(a), Y(b)], 'p2', 6)
      + rect(10, cy - V - 4, 340, 2 * V + 8, 'sm') + clip(10, cy - V - 4, 340, 2 * V + 8, `<path class="s3 pixels" d="${d}"/>` + line([10, cy], [350, cy], 'sm') + line([cx, cy - V - 4], [cx, cy + V + 4], 'sm') + path(pts, 's2 thin') + pts.map((p) => dot(p, 'p2', 3)).join('') + dot(Z([0, 0]), 'p0', 4))
      + math([24, cy - V + 14], 'z') + text([180, 336], `${c}의 채워진 줄리아 집합과 0의 궤도`)
      + text([180, 606], out < 0 ? '0의 궤도가 300번까지 2를 넘지 않는다' : `0의 궤도가 ${out}번째에 2를 넘는다: c는 망델브로 집합 밖`);
  },
};
