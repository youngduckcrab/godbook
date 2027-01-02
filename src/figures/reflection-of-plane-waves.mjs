// 경계 x₂ = 0. 위: 세 파동의 방향과, 들어오는 파동과 투과파의 마루(위상이 2π 의 정수배인 선). 아래: 각 θ₁ 에 대한 |R|. c₁ = 1, Z₁ = 1 로 두고 c₂, Z₂ 를 비로 준다.
import { view, line, path, rect, arrow, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const rad = Math.PI / 180;
// 진술의 (1), (3). [Re R, Im R] 과 s, cosθ₂ 또는 τ
const refl = (deg, c, Z) => { const co = Math.cos(deg * rad); const s = c * Math.sin(deg * rad); const q = Math.sqrt(Math.abs(1 - s * s)); const flat = Math.abs(s - 1) < 1e-9; if (flat) return { s: 1, q: 0, R: [1, 0], kind: 0 }; if (s < 1) return { s, q, R: [(Z * co - q) / (Z * co + q), 0], kind: -1 }; const a = Z * co; const n = a * a + q * q; return { s, q, R: [(a * a - q * q) / n, (-2 * a * q) / n], kind: 1 }; };
const num = (x, d = 3) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
export default {
  height: 452,
  controls: [{ name: 'a', label: '들어오는 각 θ₁', min: 0, max: 85, step: 1, value: 35, unit: '°' }, { name: 'c', label: '속력의 비 c₂/c₁', min: 0.4, max: 2.5, step: 0.1, value: 1.5 }, { name: 'Z', label: '임피던스의 비 Z₂/Z₁', min: 0.2, max: 5, step: 0.2, value: 2 }],
  check() {
    // 경계의 조건을 파동의 값과 수치 미분으로 직접 확인한다. ρⱼ = Zⱼ/cⱼ, k₁ = 1
    for (const a of [0, 20, 35, 41, 60, 85]) for (const c of [0.4, 1, 1.5, 2.5]) for (const Z of [0.2, 1, 2, 5]) {
      const { s, q, R, kind } = refl(a, c, Z); const k2 = 1 / c; const S = Math.sin(a * rad); const C = Math.cos(a * rad); const T = [1 + R[0], R[1]];
      const e = (A, p, d = 1) => [d * (A[0] * Math.cos(p) - A[1] * Math.sin(p)), d * (A[0] * Math.sin(p) + A[1] * Math.cos(p))];
      const u = (x, y) => { const p = e([1, 0], x * S + y * C); const r = e(R, x * S - y * C); return [p[0] + r[0], p[1] + r[1]]; };
      const v = (x, y) => (kind > 0 ? e(T, k2 * s * x, Math.exp(-k2 * q * y)) : e(T, k2 * (x * s + y * q))); const h = 1e-4;
      for (const x of [0, 0.7, 3]) for (const i of [0, 1]) { const du = (u(x, h)[i] - u(x, -h)[i]) / (2 * h); const dv = (v(x, h)[i] - v(x, -h)[i]) / (2 * h); claim(near(u(x, 0)[i], v(x, 0)[i], 1e-9) && near(du, (dv * c) / Z, 1e-6), `경계의 조건 (θ₁ = ${a}, c = ${c}, Z = ${Z})`); } }
    const air = 1.2 * 340; const wat = 1.48e6; claim(near(refl(0, 1480 / 340, wat / air).R[0], 0.99945, 5e-6) && near(Math.asin(340 / 1480) / rad, 13.3, 0.05) && near(Math.hypot(...refl(60, 2, 3).R), 1), '공기와 물, 전반사');
  },
  draw({ a, c, Z }) {
    const { s, q, R, kind } = refl(a, c, Z); const th = a * rad; const S = Math.sin(th); const C = Math.cos(th); const m = Math.hypot(...R); const L1 = 0.62; const o = { 'text-anchor': 'start' };
    const v = view({ x: [-3, 3], y: [-2.1, 2.1], left: 14, width: 332, top: 10 }); const P = v.P; const top = v.Y(2.1); const mid = v.Y(0); const bot = v.Y(-2.1);
    // 마루: n·x = mL 인 직선을 반평면에서 자른다
    const crest = (nx, ny, L, c) => { let g = ''; for (let i = -14; i <= 14; i++) { const p = [nx * L * i, ny * L * i]; g += line(P([p[0] - ny * 9, p[1] + nx * 9]), P([p[0] + ny * 9, p[1] - nx * 9]), c); } return g; };
    let g = rect(v.left, top, v.width, mid - top, 'f0 none') + clip(v.left, mid, v.width, bot - mid, crest(S, C, L1, 's1 hair'));
    const depth = kind > 0 ? L1 * c / (2 * Math.PI * q) : 0; // 1/(k₂τ)
    if (kind <= 0) g += clip(v.left, top, v.width, mid - top, crest(s, kind ? q : 0, L1 * c, 's2 hair'));
    else { const sh = Math.atan2(R[1], 1 + R[0]) / (2 * Math.PI); for (let i = -12; i <= 12; i++) { const x = ((i - sh) * L1) / S; if (Math.abs(x) < 3) g += line(P([x, 0]), P([x, Math.min(2.1, depth)]), 's2') + line(P([x, Math.min(2.1, depth)]), P([x, Math.min(2.1, 3 * depth)]), 's2 hair dash'); } }
    g += line(P([-3, 0]), P([3, 0]), 's0') + line(P([0, -2.1]), P([0, 2.1]), 'sm dash');
    const ray = (d, from, c, l = 1.95) => { const A = from ? [-d[0] * l, -d[1] * l] : [0, 0]; const B = from ? [0, 0] : [d[0] * l, d[1] * l]; const M = [A[0] * 0.42 + B[0] * 0.58, A[1] * 0.42 + B[1] * 0.58]; return line(P(A), P(B), `${c} thick`) + arrow(P(M), [d[0], -d[1]], `${c} p${c[1]}`, 6); };
    if (m > 0.005) g += ray([S, -C], false, 's3'); g += ray([S, C], true, 's1'); if (kind <= 0) g += ray([s, kind ? q : 0], false, 's2');
    const w = view({ x: [0, 90], y: [0, 1], left: 34, width: 306, top: 274, ky: 96 }); const Q = w.P; const cr = c > 1 ? Math.asin(1 / c) / rad : 90; const pts = []; for (let d = 0; d <= 90.001; d += 0.5) { pts.push([d, Math.hypot(...refl(Math.min(d, 89.9999), c, Z).R)]); if (c > 1 && d < cr && d + 0.5 > cr) for (const e of [0.2, 0.05, 0.01, 0]) pts.push([cr - e, e ? Math.hypot(...refl(cr - e, c, Z).R) : 1]); }
    g += (c > 1 ? rect(w.X(cr), w.Y(1), w.X(90) - w.X(cr), w.height, 'f2 none') + line(Q([cr, 0]), Q([cr, 1]), 's2 dash') : '') + line(Q([0, 0]), Q([90, 0]), 'sm') + line(Q([0, 0]), Q([0, 1]), 'sm') + path(pts.sort((x, y) => x[0] - y[0]).map(Q), 's3 thick') + line(Q([a, 0]), Q([a, m]), 's0 thin') + dot(Q([a, m]), 'p3', 5);
    for (const d of [0, 30, 60, 90]) g += text([w.X(d), w.Y(0) + 16], `${d}°`); g += text([w.X(0) - 7, w.Y(1) + 4], '1', { 'text-anchor': 'end' }) + text([w.X(0) - 7, w.Y(0) + 4], '0', { 'text-anchor': 'end' }) + math([w.X(75), w.Y(0) + 16], 'θ_1') + math([w.X(0) - 14, w.Y(0.5) + 4], '|R|');
    const t2 = Math.asin(Math.min(1, s)) / rad; const word = kind > 0 ? `s = ${num(s)} > 1: 전반사. 위쪽은 소멸파` : kind === 0 ? 's = 1: 투과파가 경계를 따라 눕는다' : `s = ${num(s)}: 굴절각 θ₂ ≈ ${num(t2, 1)}°`;
    return g + text([v.left + 4, top + 15], '매질 2', o) + text([v.left + 4, bot - 6], '매질 1', o) + line([30, 254], [50, 254], 's1 thick') + text([55, 258], '들어오는 파동', o) + line([146, 254], [166, 254], 's3 thick') + text([171, 258], '반사파', o) + line([226, 254], [246, 254], 's2 thick') + text([251, 258], kind > 0 ? '소멸파' : '투과파', o)
      + text([180, 414], word) + text([180, 438], kind > 0 ? '|R| = 1: 들어온 에너지가 모두 되돌아온다' : `R = ${num(R[0])},  T = ${num(1 + R[0])},  되돌아온 에너지의 비율 R² = ${num(m * m)}`);
  },
};
