// F = min{1, a + x₁, x₂, 1 + 2x₁, b + x₁ + x₂, 1 + 2x₂} 의 곡선과 쌍대 분할. 최솟값을 쓰는 약속이다.
import { view, line, path, dot, clip, text, claim, near } from '../lib/fig.mjs';
const E = 1e-7; const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const conic = (a, b) => [[0, 0, 1], [1, 0, a], [0, 1, 0], [2, 0, 1], [1, 1, b], [0, 2, 1]];
const at = ([i, j, c], [x, y]) => c + i * x + j * y;
/** A(x): 최솟값을 주는 항 */
const active = (F, x) => { const m = Math.min(...F.map((t) => at(t, x))); return F.filter((t) => at(t, x) < m + E); };
function hull(pts) {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const half = (q) => { const h = []; for (const z of q) { while (h.length > 1 && turn(h.at(-2), h.at(-1), z) <= 0) h.pop(); h.push(z); } return h.slice(0, -1); };
  return [...half(p), ...half([...p].reverse())];
}
const area = (h) => h.reduce((s, p, i) => { const q = h[(i + 1) % h.length]; return s + p[0] * q[1] - p[1] * q[0]; }, 0) / 2;
/** 변 전부: 쌍대 선분의 두 끝 a, b, 무게 w, 직선 x0 + su 와 s 의 범위 */
function edges(F) {
  const out = [];
  F.forEach((a, k) => F.slice(k + 1).forEach((b) => {
    const e = [b[0] - a[0], b[1] - a[1]]; const w = gcd(e[0], e[1]); const u = [-e[1] / w, e[0] / w]; const r = (a[2] - b[2]) / (e[0] ** 2 + e[1] ** 2); const x0 = [e[0] * r, e[1] * r];
    let lo = -Infinity; let hi = Infinity;
    for (const c of F) { const v = at(c, x0) - at(a, x0); const g = (c[0] - a[0]) * u[0] + (c[1] - a[1]) * u[1]; if (g > 0) lo = Math.max(lo, -v / g); else if (g < 0) hi = Math.min(hi, -v / g); else if (v < -E) hi = -Infinity; }
    if (!(hi - lo > E)) return;
    const s = Number.isFinite(lo) ? (Number.isFinite(hi) ? (lo + hi) / 2 : lo + 1) : Number.isFinite(hi) ? hi - 1 : 0; const P = (q) => [x0[0] + q * u[0], x0[1] + q * u[1]];
    if (active(F, P(s)).some((c) => { const t = (c[0] - a[0]) * e[0] + (c[1] - a[1]) * e[1]; return t < 0 || t > e[0] ** 2 + e[1] ** 2; })) return;
    out.push({ a, b, w, u, lo, hi, P });
  }));
  return out;
}
function vertices(F, es = edges(F)) { const m = new Map(); for (const e of es) for (const s of [e.lo, e.hi]) if (Number.isFinite(s)) { const p = e.P(s); m.set(p.map((z) => Math.round(z * 1e5) + 0).join(), p); } return [...m.values()].sort((p, q) => q[0] + q[1] - p[0] - p[1] || p[0] - q[0]); }
const poly = (F, x) => hull(active(F, x));
export default {
  height: 318,
  controls: [{ name: 'a', label: 'x₁ 항의 계수 a', min: -1, max: 2, step: 0.25, value: 0 }, { name: 'b', label: 'x₁ + x₂ 항의 계수 b', min: -1, max: 2, step: 0.25, value: 0 }],
  check() {
    const test = (F) => { // 다각형의 넓이의 합, 마디마다의 평형, 둘레의 격자 길이 = 반직선의 무게의 합
      const es = edges(F); const vs = vertices(F, es); const P = hull(F);
      claim(near(vs.reduce((s, x) => s + area(poly(F, x)), 0), area(P)), '마디의 다각형이 P 를 채운다');
      for (const x of vs) { let sum = [0, 0]; let k = 0; for (const e of es) for (const [s, g] of [[e.lo, 1], [e.hi, -1]]) if (Number.isFinite(s) && Math.hypot(e.P(s)[0] - x[0], e.P(s)[1] - x[1]) < 1e-5) { sum = [sum[0] + g * e.w * e.u[0], sum[1] + g * e.w * e.u[1]]; k++; } claim(k === poly(F, x).length && k >= 3 && near(sum[0], 0) && near(sum[1], 0), '마디에 붙은 변과 다각형의 모서리'); }
      const per = P.reduce((s, p, i) => s + gcd(p[0] - P[(i + 1) % P.length][0], p[1] - P[(i + 1) % P.length][1]), 0); const rays = es.filter((e) => !Number.isFinite(e.hi - e.lo));
      claim(rays.reduce((s, e) => s + e.w, 0) === per, '반직선의 무게의 합'); return { es, vs, rays };
    };
    for (let a = -1; a <= 2; a += 0.25) for (let b = -1; b <= 2; b += 0.25) { const { vs } = test(conic(a, b)); claim(vs.every((p) => Math.max(...p.map(Math.abs)) < 3.1), '마디가 모두 창 안에 있다'); }
    const one = test([[0, 0, 0], [2, 0, 0], [0, 1, 0]]); claim(one.vs.length === 1 && one.rays.length === 3 && one.rays.some((e) => e.w === 2 && e.u[0] === 0), '예시: 무게가 2 인 반직선');
    const two = test([[0, 0, 1], [3, 0, 1], [0, 1, 0], [2, 1, 0], [0, 3, 2]]); claim(two.vs.map(String).sort().join(' ') === '0,-1 0,1' && two.es.some((e) => e.w === 2 && Number.isFinite(e.hi - e.lo)), '예시: 마디 둘과 무게가 2 인 선분');
  },
  draw({ a, b }) {
    const F = conic(a, b); const es = edges(F); const vs = vertices(F, es); const v = view({ x: [-3.7, 3.7], y: [-3.7, 3.7], left: 6, top: 28, width: 222 }); const w = view({ x: [0, 2], y: [0, 2], left: 250, top: 84, width: 92 });
    let s = ''; let t = ''; let q = '';
    for (const e of es) {
      const ray = !Number.isFinite(e.hi - e.lo); const lo = Math.max(e.lo, -20); const hi = Math.min(e.hi, 20); const c = `${ray ? 's2' : 's1'}${e.w > 1 ? ' strand' : ' thick'}`;
      s += line(v.P(e.P(lo)), v.P(e.P(hi)), c); q += line(w.P(e.a), w.P(e.b), c);
      if (e.w > 1) { const m = ray ? (Number.isFinite(e.lo) ? e.lo + 0.7 : e.hi - 0.7) : (e.lo + e.hi) / 2; const p = v.P(e.P(m)); t += text([p[0] + (e.u[0] === 0 ? 12 : 0), p[1] + (e.u[0] === 0 ? 4 : e.u[1] === 0 ? -8 : 17)], e.w); }
    }
    vs.forEach((x, i) => { const h = poly(F, x); const g = [0, 1].map((k) => h.reduce((z, p) => z + p[k], 0) / h.length); for (const [p, k] of [[v.P(x), 0], [w.P(g), 1]]) { const o = dot(p, 'p0', 8) + text([p[0], p[1] + 4.3], i + 1, { class: 'num' }); if (k) q += o; else t += o; } });
    for (const p of F) { const used = vs.some((x) => poly(F, x).includes(p)); q += used ? dot(w.P(p), 'p0', 4) : dot(w.P(p), 'hole s0', 4).replace(' dot', ''); }
    const rays = es.filter((e) => !Number.isFinite(e.hi - e.lo)).length;
    return path([[6, 28], [228, 28], [228, 250], [6, 250]], 'sm hair', true) + clip(6, 28, 222, 222, s) + t + q + text([117, 18], '곡선 V(F)') + text([296, 18], '쌍대 분할')
      + text([w.X(0) - 2, w.Y(0) + 19], '(0, 0)') + text([w.X(2) - 4, w.Y(0) + 19], '(2, 0)') + text([w.X(0) + 4, w.Y(2) - 11], '(0, 2)')
      + text([180, 276], `마디 ${vs.length}개, 유계인 변 ${es.length - rays}개, 반직선 ${rays}개`) + text([180, 300], es.some((e) => e.w > 1) ? '숫자 2를 붙인 굵은 변은 무게가 2이고, 나머지는 1이다' : '변의 무게는 모두 1이다');
  },
};
