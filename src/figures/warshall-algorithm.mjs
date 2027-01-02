// 와셜의 알고리즘: 본문 예시의 관계에서 W_k 를 화살표 그림과 표로 나란히 그린다. 1, 2, 3 은 삼각형의 꼭짓점, 4 는 가운데에 둔다.
import { circle, rect, raw, arrow, math, text, n as r1, claim } from '../lib/fig.mjs';
const A = [1, 2, 3, 4]; const R = [[1, 2], [2, 3], [3, 1], [4, 2]]; const key = (p) => p.join('');
const P = { 1: [104, 62], 2: [174, 186], 3: [34, 186], 4: [104, 144] }; const RAD = 12;
/** 진술의 정의 그대로 W_0, …, W_4 */
function run() { const W = [new Set(R.map(key))]; for (const k of A) { const V = W[k - 1]; W.push(new Set([...V, ...A.flatMap((i) => A.filter((j) => V.has(key([i, k])) && V.has(key([k, j]))).map((j) => key([i, j])))])); } return W; }
function edge(i, j, c, p) {
  const [a, b] = [P[i], P[j]];
  if (i === j) { const g = P[4]; const l = Math.hypot(a[0] - g[0], a[1] - g[1]); const u = [(a[0] - g[0]) / l, (a[1] - g[1]) / l]; const at = (t, m) => [a[0] + m * (u[0] * Math.cos(t) - u[1] * Math.sin(t)), a[1] + m * (u[0] * Math.sin(t) + u[1] * Math.cos(t))];
    const [s, e, q1, q2] = [at(-0.6, RAD), at(0.6, RAD + 5), at(-0.75, 38), at(0.75, 38)]; return raw(`M${s.map(r1).join(' ')}C${q1.map(r1).join(' ')} ${q2.map(r1).join(' ')} ${e.map(r1).join(' ')}`, c) + arrow(e, [e[0] - q2[0], e[1] - q2[1]], p); }
  const bow = i === 4 || j === 4 ? 0 : 11; const D = [b[0] - a[0], b[1] - a[1]]; const L = Math.hypot(...D); const q = [(a[0] + b[0]) / 2 + (bow * 2 * D[1]) / L, (a[1] + b[1]) / 2 - (bow * 2 * D[0]) / L];
  const to = (x, m) => { const l = Math.hypot(q[0] - x[0], q[1] - x[1]); return [x[0] + (m * (q[0] - x[0])) / l, x[1] + (m * (q[1] - x[1])) / l]; }; const [s, e] = [to(a, RAD), to(b, RAD + 5)];
  return raw(`M${s.map(r1).join(' ')}Q${q.map(r1).join(' ')} ${e.map(r1).join(' ')}`, c) + arrow(e, [e[0] - q[0], e[1] - q[1]], p);
}
const C = 29; const X = 232; const Y = 62; const ro = (k) => (k === 3 ? '으로' : '로');
export default {
  height: 318,
  controls: [{ name: 'k', label: '단계 k', min: 0, max: 4, step: 1, value: 2 }],
  check() {
    const W = run(); const mat = (k) => A.map((i) => A.map((j) => +W[k].has(key([i, j]))).join('')).join(' ');
    claim(mat(0) === '0100 0010 1000 0100' && mat(2) === '0110 0010 1110 0110' && mat(4) === '1110 1110 1110 1110', '예시의 세 표');
    const add = ['', '32', '13 33 43', '11 21 22 41', '']; for (const k of A) claim([...W[k]].filter((x) => !W[k - 1].has(x)).sort().join(' ') === add[k], `예시: k = ${k} 에서 더하는 쌍`);
    // (1): 속 원소가 k 이하인 길을 R 의 화살표를 따라 직접 찾는다
    for (const k of [0, ...A]) for (const i of A) { const got = new Set(); const open = [i]; const used = new Set(); while (open.length) { const x = open.pop(); for (const [a, b] of R) if (a === x) { got.add(b); if (b <= k && !used.has(b)) { used.add(b); open.push(b); } } } claim(A.every((j) => got.has(j) === W[k].has(key([i, j]))), `(1) k = ${k}, i = ${i}`); }
    // (3): 표 하나를 거꾸로 된 차례로 덮어써도 같다
    const T = new Set(R.map(key)); for (const k of A) { for (const i of [4, 3, 2, 1]) for (const j of [4, 3, 2, 1]) if (T.has(key([i, k])) && T.has(key([k, j]))) T.add(key([i, j])); claim([...T].sort().join() === [...W[k]].sort().join(), '(3) 덮어쓰기'); }
  },
  draw({ k }) {
    const W = run(); const now = W[k]; const old = k ? W[k - 1] : now; const pairs = A.flatMap((i) => A.map((j) => [i, j])).filter((p) => now.has(key(p))); const fresh = pairs.filter((p) => !old.has(key(p)));
    let s = pairs.filter((p) => old.has(key(p))).map((p) => edge(...p, 's1', 'p1 none')).join('') + fresh.map((p) => edge(...p, 's2 thick', 'p2 none')).join('');
    for (const i of A) s += circle(P[i], RAD, 'hole s0') + (i <= k ? circle(P[i], RAD, 'f3 s3 thick') + circle(P[i], RAD - 3.5, 's3 thin') : '') + text([P[i][0], P[i][1] + 4.5], i);
    s += math([X + 2 * C, 22], `W_${k}`); for (const i of A) s += text([X + (i - 0.5) * C, Y - 8], i) + text([X - 11, Y + (i - 0.5) * C + 4.5], i);
    for (const i of A) for (const j of A) { const f = fresh.some((p) => p[0] === i && p[1] === j); s += rect(X + (j - 1) * C, Y + (i - 1) * C, C, C, f ? 'f2 sm' : 'sm') + (f ? rect(X + (j - 1) * C + 3.5, Y + (i - 1) * C + 3.5, C - 7, C - 7, 's2 thick') : '') + text([X + (j - 0.5) * C, Y + (i - 0.5) * C + 4.5], now.has(key([i, j])) ? 1 : 0); }
    if (k) s += rect(X + (k - 1) * C, Y, C, 4 * C, 's3 thick') + rect(X, Y + (k - 1) * C, 4 * C, C, 's3 thick') + text([X + 2 * C, Y + 4 * C + 20], `초록 테두리: ${k}행과 ${k}열`);
    const ins = A.filter((i) => old.has(key([i, k]))); const outs = A.filter((j) => old.has(key([k, j])));
    s += text([180, 242], k ? `가운데에 지나도 되는 원소: ${A.slice(0, k).join(', ')}` : '가운데에 지나도 되는 원소: 없음');
    s += text([180, 264], k ? `${k}${ro(k)} 들어오는 것: ${ins.join(', ') || '없음'} · ${k}에서 나가는 것: ${outs.join(', ') || '없음'}` : '처음의 관계 R 그대로이다');
    if (k) s += text([180, 286], fresh.length ? `새로 생긴 쌍: ${fresh.map((p) => `(${p.join(', ')})`).join(', ')}` : '새로 생긴 쌍: 없음');
    return s + (k === 4 ? text([180, 308], '모든 원소를 허락했으므로 추이 폐포 tc(R)이다') : '');
  },
};
