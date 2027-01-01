// 원판 모형의 {7, 3} 타일 깔기. 가운데 칠각형을 변에 대한 쌍곡 반사로 거듭 옮긴다.
import { n, line, raw, circle, claim, near } from '../lib/fig.mjs';
const q = Math.PI / 7;
const R = Math.acosh((Math.cos(q) * Math.cos(Math.PI / 3)) / (Math.sin(q) * Math.sin(Math.PI / 3))); // 항목 (1)의 식, β = π/3
const e = Math.tanh(R / 2);
const first = Array.from({ length: 7 }, (_, j) => [e * Math.cos(2 * q * j + Math.PI / 2), e * Math.sin(2 * q * j + Math.PI / 2)]);
// a, b 를 지나는 쌍곡 직선을 담은 원(단위원과 직교)의 중심과 반지름의 제곱
function geodesic(a, b) {
  const D = 2 * (a[0] * b[1] - a[1] * b[0]); if (Math.abs(D) < 1e-9) return null;
  const s = 1 + a[0] ** 2 + a[1] ** 2; const t = 1 + b[0] ** 2 + b[1] ** 2;
  const c = [(s * b[1] - t * a[1]) / D, (t * a[0] - s * b[0]) / D];
  return { c, r2: c[0] ** 2 + c[1] ** 2 - 1 };
}
const reflect = (g, z) => { const u = [z[0] - g.c[0], z[1] - g.c[1]]; const k = g.r2 / (u[0] ** 2 + u[1] ** 2); return [g.c[0] + k * u[0], g.c[1] + k * u[1]]; };
const key = (z) => `${Math.round(z[0] * 1e4)},${Math.round(z[1] * 1e4)}`;
function tiles(limit) {
  const all = [{ v: first, o: [0, 0], layer: 0 }]; const seen = new Set([key([0, 0])]);
  for (let i = 0; i < all.length; i++) {
    const { v, o, layer } = all[i];
    for (let j = 0; j < 7; j++) {
      const g = geodesic(v[j], v[(j + 1) % 7]); if (!g) continue;
      const p = reflect(g, o); if (Math.hypot(...p) > limit || seen.has(key(p))) continue;
      seen.add(key(p)); all.push({ v: v.map((z) => reflect(g, z)), o: p, layer: layer + 1 });
    }
  }
  return all;
}
export default {
  height: 352,
  check() {
    // 첫 칠각형의 꼭짓점마다 타일이 정확히 셋 모인다
    const all = tiles(0.97);
    for (const z of first) claim(all.filter((t) => t.v.some((x) => near(x[0], z[0], 1e-6) && near(x[1], z[1], 1e-6))).length === 3, '꼭짓점마다 셋');
    const d = (a, b) => 2 * Math.atanh(Math.hypot(a[0] - b[0], a[1] - b[1]) / Math.hypot(1 - a[0] * b[0] - a[1] * b[1], a[0] * b[1] - a[1] * b[0]));
    const side = d(first[0], first[1]);
    for (const t of all.slice(0, 60)) t.v.forEach((z, j) => claim(near(d(z, t.v[(j + 1) % 7]), side, 1e-6), '변의 쌍곡 길이가 모두 같다'));
  },
  draw() {
    const k = 168; const P = ([x, y]) => [180 + k * x, 176 - k * y];
    const arc = (a, b) => { const g = geodesic(a, b); const r = g ? k * Math.sqrt(g.r2) : 0; const s = (b[0] - a[0]) * (g ? g.c[1] - a[1] : 0) - (b[1] - a[1]) * (g ? g.c[0] - a[0] : 0) > 0 ? 0 : 1; const [x, y] = P(b); return g ? `A${n(r)} ${n(r)} 0 0 ${s} ${n(x)} ${n(y)}` : `L${n(x)} ${n(y)}`; };
    const body = (t) => { const [x, y] = P(t.v[0]); return `M${n(x)} ${n(y)}` + t.v.map((z, j) => arc(z, t.v[(j + 1) % 7])).join('') + 'Z'; };
    const all = tiles(0.985);
    let s = circle([180, 176], k, 's0');
    for (const c of [0, 1]) s += raw(all.filter((t) => t.layer > 0 && t.layer % 2 === c).map(body).join(''), `s0 thin${c ? ' f1' : ''}`);
    s += raw(body(all[0]), 's0 f2');
    for (let j = 0; j < 7; j++) { const a = first[j]; const b = first[(j + 1) % 7]; const g = geodesic(a, b); const l = Math.hypot(...g.c); const m = (l - Math.sqrt(g.r2)) / l; s += line(P([0, 0]), P(a), 's2 thin') + line(P([0, 0]), P([g.c[0] * m, g.c[1] * m]), 's2 thin'); }
    return s;
  },
};
