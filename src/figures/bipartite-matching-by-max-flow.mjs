// 첫 예시의 그래프(변 13, 14, 23)의 네트워크 N_G 에서 j 번 늘린 흐름 f_M 과 다음 늘리는 경로.
import { line, circle, arrow, text, math, claim } from '../lib/fig.mjs';
const P = { s: [34, 108], 1: [128, 44], 2: [128, 172], 3: [232, 44], 4: [232, 172], t: [326, 108] }; const V = ['s', '1', '2', '3', '4', 't']; const R = 14;
const E = ['s1', 's2', '13', '14', '23', '3t', '4t']; const MID = ['13', '14', '23'];
const res = (f, u, v) => (E.includes(u + v) ? 1 - f.has(u + v) : 0) + (f.has(v + u) ? 1 : 0);
/** 너비 우선 규칙. 흐름은 값이 1 인 화살표의 집합으로 둔다. */
function next(f) { const p = { s: '' }; const q = ['s']; for (const u of q) for (const v of V) if (!(v in p) && res(f, u, v) > 0) { p[v] = p[u] + u; q.push(v); } return 't' in p ? `${p.t}t` : null; }
const pairs = (g) => [...g].slice(1).map((v, i) => g[i] + v);
const RUN = (() => { let f = new Set(); const out = []; for (;;) { const g = next(f); out.push({ f, g }); if (!g) return out; f = new Set(f); for (const e of pairs(g)) if (E.includes(e)) f.add(e); else f.delete(e[1] + e[0]); } })();
const mat = (f) => MID.filter((e) => f.has(e)); const set = (m) => (m.length ? `{${m.map((e) => `{${e[0]}, ${e[1]}}`).join(', ')}}` : '∅');
export default {
  height: 300,
  controls: [{ name: 'j', label: '늘린 횟수', min: 0, max: 2, step: 1, value: 1 }],
  check() {
    const ms = [...Array(8).keys()].map((b) => MID.filter((_, i) => (b >> i) & 1)).filter((m) => new Set(m.join('')).size === 2 * m.length); claim(Math.max(...ms.map((m) => m.length)) === 2 && RUN.length === 3, '(3) 최대 매칭의 크기 2 번만 늘린다');
    RUN.forEach(({ f, g }, j) => { const m = mat(f); claim(m.length === j && ms.some((x) => x.join() === m.join()), '(1) 매칭'); const fm = m.flatMap((e) => [`s${e[0]}`, e, `${e[1]}t`]); claim(fm.length === f.size && fm.every((e) => f.has(e)), '흐름은 f_M 이다');
      if (g) { const c = pairs(g.slice(1, -1)).map((e) => (MID.includes(e) ? e : e[1] + e[0])); claim(!m.join('').includes(g[1]) && !m.join('').includes(g.at(-2)) && c.every((e, i) => m.includes(e) === (i % 2 === 1)), '(4) M-증가 경로'); claim(mat(RUN[j + 1].f).join() === MID.filter((e) => m.includes(e) !== c.includes(e)).join(), '(4) M △ D'); } });
    claim(RUN[1].g === 's2314t' && mat(RUN[1].f).join() === '13' && mat(RUN[2].f).join() === '14,23', '첫 예시');
  },
  draw({ j }) {
    const { f, g: nx } = RUN[j]; const on = nx ? pairs(nx) : []; let g = '';
    const seg = (e, k, p, z, off = 0) => { const a = P[e[0]]; const b = P[e[1]]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; const q = (t) => [a[0] + u[0] * t - u[1] * off, a[1] + u[1] * t + u[0] * off]; return line(q(R), q(l - R - z), k) + arrow(q(l - R - z), u, p, z); };
    for (const e of E) g += f.has(e) ? seg(e, 's1 strand', 'p1', 8) : on.includes(e) ? seg(e, 's2 thick dash', 'p2', 8) : seg(e, 'sm', 'p0', 5);
    for (const e of on) if (!E.includes(e)) g += seg(e, 's2 thick dash', 'p2', 8, -11) + text([180, 73], '물린다');
    for (const v of V) g += circle(P[v], R, 'hole s0') + (v === 's' || v === 't' ? math([P[v][0], P[v][1] + 4.5], v) : text([P[v][0], P[v][1] + 4.3], v)); g += math([128, 20], 'A') + math([232, 20], 'B');
    const m = mat(f); const L = (i, s) => text([180, 226 + 21 * i], s);
    return g + L(0, `M = ${set(m)}`) + L(1, `|M| = ${m.length}, 흐름의 값 ${m.length}`) + L(2, nx ? `늘리는 경로: ${[...nx].join(', ')}` : '늘리는 경로가 없다') + L(3, nx ? `M-증가 경로: ${[...nx.slice(1, -1)].join(', ')}` : 'M은 최대 매칭이다');
  },
};
