// 첫 예시의 배열 (5, 2, 8, 1, 9, a) 로 힙을 만든다. 걸음 하나는 내리기에서 자식과 견주어 바꾸거나 그만두는 일 한 번이다.
import { line, circle, text, rect, claim } from '../lib/fig.mjs';
const N = 6; const R = 15; const P = { 1: [180, 34], 2: [100, 96], 3: [260, 96], 4: [60, 158], 5: [140, 158], 6: [220, 158] }; const I = [1, 2, 3, 4, 5, 6];
function build(a) {
  const x = [null, 5, 2, 8, 1, 9, a]; let cmp = 0; const out = [{ x: [...x], cmp, i: 0, pair: [] }];
  for (let i = 3; i >= 1; i--) for (let j = i; 2 * j <= N;) { let k = 2 * j; if (k < N) { cmp++; if (x[k + 1] < x[k]) k++; } cmp++; const [p, c] = [x[j], x[k]]; const swap = c < p; if (swap) { x[j] = c; x[k] = p; } out.push({ x: [...x], cmp, i, pair: [j, k], swap, vals: [p, c] }); if (!swap) break; j = k; }
  return out;
}
const bad = (x) => I.filter((j) => j > 1 && x[j >> 1] > x[j]); const below = (i, j) => { for (; j > i; j >>= 1); return j === i; };
export default {
  height: 334,
  controls: [{ name: 'k', label: '걸음 k', min: 0, max: 4, step: 1, value: 2 }, { name: 'a', label: '처음의 x(6)', min: 0, max: 10, step: 1, value: 3 }],
  check() {
    for (let a = 0; a <= 10; a++) { const r = build(a); claim(r.length === 5, `꼭 네 걸음 (a = ${a})`); const e = r[4]; claim(!bad(e.x).length && e.cmp <= 8 && e.x[1] === Math.min(1, a), `(3) 힙과 비교의 한계 (a = ${a})`); for (const s of r) claim(s.x.slice(1).sort((p, q) => p - q).join() === [5, 2, 8, 1, 9, a].sort((p, q) => p - q).join(), '값의 자리만 바뀐다');
      r.forEach((s, t) => { if (s.i && (t === 4 || r[t + 1].i < s.i)) claim(bad(s.x).every((j) => !below(s.i, j >> 1)), `(2) 자리 ${s.i} 아래에서 힙 (a = ${a})`); }); }
    const r = build(3); claim([0, 1, 2, 4].map((t) => `${r[t].x.slice(1).join('')}:${r[t].cmp}`).join(' ') === '528193:0 523198:1 513298:3 123598:7', '예시의 표');
  },
  draw({ k, a }) {
    const { x, cmp, i, pair, swap, vals } = build(a)[k]; const b = bad(x); let g = ''; const hit = (j) => swap && pair.includes(j);
    for (const j of I) if (j > 1) g += line(P[j >> 1], P[j], b.includes(j) ? 's2 thick dash' : 's1 thick');
    for (const j of I) g += circle(P[j], R, hit(j) ? 'p2 dot' : 'hole s0') + text([P[j][0], P[j][1] + 4.5], x[j], hit(j) ? { class: 'num' } : {}) + text([P[j][0] + (j === 1 || j % 2 ? 24 : -24), P[j][1] + 4], j, { style: 'fill:var(--muted);font-size:12px' });
    const X = (j) => 80 + 40 * (j - 1); let o = text([24, 203], '자리', { 'text-anchor': 'start', style: 'fill:var(--muted);font-size:12px' }) + text([24, 228], '값', { 'text-anchor': 'start' });
    for (const j of I) o += text([X(j), 203], j, { style: 'fill:var(--muted);font-size:12px' }) + rect(X(j) - 20, 210, 40, 27, hit(j) ? 'f2 s0' : 's0') + text([X(j), 228], x[j]);
    const say = !k ? '처음 배열' : `자리 ${i}에서 내리기: ${swap ? `자리 ${pair.join(', ')}의 값을 맞바꿈 (${vals.join(' ↔ ')})` : `자리 ${pair[1]}의 값 ${vals[1]} ≥ ${vals[0]}, 그만둠`}`;
    return g + o + text([180, 266], say) + text([180, 290], `지금까지 비교 ${cmp}번`) + text([180, 314], b.length ? `부모가 더 큰 곳: ${b.map((j) => `자리 ${j >> 1}–${j}`).join(', ')}` : '힙이다. 자리 1의 값이 가장 작다');
  },
};
