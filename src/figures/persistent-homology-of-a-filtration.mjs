// 예시 '삼각형을 채워 가기' 의 여과 K₁ ⊆ K₂ ⊆ K₃ ⊆ K₄ 와 0번째, 1번째 바코드.
import { line, path, dot, rect, math, text, claim } from '../lib/fig.mjs';
const ADD = [['1', '2', '3'], ['12', '23'], ['13'], ['123']]; const K = (i) => ADD.slice(0, i).flat();
const BARS = { 0: [[1, 4], [1, 1], [1, 1]], 1: [[3, 3]] }; const count = (p, i, j) => BARS[p].filter(([a, b]) => a <= i && j <= b).length;
/** 체 ℤ/q 위의 행렬의 계수 */
function rank(rows, q) { const M = rows.map((r) => r.map((x) => ((x % q) + q) % q)); let r = 0; for (let c = 0; c < (M[0]?.length ?? 0); c++) { const t = M.findIndex((x, i) => i >= r && x[c]); if (t < 0) continue; [M[r], M[t]] = [M[t], M[r]]; for (let i = r + 1; i < M.length; i++) while (M[i][c]) M[i] = M[i].map((x, k) => (x + M[r][k]) % q); r++; } return r; }
export default {
  height: 352,
  controls: [{ name: 'i', label: '시각 i', min: 1, max: 4, step: 1, value: 3 }, { name: 'j', label: '시각 j', min: 1, max: 4, step: 1, value: 4 }],
  check() {
    // rank J = dim Z_p(K_i) + dim B_p(K_j) − dim(Z_p(K_i) + B_p(K_j)) 를 빼서 얻는다. Z 는 경계 사상의 핵을 모두 늘어놓아 구한다.
    const all = K(4); const bd = (s) => all.map((t) => { if (s.length !== t.length + 1) return 0; const k = [...s].findIndex((_, m) => s.slice(0, m) + s.slice(m + 1) === t); return k < 0 ? 0 : (-1) ** k; });
    for (const q of [2, 3]) for (const p of [0, 1]) for (let i = 1; i <= 4; i++) for (let j = i; j <= 4; j++) {
      const cs = K(i).filter((s) => s.length === p + 1); let chains = [all.map(() => 0)]; for (const s of cs) chains = chains.flatMap((c) => Array.from({ length: q }, (_, a) => c.map((x, k) => x + (all[k] === s ? a : 0))));
      const Z = chains.filter((c) => p === 0 || all.every((_, k) => c.reduce((z, x, m) => z + (x ? x * bd(all[m])[k] : 0), 0) % q === 0)); const B = K(j).filter((s) => s.length === p + 2).map(bd);
      const z = rank(Z, q); const b = rank(B, q); const sum = rank([...Z, ...B], q); claim(z - (z + b - sum) === count(p, i, j), `p = ${p}, [${i}, ${j}] 를 포함하는 막대의 개수 (ℤ/${q})`);
    }
  },
  draw(o) {
    const i = Math.min(o.i, o.j); const j = Math.max(o.i, o.j);
    const tri = (k, x) => { const P = { 1: [x, 118], 2: [x + 104, 118], 3: [x + 52, 118 - 52 * Math.sqrt(3)] }; const has = new Set(K(k)); return (has.has('123') ? path([P[1], P[2], P[3]], 'f1 none', true) : '') + ['12', '23', '13'].map((e) => (has.has(e) ? line(P[e[0]], P[e[1]], 's0 thick') : '')).join('') + [1, 2, 3].map((v) => dot(P[v], 'p0', 5)).join('') + text([P[1][0] - 13, 122], 1) + text([P[2][0] + 13, 122], 2) + text([P[3][0] + 14, P[3][1] + 4], 3) + math([x + 52, 146], `K_${k}`); };
    const X = (t) => 118 + 62 * (t - 1); const bars = (p, y) => BARS[p].map(([a, b], r) => { const on = a <= i && j <= b; const h = y + 17 * r; return line([X(a) - 20, h], [X(b) + 20, h], on ? 's1 strand' : 's0 thin'); }).join('') + text([44, y + (p ? 4 : 21)], `p = ${p}`);
    return tri(i, 42) + tri(j, 218) + text([181, 76], i === j ? '=' : '⊆', { style: 'font-size:18px' })
      + rect(X(i) - 24, 164, X(j) - X(i) + 48, 110, 'f0 none') + bars(0, 178) + bars(1, 244) + line([88, 274], [336, 274], 'sm') + [1, 2, 3, 4].map((t) => line([X(t), 271], [X(t), 277], 'sm') + text([X(t), 292], t)).join('') + text([44, 292], '시각')
      + text([180, 320], `구간 [${i}, ${j}] 전체를 포함하는 막대(굵은 선)의 개수`) + text([180, 342], `p = 0에서 ${count(0, i, j)}개, p = 1에서 ${count(1, i, j)}개`);
  },
};
