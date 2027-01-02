// 진술 (3)의 네트워크에서 나쁜 규칙으로 j 번 늘린 흐름과 다음 경로, 그리고 너비 우선 규칙과 견준 값의 그래프.
import { line, circle, arrow, text, math, dot, rect, path, view, claim } from '../lib/fig.mjs';
const P = { s: [40, 100], a: [180, 36], b: [180, 164], t: [320, 100] }; const V = ['s', 'a', 'b', 't']; const R = 14; const E = ['sa', 'sb', 'ab', 'at', 'bt'];
const caps = (X) => ({ sa: X, sb: X, ab: 1, at: X, bt: X }); const WT = { sa: [98, 56], sb: [98, 154], ab: [166, 104], at: [262, 56], bt: [262, 154] };
const res = (c, f, u, v) => (c[u + v] ?? 0) - (f[u + v] ?? 0) + (f[v + u] ?? 0);
const ok = (c, f, g) => [...g].every((v, i) => !i || res(c, f, g[i - 1], v) > 0);
const bad = (c, f) => { const g = f.ab === 0 ? 'sabt' : 'sbat'; return ok(c, f, g) ? g : null; }; // 진술의 네트워크에서 번갈아 고르는 규칙
function bfs(c, f) { const p = { s: '' }; const q = ['s']; for (const u of q) for (const v of V) if (!(v in p) && res(c, f, u, v) > 0) { p[v] = p[u] + u; q.push(v); } return 't' in p ? `${p.t}t` : null; }
function run(X, rule) { const c = caps(X); let f = { sa: 0, sb: 0, ab: 0, at: 0, bt: 0 }; const out = []; for (;;) { const g = rule(c, f); out.push({ f, g, val: f.sa + f.sb }); if (!g) return out; const m = Math.min(...[...g].slice(1).map((v, i) => res(c, f, g[i], v))); f = { ...f }; [...g].slice(1).forEach((v, i) => { const e = g[i] + v; if (e in f) f[e] += m; else f[v + g[i]] -= m; }); } }
const v = view({ x: [0, 12.4], y: [0, 12.4], left: 44, top: 240, width: 284, ky: 9 });
export default {
  height: 400,
  controls: [{ name: 'X', label: '용량 X', min: 1, max: 6, step: 1, value: 3 }, { name: 'j', label: '늘린 횟수', min: 0, max: 12, step: 1, value: 1 }],
  check() {
    for (let X = 1; X <= 6; X++) { const c = caps(X); const r = run(X, bad); const C = Math.min(...['s', 'sa', 'sb', 'sab'].map((S) => E.reduce((z, e) => z + (S.includes(e[0]) && !S.includes(e[1]) ? c[e] : 0), 0))); claim(C === 2 * X, `C = 2X (X = ${X})`); claim(r.length === 2 * X + 1 && r.at(-1).val === C && !bfs(c, r.at(-1).f), `꼭 2X 번 늘리고 멈춘다 (X = ${X})`);
      r.forEach(({ f, val }, j) => claim(val === j && E.every((e) => f[e] >= 0 && f[e] <= c[e]) && f.sa === f.ab + f.at && f.sb + f.ab === f.bt && f.ab === j % 2, `흐름 (X = ${X}, j = ${j})`)); claim(run(X, bfs).map((z) => z.val).join() === `0,${X},${2 * X}`, `너비 우선은 두 번 (X = ${X})`); }
    claim(run(3, bad).map(({ f }) => E.map((e) => f[e]).join('')).join(' ') === '00000 10101 11011 21112 22022 32123 33033', '예시의 표');
  },
  draw({ X, j }) {
    const c = caps(X); const r = run(X, bad); const J = Math.min(j, 2 * X); const { f, g: next } = r[J]; let g = '';
    const seg = (a, b, k, p, z, dx = 0) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; const q = (t) => [a[0] + dx + u[0] * t, a[1] + u[1] * t]; return line(q(R), q(l - R - z), k) + arrow(q(l - R - z), u, p, z); };
    for (const e of E) { const on = next?.includes(e); g += seg(P[e[0]], P[e[1]], on ? 's2 strand' : 's0', on ? 'p2' : 'p0', on ? 8 : 5); } if (next === 'sbat') g += seg(P.b, P.a, 's2 strand', 'p2', 8, 11) + text([205, 104], '물린다', { 'text-anchor': 'start' });
    for (const e of E) g += text(WT[e], `${f[e]}/${c[e]}`, e === 'ab' ? { 'text-anchor': 'end' } : {}); for (const u of V) g += circle(P[u], R, 'hole s0') + math([P[u][0], P[u][1] + 4.5], u);
    g += text([180, 206], next ? `${J ? `${J}번 늘린 흐름` : '영 흐름'}. 다음 경로: ${[...next].join(', ')}` : `${2 * X}번 늘리고 멈췄다. 값은 C = ${2 * X}`);
    const q = run(X, bfs).map((z, i) => v.P([i, z.val])); let o = line(v.P([0, 0]), v.P([12.4, 0]), 'sm') + line(v.P([0, 0]), v.P([0, 12.4]), 'sm') + line(v.P([0, 2 * X]), v.P([12.4, 2 * X]), 'sm dash') + text([v.X(0) - 6, v.Y(2 * X) + 4], 2 * X, { 'text-anchor': 'end' });
    for (let i = 0; i <= 12; i += 2) o += text([v.X(i), v.Y(0) + 19], i); o += text([v.X(0), v.top - 7], '값') + text([v.X(12.4), v.Y(0) + 38], '늘린 횟수', { 'text-anchor': 'end' });
    o += path(q, 's3 thick dash') + q.map(([x, y]) => rect(x - 5.5, y - 5.5, 11, 11, 'hole s3')).join('') + path(r.slice(0, J + 1).map((z, i) => v.P([i, z.val])), 's2 thick') + r.slice(0, J + 1).map((z, i) => dot(v.P([i, z.val]), 'p2', i === J ? 5 : 3.5)).join('');
    return g + o + rect(v.X(0) - 5, v.Y(0) + 29, 10, 10, 'hole s3') + text([v.X(0) + 11, v.Y(0) + 38], '너비 우선', { 'text-anchor': 'start' }) + dot([v.X(0) + 84, v.Y(0) + 34], 'p2', 5) + text([v.X(0) + 95, v.Y(0) + 38], '나쁜 규칙', { 'text-anchor': 'start' });
  },
};
