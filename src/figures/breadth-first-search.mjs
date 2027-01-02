// 예시의 유향그래프 D₀ 을 s 에서 너비 우선 탐색하고, 거리 k 이하인 꼭짓점과 너비 우선 나무의 그 부분을 칠한다.
import { line, circle, arrow, text, claim } from '../lib/fig.mjs';
const P = { 1: [40, 104], 2: [130, 36], 3: [130, 172], 4: [230, 36], 5: [230, 172], 6: [318, 104], 7: [318, 226] };
const ADJ = { 1: [2, 3], 2: [4], 3: [2, 5], 4: [3, 6], 5: [6], 6: [], 7: [5] }; const V = [1, 2, 3, 4, 5, 6, 7]; const R = 14;
function bfs(s) { const x = [s]; const t = { [s]: 0 }; const p = {}; for (let i = 0; i < x.length; i++) for (const v of ADJ[x[i]]) if (!(v in t)) { x.push(v); t[v] = t[x[i]] + 1; p[v] = x[i]; } return { x, t, p }; }
export default {
  height: 372,
  controls: [{ name: 's', label: '시작 꼭짓점 s', min: 1, max: 7, step: 1, value: 1 }, { name: 'k', label: '거리 k', min: 0, max: 3, step: 1, value: 2 }],
  check() {
    const d = V.map((u) => V.map((w) => (u === w ? 0 : ADJ[u].includes(w) ? 1 : Infinity))); for (const m of V) for (const u of V) for (const w of V) d[u - 1][w - 1] = Math.min(d[u - 1][w - 1], d[u - 1][m - 1] + d[m - 1][w - 1]);
    for (const s of V) { const { x, t, p } = bfs(s); for (const v of V) { claim((t[v] ?? Infinity) === d[s - 1][v - 1], `t(v) = d(s, v) (${s}, ${v})`); claim(!(t[v] > 3), '거리는 3 을 넘지 않는다'); if (v in p) claim(ADJ[p[v]].includes(v) && d[s - 1][p[v] - 1] === t[v] - 1, '(3)'); } claim(x.every((v, i) => !i || t[x[i - 1]] <= t[v]), '(2)의 차례'); }
    const { x, t, p } = bfs(1); claim(x.join() === '1,2,3,4,5,6' && x.map((v) => t[v]).join() === '0,1,1,2,2,3' && x.slice(1).map((v) => p[v]).join() === '1,1,2,3,4', '예시의 표');
  },
  draw({ s, k }) {
    const { x, t, p } = bfs(s); const on = (v) => t[v] <= k; let g = '';
    for (const u of V) for (const v of ADJ[u]) { const l = Math.hypot(P[v][0] - P[u][0], P[v][1] - P[u][1]); const e = [(P[v][0] - P[u][0]) / l, (P[v][1] - P[u][1]) / l]; const a = (z) => [P[u][0] + e[0] * z, P[u][1] + e[1] * z]; const tree = p[v] === u && on(v); g += line(a(R), a(l - R - 8), tree ? 's1 strand' : 'sm') + arrow(a(l - R - (tree ? 8 : 6)), e, tree ? 'p1' : 'p0', tree ? 8 : 5); }
    for (const v of V) { g += on(v) ? circle(P[v], R, t[v] === k ? 'p2 dot' : 'p1 dot') + text([P[v][0], P[v][1] + 4.3], v, { class: 'num' }) : circle(P[v], R, 'hole sm') + text([P[v][0], P[v][1] + 4.3], v); if (on(v)) g += text([P[v][0], P[v][1] + (v === 2 || v === 4 ? -20 : 31)], t[v]); }
    let o = ''; for (let j = 0; j <= k; j++) { const a = x.filter((v) => t[v] === j); o += text([24, 272 + 21 * j], `거리 ${j}: ${a.join(', ') || '없음'}`, { 'text-anchor': 'start' }); }
    const done = x.every(on); const out = V.filter((v) => !(v in t));
    return g + o + text([24, 358], done ? (out.length ? `${s}에서 도달할 수 없는 꼭짓점: ${out.join(', ')}` : `${s}에서 모든 꼭짓점에 도달한다`) : `${s}에서 도달할 수 있는 꼭짓점이 더 있다`, { 'text-anchor': 'start' });
  },
};
