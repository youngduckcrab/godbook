// G = min{0, 1 + x₁, 1 + x₂, 4 + 2x₁, x₁ + x₂, 4 + 2x₂} 는 차수 2. F 는 차수 1 인 min{0, x₁, x₂} 나 G 를 (p, q) 만큼 옮긴 것.
import { view, line, path, dot, clip, text, claim, near } from '../lib/fig.mjs';
const E = 1e-7; const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const LINE = [[0, 0, 0], [1, 0, 0], [0, 1, 0]]; const G = [[0, 0, 0], [1, 0, 1], [0, 1, 1], [2, 0, 4], [1, 1, 0], [0, 2, 4]];
const move = (F, p, q) => F.map(([i, j, c]) => [i, j, c - i * p - j * q]);
const at = ([i, j, c], [x, y]) => c + i * x + j * y;
const active = (F, x) => { const m = Math.min(...F.map((t) => at(t, x))); return F.filter((t) => at(t, x) < m + E); };
function area(pts) { // 볼록 껍질의 넓이
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const half = (q) => { const h = []; for (const z of q) { while (h.length > 1 && turn(h.at(-2), h.at(-1), z) <= 0) h.pop(); h.push(z); } return h.slice(0, -1); };
  const h = [...half(p), ...half([...p].reverse())]; return h.reduce((s, a, i) => { const b = h[(i + 1) % h.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0) / 2;
}
function edges(F) {
  const out = [];
  F.forEach((a, k) => F.slice(k + 1).forEach((b) => {
    const e = [b[0] - a[0], b[1] - a[1]]; const w = gcd(e[0], e[1]); const u = [-e[1] / w, e[0] / w]; const r = (a[2] - b[2]) / (e[0] ** 2 + e[1] ** 2); const x0 = [e[0] * r, e[1] * r]; let lo = -Infinity; let hi = Infinity;
    for (const c of F) { const v = at(c, x0) - at(a, x0); const g = (c[0] - a[0]) * u[0] + (c[1] - a[1]) * u[1]; if (g > 0) lo = Math.max(lo, -v / g); else if (g < 0) hi = Math.min(hi, -v / g); else if (v < -E) hi = -Infinity; }
    if (!(hi - lo > E)) return;
    const s = Number.isFinite(lo) ? (Number.isFinite(hi) ? (lo + hi) / 2 : lo + 1) : Number.isFinite(hi) ? hi - 1 : 0; const P = (q) => [x0[0] + q * u[0], x0[1] + q * u[1]];
    if (active(F, P(s)).some((c) => { const t = (c[0] - a[0]) * e[0] + (c[1] - a[1]) * e[1]; return t < 0 || t > e[0] ** 2 + e[1] ** 2; })) return;
    out.push({ w, u, x0, lo, hi, P });
  }));
  return out;
}
/** m_x(F, G) = vol(Q + R) − vol(Q) − vol(R) */
const mult = (F, H, x) => { const Q = active(F, x); const R = active(H, x); return area(Q.flatMap((a) => R.map((b) => [a[0] + b[0], a[1] + b[1]]))) - area(Q) - area(R); };
function meet(F, H) {
  const A = edges(F); const B = edges(H); const pts = []; let overlap = false;
  for (const e of [...A, ...B]) for (const s of [e.lo, e.hi]) if (Number.isFinite(s)) pts.push(e.P(s));
  for (const e of A) for (const f of B) {
    const D = e.u[0] * f.u[1] - e.u[1] * f.u[0]; const d = [f.x0[0] - e.x0[0], f.x0[1] - e.x0[1]];
    if (D) { const s = (d[0] * f.u[1] - d[1] * f.u[0]) / D; const t = (d[0] * e.u[1] - d[1] * e.u[0]) / D; if (s > e.lo - E && s < e.hi + E && t > f.lo - E && t < f.hi + E) pts.push(e.P(s)); }
    else if (Math.abs(d[0] * e.u[1] - d[1] * e.u[0]) < E) { const g = e.u[0] * f.u[0] + e.u[1] * f.u[1] > 0 ? 1 : -1; const k = [f.lo, f.hi].map((z) => z * g).sort((a, b) => a - b); if (Math.min(e.hi, k[1]) - Math.max(e.lo, k[0]) > E) overlap = true; } // x0 는 둘 다 원점에서 내린 수선의 발이라 같다
  }
  const m = new Map(); for (const p of pts) m.set(p.map((z) => Math.round(z * 1e5) + 0).join(), p);
  return { A, B, overlap, pts: [...m.values()].map((p) => ({ p, m: mult(F, H, p) })).filter((z) => z.m > 1e-6) };
}
const first = (d, p, q) => move(d === 1 ? LINE : G, p, q);
export default {
  height: 372,
  controls: [{ name: 'd', label: 'F의 차수 d', min: 1, max: 2, step: 1, value: 1 }, { name: 'p', label: 'F를 가로로 옮기기', min: -3, max: 3, step: 0.25, value: -2 }, { name: 'q', label: 'F를 세로로 옮기기', min: -3, max: 3, step: 0.25, value: 0 }],
  check() {
    for (const d of [1, 2]) for (let p = -3; p <= 3; p += 0.25) for (let q = -3; q <= 3; q += 0.25) { const { pts } = meet(first(d, p, q), G); claim(near(pts.reduce((s, z) => s + z.m, 0), 2 * d, 1e-6), `중복도의 합이 de 이다 (${d}, ${p}, ${q})`); claim(pts.every((z) => z.p.every((c) => Math.abs(c) < 6.2)), '교점이 창 안에 있다'); }
    const show = (F, H) => meet(F, H).pts.map((z) => `${z.p.map((c) => c + 0)}:${Math.round(z.m)}`).sort().join(' ');
    claim(show(LINE, [[2, 0, 0], [0, 1, 1]]) === '0.5,0:2' && show(LINE, [[2, 0, 0], [0, 1, -1]]) === '-1,-1:1 0,1:1', '예시: 직선과 일반적인 지수 집합');
    claim(show(LINE, move(LINE, 2, 0)) === '2,0:1' && meet(LINE, move(LINE, 2, 0)).overlap, '반례: 함께 지나는 반직선');
    claim(meet(G, G).pts.length === 4 && meet(G, G).pts.every((z) => near(z.m, 1)), '자기 자신과 만날 때');
  },
  draw({ d, p, q }) {
    const { A, B, pts, overlap } = meet(first(d, p, q), G); const v = view({ x: [-6.6, 5.4], y: [-6.6, 5.4], left: 38, top: 8, width: 284 });
    const all = (es, c) => es.map((e) => line(v.P(e.P(Math.max(e.lo, -30))), v.P(e.P(Math.min(e.hi, 30))), c)).join('');
    const ms = pts.map((z) => Math.round(z.m)).sort(); const sum = ms.reduce((a, b) => a + b, 0);
    return path([[38, 8], [322, 8], [322, 292], [38, 292]], 'sm hair', true) + clip(38, 8, 284, 284, all(B, 's1 strand') + all(A, 's2 thick dash'))
      + pts.map((z) => { const c = v.P(z.p); return dot(c, 'p0', 8) + text([c[0], c[1] + 4.3], Math.round(z.m), { class: 'num' }); }).join('')
      + line([46, 308], [72, 308], 's1 strand') + text([78, 312], 'V(G), 차수 2', { 'text-anchor': 'start' }) + line([196, 308], [222, 308], 's2 thick dash') + text([228, 312], `V(F), 차수 ${d}`, { 'text-anchor': 'start' })
      + text([180, 338], `중복도의 합: ${ms.length > 1 ? `${ms.join(' + ')} = ` : ''}${sum} = ${d} · 2`) + text([180, 360], d === 2 && !p && !q ? 'F = G: 중복도가 양수인 점은 네 마디이다' : overlap ? '겹친 부분에서 동그라미가 없는 점의 중복도는 0이다' : `교점 ${pts.length}개`);
  },
};
