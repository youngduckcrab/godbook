// 네 함수마다 왼쪽은 정의역과 그 안의 눈금 곡선, 오른쪽은 그 상이다. 곡선은 점마다 함수를 적용해 그린다.
import { view, line, path, circle, rect, text, clip, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const pol = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const inv = (z) => { const d = z[0] ** 2 + z[1] ** 2; return [z[0] / d, -z[1] / d]; };
const exp = ([x, y]) => pol(Math.exp(x), y); const pow = (z, m) => { let w = z; for (let i = 1; i < m; i++) w = mul(w, z); return w; };
const q = (z) => { const w = inv(z); return [z[0] + w[0], z[1] + w[1]]; };
const koebe = (z) => { const u = [1 - z[0], -z[1]]; return mul(z, inv(mul(u, u))); };
const run = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + ((b - a) * i) / n));
const W = 164; const H = 128; const ROW = 158;
export default {
  height: 656,
  controls: [{ name: 'j', label: '띠의 폭 β = jπ/4의 j', min: 1, max: 8, step: 1, value: 4 }, { name: 'm', label: '거듭제곱의 지수 m', min: 1, max: 4, step: 1, value: 2 }, { name: 'R', label: '원 |z| = R의 R', min: 1, max: 2.5, step: 0.05, value: 1.5 }],
  check() {
    for (let j = 1; j <= 8; j++) for (const x of [-1.5, 0, 0.8]) for (const s of [0.1, 0.5, 0.9]) { const b = (j * PI) / 4; const w = mul(pol(1, -b / 2), exp([x, s * b])); claim(near(Math.log(Math.hypot(...w)), x) && near(b / 2 + Math.atan2(w[1], w[0]), s * b), '(2): 역함수의 식'); }
    for (let m = 1; m <= 4; m++) for (const t of [0.1, 0.7, 1.5]) { const w = pow(pol(1.2, t), m); const u = pol(1.2 ** m, m * t); claim(near(w[0], u[0]) && near(w[1], u[1]) && (m * PI) / 2 <= 2 * PI, '(3): 편각이 m배'); }
    for (let r = 1; r <= 2.5; r += 0.05) for (let t = 0; t < 6.2; t += 0.3) { const [x, y] = q(pol(r, t)); claim(near(y, (1 - r ** -2) * r * Math.sin(t)) && (r === 1 ? Math.abs(x) <= 2 : near((x / (r + 1 / r)) ** 2 + (y / (r - 1 / r)) ** 2, 1, 1e-7)), '(4): 원의 상은 타원'); }
    for (let r = 0.1; r < 1; r += 0.2) for (let t = 0; t < 6.2; t += 0.3) { const z = pol(r, t); const [x, y] = koebe(z); const g = mul([1 + z[0], z[1]], inv([1 - z[0], -z[1]])); const h = mul(g, g); claim(near(x, h[0] / 4 - 0.25, 1e-7) && near(y, h[1] / 4, 1e-7) && g[0] > 0, '(5): 쾨베 함수'); }
    claim(near(koebe([-0.999999, 0])[0], -0.25, 1e-6), '반직선은 −1/4 에서 시작한다');
  },
  draw({ j, m, R }) {
    const b = (j * PI) / 4; let s = '';
    const pair = (i, title, vx, vy, wx, wy, left, right) => {
      const y = 24 + i * ROW; const A = view({ x: vx, y: vy, left: 10, top: y, width: W }); const B = view({ x: wx, y: wy, left: 186, top: y, width: W });
      const box = (v, x, t) => clip(x, y, W, H, t(v) + line([x, v.Y(0)], [x + W, v.Y(0)], 'sm hair') + line([v.X(0), y], [v.X(0), y + H], 'sm hair')) + rect(x, y, W, H, 'sm');
      s += text([180, y - 7], title) + box(A, 10, left) + box(B, 186, right);
    };
    const win = (k, x0 = -k, up = 0) => [[x0, x0 + 2 * k], [(-k * H) / W + up, (k * H) / W + up]]; const P = (v, pts, c, z) => path(pts.map(v.P), c, z);
    const sect = (v, a) => P(v, [[0, 0], ...run(0, a, 48, (t) => pol(30, t))], 'f3 none', true) + line(v.P([0, 0]), v.P(pol(30, 0)), 's0 dash') + line(v.P([0, 0]), v.P(pol(30, a)), 's0 dash');
    const five = [1, 2, 3, 4, 5];
    // (2)
    const [x1, y1] = win(4.25, -5, 3.1); const ver = [-2, -1, -0.5, 0, 0.5, 1];
    const beta = ['π/4', 'π/2', '3π/4', 'π', '5π/4', '3π/2', '7π/4', '2π'][j - 1];
    pair(0, `exp: Strip(0, ${beta}) → Sect(0, ${beta})`, x1, y1, ...win(4.25),
      (v) => P(v, [[-20, 0], [20, 0], [20, b], [-20, b]], 'f3 none', true) + [0, b].map((h) => line(v.P([-20, h]), v.P([20, h]), 's0 dash')).join('') + five.map((h) => P(v, [[-20, (h * b) / 6], [20, (h * b) / 6]], 's1 thin')).join('') + ver.map((x) => P(v, [[x, 0], [x, b]], 's2 thin')).join(''),
      (v) => sect(v, b) + five.map((h) => P(v, [exp([-20, (h * b) / 6]), exp([3, (h * b) / 6])], 's1 thin')).join('') + ver.map((x) => P(v, run(0, b, 60, (t) => exp([x, t])), 's2 thin')).join(''));
    // (3)
    const rad = [0.4, 0.6, 0.8, 1, 1.2];
    const quarter = (v, n) => sect(v, (n * PI) / 2) + five.map((h) => P(v, [[0, 0], pol(9, (n * h * PI) / 12)], 's1 thin')).join('') + rad.map((r) => P(v, run(0, PI / 2, 60, (t) => pow(pol(r, t), n)), 's2 thin')).join('');
    pair(1, `z${['', '', '²', '³', '⁴'][m]}: Sect(0, π/2) → Sect(0, ${['', 'π/2', 'π', '3π/2', '2π'][m]})`, ...win(2.2), ...win(2.2), (v) => quarter(v, 1), (v) => quarter(v, m));
    // (4)
    const ang = Array.from({ length: 12 }, (_, i) => (i * PI) / 6); const around = (v, f, r, c) => P(v, run(0, 2 * PI, f === koebe ? 240 : 96, (t) => f(pol(r, t))), c, true); const id = (z) => z; const lines = (v, f, r0, r1) => ang.map((t) => P(v, run(r0, r1, 40, (r) => f(pol(r, t))), 's1 thin')).join('');
    const full = (x, y) => rect(x, y, 400, H, 'f3'); const Y = (i) => 24 + i * ROW;
    pair(2, `z + 1/z: {|z| > 1} → ℂ − J₀`, ...win(3.6), ...win(3.6),
      (v) => `<path class="f3" fill-rule="evenodd" d="M0 ${Y(2)}h400v${H}h-400z${run(0, 2 * PI, 72, (t) => v.P(pol(1, t))).map((p, i) => `${i ? 'L' : 'M'}${p.map((x) => x.toFixed(1)).join(' ')}`).join('')}z"/>` + lines(v, id, 1, 6) + [1.25, 2, 2.5].map((r) => around(v, id, r, 's2 thin')).join('') + around(v, id, 1, 's0 dash') + around(v, id, R, 's2 thick'),
      (v) => full(0, Y(2)) + lines(v, q, 1, 6) + [1.25, 2, 2.5].map((r) => around(v, q, r, 's2 thin')).join('') + line(v.P([-2, 0]), v.P([2, 0]), 's0 thick') + around(v, q, R, 's2 thick'));
    // (5)
    pair(3, '쾨베 함수 z/(1 − z)²: 𝔻 → 반직선을 뺀 평면', ...win(1.5), ...win(2.6, -1.9),
      (v) => circle(v.P([0, 0]), v.k, 's0 dash f3') + lines(v, id, 0, 0.995) + [0.2, 0.4, 0.6, 0.8].map((r) => around(v, id, r, 's2 thin')).join(''),
      (v) => full(0, Y(3)) + ang.map((t) => P(v, run(0, 1, 60, (u) => koebe(pol(0.998 * (1 - (1 - u) ** 2), t))).filter((z) => Math.hypot(...z) < 60), 's1 thin')).join('') + [0.2, 0.4, 0.6, 0.8].map((r) => around(v, koebe, r, 's2 thin')).join('') + line(v.P([-20, 0]), v.P([-0.25, 0]), 's0 thick'));
    return s + text([180, 647], R === 1 ? 'R = 1: 단위원은 두 겹으로 접혀 선분 J₀이 된다' : `굵은 원 |z| = ${+R.toFixed(2)} → 두 반지름이 ${(R + 1 / R).toFixed(3)}, ${(R - 1 / R).toFixed(3)}인 타원`);
  },
};
