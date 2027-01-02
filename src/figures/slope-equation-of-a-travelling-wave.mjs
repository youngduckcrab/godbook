// f(u) = u(1 − u). 높이 u 와 기울기 p = −φ′ 의 평면에서 u′ = −p, p′ = −cp + f(u). (1, 0) 에서 나오는 궤도가 Q_c 이다. c < 2 이면 u = 0 을 지나 0 둘레를 감는다.
import { view, line, path, dot, arrow, math, text, clip, claim, near } from '../lib/fig.mjs';
const f = (u) => u * (1 - u); const mu = (c) => (Math.sqrt(c * c + 4) - c) / 2; // 1 에서 Q_c ≈ μ(1 − u), μ² + cμ = 1
const V = ([u, p], c) => [-p, f(u) - c * p]; const rk = (y, c, h) => { const a = V(y, c); const b = V([y[0] + (h / 2) * a[0], y[1] + (h / 2) * a[1]], c); const d = V([y[0] + (h / 2) * b[0], y[1] + (h / 2) * b[1]], c); const e = V([y[0] + h * d[0], y[1] + h * d[1]], c); return [0, 1].map((i) => y[i] + (h / 6) * (a[i] + 2 * b[i] + 2 * d[i] + e[i])); };
// z 를 늘리며 궤도를 따라간다. 앞부분 a: 0 ≤ u, 뒷부분 b: 처음으로 u < 0 이 된 뒤
const orbit = (c, h = 0.05, end = 60) => { let y = [1 - 1e-4, 1e-4 * mu(c)]; const a = [[1, 0], y]; const b = []; let hit = 0; for (let z = 0; z < end; z += h) { const w = rk(y, c, h); if (!b.length && w[0] < 0) { const t = y[0] / (y[0] - w[0]); hit = y[1] + t * (w[1] - y[1]); a.push([0, hit]); b.push([0, hit]); } y = w; (b.length ? b : a).push(y); if ((b.length || c > 1.999) && Math.hypot(...y) < 2e-3) break; } return { a, b, hit }; };
export default {
  height: 372,
  controls: [{ name: 'c', label: '빠르기 c', min: 0.2, max: 3, step: 0.1, value: 0.6 }],
  check() {
    // 기울기 방정식 p′ = c − f/p 를 높이 u 를 변수로 1 쪽에서 직접 적분해 견준다
    claim(near(orbit(1.9).hit / orbit(1.9, 0.01).hit, 1, 1e-3) && orbit(1.9).hit > 0, 'c = 1.9');
    for (const c of [0.2, 0.6, 1, 1.4, 1.6]) { let u = 1 - 1e-3; let p = 1e-3 * mu(c); const n = 4000; const h = -u / n; const g = (x, q) => c - f(x) / q; for (let i = 0; i < n; i++) { const a = g(u, p); const b = g(u + h / 2, p + (h / 2) * a); const d = g(u + h / 2, p + (h / 2) * b); const e = g(u + h, p + h * d); p += (h / 6) * (a + 2 * b + 2 * d + e); u += h; } const o = orbit(c); claim(o.hit > 0 && near(p / o.hit, 1, 0.02), `Q_c(0+) (c = ${c}): ${p} ${o.hit}`); claim(o.b.length > 5, 'c < 2 이면 u = 0 을 지난다'); }
    claim(near(orbit(1e-9, 0.02, 20).hit, Math.sqrt(1 / 3), 1e-3), 'Q_0(0) = √(2F(1))');
    for (const c of [2, 2.1, 2.5, 3]) { const o = orbit(c, 0.05, 60); claim(!o.b.length && o.a.every(([u, p]) => u > 0 && p >= 0), `c = ${c} 이면 0 으로 들어간다`); const k = (c - Math.sqrt(c * c - 4)) / 2; const [u, p] = o.a[o.a.length - 1]; claim(near(p / u, k, c === 2 ? 0.16 : 0.03), `0 에서의 기울기 (c = ${c}): ${p / u}`); for (const [x, y] of o.a) claim(y <= (c / 2) * x * 1.001, '견주는 직선 cu/2 아래'); }
  },
  draw({ c }) {
    const v = view({ x: [-0.52, 1.1], y: [-0.5, 0.68], left: 14, width: 332, top: 34 }); const P = v.P; const o = { 'text-anchor': 'start' }; let s = ''; const at = []; // 기울기 이름표의 자리
    if (c > 2 - 1e-9) { const g = Math.sqrt(Math.max(0, c * c - 4)); const a = (c - g) / 2; const x = Math.min(0.64 / a, 1); at.push([v.X(x) + (x === 1 ? -22 : 16), v.Y(a * x) + (x === 1 ? -14 : 7)], [v.X(1.28 / (c + g)) - 16, v.Y(0.64)]); }
    for (let i = -5; i <= 11; i++) for (let k = -4; k <= 6; k++) { const q = [i * 0.1, k * 0.11]; if (k === 0 && (i === 0 || i === 10)) continue; const d = V(q, c); const g = Math.hypot(...d) || 1; const e = [d[0] / g, -d[1] / g]; const m = P(q); if (at.some((z) => Math.abs(z[0] - m[0]) < 20 && Math.abs(z[1] - m[1]) < 13)) continue; s += line([m[0] - 5 * e[0], m[1] - 5 * e[1]], [m[0] + 3 * e[0], m[1] + 3 * e[1]], 'sm hair') + arrow([m[0] + 3.5 * e[0], m[1] + 3.5 * e[1]], e, 'sm', 2); }
    s += line(P([-0.52, 0]), P([1.1, 0]), 's0 thin') + line(P([0, -0.5]), P([0, 0.68]), 's0 thin') + line(P([1, 0]), P([1, 0.68]), 'sm dash'); const r = orbit(c); let k = ''; const two = c > 2 + 1e-9; const yes = c > 2 - 1e-9;
    if (yes) { const q = Math.sqrt(Math.max(0, c * c - 4)); const ks = two ? [(c - q) / 2, (c + q) / 2] : [1]; for (const m of ks) { const x = Math.min(0.64 / m, 1); k += line(P([0, 0]), P([x, m * x]), 's3 dash') ; } const [a, b] = two ? ks : [1, 1]; const xa = Math.min(0.64 / a, 1); k += math([v.X(xa) + (xa === 1 ? -22 : 16), v.Y(a * xa) + (xa === 1 ? -9 : 12)], two ? 'κ_−u' : 'u') + (two ? math([v.X(0.64 / b) - 16, v.Y(0.64) + 4], 'κ_+u') : ''); }
    s += clip(14, 34, 332, 242, k + path(r.a.map(P), 's1 thick') + (r.b.length ? path(r.b.map(P), 's2 dash') : '')); const mid = r.a[r.a.findIndex(([u]) => u < 0.62)]; const d = V(mid, c); s += arrow(P(mid), [d[0], -d[1]], 'p1', 6.5) + dot(P([1, 0]), 'p0', 4) + dot(P([0, 0]), 'p0', 4) + (r.b.length ? dot(P([0, r.hit]), 'p1', 5) : '');
    s += text([v.X(0) - 8, v.Y(0) + 16], '0') + text([v.X(1), v.Y(0) + 16], '1') + math([v.X(1.1) - 6, v.Y(0) + 16], 'u') + math([v.X(0) - 11, v.Y(0.68) + 10], 'p');
    const n3 = (x) => { if (x >= 0.001) return x.toFixed(3); const k = Math.floor(Math.log10(x)); return `${(x / 10 ** k).toFixed(1)}×10${String(k).replace(/./g, (z) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[z] ?? '⁻')}`; }; const q = Math.sqrt(Math.max(0, c * c - 4)) / 2;
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '1에서 끝나는 해 Q꜀', o).replace('Q꜀', 'Q<tspan font-size="11" dy="3">c</tspan>') + (r.b.length ? line([180, 14], [200, 14], 's2 dash') + text([205, 18], 'u = 0을 지난 뒤', o) : line([180, 14], [200, 14], 's3 dash') + text([205, 18], two ? '가능한 두 기울기' : '가능한 기울기', o))
      + text([180, 306], yes ? (two ? `κ² − cκ + 1 = 0의 두 근: ${n3(c / 2 - q)}, ${n3(c / 2 + q)}` : 'κ² − 2κ + 1 = 0의 근은 1 하나') : 'κ² − cκ + 1 = 0의 근이 실수가 아니다') + text([180, 330], yes ? '0으로 들어간다: 빠르기 c의 진행파가 있다' : `u = 0에서 기울기 ${n3(r.hit)} > 0: 진행파가 아니다`) + text([180, 354], `f(u) = u(1 − u),  c = ${c.toFixed(1)}`);
  },
};
