// TK_{p,q}: 땋임 낱말 (σ_1 σ_2 … σ_{p−1})^q 의 닫힘과, 같은 p, q 로 토러스에 감은 곡선을 위에서 본 것.
// 자리 1 을 가장 안쪽에 두고 시계 반대 방향으로 돈다. 그러면 위로 지나 바깥으로 가는 가닥과 아래로 지나 안쪽으로 가는 가닥의 부호가 + 이다.
import { path, arrow, circle, math, text, claim } from '../lib/fig.mjs';
const T = 2 * Math.PI;
/** 닫힌 꺾은선들의 교차점. 곡선은 { p: 점들, z: 높이들 } (한 바퀴, 끝점은 되풀이하지 않는다). 통과마다 위치, 방향, 위아래를 준다. */
function crossings(cs) {
  const segs = cs.flatMap(({ p, z }, c) => p.map((a, i) => { const j = (i + 1) % p.length; return { c, i, N: p.length, a, b: p[j], z: [z[i], z[j]] }; })); const hits = [];
  for (let m = 0; m < segs.length; m++) for (let k = m + 1; k < segs.length; k++) {
    const { a, b } = segs[m]; const { a: c, b: d } = segs[k];
    if (Math.max(a[0], b[0]) < Math.min(c[0], d[0]) || Math.max(c[0], d[0]) < Math.min(a[0], b[0]) || Math.max(a[1], b[1]) < Math.min(c[1], d[1]) || Math.max(c[1], d[1]) < Math.min(a[1], b[1])) continue;
    if (segs[m].c === segs[k].c && (k - m === 1 || k - m === segs[m].N - 1)) continue;
    const u = [b[0] - a[0], b[1] - a[1]]; const w = [d[0] - c[0], d[1] - c[1]]; const D = u[0] * w[1] - u[1] * w[0]; if (Math.abs(D) < 1e-14) continue;
    const s = ((c[0] - a[0]) * w[1] - (c[1] - a[1]) * w[0]) / D; const t = ((c[0] - a[0]) * u[1] - (c[1] - a[1]) * u[0]) / D;
    if (s < 0 || s >= 1 || t < 0 || t >= 1) continue;
    const pass = (g, r, v) => ({ c: g.c, at: g.i + r, z: g.z[0] + r * (g.z[1] - g.z[0]), v }); const [x, y] = [pass(segs[m], s, u), pass(segs[k], t, w)]; const [o, n] = x.z > y.z ? [x, y] : [y, x];
    hits.push({ p: [a[0] + s * u[0], a[1] + s * u[1]], o, u: n, sign: Math.sign(o.v[0] * n.v[1] - o.v[1] * n.v[0]) }); // 위 가닥을 시계 반대 방향으로 180도보다 작게 돌려 아래 가닥이 되면 +
  }
  return hits;
}
/** 곡선마다 지나는 차례대로 읽은 통과. */
const passes = (cs, hits) => cs.map((_, c) => hits.flatMap((h, k) => [{ k, o: 'O', ...h.o, sign: h.sign }, { k, o: 'U', ...h.u, sign: h.sign }]).filter((x) => x.c === c).sort((x, y) => x.at - y.at));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const S = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const inv = (y) => { let a = 0; let b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (S(m) < y) a = m; else b = m; } return a; };
/** 한 번 되풀이하는 동안 자리 j 에서 들어온 가닥의 자리. 첫째 가닥은 모두의 위로 넘어가 p 로, 나머지는 한 자리씩 안으로. */
const place = (p, j, u) => { if (p === 1) return 1; if (j === 1) return 1 + (p - 1) * S(u); const c = inv((j - 1.5) / (p - 1)); const w = Math.min(c, 1 - c, 0.3); return j - S((u - c + w) / (2 * w)); };
const steps = (q) => Math.max(36, Math.ceil(150 / q)); // 되풀이 하나를 나누는 수
/** 성분마다 { p, z, over } — 반지름은 자리의 수로, 나중에 화면으로 옮긴다. */
function closure(p, q, r0, dr) {
  const M = steps(q); const seen = new Set(); const out = [];
  for (let s = 1; s <= p; s++) {
    if (seen.has(s)) continue; const c = { p: [], z: [], top: [] }; let j = s;
    do { seen.add(j); for (let m = 0; m < q; m++) { for (let i = 0; i < M; i++) { const r = r0 + dr * (place(p, j, i / M) - 1); const a = (T * (m + i / M)) / q; c.p.push([r * Math.cos(a), r * Math.sin(a)]); c.z.push(j === 1 ? 1 : 0); } j = j === 1 ? p : j - 1; } } while (j !== s);
    out.push(c);
  }
  return out;
}
/** 토러스 위의 곡선: 긴 쪽으로 θ 만큼 갈 때 짧은 쪽으로 qθ/p 만큼. */
function onTorus(p, q) {
  const g = gcd(p, q); const N = 48 * Math.max(p, q);
  return Array.from({ length: g }, (_, k) => { const c = { p: [], z: [] }; for (let i = 0; i < N; i++) { const th = (T * (p / g) * i) / N; const f = (q * th) / p + (T * k) / p; const r = 2 - Math.cos(f); c.p.push([r * Math.cos(th), r * Math.sin(th)]); c.z.push(Math.sin(f)); } return c; });
}
const COL = ['1', '2', '3', '0'];
export default {
  height: 326,
  controls: [{ name: 'p', label: '가닥의 수 p', min: 1, max: 4, step: 1, value: 3 }, { name: 'q', label: '되풀이 q', min: 1, max: 7, step: 1, value: 4 }],
  check() {
    for (let p = 1; p <= 4; p++) for (let q = 1; q <= 7; q++) for (const [who, cs] of [['땋임의 닫힘', closure(p, q, 2, 1)], ['토러스 위의 곡선', onTorus(p, q)]]) {
      const h = crossings(cs); claim(h.length === (p - 1) * q && h.every((x) => x.sign === 1), `${who} (${p}, ${q}): 교차점 (p − 1)q 개, 부호는 모두 +`);
      claim(cs.length === gcd(p, q), `${who} (${p}, ${q}): 성분의 수는 gcd(p, q)`);
    }
    // TK_{2,3} 에서 읽은 코드는 위아래가 번갈아 나오고 교차점 셋을 1 2 3 1 2 3 으로 지난다 (오른손 세잎매듭)
    const cs = closure(2, 3, 2, 1); const w = passes(cs, crossings(cs))[0]; claim(w.length === 6 && w.every((x, i) => x.k === w[(i + 3) % 6].k && x.o !== w[(i + 1) % 6].o), 'TK_{2,3} 은 오른손 세잎매듭의 다이어그램');
  },
  draw({ p, q }) {
    const M = steps(q); const R = 104; const dr = 22; const A = [112, 116]; const B = [291, 116]; const kB = 21; let s = '';
    const cs = closure(p, q, R - dr * (p - 1), dr); const P = ([x, y]) => [A[0] + x, A[1] - y]; const hits = crossings(cs);
    cs.forEach((c, i) => {
      const px = c.p.map(P); const N = px.length; const cut = hits.filter((h) => h.u.c === i); const cls = `s${COL[i]} thick`;
      const gone = (j) => cut.some((h) => { const e = Math.abs(j - h.u.at); const w = P(h.p); return Math.min(e, N - e) < M && Math.hypot(px[j][0] - w[0], px[j][1] - w[1]) < 5.5; });
      const st = cut.length ? Math.ceil(cut[0].u.at) : 0; let run = [];
      for (let j = st; j <= st + N; j++) { if (!gone(j % N)) run.push(px[j % N]); else { if (run.length > 1) s += path(run, cls); run = []; } } if (run.length > 1) s += path(run, cls);
    });
    // 되풀이가 시작하는 곳의 화살촉: 모든 가닥이 시계 반대 방향
    cs.forEach((c, i) => { for (let j = 0; j < c.p.length; j += M * q) s += arrow(P(c.p[j]), [0, -1], `p${COL[i]}`, 6); });
    const Q = ([x, y]) => [B[0] + kB * x, B[1] - kB * y];
    s += `<path class="f0 none" fill-rule="evenodd" d="${[3, 1].map((r) => `M${B[0] - r * kB} ${B[1]}a${r * kB} ${r * kB} 0 1 0 ${2 * r * kB} 0a${r * kB} ${r * kB} 0 1 0 ${-2 * r * kB} 0Z`).join('')}"/>` + circle(B, 3 * kB, 'sm') + circle(B, kB, 'sm');
    onTorus(p, q).forEach((c, i) => {
      const N = c.p.length; let run = []; let up = null; let back = ''; let front = ''; const flush = () => { if (run.length > 1) { if (up) front += path(run, `s${COL[i]}`); else back += path(run, `s${COL[i]} thin dash`); } };
      for (let j = 0; j <= N; j++) { const m = c.z[j % N] + c.z[(j + 1) % N] > 0; if (m !== up) { if (run.length) run.push(Q(c.p[j % N])); flush(); run = []; up = m; } run.push(Q(c.p[j % N])); } flush();
      s += back + front;
    });
    const g = gcd(p, q);
    return s + text([A[0], 244], '땋임 낱말의 닫힘') + text([B[0], 208], '토러스에 감은 곡선') + text([B[0], 226], '(점선은 아랫면)')
      + math([180, 274], `(p − 1)q = ${(p - 1) * q},   gcd(p, q) = ${g}`).replace('gcd', '<tspan class="up">gcd</tspan>') + text([180, 296], `교차점 ${(p - 1) * q}개, 성분 ${g}개`)
      + text([180, 317], p === 1 || q === 1 ? '자명한 매듭 다이어그램이다' : g === 1 ? '토러스 매듭의 다이어그램이다' : '토러스 연환의 다이어그램이고, 매듭은 아니다');
  },
};
