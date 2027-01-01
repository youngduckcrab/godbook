// 위: x' = (x₂, −sin x₁ − k x₂) 의 (x₁, x₂) 평면. 회색은 k = 0 일 때의 에너지 준위선, 파란 선은 (0, b) 에서 출발한 해(예시의 "맨 아래에서 밀어 준 진자").
// 아래: 그 해가 지나는 각. k = 0 이면 궤도를 에너지의 식에서, k > 0 이면 4차 룽게–쿠타로 그린다.
import { view, line, path, circle, dot, arrow, math, text, clip, claim, near } from '../lib/fig.mjs';
const PI = Math.PI;
const E = (x, y) => (y * y) / 2 + 1 - Math.cos(x);
const F = (k, x, y) => [y, -Math.sin(x) - k * y];
function rk(k, [x, y], h) { const a = F(k, x, y); const b = F(k, x + (h / 2) * a[0], y + (h / 2) * a[1]); const c = F(k, x + (h / 2) * b[0], y + (h / 2) * b[1]); const d = F(k, x + h * c[0], y + h * c[1]); return [x + (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + d[0]), y + (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + d[1])]; }
// 에너지 c 의 준위선: c < 2 이면 −π 와 π 사이의 닫힌 곡선(x₁ = A sin s 로 매개), c ≥ 2 이면 위쪽 그래프
const closed = (c) => { const A = Math.acos(1 - c); return Array.from({ length: 121 }, (_, i) => { const s = (2 * PI * i) / 120; const x = A * Math.sin(s); return [x, Math.sign(Math.cos(s)) * Math.sqrt(Math.max(0, 2 * (c - 1 + Math.cos(x))))]; }); };
const upper = (c, a, b) => Array.from({ length: 121 }, (_, i) => { const x = a + ((b - a) * i) / 120; return [x, Math.sqrt(Math.max(0, 2 * (c - 1 + Math.cos(x))))]; });
const X0 = -1.35 * PI; const X1 = 3.35 * PI;
export default {
  height: 352,
  controls: [{ name: 'b', label: '처음 각속도 b', min: 0, max: 3, step: 0.05, value: 1.4 }, { name: 'k', label: '마찰 k', min: 0, max: 0.5, step: 0.05, value: 0 }],
  check() {
    for (const [a, T] of [[0.5, 6.38], [1.5, 7.3], [3, 16.16]]) { let z = [a, 0]; let t = 0; const h = 0.002; do { z = rk(0, z, h); t += h; } while (!(z[1] >= 0 && t > 1)); claim(near(2 * t, T, 0.011), `주기 (a = ${a})`); }
    for (const b of [0.5, 1.4, 1.95, 2.2, 3]) { let z = [0, b]; let m = 0; for (let i = 0; i < 2000; i++) { z = rk(0, z, 0.01); m = Math.max(m, z[0]); claim(near(E(...z), (b * b) / 2, 1e-6), '에너지가 변하지 않는다'); } claim(b < 2 ? near(m, 2 * Math.asin(b / 2), 1e-3) : m > PI, `가장 큰 각 (b = ${b})`); }
    for (const x of [-3, -1, 0, 2, 3.1]) for (const s of [-0.97, 0.5, 0.97]) { let z = [x, s * Math.sqrt(2 * (1 + Math.cos(x)))]; for (let i = 0; i < 6000; i++) z = rk(0.3, z, 0.02); claim(Math.hypot(...z) < 1e-3, '마찰이 있으면 E < 2 에서 (0, 0) 으로'); }
    for (const b of [2]) for (const x of [-2, 0, 1]) claim(near(2 * Math.cos(x / 2), Math.sqrt(2 * (1 + Math.cos(x)))) && near(E(0, b), 2), '에너지가 2인 해의 식');
  },
  draw({ b, k }) {
    const v = view({ x: [X0, X1], y: [-3.25, 3.25], left: 6, top: 6, width: 348, ky: 32 }); const c = (b * b) / 2; const P = v.P;
    const shift = (pts, m, s = 1) => pts.map(([x, y]) => P([x + 2 * PI * m, s * y]));
    let g = '';
    for (const e of [0.5, 1.2]) for (const m of [0, 1]) g += path(shift(closed(e), m), 'sm hair', true);
    for (const e of [3, 4.5]) for (const s of [1, -1]) g += path(shift(upper(e, X0, X1), 0, s), 'sm hair');
    for (const s of [1, -1]) for (const m of [-1, 0, 1, 2]) g += path(shift(upper(2, -PI, PI), m, s), 's0 thin dash');
    let lo = 0; let hi = 0; let note;
    if (b === 0) note = ['(0, 0)은 평형점이다', '움직이지 않는다'];
    else if (k === 0) {
      if (b < 2) { hi = Math.acos(1 - c); lo = -hi; g += path(closed(c).map(P), 's1 thick', true) + (b < 0.3 ? '' : arrow(P([0, -b]), [-1, 0], 'p1', 6) + arrow(P([hi, 0]), [0, 1], 'p1', 6)); note = ['에너지가 2보다 작다: 주기해', `가장 큰 각은 약 ${hi.toFixed(2)}`]; }
      else if (near(b, 2)) { hi = PI; lo = -PI; g += path(upper(2, -PI, PI).map(P), 's1 thick') + arrow(P([1.2, 2 * Math.cos(0.6)]), [1, Math.sin(0.6)], 'p1', 6); note = ['에너지가 2이다: (π, 0)으로 다가간다', '꼭대기에 닿지는 않는다']; }
      else { hi = 9; g += path(upper(c, X0, X1).map(P), 's1 thick') + arrow(P([2 * PI, b]), [1, 0], 'p1', 6) + arrow(P([0.9, upper(c, 0.9, 1)[0][1]]), [1, Math.sin(0.9) / upper(c, 0.9, 1)[0][1]], 'p1', 6); note = ['에너지가 2보다 크다', '한 방향으로 끝없이 돈다']; }
    } else {
      let z = [0, b]; const o = [z]; for (let i = 0; i < 3000 && Math.hypot(z[0] - 2 * PI * Math.round(z[0] / (2 * PI)), z[1]) > 0.02 && z[0] < X1 + 1; i++) { z = rk(k, z, 0.05); o.push(z); lo = Math.min(lo, z[0]); hi = Math.max(hi, z[0]); }
      const q = o[Math.min(14, o.length - 1)]; const f = F(k, ...q);
      g += path(o.filter((_, i) => i % 2 === 0 || i === o.length - 1).map(P), 's1') + arrow(P(q), [f[0], -f[1]], 'p1', 6);
      note = b < 2 - 1e-9 ? ['처음 에너지가 2보다 작다', '(0, 0)으로 수렴한다'] : ['처음 에너지가 2 이상이다', '(5)의 가정을 벗어난다'];
    }
    const eq = [-1, 0, 1, 2, 3].map((m) => m % 2 ? circle(P([m * PI, 0]), 3.4, 's0 hole') : dot(P([m * PI, 0]), 'p0', 4)).join('');
    const lab = [[-1, '−π'], [0, '0'], [1, 'π'], [2, '2π'], [3, '3π']].map(([m, s]) => text([v.X(m * PI), v.Y(-3.25) + 15], s)).join('');
    // 진자: 막대의 끝이 지나는 각
    const C = [66, 284]; const R = 34; const at = (a, r = R) => [C[0] + r * Math.sin(a), C[1] + r * Math.cos(a)];
    const full = hi > PI + 1e-9; const arc = (a, e, r) => Array.from({ length: 61 }, (_, i) => at(a + ((e - a) * i) / 60, r));
    let p = circle(C, R, 'sm dash');
    if (full) p += circle(C, R, 's1 thick') + arrow(at(0.5), [Math.cos(0.5), -Math.sin(0.5)], 'p1', 6);
    else if (hi > 0) p += path([C, ...arc(lo, hi)], 'f1 none', true) + path(arc(lo, hi), 's1 thick') + (near(hi, PI) ? circle(at(PI), 3.6, 's1 hole') : line(C, at(hi), 's1 thin') + line(C, at(lo), 's1 thin'));
    p += line(C, at(0), 's0') + dot(at(0), 'p0', 5.5) + dot(C, 'p0', 2.5);
    const o = { 'text-anchor': 'start' }; const num = (x) => String(Math.round(x * 1000) / 1000);
    return `<g>${line(P([X0, 0]), P([X1, 0]), 'sm')}${line(P([0, -3.25]), P([0, 3.25]), 'sm')}</g>` + clip(6, 6, 348, v.height, g) + eq + dot(P([0, b]), 'p1', 4.5)
      + math([v.X(0) - 18, v.Y(3.25) + 13], 'x_2') + math([v.X(X1) - 10, v.Y(0) - 8], 'x_1') + lab + p
      + text([132, 262], `처음 에너지 b²/2 = ${num(c)}`, o) + text([132, 284], note[0], o) + text([132, 306], note[1], o) + text([66, 342], '지나는 각');
  },
};
