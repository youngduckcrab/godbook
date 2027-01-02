// {1, …, n} 의 치환 가운데 궤도가 k 개인 것을 모두 그린다. 화살표는 x 에서 σ(x) 로 간다. σ(n) 이 같은 것을 한 줄에 둔다.
import { circle, raw, arrow, line, text, n as r1, claim } from '../lib/fig.mjs';
const perms = (n) => (n === 0 ? [[]] : perms(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n, ...p.slice(i)]))); // p[x-1] = σ(x)
const orbits = (p) => { const seen = new Set(); let c = 0; p.forEach((_, i) => { if (seen.has(i)) return; c++; for (let x = i; !seen.has(x); x = p[x] - 1) seen.add(x); }); return c; };
const withK = (n, k) => perms(n).filter((p) => orbits(p) === k); const abs = (n, k) => withK(n, k).length;
const spot = (n) => (n === 1 ? [[0, 0]] : n === 2 ? [[-18, 0], [18, 0]] : n === 3 ? [[0, -15], [18, 13], [-18, 13]] : [[-20, -16], [20, -16], [20, 16], [-20, 16]]); const Rr = 8;
function draw1(p, cx, cy) {
  const n = p.length; const Q = spot(n).map(([x, y]) => [cx + x, cy + y]); let s = ''; const f = (q) => q.map(r1).join(' ');
  p.forEach((t, i) => { const last = i === n - 1; const [c, h] = last ? ['s2 thick', 'p2 none'] : ['s1', 'p1 none']; const a = Q[i]; const b = Q[t - 1];
    if (t - 1 === i) { const side = a[0] < cx ? -1 : 1; const e = [a[0] + side * (Rr + 2), a[1] + 5]; s += raw(`M${f([a[0] + side * 6, a[1] - 5])}C${f([a[0] + side * 22, a[1] - 15])} ${f([a[0] + side * 24, a[1] + 13])} ${f(e)}`, c) + arrow(e, [-side, -0.35], h, 4); return; }
    const two = p[t - 1] - 1 === i; const D = [b[0] - a[0], b[1] - a[1]]; const L = Math.hypot(...D); const w = two ? 9 : 0; const q = [(a[0] + b[0]) / 2 + (w * D[1]) / L, (a[1] + b[1]) / 2 - (w * D[0]) / L];
    const to = (x, m) => { const l = Math.hypot(q[0] - x[0], q[1] - x[1]); return [x[0] + (m * (q[0] - x[0])) / l, x[1] + (m * (q[1] - x[1])) / l]; }; const e = to(b, Rr + 4); s += raw(`M${f(to(a, Rr))}Q${f(q)} ${f(e)}`, c) + arrow(e, [e[0] - q[0], e[1] - q[1]], h, 4); });
  return s + Q.map((q, i) => circle(q, Rr, 'hole none') + circle(q, Rr, i === n - 1 ? 'f2 s2' : 's0 thin') + text([q[0], q[1] + 4.3], i + 1, { 'font-size': 12 })).join('');
}
const S_ = { 'text-anchor': 'start' }; const RH = 64;
export default {
  height: 330,
  controls: [{ name: 'n', label: '원소의 수 n', min: 1, max: 4, step: 1, value: 4 }, { name: 'k', label: '궤도의 수 k', min: 1, max: 4, step: 1, value: 2 }],
  check() {
    const table = [[1], [0, 1], [0, 1, 1], [0, 2, 3, 1], [0, 6, 11, 6, 1]]; table.forEach((r, n) => { for (let k = 0; k <= 5; k++) claim(abs(n, k) === (r[k] ?? 0), `표의 |s(${n}, ${k})|`); claim(new Set(perms(n).map(String)).size === [1, 1, 2, 6, 24][n], '치환을 빠짐없이 한 번씩'); });
    let c = [1]; for (let n = 0; n < 4; n++) { c = [...c, 0].map((_, i) => (c[i - 1] ?? 0) + n * (c[i] ?? 0)); c.forEach((v, k) => claim(v === abs(n + 1, k), '(6) 올림 곱의 계수')); } // X(X+1)…(X+n) 을 곱해 펼친다
    for (let n = 1; n <= 4; n++) for (let k = 1; k <= 4; k++) for (let a = 1; a <= n; a++) claim(withK(n, k).filter((p) => p[n - 1] === a).length === (a === n ? abs(n - 1, k - 1) : abs(n - 1, k)), '(3) 줄마다의 개수');
  },
  draw({ n, k }) {
    const all = withK(n, k); const [u, v] = [abs(n - 1, k - 1), abs(n - 1, k)]; let s = ''; const rows = [n, ...Array.from({ length: n - 1 }, (_, i) => i + 1)];
    rows.forEach((a, r) => { const y = 34 + r * RH; const row = all.filter((p) => p[n - 1] === a); s += text([10, y - 2], `σ(${n}) = ${a}`, S_) + text([10, y + 15], `${row.length}개`, S_) + row.map((p, i) => draw1(p, 126 + i * 92, y)).join(''); if (r === 0 && n > 1) s += line([10, y + RH / 2], [350, y + RH / 2], 'sm dash'); });
    const neg = (n - k) % 2 !== 0;
    s += text([180, 290], `|s(${n}, ${k})| = |s(${n - 1}, ${k - 1})| + ${n - 1} · |s(${n - 1}, ${k})| = ${u} + ${(n - 1) * v} = ${all.length}`);
    return s + text([180, 313], k > n ? `k > n이므로 궤도가 ${k}개인 치환은 없다` : `n − k = ${n - k}${[1, 3].includes(n - k) ? '이 홀수' : n - k === 0 ? '이 짝수' : '가 짝수'}이므로 s(${n}, ${k}) = ${neg ? '−' : ''}${all.length}`);
  },
};
