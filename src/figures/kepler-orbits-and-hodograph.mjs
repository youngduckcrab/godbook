// k = 1, y = e₁ 에서 y′ = βe₂ 로 던진 운동(항목의 예시). 왼쪽: 자취, 오른쪽: 속도의 원. 자리는 원점에서 잰 각 φ 로 정한다:
// y = r(cos φ, sin φ), r = β²/(1 + (β² − 1)cos φ), y′ = β⁻¹(−sin φ, cos φ + β² − 1).
import { view, line, path, circle, dot, arrow, math, text, clip, claim, near } from '../lib/fig.mjs';
const PI = Math.PI;
const pos = (q, a) => { const r = q / (1 + (q - 1) * Math.cos(a)); return [r * Math.cos(a), r * Math.sin(a)]; }; const vel = (q, a) => [-Math.sin(a) / Math.sqrt(q), (Math.cos(a) + q - 1) / Math.sqrt(q)];
const W = { x: [-4.1, 1.5], y: [-3.2, 3.2] }; const inside = ([x, y]) => x >= W.x[0] + 0.1 && Math.abs(y) <= W.y[1] - 0.1;
// 지나는 각의 끝: 타원이면 π, 아니면 1 + e cos φ = 0 이 되는 각. 막대는 그림 안에 드는 각까지만 쓴다.
const limit = (q) => (q < 2 ? PI : Math.acos(Math.max(-1, -1 / (q - 1)))); const shown = (q) => { const L = limit(q); for (let i = 1; i <= 720; i++) { const a = (L * i) / 720; if (q >= 2 && i === 720 || !inside(pos(q, a))) return (L * (i - 1)) / 720; } return L; };
export default {
  height: 380,
  controls: [{ name: 'q', label: '처음 빠르기의 제곱 β²', min: 0.4, max: 2.6, step: 0.1, value: 1.5 }, { name: 'u', label: '자취 위의 자리', min: -1, max: 1, step: 0.02, value: 0.5 }],
  check() {
    for (let i = 4; i <= 26; i++) {
      const q = i / 10; const b = Math.sqrt(q); const e = q - 1; const E = q / 2 - 1;
      // 운동방정식을 수치로 풀어 자취와 속도의 원 위에 있는지 본다
      let z = [1, 0, 0, b]; const F = ([x, y, v, w]) => { const r3 = Math.hypot(x, y) ** 3; return [v, w, -x / r3, -y / r3]; }; const ad = (z, d, h) => z.map((c, j) => c + h * d[j]); const h = 0.002;
      for (let n = 0; n < 1500; n++) { const A = F(z); const B = F(ad(z, A, h / 2)); const C = F(ad(z, B, h / 2)); const D = F(ad(z, C, h)); z = z.map((c, j) => c + (h / 6) * (A[j] + 2 * B[j] + 2 * C[j] + D[j])); if (n % 100 === 0) { const a = Math.atan2(z[1], z[0]); const y = pos(q, a); const v = vel(q, a); claim(near(y[0], z[0], 1e-5) && near(y[1], z[1], 1e-5) && near(v[0], z[2], 1e-5) && near(v[1], z[3], 1e-5), `자취와 속도 (β² = ${q})`); claim(near(Math.hypot(z[0], z[1]), q - e * z[0], 1e-5) && near(Math.hypot(z[2], z[3] - e / b), 1 / b, 1e-5) && near((z[2] ** 2 + z[3] ** 2) / 2 - 1 / Math.hypot(z[0], z[1]), E, 1e-5), '이차곡선, 속도의 원, 에너지'); } }
      claim(near(e * e, 1 + 2 * E * q) && Math.sign(Math.round(1e9 * (Math.abs(e) / b - 1 / b))) === Math.sign(Math.round(1e9 * E)), '이심률과 원점의 자리');
    }
  },
  draw({ q, u }) {
    const e = q - 1; const b = Math.sqrt(q); const E = q / 2 - 1; const L = limit(q); const S = shown(q); const a = u * S; const y = pos(q, a); const vv = vel(q, a); const N = 160;
    const v = view({ ...W, left: 4, top: 26, width: 196 }); const w = view({ x: [-1.75, 1.75], y: [-2.65, 1.85], left: 206, top: 26 + (3.2 * 196) / 5.6 - (1.85 * 150) / 3.5, width: 150, ky: 150 / 3.5 }); const C = w.P([0, e / b]); const P = v.P; const Q = w.P;
    const rg = (A, B, fn) => Array.from({ length: N + 1 }, (_, i) => fn(A + ((B - A) * i) / N));
    const far = q < 2 ? PI : L * 0.995;
    let s = line(P([W.x[0], 0]), P([W.x[1], 0]), 'sm hair') + line(P([0, W.y[0]]), P([0, W.y[1]]), 'sm hair') + line(Q([-1.75, 0]), Q([1.75, 0]), 'sm hair') + line(Q([0, -2.65]), Q([0, 1.85]), 'sm hair');
    s += clip(4, 26, 196, v.height, path(rg(-far, far, (t) => P(pos(q, t))), 's1')) + (near(a, 0) ? '' : path(rg(0, a, (t) => P(pos(q, t))), 's1 thick'));
    s += circle(C, w.k / b, 'sm dash') + path(rg(-L, L, (t) => Q(vel(q, t))), 's2') + (near(a, 0) ? '' : path(rg(0, a, (t) => Q(vel(q, t))), 's2 thick'));
    const tip = [y[0] + 0.55 * vv[0], y[1] + 0.55 * vv[1]]; const sp = Math.hypot(...vv);
    s += line(P([0, 0]), P(y), 's1 thin dash') + (sp > 0.12 ? line(P(y), P(tip), 's2 thick') + arrow(P(tip), [vv[0], -vv[1]], 'p2', 5) : '') + dot(P([0, 0]), 'p0', 4.5) + dot(P(y), 'p1', 5);
    s += line(C, Q(vv), 'sm thin') + line(Q([0, 0]), Q(vv), 's2 thick') + (sp > 0.2 ? arrow([Q(vv)[0] - (7 * vv[0]) / sp, Q(vv)[1] + (7 * vv[1]) / sp], [vv[0], -vv[1]], 'p2', 5) : '') + circle(C, 3.4, 's0 hole') + dot(Q([0, 0]), 'p0', 4.5) + dot(Q(vv), 'p2', 4);
    const kind = near(q, 1) ? '원' : near(q, 2) ? '포물선' : q < 2 ? '타원' : '쌍곡선의 한 가지'; const m = (x) => { const t = x.toFixed(2); return (+t === 0 ? '0' : t).replace('-', '−'); };
    return s + text([50, 18], '자리 y(t)') + text([281, 18], '속도 y′(t)') + text([P([0, 0])[0] - 8, P([0, 0])[1] + 16], '0') + (near(e, 0) ? '' : math([C[0] - 11, C[1] + (e > 0 ? 0 : 10)], 'q')) + text([Q([0, 0])[0] + 9, Q([0, 0])[1] + (e > 0 ? 16 : -6)], '0')
      + text([180, 280], `E = ${m(E)}, 이심률 ${m(Math.abs(e))}: ${kind}`) + text([180, 302], near(q, 1) ? '원점이 속도의 원의 중심이다' : `원점은 속도의 원${near(q, 2) ? ' 위에 있다' : q < 2 ? '의 안에 있다' : '의 바깥에 있다'}`) + text([180, 324], `중심은 (0, ${m(e / b)}), 반지름은 ${m(1 / b)} (어림)`) + text([180, 346], q < 2 ? '흐린 가는 선은 왼쪽의 점선에 수직이다' : '속도는 주황 호를 벗어나지 않는다') + text([180, 368], `지금의 빠르기 약 ${m(sp)}`);
  },
};
