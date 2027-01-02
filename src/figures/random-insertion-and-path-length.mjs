// 1, …, 5 를 늘어놓는 배열 120 개를 사전의 차례로 번호 매기고, 그 차례로 넣은 나무와 깊이의 합의 분포를 그린다.
import { line, circle, text, rect, math, claim, near } from '../lib/fig.mjs';
const N = 5; const ALL = (() => { const out = []; const go = (a, rest) => { if (!rest.length) out.push(a); rest.forEach((v) => go([...a, v], rest.filter((z) => z !== v))); }; go([], [1, 2, 3, 4, 5]); return out; })();
/** 차례로 넣은 나무. 값마다 마디(0 과 1 의 열)와, 넣을 때 살펴본 값의 수를 모두 더한 것. */
function bst(x) { const at = {}; const val = {}; let C = 0; for (const v of x) { let u = ''; while (u in val) { C++; u += v < val[u] ? '0' : '1'; } val[u] = v; at[v] = u; } return { at, val, C }; }
const Q = (x) => (x.length < 2 ? 0 : x.length - 1 + Q(x.filter((v) => v < x[0])) + Q(x.filter((v) => v > x[0])));
const sum = (a) => a.reduce((p, q) => p + q, 0); const depths = (x) => { const { at } = bst(x); return x.map((v) => at[v].length); };
const COUNT = ALL.reduce((m, x) => { const c = bst(x).C; m[c] = (m[c] ?? 0) + 1; return m; }, {});
const X = (v) => 84 + 54 * (v - 1); const Y = (l) => 56 + 42 * l; const HX = (c) => 72 + 54 * (c - 6); const H0 = 372;
export default {
  height: 412,
  controls: [{ name: 'm', label: '배열의 번호', min: 1, max: 120, step: 1, value: 43 }],
  check() {
    claim(ALL.length === 120 && new Set(ALL.map(String)).size === 120, '배열 120 개'); let extreme = 0;
    for (const x of ALL) { const { C } = bst(x); const d = depths(x); const h = Math.max(...d); claim(C === sum(d) && C === Q(x), `(2) ${x}`); claim(C >= 6 && C <= 10 && h >= 2 && h <= 4, '(4) 두 끝'); const end = x.every((v, i) => v === Math.min(...x.slice(i)) || v === Math.max(...x.slice(i))); claim((C === 10) === (h === 4) && (C === 10) === end, `(4) 등호 ${x}`); extreme += end; }
    claim(extreme === 16 && COUNT[10] === 16, '(4) 2^{n−1} 개'); const h5 = 1 + 1 / 2 + 1 / 3 + 1 / 4 + 1 / 5; claim(near(sum(ALL.map((x) => bst(x).C)) / 120, 12 * h5 - 20, 1e-9) && near(12 * h5 - 20, 7.4, 1e-9), '(3) 평균 A_5 = 7.4'); claim(bst([5, 2, 8, 1, 9, 3]).C === 8, '첫 예시');
  },
  draw({ m }) {
    const x = ALL[m - 1]; const { at, val, C } = bst(x); const d = depths(x); let g = text([180, 20], `차례로 넣는 배열: (${x.join(', ')})`);
    for (let l = 0; l < N; l++) g += line([62, Y(l)], [330, Y(l)], 'sm hair') + text([20, Y(l) + 4], `깊이 ${l}`, { 'text-anchor': 'start', style: 'fill:var(--muted);font-size:12px' });
    for (const v of x) if (at[v]) { const p = val[at[v].slice(0, -1)]; g += line([X(p), Y(at[p].length)], [X(v), Y(at[v].length)], 's1 thick'); } for (const v of x) g += circle([X(v), Y(at[v].length)], 14, 'p1 dot') + text([X(v), Y(at[v].length) + 4.3], v, { class: 'num' });
    g += text([180, 258], `깊이의 합 ${d.join(' + ')} = ${C}, 높이 ${Math.max(...d)}`);
    let o = line([40, H0], [320, H0], 'sm'); for (let c = 6; c <= 10; c++) { const h = 1.5 * (COUNT[c] ?? 0); const on = c === C; o += rect(HX(c) - 18, H0 - h, 36, h, on ? 'f2 s2' : 'f0 none') + text([HX(c), H0 - h - 5], `${COUNT[c] ?? 0}개`) + text([HX(c), H0 + 17], c); }
    o += line([HX(7.4), H0], [HX(7.4), 284], 's3 thick dash') + text([HX(7.4) + 6, 292], '평균 7.4', { 'text-anchor': 'start' });
    return g + o + text([180, H0 + 35], '깊이의 합마다 배열 120개 가운데 몇 개인가');
  },
};
