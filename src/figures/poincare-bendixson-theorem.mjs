// f(x) = λ(1 − ‖x‖²)x + Jx, J(x₁, x₂) = (−x₂, x₁). λ = 1 이 예시의 방정식. 해는 극좌표로 r² = 1/(1 + (1/a² − 1)e^{−2λt}), 각은 t.
// 초록 띠 K = {1/4 ≤ ‖z‖² ≤ 7/4} 에는 평형점이 없고 해가 갇힌다. 가로 선분은 횡단 선분이다.
import { view, line, path, circle, dot, arrow, math, text, claim, near } from '../lib/fig.mjs';
const R0 = 0.5; const R1 = Math.sqrt(7) / 2; const rad = (l, a, t) => 1 / Math.sqrt(1 + (1 / (a * a) - 1) * Math.exp(-2 * l * t));
const f = (l, [x, y]) => { const q = l * (1 - x * x - y * y); return [q * x - y, q * y + x]; };
export default {
  height: 396,
  controls: [{ name: 'a', label: '출발점 (a, 0)', min: 0.5, max: 1.3, step: 0.05, value: 0.5 }, { name: 'l', label: 'λ 바꾸기', min: 0.02, max: 1, step: 0.02, value: 0.06 }],
  check() {
    for (const l of [0.02, 0.06, 0.5, 1]) for (const a of [0.5, 0.8, 1, 1.3]) {
      const h = 1e-4; for (const t of [0.3, 2, 9]) { const P = (t) => [rad(l, a, t) * Math.cos(t), rad(l, a, t) * Math.sin(t)]; const [p, q, z] = [P(t - h), P(t + h), P(t)]; const w = f(l, z); claim(near((q[0] - p[0]) / (2 * h), w[0], 1e-6) && near((q[1] - p[1]) / (2 * h), w[1], 1e-6), '해의 식'); }
      let m = a; for (let k = 1; k < 20; k++) { const r = rad(l, a, 2 * Math.PI * k); claim(Math.abs(1 - r) <= Math.abs(1 - m) && (1 - r) * (1 - a) >= 0 && r >= R0 - 1e-12 && r <= R1, '도착점이 한쪽으로만 나아간다'); m = r; }
      for (let r = R0; r <= R1; r += 0.05) claim(f(l, [r, 0])[1] > 0.49, '선분을 가로지르고 평형점이 아니다');
      for (let i = 0; i < 24; i++) { const u = [Math.cos(i), Math.sin(i)]; const dot2 = (r) => { const w = f(l, [r * u[0], r * u[1]]); return w[0] * u[0] + w[1] * u[1]; }; claim(dot2(R0) > 0 && dot2(R1) < 0, '띠의 두 경계에서 안쪽을 향한다'); }
    }
  },
  draw({ a, l }) {
    const v = view({ x: [-1.5, 1.5], y: [-1.45, 1.45], left: 10, top: 4 }); const P = v.P; const O = P([0, 0]); const k = v.k;
    const turns = 8; const M = 64 * turns; const at = (t) => { const r = rad(l, a, t); return [r * Math.cos(t), r * Math.sin(t)]; };
    let s = circle(O, R1 * k, 'f3 none') + `<circle cx="${O[0]}" cy="${O[1]}" r="${R0 * k}" class="hole none"/>` + circle(O, R1 * k, 's3 thin') + circle(O, R0 * k, 's3 thin');
    for (const r of [R0, R1]) for (let i = 0; i < 8; i++) { const t = ((i + 0.5) * Math.PI) / 4; const z = [r * Math.cos(t), r * Math.sin(t)]; const w = f(l, z); const n = Math.hypot(...w); const e = [z[0] + (0.15 * w[0]) / n, z[1] + (0.15 * w[1]) / n]; s += line(P(z), P(e), 's3') + arrow(P(e), [w[0], -w[1]], 'p3', 4); }
    s += path(Array.from({ length: near(a, 1) ? 1 : M + 1 }, (_, i) => P(at((2 * Math.PI * i) / 64))), 's1') + circle(O, k, 's2 thick') + line(P([R0, 0]), P([R1, 0]), 's0 thick');
    const t0 = near(a, 1) ? 0.9 : 0.7; const z = at(t0); const w = f(l, z); s += arrow(P(z), [w[0], -w[1]], near(a, 1) ? 'p2' : 'p1', 6.5); const c = f(l, [0, -1]); s += arrow(P([0, -1]), [c[0], -c[1]], 'p2', 6.5);
    if (!near(a, 1)) for (let i = 1; i <= turns; i++) s += dot(P(at(2 * Math.PI * i)), 'p1', 3.4);
    const last = rad(l, a, 2 * Math.PI);
    return s + dot(P([a, 0]), near(a, 1) ? 'p2' : 'p1', 5) + circle(O, 3.4, 's0 hole') + math([O[0], O[1] + 18], '0') + math(P([0, 0.64]), 'K') + math(P([0, -0.87]), 'ω') + (near(a, 1) ? '' : math([v.X(a) + (a < 1 ? -12 : 14), v.Y(0) + 15], 'x'))
      + text([180, 366], near(a, 1) ? '출발점이 단위원 위에 있다: 이 해가 주기해이다' : `한 바퀴 뒤 선분 위의 자리: ${a} → ${last > 0.9995 && last < 1.0005 ? '1에 매우 가까움' : `약 ${last.toFixed(3)}`}`) + text([180, 386], `단위원 ω는 주기해의 궤도이다 (λ = ${l}${near(l, 1) ? ', 아래 예시의 식' : ''})`);
  },
};
