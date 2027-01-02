// {1, …, n} 을 조각 k 개로 나누는 분할을 모두 늘어놓는다. n 을 지워 얻는 {1, …, n−1} 의 분할이 같은 것을 한 줄에 둔다.
import { rect, line, arrow, text, claim } from '../lib/fig.mjs';
/** 원소를 하나씩 넣어 만든 분할 전체. 조각은 가장 작은 원소의 차례로 적는다. */
const parts = (n) => (n === 0 ? [[]] : parts(n - 1).flatMap((p) => [...p.map((_, i) => p.map((b, j) => (i === j ? [...b, n] : b))), [...p, [n]]]));
const withK = (n, k) => parts(n).filter((p) => p.length === k); const name = (p) => p.map((b) => b.join('')).join('|');
const S = (n, k) => withK(n, k).length; const without = (p, x) => p.map((b) => b.filter((y) => y !== x)).filter((b) => b.length);
const CW = 10; const PAD = 3; const GAP = 3; const width = (p) => p.reduce((s, b) => s + b.length * CW + 2 * PAD + GAP, -GAP); const RH = 25; const S_ = { 'text-anchor': 'start' };
function draw1(p, x, y, n, c) { // 분할 하나: 조각마다 상자 하나
  let s = ''; for (const b of p) { const w = b.length * CW + 2 * PAD; const has = b.includes(n); s += rect(x, y, w, 18, has ? c : 's0 thin') + b.map((v, i) => text([x + PAD + (i + 0.5) * CW, y + 13.5], v, v === n ? { 'font-weight': 700 } : {})).join(''); x += w + GAP; } return s;
}
const ga = (n) => (n === 1 || n === 3 ? '이' : '가');
export default {
  height: 334,
  controls: [{ name: 'n', label: '원소의 수 n', min: 1, max: 5, step: 1, value: 4 }, { name: 'k', label: '조각의 수 k', min: 1, max: 5, step: 1, value: 2 }],
  check() {
    const table = [[1], [0, 1], [0, 1, 1], [0, 1, 3, 1], [0, 1, 7, 6, 1], [0, 1, 15, 25, 10, 1]]; table.forEach((r, n) => { for (let k = 0; k <= 6; k++) claim(S(n, k) === (r[k] ?? 0), `표의 S(${n}, ${k})`); });
    for (let n = 1; n <= 5; n++) { // 함수 {1..n} → {1..n} 의 섬유로 분할을 다시 센다
      const seen = new Set(); for (let c = 0; c < n ** n; c++) { const f = Array.from({ length: n }, (_, i) => Math.floor(c / n ** i) % n); seen.add(name([...new Set(f)].map((v) => f.flatMap((w, i) => (w === v ? [i + 1] : []))))); } claim([...seen].sort().join() === parts(n).map(name).sort().join(), '분할을 빠짐없이 한 번씩');
      for (let k = 1; k <= 5; k++) { const all = withK(n, k); const U = all.filter((p) => p.some((b) => b.length === 1 && b[0] === n)); const V = all.filter((p) => !U.includes(p)); claim(U.length === S(n - 1, k - 1) && V.length === k * S(n - 1, k), '(3)의 (i), (ii)'); for (const q of withK(n - 1, k)) claim(V.filter((p) => name(without(p, n)) === name(q)).length === k, '한 줄에 k개'); }
    }
    claim(withK(4, 2).map(name).sort().join() === ['1|234', '134|2', '124|3', '123|4', '12|34', '13|24', '14|23'].sort().join(), '예시의 일곱');
  },
  draw({ n, k }) {
    const all = withK(n, k); const U = all.filter((p) => p.some((b) => b.length === 1 && b[0] === n)); const pu = k === 4 ? 3 : 4; const base = withK(n - 1, k); let y = 18; const [u, v] = [S(n - 1, k - 1), S(n - 1, k)];
    let s = text([12, y], `{${n}}${ga(n)} 조각인 것: S(${n - 1}, ${k - 1}) = ${u}개`, S_); y += 9;
    U.forEach((p, i) => { s += draw1(p, 12 + (i % pu) * (k === 4 ? 96 : 84), y + Math.floor(i / pu) * RH, n, 'f2 s2 thick'); }); y += Math.ceil(U.length / pu) * RH + 20;
    s += text([12, y], `{${n}}${ga(n)} 조각이 아닌 것: ${k} · S(${n - 1}, ${k}) = ${k} · ${v} = ${k * v}개`, S_); y += 9;
    for (const q of base) {
      const V = all.filter((p) => !U.includes(p) && name(without(p, n)) === name(q)); const per = k === 4 ? 2 : 3; const x0 = 12 + width(q);
      s += draw1(q, 12, y, 0, '') + line([x0 + 5, y + 9], [x0 + 17, y + 9], 's1') + arrow([x0 + 18, y + 9], [1, 0], 'p1 none', 4);
      V.forEach((p, i) => { s += draw1(p, x0 + 30 + (i % per) * (width(p) + 11), y + Math.floor(i / per) * RH, n, 'f1 s1 thick'); }); y += Math.ceil(V.length / per) * RH;
    }
    s += text([180, 304], `S(${n}, ${k}) = S(${n - 1}, ${k - 1}) + ${k} · S(${n - 1}, ${k}) = ${u} + ${k * v} = ${all.length}`);
    return s + text([180, 325], k > n ? `k > n이므로 조각이 ${k}개인 분할은 없다` : v ? `화살표의 오른쪽: ${n}${ga(n) === '이' ? '을' : '를'} 넣을 조각을 고르는 ${k}가지` : `${n === 1 ? '공집합을' : `원소 ${n - 1}개를`} 조각 ${k}개로 나눌 수 없어 둘째 것은 없다`);
  },
};
