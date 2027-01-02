// 세 변수 항 s 의 부분정육면체 Q(s) 를 정육면체 {0,1}^3 에 칠한다.
import { line, path, circle, dot, math, text, claim } from '../lib/fig.mjs';
const PTS = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => [k >> 2, (k >> 1) & 1, k & 1]); const word = (a) => a.join('');
// x1 은 오른쪽, x2 는 뒤쪽, x3 은 위쪽
const P = ([a, b, c]) => [98 + 130 * a + 62 * b, 196 - 124 * c - 46 * b];
const EDGES = PTS.flatMap((a) => [0, 1, 2].filter((i) => !a[i]).map((i) => [a, a.map((v, j) => (j === i ? 1 : v))]));
const LAB = { '000': [-11, 15, 'end'], '001': [-13, 0, 'end'], '010': [-12, -7, 'end'], '011': [-11, -8, 'end'], 100: [11, 17, 'start'], 101: [12, 14, 'start'], 110: [13, 8, 'start'], 111: [12, -6, 'start'] };
const label = (a, o) => { const [x, y] = P(a); const [dx, dy, anchor] = LAB[word(a)]; return text([x + dx, y + dy], word(a), { 'text-anchor': anchor, ...o }); };
const frame = () => EDGES.map(([a, b]) => line(P(a), P(b), word(a) === '010' || word(b) === '010' ? 'sm dash' : 'sm')).join('') + math([163, 214], 'x_1') + math([270, 186], 'x_2') + math([86, 140], 'x_3');
const Q = (s) => PTS.filter((a) => s.every((c, i) => c === '∗' || a[i] === c));
/** 정육면체의 면의 네 꼭짓점을 둘레의 차례로 */
const ring = (s) => { const [i, j] = [0, 1, 2].filter((k) => s[k] === '∗'); return [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, v]) => s.map((c, k) => (k === i ? u : k === j ? v : c))); };
const TERMS = [0, 1, '∗'].flatMap((a) => [0, 1, '∗'].flatMap((b) => [0, 1, '∗'].map((c) => [a, b, c])));
const lit = (s) => s.map((c, i) => (c === '∗' ? '' : `x_${i + 1}${c ? '' : '′'}`)).filter(Boolean).join(' ∧ ') || '1';
const SHAPE = ['꼭짓점 하나', '모서리의 두 끝', '면의 네 꼭짓점', '여덟 꼭짓점 전체'];
export default {
  height: 330,
  controls: [1, 2, 3].map((i) => ({ name: `s${i}`, label: `${i}번째 자리 (2는 ∗)`, min: 0, max: 2, step: 1, value: [1, 2, 0][i - 1] })),
  check() {
    claim(TERMS.length === 27 && new Set(TERMS.map((s) => Q(s).map(word).join())).size === 27, '(4)와 (2)의 마지막');
    for (const s of TERMS) {
      const st = s.filter((c) => c === '∗').length; claim(Q(s).length === 2 ** st, '(1)');
      const f = (b) => +lit(s).split(' ∧ ').every((t) => t === '1' || (t.endsWith('′') ? !b[t[2] - 1] : b[t[2] - 1])); claim(PTS.filter(f).map(word).join() === Q(s).map(word).join(), '(6) 식으로 읽기');
      claim(EDGES.filter((e) => e.every((a) => Q(s).includes(a) || Q(s).some((q) => word(q) === word(a)))).length === [0, 1, 4, 12][st], '칠하는 모서리의 수');
      s.forEach((c, i) => { if (c !== '∗') return; const [A, B] = [0, 1].map((v) => Q(s.map((x, j) => (j === i ? v : x))).map(word)); claim([...A, ...B].sort().join() === Q(s).map(word).join() && !A.some((x) => B.includes(x)), '(3)'); });
    }
    claim(Q([1, '∗', 0]).map(word).join() === '100,110' && Q(['∗', 1, 1]).map(word).join() === '011,111', '직관과 예시'); claim(EDGES.length === 12, '모서리');
  },
  draw({ s1, s2, s3 }) {
    const s = [s1, s2, s3].map((v) => (v === 2 ? '∗' : v)); const q = Q(s).map(word); const st = s.filter((c) => c === '∗').length; const on = (a) => q.includes(word(a));
    let g = frame(); if (st === 2) g += path(ring(s).map(P), 'f2 none', true);
    g += EDGES.filter((e) => e.every(on)).map(([a, b]) => line(P(a), P(b), 's2 thick')).join('');
    g += PTS.map((a) => (on(a) ? dot(P(a), 'p2', 6) : circle(P(a), 4, 'hole s0 thin')) + label(a, on(a) ? { 'font-weight': 700 } : {})).join('');
    return g + text([180, 242], `s = ${word(s)}: ${SHAPE[st]}`) + math([180, 266], `p_s = ${lit(s)}`)
      + text([180, 290], st === 3 ? 'Q(s) = {0, 1}³' : `Q(s) = {${q.join(', ')}}`) + text([180, 314], `글자 수 ${3 - st}, ∗의 개수 ${st}, 점의 개수 2${'⁰¹²³'[st]} = ${2 ** st}`);
  },
};
