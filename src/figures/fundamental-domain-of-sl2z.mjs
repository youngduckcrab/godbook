// 기본 영역 F 와 그것을 옮긴 조각들, 그리고 점 z 를 T 와 S 로 F 까지 옮기는 길.
import { view, line, raw, circle, dot, text, math, clip, n as num, claim, near } from '../lib/fig.mjs';
const E = 1e-9; const H = Math.sqrt(3) / 2; const S = [0, -1, 1, 0]; const T = (n) => [1, n, 0, 1];
const mul = (a, b) => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]];
const act = ([a, b, c, d], [x, y]) => { const q = (c * x + d) ** 2 + (c * y) ** 2; return [(a * c * (x * x + y * y) + (a * d + b * c) * x + b * d) / q, y / q]; };
const inF = ([x, y]) => Math.abs(x) <= 0.5 + E && x * x + y * y >= 1 - E;
// 실수부를 맞추고(T 의 거듭제곱), 원 안쪽이면 뒤집는(S) 일을 되풀이한다.
function reduce(z) {
  const steps = [{ z, name: 'z' }]; let g = [1, 0, 0, 1];
  for (let i = 0; i < 40 && !inF(steps.at(-1).z); i++) {
    const w = steps.at(-1).z; const n = Math.abs(w[0]) > 0.5 + E ? -Math.round(w[0]) : 0; const m = n ? T(n) : S; g = mul(m, g);
    steps.push({ z: act(m, w), name: n ? (n === 1 ? 'T' : `T${String(n).replace(/./g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] ?? '⁻')}`) : 'S' });
  }
  return { steps, g };
}
const f = (x) => x.toFixed(2).replace(/^-0\.00$/, '0.00').replace('-', '−');
// 옮긴 조각의 둘레는 세 꼭짓점 γ[1:0], γρ, γ(ρ+1) 을 잇는 쌍곡 선분이다. 꼭대기가 낮거나 좁은 조각은 생략한다.
let cache;
function tiles() {
  if (cache) return cache; const out = []; const seen = new Set(); const todo = [[1, 0, 0, 1]];
  while (todo.length) { const g = todo.shift(); const c = act(g, [0.03, 1.3]); const k = c.map((x) => Math.round(x * 1e5)).join(); if (seen.has(k) || Math.abs(c[0]) > 3.3 || c[1] < 0.035) continue; seen.add(k); out.push(g); todo.push(mul(g, S), mul(g, T(1)), mul(g, T(-1))); }
  return (cache = out);
}
export default {
  height: 322,
  controls: [{ name: 'a', label: 'z의 실수부', min: -1.5, max: 1.5, step: 0.1, value: 0.4 }, { name: 'b', label: 'z의 허수부', min: 0.1, max: 1.5, step: 0.1, value: 0.1 }],
  check() {
    for (let i = -15; i <= 15; i++) for (let j = 1; j <= 15; j++) {
      const z = [i / 10, j / 10]; const { steps, g } = reduce(z); const w = steps.at(-1).z; claim(inF(w) && steps.length <= 8, `F 의 점으로 옮겨진다 (${z}, ${steps.length})`); claim(g[0] * g[3] - g[1] * g[2] === 1, 'SL₂(ℤ) 의 원소');
      const v = act(g, z); claim(near(v[0], w[0], 1e-7) && near(v[1], w[1], 1e-7), 'γ·z = w'); claim(near(w[1], z[1] / ((g[2] * z[0] + g[3]) ** 2 + (g[2] * z[1]) ** 2), 1e-7), '허수부의 식');
      for (let c = -6; c <= 6; c++) for (let d = -6; d <= 6; d++) if (c || d) claim(Math.hypot(c * w[0] + d, c * w[1]) >= 1 - 1e-8, '(3)');
    }
    const { steps, g } = reduce([0.4, 0.1]); claim(g.join() === '-3,1,2,-1' && steps.map((s) => s.name).join() === 'z,S,T²,S,T⁻¹' && near(steps.at(-1).z[0], -0.25) && near(steps.at(-1).z[1], 1.25), '예시의 γ 와 w');
  },
  draw({ a, b }) {
    const v = view({ x: [-2.6, 2.6], y: [0, 2.25], left: 10, top: 8 }); const P = ([x, y]) => v.P([x, y]).map(num).join(' ');
    const seg = (p, q) => { if (near(p[0], q[0], 1e-7)) return `L${P(q)}`; const m = (q[0] ** 2 + q[1] ** 2 - p[0] ** 2 - p[1] ** 2) / (2 * (q[0] - p[0])); const r = num(v.k * Math.hypot(p[0] - m, p[1])); return `A${r} ${r} 0 0 ${q[0] > p[0] ? 1 : 0} ${P(q)}`; };
    const tile = (g) => { const [p, q] = [act(g, [-0.5, H]), act(g, [0.5, H])]; if (g[2] === 0) return `M${P([p[0], 4])}L${P(p)}${seg(p, q)}L${P([q[0], 4])}`; const t = [g[0] / g[2], 0]; return `M${P(t)}${seg(t, p)}${seg(p, q)}${seg(q, t)}`; };
    const { steps, g } = reduce([a, b]); const pts = steps.map((s) => v.P(s.z)); const last = steps.length - 1; const name = (x, y, s) => text([v.X(x), v.Y(y)], s);
    let s = raw(tile([1, 0, 0, 1]), 'f2 none') + raw(tiles().map(tile).join(''), 's1 thin') + raw(tile([1, 0, 0, 1]), 's2') + name(0, 2, '𝐅') + name(1, 2, 'T·𝐅') + name(-1, 2, 'T⁻¹·𝐅') + name(0, 0.72, 'S·𝐅');
    for (let i = 1; i <= last; i++) s += line(pts[i - 1], pts[i], 's0 dash');
    pts.forEach((p, i) => { s += i === last ? circle(p, 8, 'p2') : circle(p, 8, 'p0'); s += text([p[0], p[1] + 4.3], i, { class: 'num' }); });
    let t = line([10, v.Y(0)], [350, v.Y(0)], 's0') + [-2, -1, 0, 1, 2].map((x) => text([v.X(x), v.Y(0) + 17], f(x).replace('.00', ''))).join('');
    steps.forEach((o, i) => { const [x, y] = [18 + 174 * Math.floor(i / 4), 204 + 20 * (i % 4)]; t += text([x, y], `${i}. ${o.name}${i ? '로' : ' ='} ${f(o.z[0])} + ${f(o.z[1])}i${o.z[1] > 2.25 || Math.abs(o.z[0]) > 2.6 ? ' (그림 밖)' : ''}`, { 'text-anchor': 'start' }); });
    const neg = (x) => String(x).replace('-', '−');
    return clip(10, 8, 340, v.height, s) + t + text([180, 290], last ? `γ = (${neg(g[0])}, ${neg(g[1])}; ${neg(g[2])}, ${neg(g[3])})이면 γ·z가 𝐅의 점이다` : 'z가 이미 𝐅의 점이다') + text([180, 312], `궤도에서 가장 큰 허수부: ${f(steps[last].z[1])}`);
  },
};
