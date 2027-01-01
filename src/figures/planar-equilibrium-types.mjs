// 위: (tr A, det A) 평면의 구역. 아래: 구역마다 행렬 하나의 해의 궤도(4차 룽게–쿠타).
import { view, n, line, path, circle, rect, dot, arrow, math, text, clip, claim, near } from '../lib/fig.mjs';
const CASES = [
  ['안장형, 불안정', [[1, 0], [0, -1]], 'saddle'], ['마디형, 점근 안정', [[-1, 0], [0, -2]], 'node'], ['마디형, 불안정', [[1, 0], [0, 2]], 'node'],
  ['나선형, 점근 안정', [[-0.35, -1.2], [1.2, -0.35]], 'spiral'], ['나선형, 불안정', [[0.35, -1.2], [1.2, 0.35]], 'spiral'], ['중심형, 안정', [[0, -1.5], [0.9, 0]], 'center'],
];
const tr = (A) => A[0][0] + A[1][1]; const det = (A) => A[0][0] * A[1][1] - A[0][1] * A[1][0];
const kind = (A) => { const t = tr(A); const D = det(A); return D < 0 ? 'saddle' : D > 0 && 4 * D <= t * t ? 'node' : t !== 0 && t * t < 4 * D ? 'spiral' : t === 0 && D > 0 ? 'center' : 'none'; };
const F = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
function orbit(A, p, T, h = 0.04) {
  const out = [p]; const add = (a, b, k) => [a[0] + k * b[0], a[1] + k * b[1]];
  for (let i = 0; i < T / Math.abs(h); i++) { const a = F(A, p); const b = F(A, add(p, a, h / 2)); const c = F(A, add(p, b, h / 2)); const e = F(A, add(p, c, h)); p = [p[0] + (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + e[0]), p[1] + (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + e[1])]; if (Math.hypot(...p) > 4) break; out.push(p); }
  return out;
}
export default {
  height: 524,
  check() {
    for (const [name, A, k] of CASES) claim(kind(A) === k, `${name} 의 판정`);
    for (const [name, A] of CASES) claim((tr(A) < 0) === name.includes('점근 안정'), `${name} 의 대각합`);
    const A = CASES[5][1]; const o = orbit(A, [1, 0], (2 * Math.PI) / Math.sqrt(det(A)), 2 * Math.PI / Math.sqrt(det(A)) / 400); claim(near(o.at(-1)[0], 1, 1e-6) && near(o.at(-1)[1], 0, 1e-6), '중심형의 주기 2π/√det');
  },
  draw() {
    const v = view({ x: [-4, 4], y: [-1.6, 3.7], left: 10, top: 8, width: 340, ky: 32 });
    const par = Array.from({ length: 77 }, (_, i) => -3.8 + i / 10).map((t) => v.P([t, (t * t) / 4]));
    let s = path(par, 'f3', true) + rect(v.X(-4), v.Y(0), 340, v.Y(-1.6) - v.Y(0), 'f2') + path(par, 's3') + line(v.P([-4, 0]), v.P([4, 0]), 's0 thin') + line(v.P([0, -1.6]), v.P([0, 3.7]), 's0 thin')
      + math([346, v.Y(0) + 17], 'tr A', { 'text-anchor': 'end', class: 'm' }) + math([v.X(0) - 7, v.Y(3.7) + 12], 'det A', { 'text-anchor': 'end' })
      + text([v.X(-2.6), v.Y(-1) + 4], '안장형') + text([v.X(-3.15), v.Y(0.9) + 4], '마디형') + text([v.X(3.15), v.Y(0.9) + 4], '마디형') + text([v.X(-1.35), v.Y(2.55)], '나선형') + text([v.X(1.45), v.Y(2.55)], '나선형')
      + math([v.X(3.05), v.Y(3.3)], 'det A = (tr A)²/4', { 'text-anchor': 'end' });
    CASES.forEach(([name, A], i) => {
      const p = v.P([tr(A), det(A)]); s += circle(p, 8.5, 'p0') + `<text class="num" text-anchor="middle" x="${n(p[0])}" y="${n(p[1] + 4.2)}">${i + 1}</text>`;
      const x = 8 + (i % 3) * 118; const y = 196 + Math.floor(i / 3) * 166; const w = view({ x: [-1.5, 1.5], y: [-1.5, 1.5], left: x, top: y, width: 108 });
      let g = ''; const put = (o, c) => { const k = o.findIndex((z, j) => j > 2 && Math.hypot(...z) < 1.05 !== Math.hypot(...o[0]) < 1.05); const m = k < 0 ? Math.floor(o.length / 2) : k; const dv = F(A, o[m]); g += path(o.filter((_, j) => j % 2 === 0 || j === o.length - 1).map(w.P), `${c} thin`) + arrow(w.P(o[m]), [dv[0], -dv[1]], `p${c[1]}`, 4.5); };
      const sp = i === 0;
      if (sp) { for (const q of [[0.12, 2], [0.4, 2], [-0.12, 2], [-0.4, 2], [0.12, -2], [0.4, -2], [-0.12, -2], [-0.4, -2]]) put(orbit(A, q, 6), 's1'); for (const q of [[0.05, 0], [-0.05, 0]]) put(orbit(A, q, 6), 's2'); for (const q of [[0, 2], [0, -2]]) put(orbit(A, q, 5), 's2'); }
      else if (i < 3) for (let k = 0; k < 12; k++) { const a = (Math.PI * k) / 6 + 1e-9; const o = orbit(A, [2.2 * Math.cos(a), 2.2 * Math.sin(a)], 5, i === 1 ? 0.04 : -0.04); put(i === 1 ? o : o.reverse(), 's1'); }
      else if (i < 5) for (const a of [0, Math.PI]) { const o = orbit(A, [2.1 * Math.cos(a), 2.1 * Math.sin(a)], 9, i === 3 ? 0.04 : -0.04); put(i === 3 ? o : o.reverse(), 's1'); }
      else for (const r of [0.4, 0.75, 1.1]) put(orbit(A, [r, 0], (2 * Math.PI) / Math.sqrt(det(A))), 's1');
      s += rect(x, y, 108, 108, 'sm') + clip(x, y, 108, 108, g) + dot(w.P([0, 0]), 'p0', 3.5) + name.split(', ').map((t, j) => text([x + 54, y + 125 + 17 * j], j ? t : `${i + 1}. ${t}`)).join('');
    });
    return s;
  },
};
