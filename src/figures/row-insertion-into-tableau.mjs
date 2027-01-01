// 준표준 타블로 T 에 글자 x 를 넣는 과정. 1, 2번 타블로는 항목의 예시와 반례의 것이다.
import { rect, text, claim } from '../lib/fig.mjs';
const TABS = [[[1, 2, 2, 4], [2, 3, 5], [4]], [[1, 2, 2, 4], [2, 3], [4, 5]], [[2], [3], [4]], [[1, 1, 2, 3, 5], [2, 3, 3, 6], [4, 4, 6], [5]]];
function insert(T, x) { const U = T.map((r) => [...r]); const xs = [x]; const ps = []; for (let i = 0; ; i++) { const r = (U[i] ??= []); let j = r.findIndex((y) => y > xs[i]); if (j < 0) j = r.length; const out = r[j]; r[j] = xs[i]; ps.push(j + 1); if (out === undefined) return { U, xs, ps }; xs.push(out); } }
/** 새 칸의 행에서 시작해 되돌린다 */
function undo(U, h) { const T = U.map((r) => [...r]); let y = T[h - 1].pop(); for (let i = h - 2; i >= 0; i--) { const j = T[i].findLastIndex((z) => z < y); [T[i][j], y] = [y, T[i][j]]; } return { T: T.filter((r) => r.length), x: y }; }
const semi = (T) => T.every((r, i) => (i === 0 || r.length <= T[i - 1].length) && r.every((y, j) => (j === 0 || r[j - 1] <= y) && (i === 0 || T[i - 1][j] < y)));
const sub = (x) => '₀₁₂₃₄₅₆₇₈₉'[x];
export default {
  height: 254,
  controls: [{ name: 'x', label: '넣는 글자 x', min: 1, max: 7, step: 1, value: 2 }, { name: 't', label: '타블로 T 고르기', min: 1, max: 4, step: 1, value: 1 }],
  check() {
    for (const T of TABS) { claim(semi(T), 'T 는 준표준이다'); for (let x = 1; x <= 7; x++) { const { U, xs, ps } = insert(T, x); const h = xs.length; claim(semi(U) && h <= T.length + 1, '결과도 준표준이다'); claim([...T.flat(), x].sort().join() === U.flat().sort().join(), '글자의 개수'); claim(xs.every((y, i) => i === 0 || xs[i - 1] < y) && ps.every((y, i) => i === 0 || ps[i - 1] >= y), '글자는 커지고 자리는 오른쪽으로 가지 않는다'); const r = undo(U, h); claim(r.x === x && JSON.stringify(r.T) === JSON.stringify(T), '되돌리기'); } }
    const a = insert(TABS[0], 2); const b = insert(TABS[1], 2); claim(JSON.stringify(a.U) === '[[1,2,2,2],[2,3,4],[4,5]]' && a.xs.join() === '2,4,5' && a.ps.join() === '4,3,2', '예시: (4, 3, 1) 에 2 를 넣기'); claim(JSON.stringify(b.U) === JSON.stringify(a.U) && b.ps.join() === '4,3', '반례: 결과가 같은 두 번의 넣기'); claim(insert(TABS[2], 1).U.join() === '1,2,3,4' && insert(TABS[2], 2).xs.length === 1, '예시: 한 열짜리 타블로');
  },
  draw({ x, t }) {
    const T = TABS[t - 1]; const { U, xs, ps } = insert(T, x); const h = xs.length; const c = 24; const y0 = 34; const L = 14; const R = 208;
    const tab = (M, x0, mark) => { let s = ''; let top = ''; M.forEach((r, i) => r.forEach((y, j) => { const on = i < h && ps[i] === j + 1; const q = [x0 + j * c, y0 + i * c]; if (on) top += rect(q[0], q[1], c, c, mark(i)); else s += rect(q[0], q[1], c, c, 's0'); top += text([q[0] + c / 2, q[1] + c / 2 + 4.5], y); })); return s + top; };
    return text([L + 2, 22], 'T', { 'text-anchor': 'start' }) + text([R + 2, 22], `T ← ${x}`, { 'text-anchor': 'start' }) + tab(T, L, () => 'f2 s2 thick') + tab(U, R, (i) => (i === h - 1 ? 'f3 s3 strand' : 'f1 s1 thick'))
      + xs.map((y, i) => text([170, y0 + i * c + c / 2 + 4.5], `x${sub(i + 1)} = ${y} →`)).join('')
      + text([180, 184], `넣은 글자: ${xs.join(' &lt; ')}`) + text([180, 206], `자리: ${ps.join(' ≥ ')}`) + text([180, 228], `새 칸 (${h}, ${ps[h - 1]})`);
  },
};
