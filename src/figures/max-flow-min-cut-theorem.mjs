// '최대 흐름의 예' (1)의 네트워크에서 c(a, b) 와 c(s, b) 를 바꾸며 본 최대 흐름, S_f, 네 절단의 용량.
import { line, circle, arrow, text, math, rect, claim } from '../lib/fig.mjs';
const P = { s: [40, 108], a: [180, 40], b: [180, 176], t: [320, 108] }; const V = ['s', 'a', 'b', 't']; const R = 14;
const caps = (x, y) => ({ sa: 10, sb: y, ab: x, at: 3, bt: 9 }); const WT = { sa: [84, 70], sb: [130, 174], ab: [192, 134], at: [290, 78], bt: [276, 156] };
const CUTS = ['s', 'sa', 'sb', 'sab']; const cap = (c, S) => Object.keys(c).reduce((z, e) => z + (S.includes(e[0]) && !S.includes(e[1]) ? c[e] : 0), 0);
/** 잔여 그래프를 너비 우선으로 찾아 늘리기를 되풀이한다. 멈춘 흐름 f 와 도달할 수 있는 집합. */
function maxflow(c) {
  const f = Object.fromEntries(Object.keys(c).map((e) => [e, 0])); const res = (u, v) => (c[u + v] ?? 0) - (f[u + v] ?? 0) + (f[v + u] ?? 0);
  for (;;) { const p = { s: null }; const q = ['s']; for (const u of q) for (const v of V) if (!(v in p) && res(u, v) > 0) { p[v] = u; q.push(v); } if (!('t' in p)) return { f, S: V.filter((v) => v in p).join('') };
    let m = Infinity; for (let v = 't'; p[v]; v = p[v]) m = Math.min(m, res(p[v], v)); for (let v = 't'; p[v]; v = p[v]) { const back = Math.min(m, f[v + p[v]] ?? 0); if (back) f[v + p[v]] -= back; if (m > back) f[p[v] + v] += m - back; } }
}
const SEP = { s: [[112, 24], [112, 196]], sa: [[65, 157], [306, 41]], sab: [[240, 24], [240, 196]] }; // 절단을 가르는 선
const name = (S) => `{${[...S].join(', ')}}`;
export default {
  height: 372,
  controls: [{ name: 'x', label: '용량 c(a, b)', min: 0, max: 10, step: 1, value: 1 }, { name: 'y', label: '용량 c(s, b)', min: 0, max: 10, step: 1, value: 2 }],
  check() {
    const seen = new Set(); for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) { const c = caps(x, y); const { f, S } = maxflow(c); seen.add(S); const val = f.sa + f.sb; const m = Math.min(...CUTS.map((T) => cap(c, T)));
      claim(Object.keys(c).every((e) => f[e] >= 0 && f[e] <= c[e]) && f.sa === f.ab + f.at && f.sb + f.ab === f.bt, `흐름 (${x}, ${y})`); claim(val === m && cap(c, S) === m, `(2), (3) (${x}, ${y})`);
      for (const T of CUTS) if (cap(c, T) === m) claim([...S].every((v) => T.includes(v)), `(4) S_f 는 가장 작은 최소 절단 (${x}, ${y})`); for (const e of Object.keys(c)) if (S.includes(e[0]) && !S.includes(e[1])) claim(f[e] === c[e], '건너는 화살표는 꽉 찼다'); }
    claim([...seen].sort().join() === 's,sa,sab', 'S_f 로 나오는 것은 셋'); const c = caps(1, 2); claim(maxflow(c).S === 'sa' && maxflow(c).f.sa + maxflow(c).f.sb === 6 && CUTS.filter((T) => cap(c, T) === 6).join() === 'sa', '최대 흐름의 예 (1)');
    const at = ([[x0, y0], [x1, y1]], [x, y]) => (x1 - x0) * (y - y0) - (y1 - y0) * (x - x0); for (const [S, l] of Object.entries(SEP)) for (const v of V) claim((at(l, P[v]) * at(l, P.s) > 0) === S.includes(v), `가르는 선 ${S}`);
  },
  draw({ x, y }) {
    const c = caps(x, y); const { f, S } = maxflow(c); const val = f.sa + f.sb; let g = '';
    for (const e of Object.keys(c)) { const [a, b] = [P[e[0]], P[e[1]]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; const q = (z) => [a[0] + u[0] * z, a[1] + u[1] * z]; const cross = c[e] > 0 && S.includes(e[0]) && !S.includes(e[1]); const k = cross ? 8 : 5; g += line(q(R), q(l - R - k), cross ? 's2 strand' : c[e] ? 's0' : 'sm dash') + arrow(q(l - R - k), u, cross ? 'p2' : 'p0', k); }
    g += line(...SEP[S], 's3 thick dash'); for (const e of Object.keys(c)) g += text(WT[e], `${f[e]}/${c[e]}`, e === 'ab' ? { 'text-anchor': 'start' } : {});
    for (const v of V) g += circle(P[v], R, S.includes(v) ? 'p1 dot' : 'hole s0') + (S.includes(v) ? text([P[v][0], P[v][1] + 4.3], v, { class: 'num' }) : math([P[v][0], P[v][1] + 4.5], v));
    const X = (z) => 92 + 9.2 * z; const Y = (i) => 250 + 23 * i; let o = text([24, 228], '절단의 용량', { 'text-anchor': 'start' });
    CUTS.forEach((T, i) => { const z = cap(c, T); const min = z === val; o += text([24, Y(i) + 4], name(T), { 'text-anchor': 'start' }) + rect(X(0), Y(i) - 7, 9.2 * z, 14, min ? 'f2 s2' : 'f0 none') + text([X(z) + 6, Y(i) + 4], min ? `${z} 최소` : z, { 'text-anchor': 'start' }); });
    o += line([X(val), 238], [X(val), Y(3) + 12], 's0 dash');
    return g + o + math([24, 362], 'S_f', { 'text-anchor': 'start' }) + text([44, 362], `= ${name(S)}, 최대 흐름의 값 ${val} = 이 절단의 용량`, { 'text-anchor': 'start' });
  },
};
