// D_0 ⊇ D_1 ⊇ … ⊇ D_m 을 겹쳐 칠하고 그 안에 K_c 를 그린다. ρ = 2.5 이다(c 의 범위에서 |c| < ρ).
// D_j 의 경계 |f^j(z)| = ρ 는 원 |w| = ρ 를 w ↦ ±√(w − c) 로 j 번 당겨서 얻는다.
import { view, line, circle, math, text, n as num, claim, near } from '../lib/fig.mjs';
const RHO = 2.5;
function pull(curve, a, b) {
  const out = []; let px = 0; let py = 0;
  for (const [x, y] of [...curve, curve[0]]) { const u = x - a; const v = y - b; const r = Math.hypot(u, v); let p = Math.sqrt(Math.max(0, (r + u) / 2)); let q = Math.sqrt(Math.max(0, (r - u) / 2)) * (v < 0 ? -1 : 1); if (out.length && p * px + q * py < 0) { p = -p; q = -q; } out.push([p, q]); px = p; py = q; }
  const end = out.pop(); const neg = out.map(([p, q]) => [-p, -q]);
  return end[0] * out[0][0] + end[1] * out[0][1] < 0 ? [[...out, ...neg]] : [out, neg]; // c 를 한 바퀴 돌면 곡선 하나, 아니면 둘
}
function levels(m, a, b) { let cs = [Array.from({ length: 240 }, (_, i) => [RHO * Math.cos((i * Math.PI) / 120), RHO * Math.sin((i * Math.PI) / 120)])]; const all = [cs]; for (let j = 1; j <= m; j++) { cs = cs.flatMap((c) => pull(c, a, b)); all.push(cs); } return all; }
// 200번까지 |z| ≤ ρ 이면 칠한다. 벗어난 점은 집합까지의 거리 어림이 화소보다 작으면 칠한다(가는 가닥이 끊기지 않게).
function inside(x, y, a, b, px) {
  let p = 1; let q = 0;
  for (let i = 0; i < 200; i++) { const r = x * x + y * y; if (r > 1e4) return (Math.sqrt(r) * Math.log(r)) / Math.hypot(p, q) / 2 < 0.5 * px; [p, q] = [2 * (x * p - y * q), 2 * (x * q + y * p)]; const t = x * x - y * y + a; y = 2 * x * y + b; x = t; }
  return true;
}
const R = (a, b) => (1 + Math.sqrt(1 + 4 * Math.hypot(a, b))) / 2;
export default {
  height: 412,
  controls: [{ name: 'a', label: 'c의 실수부', min: -2, max: 0.6, step: 0.01, value: -1 }, { name: 'b', label: 'c의 허수부', min: -1.2, max: 1.2, step: 0.01, value: 0 }, { name: 'm', label: 'D_m의 m', min: 0, max: 7, step: 1, value: 3 }],
  check() {
    for (const [a, b] of [[0, 0], [-1, 0], [-0.12, 0.75], [0, 1], [-2, 0], [0.4, 0.4], [0.6, 1.2], [-2, -1.2], [-0.75, 0.1]]) {
      claim(Math.hypot(a, b) < RHO, '|c| < ρ'); const all = levels(6, a, b);
      all.forEach((cs, j) => cs.forEach((c, h) => { if (h < 4) for (let i = 0; i < c.length; i += 41) { let [x, y] = c[i]; for (let t = 0; t < j; t++) [x, y] = [x * x - y * y + a, 2 * x * y + b]; claim(near(Math.hypot(x, y), RHO, 1e-6), `|f^${j}(z)| = ρ`); if (j) claim(Math.hypot(...c[i]) < RHO, 'D_{m+1} 의 폐포는 D_m 에 든다'); } }));
      for (let x = -2.45; x < 2.5; x += 0.19) for (let y = 0.05; y < 2.5; y += 0.19) if (inside(x, y, a, b, 1e-9)) claim(Math.hypot(x, y) <= R(a, b) + 1e-6, '(5): K_c 는 C(0, R) 에 든다');
    }
    for (let t = 0; t < 360; t += 20) { const u = (t * Math.PI) / 180; claim(inside(0.999 * Math.cos(u), 0.999 * Math.sin(u), 0, 0, 1e-9) && !inside(1.001 * Math.cos(u), 1.001 * Math.sin(u), 0, 0, 1e-9), 'K_0 은 닫힌 단위 원판'); }
    claim(near(levels(3, 0, 0)[3][0][0][0], RHO ** (1 / 8), 1e-12) && inside(1.9, 0, -2, 0, 1e-9) && !inside(1.9, 0.01, -2, 0, 1e-9) && !inside(2, 0, -1, 0, 1e-9) && !inside(0, 1, -1, 0, 1e-9) && inside(1, 0, -1, 0, 1e-9), '예시의 점');
  },
  draw({ a, b, m }) {
    const v = view({ x: [-2.6, 2.6], y: [-2.6, 2.6], left: 10, top: 6 }); const k = v.k; const C = v.P([0, 0]); let s = '';
    const closed = (c) => { let [x, y] = v.P(c[0]).map(Math.round); x *= 1; let d = `M${x} ${y}`; let lx = x * 10; let ly = y * 10; for (const p of c) { const [X, Y] = v.P(p); const dx = Math.round(X * 10) - lx; const dy = Math.round(Y * 10) - ly; if (dx * dx + dy * dy < 200) continue; d += `l${dx / 10} ${dy / 10}`; lx += dx; ly += dy; } return d + 'z'; };
    for (const cs of levels(m, a, b)) s += `<path class="s1 f1 hair" d="${cs.map(closed).join('')}"/>`;
    let d = ''; const W = Math.ceil(R(a, b) * k) + 1; // (5) 때문에 C(0, R) 밖은 볼 필요가 없고, (4) 때문에 위 절반만 계산한다
    for (let r = 0; r <= W; r++) { let st = null; for (let q = -W; q <= W + 1; q++) { const on = q <= W && inside(q / k, r / k, a, b, 1 / k); if (on && st === null) st = q; if (!on && st !== null) { d += `M${num(C[0] + st - 0.5)} ${num(C[1] - r)}h${q - st}`; if (r) d += `M${num(C[0] - q + 0.5)} ${num(C[1] + r)}h${q - st}`; st = null; } } }
    const f = (x) => x.toFixed(2).replace('-', '−'); const c = `c = ${f(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b).toFixed(2)}i`;
    return s + line([10, C[1]], [350, C[1]], 'sm hair') + line([C[0], 6], [C[0], 346], 'sm hair') + `<path class="s2 pixels" d="${d}"/>` + circle(C, k * R(a, b), 's0 thin dash') + [-2, -1, 1, 2].map((x) => text([v.X(x), C[1] + 15], f(x).replace('.00', ''))).join('')
      + text([180, 364], c) + text([180, 384], `파랑: ${m ? `D₀부터 D${'₀₁₂₃₄₅₆₇'[m]}까지` : 'D₀'} (ρ = 2.5), 주황: 𝖪_c의 어림`.replace('𝖪_c', 'K<tspan class="sub" dy="3.5">c</tspan><tspan dy="-3.5">&#8203;</tspan>')) + text([180, 404], `점선: 반지름 R ≈ ${R(a, b).toFixed(3)}인 원`);
  },
};
