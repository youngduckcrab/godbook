// 원판 모형의 {n, k} 타일 깔기. 가운데 정n각형을 변에 대한 쌍곡 반사로 거듭 옮긴다.
import { n as num, line, raw, circle, text, claim, near } from '../lib/fig.mjs';
const ok = (n, k) => (n - 2) * (k - 2) > 4; // 1/n + 1/k < 1/2
// 각이 2π/k 인 정n각형의 꼭짓점. 반지름은 항목 (1)의 식에서 β = π/k 로 둔 것이다.
function polygon(n, k) {
  const q = Math.PI / n; const b = Math.PI / k;
  const e = Math.tanh(Math.acosh((Math.cos(q) * Math.cos(b)) / (Math.sin(q) * Math.sin(b))) / 2);
  return Array.from({ length: n }, (_, j) => [e * Math.cos(2 * q * j + Math.PI / 2), e * Math.sin(2 * q * j + Math.PI / 2)]);
}
// a, b 를 지나는 쌍곡 직선을 담은 원(단위원과 직교)의 중심과 반지름의 제곱
function geodesic(a, b) {
  const D = 2 * (a[0] * b[1] - a[1] * b[0]); if (Math.abs(D) < 1e-9) return null;
  const s = 1 + a[0] ** 2 + a[1] ** 2; const t = 1 + b[0] ** 2 + b[1] ** 2;
  const c = [(s * b[1] - t * a[1]) / D, (t * a[0] - s * b[0]) / D];
  return { c, r2: c[0] ** 2 + c[1] ** 2 - 1 };
}
const reflect = (g, z) => { const u = [z[0] - g.c[0], z[1] - g.c[1]]; const k = g.r2 / (u[0] ** 2 + u[1] ** 2); return [g.c[0] + k * u[0], g.c[1] + k * u[1]]; };
const key = (z) => `${Math.round(z[0] * 1e4)},${Math.round(z[1] * 1e4)}`;
// 화면에서 지름이 대략 0.02(원판의 반지름이 1) 아래인 타일은 만들지 않는다. at 을 주면 그 점을 꼭짓점으로 갖는 타일만 만든다.
function tiles(first, at) {
  const e2 = first[0][0] ** 2 + first[0][1] ** 2; const size = (r2) => (2 * Math.sqrt(e2) * (1 - r2)) / (1 - e2 * r2);
  const n = first.length; const all = [{ v: first, o: [0, 0], layer: 0 }]; const seen = new Set([key([0, 0])]);
  for (let i = 0; i < all.length; i++) {
    const { v, o, layer } = all[i];
    for (let j = 0; j < n; j++) {
      const g = geodesic(v[j], v[(j + 1) % n]); if (!g) continue;
      const p = reflect(g, o); if (seen.has(key(p)) || (!at && size(p[0] ** 2 + p[1] ** 2) < 0.022)) continue;
      const w = v.map((z) => reflect(g, z)); if (at && !w.some((z) => near(z[0], at[0], 1e-6) && near(z[1], at[1], 1e-6))) continue;
      seen.add(key(p)); all.push({ v: w, o: p, layer: layer + 1 });
    }
  }
  return all;
}
const d = (a, b) => 2 * Math.atanh(Math.hypot(a[0] - b[0], a[1] - b[1]) / Math.hypot(1 - a[0] * b[0] - a[1] * b[1], a[0] * b[1] - a[1] * b[0]));
export default {
  height: 378,
  controls: [{ name: 'n', label: '변의 수 n', min: 3, max: 8, step: 1, value: 7 }, { name: 'k', label: '꼭짓점에 모이는 수 k', min: 3, max: 8, step: 1, value: 3 }],
  check() {
    for (let n = 3; n <= 8; n++) for (let k = 3; k <= 8; k++) {
      claim(ok(n, k) === (1 / n + 1 / k < 1 / 2 - 1e-12), '(3)의 부등식'); if (!ok(n, k)) continue;
      const first = polygon(n, k); const all = tiles(first); const side = d(first[0], first[1]);
      for (const z of first) claim(tiles(first, z).length === k, `꼭짓점마다 ${k}개 (n = ${n})`);
      for (const t of all.slice(0, 40)) t.v.forEach((z, j) => claim(near(d(z, t.v[(j + 1) % n]), side, 1e-5), '변의 쌍곡 길이가 모두 같다'));
    }
  },
  draw({ n, k }) {
    const K = 168; const P = ([x, y]) => [180 + K * x, 176 - K * y]; const disc = circle([180, 176], K, 's0');
    if (!ok(n, k)) return disc + text([180, 160], `1/n + 1/k = 1/${n} + 1/${k} ≥ 1/2`) + text([180, 184], '각이 2π/k인 쌍곡 정n각형이 없다') + text([180, 368], `{${n}, ${k}}: 쌍곡 타일 깔기가 없다`);
    const arc = (a, b) => { const g = geodesic(a, b); const [x, y] = P(b); if (!g) return `L${num(x)} ${num(y)}`; const r = num(K * Math.sqrt(g.r2)); const s = (b[0] - a[0]) * (g.c[1] - a[1]) - (b[1] - a[1]) * (g.c[0] - a[0]) > 0 ? 0 : 1; return `A${r} ${r} 0 0 ${s} ${num(x)} ${num(y)}`; };
    const body = (t) => { const [x, y] = P(t.v[0]); return `M${num(x)} ${num(y)}` + t.v.map((z, j) => arc(z, t.v[(j + 1) % n])).join('') + 'Z'; };
    const first = polygon(n, k); const all = tiles(first); let s = disc;
    for (const c of [0, 1]) s += raw(all.filter((t) => t.layer > 0 && t.layer % 2 === c).map(body).join(''), `s0 thin${c ? ' f1' : ''}`);
    s += raw(body(all[0]), 's0 f2');
    for (let j = 0; j < n; j++) { const a = first[j]; const g = geodesic(a, first[(j + 1) % n]); const l = Math.hypot(...g.c); const m = (l - Math.sqrt(g.r2)) / l; s += line(P([0, 0]), P(a), 's2 thin') + line(P([0, 0]), P([g.c[0] * m, g.c[1] * m]), 's2 thin'); }
    return s + text([180, 368], `{${n}, ${k}}: 정${n}각형이 꼭짓점마다 ${k}개씩`);
  },
};
