// 예시의 D₀ 을 깊이 우선 탐색한 기록의 처음 t 개. 위는 꼭짓점의 상태와 화살표의 종류, 아래는 구간 I(v).
import { line, circle, arrow, text, math, dot, claim } from '../lib/fig.mjs';
const P = { 1: [40, 92], 2: [130, 26], 3: [130, 158], 4: [230, 26], 5: [230, 158], 6: [318, 92], 7: [318, 196] };
const ADJ = { 1: [2, 3], 2: [4], 3: [2, 5], 4: [3, 6], 5: [6], 6: [], 7: [5] }; const V = [1, 2, 3, 4, 5, 6, 7]; const R = 13;
const TAG = { '1,3': [60, 142], '3,2': [110, 96], '4,6': [297, 52], '7,5': [262, 196] };
const DFS = (() => { const z = []; const pre = {}; const post = {}; const p = {}; const go = (v) => { pre[v] = z.push([v, 0]); for (const w of ADJ[v]) if (!(w in pre)) { p[w] = v; go(w); } post[v] = z.push([v, 1]); }; for (const v of V) if (!(v in pre)) go(v); return { z, pre, post, p }; })();
const { z: Z, pre, post, p: PAR } = DFS;
const kind = (u, v) => (PAR[v] === u ? '나무' : post[v] < pre[u] ? '가로' : pre[v] <= pre[u] ? '뒤로' : '앞으로');
/** 쌓아 둔 열: 기록의 처음 t 개를 읽으며 붙이고 뺀다. */
const stack = (t) => { const y = []; for (const [v, close] of Z.slice(0, t)) if (close) y.pop(); else y.push(v); return y; };
export default {
  height: 424,
  controls: [{ name: 't', label: '기록의 길이 t', min: 0, max: 14, step: 1, value: 4 }],
  check() {
    claim(V.map((v) => `${pre[v]},${post[v]}`).join(' ') === '1,12 2,11 4,9 3,10 5,8 6,7 13,14', '예시의 pre 와 post'); claim(stack(4).join() === '1,2,4,3', 't = 4 에서 쌓아 둔 열');
    for (let t = 0; t <= 14; t++) claim(stack(t).join() === V.filter((v) => pre[v] <= t && t < post[v]).sort((a, b) => pre[a] - pre[b]).join(), `쌓아 둔 열은 pre ≤ t < post 인 것 (t = ${t})`);
    const want = { 나무: '1,2 2,4 3,5 4,3 5,6', 앞으로: '1,3 4,6', 뒤로: '3,2', 가로: '7,5' }; for (const [k, s] of Object.entries(want)) claim(V.flatMap((u) => ADJ[u].filter((v) => kind(u, v) === k).map((v) => `${u},${v}`)).join(' ') === s, `${k} 화살표`);
    for (const u of V) for (const v of V) if (u < v) { const c = [post[u] < pre[v] || post[v] < pre[u], pre[u] < pre[v] && post[v] < post[u], pre[v] < pre[u] && post[u] < post[v]]; claim(c.filter(Boolean).length === 1, '(1)의 (i)'); }
  },
  draw({ t }) {
    const inn = (v) => pre[v] <= t; const out = (v) => post[v] <= t; let g = '';
    for (const u of V) for (const v of ADJ[u]) { const l = Math.hypot(P[v][0] - P[u][0], P[v][1] - P[u][1]); const e = [(P[v][0] - P[u][0]) / l, (P[v][1] - P[u][1]) / l]; const a = (z) => [P[u][0] + e[0] * z, P[u][1] + e[1] * z]; const known = inn(u) && inn(v); const c = kind(u, v); const tree = known && c === '나무'; g += line(a(R), a(l - R - 8), tree ? 's1 strand' : known ? 's0 dash' : 'sm') + arrow(a(l - R - (tree ? 8 : 6)), e, tree ? 'p1' : 'p0', tree ? 8 : 5); if (known && !tree) g += text(TAG[`${u},${v}`], c); }
    for (const v of V) g += circle(P[v], R, out(v) ? 's3 hole' : inn(v) ? 'p2 dot' : 'hole sm') + (out(v) ? circle(P[v], R - 3.5, 's3 thin') : '') + text([P[v][0], P[v][1] + 4.3], v, inn(v) && !out(v) ? { class: 'num' } : {});
    const X = (i) => 44 + 21.5 * (i - 0.5); const y0 = 236; let o = '';
    for (let i = 1; i <= 14; i++) o += text([X(i), y0], i, { style: `font-size:12px;fill:var(--muted)` }) + line([X(i), y0 + 27], [X(i), y0 + 142], 'sm hair');
    Z.slice(0, t).forEach(([v, close], i) => { o += math([X(i + 1), y0 + 19], `${close ? ')' : '('}_${v}`); });
    V.slice().sort((a, b) => pre[a] - pre[b]).forEach((v, j) => { const y = y0 + 36 + 16.5 * j; if (!inn(v)) return; const a = [X(pre[v]), y]; const b = [X(Math.min(t, post[v])), y]; o += text([24, y + 4], `I(${v})`) + (out(v) ? line(a, b, 's3 thick') + dot(a, 'p3', 4) + dot(b, 'p3', 4) : line(a, [b[0] + 6, y], 's2 thick dash') + dot(a, 'p2', 4) + arrow([b[0] + 8, y], [1, 0], 'p2', 5)); });
    const y = stack(t);
    return g + o + text([180, 396], y.length ? `쌓아 둔 열: (${y.join(', ')})` : '쌓아 둔 열: 비어 있다') + text([180, 417], t ? `마지막으로 한 일: ${Z[t - 1][0]}${Z[t - 1][1] ? '에서 나왔다' : '에 들어갔다'}` : '아직 아무 데도 들어가지 않았다');
  },
};
