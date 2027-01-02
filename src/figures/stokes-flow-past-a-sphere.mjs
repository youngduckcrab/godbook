// a = 1, U = 1. 위: 축 e₃ 을 지나는 평면의 유선(흐름 함수 G 의 등위선)과 점 x 의 속도. 아래: 같은 방향 θ 로 나아갈 때의 |u|/U.
import { view, line, path, circle, dot, arrow, math, text, clip, claim, near } from '../lib/fig.mjs';
const U3 = (x) => { const r = Math.hypot(...x); const c = (3 / 4) * (x[2] / r ** 3); const d = (1 / 4) * ((3 * x[2]) / r ** 5); return x.map((t, i) => (i === 2 ? 1 - 3 / (4 * r) - 1 / (4 * r ** 3) : 0) - c * t + d * t); }; // 진술의 u
const PT = (x) => { const r = Math.hypot(...x); return x.map((t, i) => (i === 2 ? 1 - 3 / (4 * r) : 0) - (3 / 4) * (x[2] / r ** 3) * t); }; // Ue₃ − E(x)F/μ
const at = (r, th) => [r * Math.sin(th), 0, r * Math.cos(th)]; const len = (v) => Math.hypot(...v);
const G = (r, th) => 0.5 * (r * Math.sin(th)) ** 2 * (1 - 3 / (2 * r) + 1 / (2 * r ** 3)); const GP = (z, p) => G(Math.hypot(z, p), Math.atan2(p, z));
const rho = (z, p0) => { let a = Math.sqrt(Math.max(0, 1 - z * z)); let b = p0 + 3; for (let i = 0; i < 26; i++) { const m = (a + b) / 2; if (GP(z, m) < (p0 * p0) / 2) a = m; else b = m; } return (a + b) / 2; };
const HS = [0.4, 0.8, 1.2, 1.7, 2.2, 2.8, 3.4, 4, 4.6]; let SL; const lines = () => (SL ??= HS.map((h) => Array.from({ length: 79 }, (_, i) => -5.2 + (i * 10.4) / 78).map((z) => [z, rho(z, h)])));
const pct = (x) => (100 * x).toFixed(1);
export default {
  height: 430,
  controls: [{ name: 'r', label: '중심에서의 거리 r/a', min: 1, max: 4, step: 0.1, value: 2.5 }, { name: 'd', label: '각 θ', min: 0, max: 180, step: 5, value: 70, unit: '°' }],
  check() {
    // 차분으로 div u = 0 과 −lap u + grad P = 0 을 확인하고, 원판을 지나는 유량을 적분해 흐름 함수와 비교한다
    const h = 1e-3; const mv = (x, j, t) => x.map((c, i) => (i === j ? c + t : c)); const P = (x) => (-1.5 * x[2]) / len(x) ** 3;
    for (const x of [[1.2, 0.3, 0.4], [-0.5, 1.7, -2], [3, 0, 1], [0.2, 0.1, -1.4]]) { let dv = 0; const lap = [0, 0, 0]; for (let j = 0; j < 3; j++) { const p = U3(mv(x, j, h)); const m = U3(mv(x, j, -h)); dv += (p[j] - m[j]) / (2 * h); for (let i = 0; i < 3; i++) lap[i] += (p[i] + m[i] - 2 * U3(x)[i]) / (h * h); } claim(near(dv, 0, 1e-5), '발산'); for (let i = 0; i < 3; i++) claim(near(lap[i], (P(mv(x, i, h)) - P(mv(x, i, -h))) / (2 * h), 1e-4), '스토크스 방정식'); }
    for (const th of [0.3, 1.2, 2.5]) { claim(len(U3(at(1, th))) < 1e-12, '구의 겉면에서 u = 0'); for (const r of [1.3, 2.5, 4]) { const u = U3(at(r, th)); const q = at(1, th); const ur = u[0] * q[0] + u[2] * q[2]; const ut = u[0] * q[2] - u[2] * q[0]; claim(near(ur, Math.cos(th) * (1 - 1.5 / r + 0.5 / r ** 3)) && near(ut, -Math.sin(th) * (1 - 0.75 / r - 0.25 / r ** 3)), '성분'); claim(len(u.map((t, i) => t - PT(at(r, th))[i])) <= 0.5 / r ** 3 + 1e-12, '멀리서는 점힘'); } }
    for (const [z, p] of [[0, 2], [-2, 1.5], [3, 3]]) { let q = 0; const a = Math.sqrt(Math.max(0, 1 - z * z)); const N = 400; const k = (p - a) / N; for (let i = 0; i < N; i++) { const s = a + (i + 0.5) * k; q += U3([s, 0, z])[2] * s * k; } claim(near(q, GP(z, p), 1e-4), '흐름 함수와 유량'); }
    for (const z of [-4, -1, 0, 0.7]) for (const p0 of HS) { const e = rho(z, p0); claim(near(GP(z, e), (p0 * p0) / 2, 1e-5) && near(rho(-z, p0), e, 1e-9), '유선과 앞뒤의 대칭'); }
  },
  draw({ r, d }) {
    const th = (d * Math.PI) / 180; const v = view({ x: [-5.2, 5.2], y: [-1.9, 5.2], left: 14, width: 332, top: 10 }); const P = v.P; const x = at(r, th); const u = U3(x); const sp = len(u) < 1e-9 ? 0 : len(u); const p = [x[2], x[0]]; const o = { 'text-anchor': 'start' };
    let g = ''; for (const L of lines()) g += path(L.map(P), 's1 thin') + (L[39][1] < 3 ? path(L.map(([a, b]) => P([a, -b])), 's1 thin') : ''); g += line(P([-5.2, 0]), P([-1, 0]), 's1 thin') + line(P([1, 0]), P([5.2, 0]), 's1 thin');
    for (const L of lines()) for (const i of [9]) { const w = U3([L[i][1], 0, L[i][0]]); g += arrow(P(L[i]), [w[2], -w[0]], 'p1 none', 4) + arrow(P([L[i][0], -L[i][1]]), [w[2], w[0]], 'p1 none', 4); } g += arrow(P([L0, 0]), [1, 0], 'p1 none', 4);
    let s = clip(14, 10, 332, v.height, g) + circle(P([0, 0]), v.k, 'f0 s0'); const rim = at(1, th); s += line(P([rim[2], rim[0]]), P(p), 'sm dash') + line(P([0, 0]), P([rim[2], rim[0]]), 'sm dash');
    const c = P(p); const K = 46; const e = [c[0] + K * u[2], c[1] - K * u[0]]; s += line(c, [c[0] + K, c[1]], 's3 thick dash') + arrow([c[0] + K, c[1]], [1, 0], 'p3 none', 5); if (sp * K > 3) { const a = Math.min(6, K * sp * 0.5); const w = [u[2] / sp, -u[0] / sp]; s += line(c, [e[0] - w[0] * a, e[1] - w[1] * a], 's2 thick') + arrow([e[0] - w[0] * a, e[1] - w[1] * a], w, 'p2 none', a); } s += dot(c, 'p2', 4.5);
    const b = view({ x: [0, 10], y: [0, 1], left: 34, width: 312, top: 278, ky: 84 }); const rs = Array.from({ length: 121 }, (_, i) => 1 + 9 * (i / 120) ** 2);
    s += line(b.P([0, 0]), b.P([10, 0]), 'sm') + line(b.P([0, 0]), b.P([0, 1]), 'sm') + line(b.P([0, 1]), b.P([10, 1]), 's3 dash') + line(b.P([1, 0]), b.P([1, 1]), 'sm dash') + path(rs.map((t) => b.P([t, len(U3(at(t, th)))])), 's2 thick') + line(b.P([r, 0]), b.P([r, sp]), 's2 thin') + dot(b.P([r, sp]), 'p2', 4.5);
    for (const t of [0, 1, 5]) s += text([b.X(t), b.Y(0) + 16], String(t)); s += text([28, b.Y(0) + 4], '0', { 'text-anchor': 'end' }) + text([28, b.Y(1) + 4], '1', { 'text-anchor': 'end' }) + text([b.X(10) - 8, b.Y(0) + 16], 'r/a');
    const df = len([u[0], u[1], u[2] - 1]);
    return s + line([38, 260], [58, 260], 's2 thick') + text([63, 264], '같은 방향에서의 |u|/U', o) + line([210, 260], [230, 260], 's3 dash') + text([235, 264], '구가 없을 때', o)
      + text([180, 402], r === 1 ? '구의 겉면에서는 u = 0' : `|u|/U ≈ ${sp.toFixed(3)}`) + text([180, 424], `구가 바꾼 양 |u − Ue₃| = U의 ${r === 1 ? '100' : '약 ' + pct(df)}%`);
  },
};
const L0 = -4;
