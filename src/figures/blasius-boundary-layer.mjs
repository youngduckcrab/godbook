// U = 1. 위: 판 위의 경계층과 x 에서의 속도 u = U f′(y√(U/(νx))). 아래: 블라시우스의 해의 f′ 과 f″. f 는 (2)대로 G 의 초깃값 문제를 룽게–쿠타로 풀어 크기를 바꾼 것이다.
import { view, line, path, rect, arrow, dot, math, text, claim, near } from '../lib/fig.mjs';
const rk = (y, h, n, keep) => { const F = (q) => [q[1], q[2], -0.5 * q[0] * q[2]]; const ad = (q, k, c) => q.map((t, i) => t + c * k[i]); const out = [y]; for (let i = 0; i < n; i++) { const a = F(y); const b = F(ad(y, a, h / 2)); const c = F(ad(y, b, h / 2)); const d = F(ad(y, c, h)); y = y.map((t, j) => t + (h / 6) * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); if (keep) out.push(y); } return keep ? out : y; };
let T; const sol = () => { if (!T) { const k = rk([0, 0, 1], 0.02, 600)[1]; const w = k ** -1.5; const H = 0.02; T = { k, w, H, q: rk([0, 0, 1], H / Math.sqrt(k), 500, true).map(([g, g1, g2]) => [g / Math.sqrt(k), g1 / k, g2 * w]) }; } return T; };
const f = (e) => { const { q, H } = sol(); const i = Math.min(q.length - 2, Math.floor(e / H)); const t = Math.min(1, e / H - i); return q[i].map((a, j) => a + t * (q[i + 1][j] - a)); };
const E99 = 4.91; const num = (x, d = 2) => x.toFixed(d);
export default {
  height: 404,
  controls: [{ name: 'x', label: '앞쪽 끝에서의 거리 x', min: 0.2, max: 4, step: 0.1, value: 2 }, { name: 'nu', label: '동점성계수 ν', min: 0.005, max: 0.1, step: 0.005, value: 0.05 }],
  check() {
    const { k, w } = sol(); claim(near(k, 2.08541, 1e-5) && near(w, 0.33206, 1e-5) && w > 0.32 && w < 0.35, '벽의 기울기');
    [[0, 0, 0.3321], [1, 0.3298, 0.323], [2, 0.6298, 0.2668], [3, 0.846, 0.1614], [4, 0.9555, 0.0642], [5, 0.9915, 0.0159], [6, 0.999, 0.0024]].forEach(([e, a, b]) => claim(near(f(e)[1], a, 6e-5) && near(f(e)[2], b, 6e-5), `예시의 표 (η = ${e})`));
    const z = rk([0, 0, w], 0.01, 1000); claim(near(z[1], 1, 1e-7) && near(10 - z[0], 1.7208, 1e-4), '멀리서의 조건과 β'); claim(f(4.9)[1] < 0.99 && f(4.92)[1] > 0.99, '속도가 0.99U 인 곳');
    let m = 0; for (let e = 0.005; e < 10; e += 0.01) m += f(e)[1] * (1 - f(e)[1]) * 0.01; claim(near(m, 2 * w, 1e-4), '운동량의 적분');
    // 경계층 방정식 u u_x + v u_y = ν u_yy 와 u_x + v_y = 0 을 차분으로 확인한다
    const h = 0.02; const at = (x, y, n) => { const [a, b] = f(y / Math.sqrt(n * x)); return [b, 0.5 * Math.sqrt(n / x) * ((y / Math.sqrt(n * x)) * b - a)]; };
    for (const [x, y, n] of [[1, 0.5, 0.05], [2, 0.9, 0.1], [3, 0.4, 0.03]]) { const D = (i, dx, dy) => (at(x + dx, y + dy, n)[i] - at(x - dx, y - dy, n)[i]) / (2 * h); const [u, v] = at(x, y, n); const yy = (at(x, y + h, n)[0] - 2 * u + at(x, y - h, n)[0]) / (h * h); claim(near(u * D(0, h, 0) + v * D(0, 0, h), n * yy, 2e-3) && near(D(0, h, 0) + D(1, 0, h), 0, 2e-3), '경계층 방정식'); }
  },
  draw({ x, nu }) {
    const { w } = sol(); const v = view({ x: [0, 5], y: [0, 3.3], left: 34, width: 312, top: 30, ky: 44 }); const P = v.P; const L = 0.85; const s0 = Math.sqrt(nu * x); const th = E99 * s0; const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' };
    const ed = Array.from({ length: 81 }, (_, i) => 5 * (i / 80) ** 2).map((t) => P([t, E99 * Math.sqrt(nu * t)])); let s = path([...ed, P([5, 0])], 'f1 none', true) + path(ed, 's1 dash') + rect(v.X(0), v.Y(0), 312, 7, 'f0 none') + line(P([0, 0]), P([5, 0]), 's0') + line(P([0, 0]), P([0, 3.3]), 'sm') + line(P([x, 0]), P([x, 3.3]), 'sm');
    for (let i = 1; i <= 10; i++) { const y = i * 0.3; const l = L * f(y / s0)[1]; if (v.k * l > 2) { const q = P([x + l, y]); const r = Math.min(4, v.k * l * 0.5); s += line(P([x, y]), [q[0] - r, q[1]], 's2 thin') + arrow([q[0] - r, q[1]], [1, 0], 'p2 none', r); } }
    s += path(Array.from({ length: 133 }, (_, i) => i / 40).map((y) => P([x + L * f(y / s0)[1], y])), 's2 thick') + dot(P([x, th]), 'p1', 4.5); for (const t of [0, 1, 2, 3, 4]) s += text([v.X(t), v.Y(0) + 22], String(t)); for (const y of [0, 1, 2, 3]) s += text([28, v.Y(y) + 4], String(y), e); s += math([v.X(5) - 4, v.Y(0) + 22], 'x') + math([18, v.Y(2.5) + 4], 'y');
    const b = view({ x: [0, 7], y: [0, 1], left: 34, width: 312, top: 234, ky: 86 }); const es = Array.from({ length: 141 }, (_, i) => i / 20);
    s += line(b.P([0, 0]), b.P([7, 0]), 'sm') + line(b.P([0, 0]), b.P([0, 1]), 'sm') + line(b.P([0, 1]), b.P([7, 1]), 'sm dash') + line(b.P([0, 0]), b.P([1 / w, 1]), 'sm thin') + line(b.P([E99, 0]), b.P([E99, 0.99]), 's1 dash') + path(es.map((t) => b.P([t, f(t)[2]])), 's3') + path(es.map((t) => b.P([t, f(t)[1]])), 's2 thick') + dot(b.P([E99, 0.99]), 'p1', 4.5);
    for (const t of [0, 1, 2, 3, 4, 5, 6]) s += text([b.X(t), b.Y(0) + 16], String(t)); s += text([28, b.Y(0) + 4], '0', e) + text([28, b.Y(1) + 4], '1', e) + math([b.X(7) - 4, b.Y(0) + 16], 'η');
    return s + line([14, 14], [34, 14], 's2 thick') + text([39, 18], 'x에서의 속도 u', o) + line([150, 14], [170, 14], 's1 dash') + text([175, 18], 'u = 0.99U인 높이', o) + line([38, 218], [58, 218], 's2 thick') + text([63, 222], 'f′(η)', o) + line([118, 218], [138, 218], 's3') + text([143, 222], 'f″(η)', o) + line([198, 218], [218, 218], 'sm thin') + text([223, 222], '벽의 기울기', o)
      + text([180, 364], `η = y√(U/(νx)) ≈ ${num(1 / s0)}y,  u = 0.99U인 높이 ≈ ${num(th)}`) + text([180, 388], `벽의 마찰력 τ(x) ≈ ${num(w, 3)}ρU²√(ν/(Ux)) ≈ ${num(w * Math.sqrt(nu / x), 3)}ρU²`);
  },
};
