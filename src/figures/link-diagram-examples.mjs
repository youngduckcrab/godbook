// 다섯 다이어그램. 곡선은 식으로 놓고, 교차점의 위아래와 부호를 곡선에서 계산해 항목의 코드와 맞춘 다음 이름을 붙인다.
import { path, arrow, circle, text, claim } from '../lib/fig.mjs';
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
const curve = (f, z, N = 360) => ({ p: Array.from({ length: N }, (_, i) => f((T * i) / N)), z: Array.from({ length: N }, (_, i) => z((T * i) / N)) });
const polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
const trefoil = () => [curve((t) => polar(2 + Math.cos(3 * t), 2 * t), (t) => -Math.sin(3 * t))]; // 항목의 예시의 식
const eight = () => [curve((t) => polar(2 + Math.cos(2 * t), 3 * t), (t) => -Math.sin(4 * t))];
const rings = () => [curve((t) => [Math.cos(t), Math.sin(t)], (t) => Math.sin(t)), curve((t) => [1 + Math.cos(t), Math.sin(t)], (t) => -Math.sin(t))]; // 위쪽 점에서는 A 가, 아래쪽 점에서는 B 가 위로
// 이름, 곡선, 항목의 코드, 가상 교차점의 개수, 놓을 자리
const LIST = [
  { name: '오른손 세잎매듭', cs: trefoil, code: 'O1+ U2+ O3+ U1+ O2+ U3+', virtual: 0, at: [92, 88], k: 25 },
  { name: '가상 세잎매듭', cs: trefoil, code: 'O1+ O2+ U1+ U2+', virtual: 1, at: [268, 88], k: 25 },
  { name: '호프 연환', cs: rings, code: '(O1+ U2+)(O2+ U1+)', virtual: 0, at: [92, 272], k: 44, mid: 0.5 },
  { name: '가상 호프 연환', cs: rings, code: '(O1+)(U1+)', virtual: 1, at: [268, 272], k: 44, mid: 0.5 },
  { name: '8자 매듭', cs: eight, code: 'O1− U2− O3+ U4+ O2− U1− O4+ U3+', virtual: 0, at: [180, 462], k: 28 },
];
const parse = (s) => (s[0] === '(' ? s.slice(1, -1).split(')(') : [s]).map((w) => w.split(' ').map((x) => ({ o: x[0], k: x[1], sign: x[2] === '+' ? 1 : -1 })));
/** 그림에서 읽은 통과의 줄에 이름을 붙여 코드와 같게 만드는 방법. 없으면 null. */
function match(read, code) {
  const go = (c, map) => {
    if (c === code.length) return map;
    if (read[c].length !== code[c].length) return null;
    for (let r = 0; r < code[c].length; r++) {
      const m = { ...map };
      if (code[c].every((x, i) => { const y = read[c][(i + r) % read[c].length]; if (x.o !== y.o || x.sign !== y.sign || (m[y.k] ?? x.k) !== x.k) return false; m[y.k] = x.k; return true; }) && new Set(Object.values(m)).size === Object.keys(m).length) { const z = go(c + 1, m); if (z) return z; }
    }
    return null;
  };
  return read.length === code.length ? go(0, {}) : null;
}
/** 가상으로 둘 교차점을 차례로 골라 코드와 맞는 것을 찾는다. */
function build(D) {
  const cs = D.cs(); const all = crossings(cs); const tries = D.virtual ? all.map((_, i) => i).reverse() : [-1];
  for (const v of tries) { const real = all.filter((_, i) => i !== v); const names = match(passes(cs, real), parse(D.code)); if (names) return { cs, all, real, names, virtual: all.filter((_, i) => i === v) }; }
  return { cs, all };
}
export default {
  height: 602,
  check() {
    for (const D of LIST) { const b = build(D); claim(b.names, `${D.name}: 그림에서 읽은 코드가 항목의 코드이다`); claim(b.cs.length === parse(D.code).length && b.virtual.length === D.virtual && b.real.length === parse(D.code).flat().length / 2, `${D.name}: 성분과 교차점의 수`); }
  },
  draw() {
    return LIST.map((D) => {
      const { cs, all, real, names, virtual } = build(D); const P = ([x, y]) => [D.at[0] + D.k * (x - (D.mid ?? 0)), D.at[1] - D.k * y]; const px = cs.map((c) => c.p.map(P)); let s = '';
      cs.forEach((c, i) => {
        const N = px[i].length; const cut = real.filter((h) => h.u.c === i); const gone = (j) => cut.some((h) => { const e = Math.abs(j - h.u.at); const q = P(h.p); return Math.min(e, N - e) < N / 12 && Math.hypot(px[i][j % N][0] - q[0], px[i][j % N][1] - q[1]) < 6.5; });
        const start = cut.length ? Math.ceil(cut[0].u.at) : 0; let run = []; const cls = `s${i + 1} thick`;
        for (let j = start; j <= start + N; j++) { if (!gone(j % N)) run.push(px[i][j % N]); else { if (run.length > 1) s += path(run, cls); run = []; } } if (run.length > 1) s += path(run, cls);
        // 화살촉은 교차점에서 가장 먼 곳에 둔다
        let best = 0; let far = 0; for (let j = 0; j < N; j++) { const m = Math.min(...all.map((h) => { const q = P(h.p); return Math.hypot(px[i][j][0] - q[0], px[i][j][1] - q[1]); })); if (m > far + 1e-6) { far = m; best = j; } }
        const [a, b] = [px[i][best], px[i][(best + 1) % N]]; s += arrow(a, [b[0] - a[0], b[1] - a[1]], `p${i + 1}`, 7);
      });
      for (const h of virtual) s += circle(P(h.p), 7.5, 's0');
      real.forEach((h, k) => { // 번호는 곡선에서 가장 먼 쪽에
        const q = P(h.p); let best = q; let far = -1; for (let a = 0; a < 24; a++) { const r = [q[0] + 15 * Math.cos((a * T) / 24), q[1] + 15 * Math.sin((a * T) / 24)]; const m = Math.min(...px.flat().map((w) => Math.hypot(w[0] - r[0], w[1] - r[1]))); if (m > far + 0.01) { far = m; best = r; } }
        s += text([best[0], best[1] + 4.5], `${names[k]}`);
      });
      const y = D.at[1] + (D.k === 44 ? 78 : D.k === 28 ? 112 : 92);
      return s + text([D.at[0], y], D.name) + text([D.at[0], y + 18], D.code);
    }).join('');
  },
};
