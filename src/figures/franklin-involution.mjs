// n 을 서로 다른 항으로 나눈 분할 λ 와 Φ(λ). 영 그림의 i 번째 행이 λ_i 칸이다.
import { rect, circle, text, claim } from '../lib/fig.mjs';
const strict = (n, top = n) => (n === 0 ? [[]] : Array.from({ length: Math.min(n, top) }, (_, i) => Math.min(n, top) - i).flatMap((k) => strict(n - k, k - 1).map((r) => [k, ...r])));
const ab = (l) => { let b = 1; while (b < l.length && l[b] === l[0] - b) b++; return [l.at(-1), b]; };
const special = (l) => { const [a, b] = ab(l); return b === l.length && (a === b || a === b + 1); };
function phi(l) { const [a, b] = ab(l); return a <= b ? l.slice(0, -1).map((x, i) => x + (i < a)) : [...l.map((x, i) => x - (i < b)), b]; }
const show = (l) => `(${l.join(', ')})`; const sub = (x) => String(x).replace('-', '₋').replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[c]);
const C = 17; const S_ = { 'text-anchor': 'start' };
export default {
  height: 296,
  controls: [{ name: 'n', label: '크기 n', min: 1, max: 15, step: 1, value: 14 }, { name: 'k', label: '분할 고르기', min: 1, max: 27, step: 1, value: 22 }],
  check() {
    for (let n = 1; n <= 15; n++) {
      const D = strict(n); claim(D.length <= 27, '고를 수 있는 분할의 개수'); let sum = 0; let j = null; for (let t = -5; t <= 5; t++) if ((t * (3 * t - 1)) / 2 === n) j = t;
      for (const l of D) { sum += (-1) ** l.length; if (special(l)) { claim(Math.abs(j) === l.length, '예외는 오각수에서만 나온다'); continue; } const m = phi(l); claim(D.some((x) => show(x) === show(m)) && !special(m) && show(phi(m)) === show(l) && Math.abs(m.length - l.length) === 1, `대합 ${show(l)}`); }
      claim(sum === (j === null ? 0 : (-1) ** j) && D.filter(special).length === (j === null ? 0 : 1), '짝수 길이와 홀수 길이');
    }
    for (const [l, m] of [[[8], [7, 1]], [[6, 2], [5, 2, 1]], [[5, 3], [4, 3, 1]], [[7, 6, 5, 2], [8, 7, 5]], [[7, 6, 5], [6, 5, 4, 3]], [[7], [6, 1]], [[5, 2], [4, 2, 1]]]) claim(show(phi(l)) === show(m) && show(phi(m)) === show(l), `예시 ${show(l)}`);
    claim([[3, 2], [4, 3], [6, 5, 4]].every(special), '예시: 예외인 분할');
  },
  draw({ n, k }) {
    const D = strict(n); const i = (k - 1) % D.length; const l = D[i]; const [a, b] = ab(l); const x0 = 48;
    const grid = (m, y, cls) => m.map((w, r) => Array.from({ length: w }, (_, c) => rect(x0 + c * C, y + r * C, C, C, cls(r, c))).join('')).join('');
    let s = text([x0, 20], `λ = ${show(l)},  a = ${a}, b = ${b}`, S_) + grid(l, 30, (r) => (r === l.length - 1 ? 'f2 s0' : 's0')) + Array.from({ length: b }, (_, r) => circle([x0 + (l[r] - 0.5) * C, 30 + (r + 0.5) * C], 4.5, 'p1')).join('');
    if (special(l)) { const j = a === b ? b : -b; return s + text([180, 262], `항이 서로 다른 ${n}의 분할 ${D.length}개 가운데 ${i + 1}번째`) + text([180, 284], `예외인 분할 η${sub(j)}: 옮길 수 없어 짝이 없다`); }
    const m = phi(l); const up = a <= b; const moved = (r, c) => (up ? r < a && c === m[r] - 1 : r === m.length - 1);
    s += text([x0, 142], `Φ(λ) = ${show(m)}`, S_) + grid(m, 152, (r, c) => (moved(r, c) ? 'f3 s3' : 's0')) + m.flatMap((w, r) => Array.from({ length: w }, (_, c) => (moved(r, c) ? rect(x0 + c * C + 1, 152 + r * C + 1, C - 2, C - 2, 'f3 s3 thick') : ''))).join('');
    return s + text([180, 262], `항이 서로 다른 ${n}의 분할 ${D.length}개 가운데 ${i + 1}번째`) + text([180, 284], up ? `(가) a ≤ b: 맨 아래 행의 ${a}칸을 비스듬한 줄로 옮긴다` : `(나) a > b: 비스듬한 줄의 ${b}칸을 맨 아래 행으로 옮긴다`);
  },
};
