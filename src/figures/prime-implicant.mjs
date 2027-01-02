// 3변수 불 함수의 값이 1 인 점과 주항을 정육면체에 그린다. 함수 번호의 이진법 여덟 자리가 000, 001, …, 111 에서의 값이다.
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
const value = (F, a) => (F >> (7 - (4 * a[0] + 2 * a[1] + a[2]))) & 1; const implicant = (F, s) => Q(s).every((a) => value(F, a));
const stars = (s) => s.filter((c) => c === '∗').length; const wide = (s, i) => s.map((c, j) => (j === i ? '∗' : c));
/** (1)의 확인법으로 고른 주항. 글자가 적은 것부터 */
const primes = (F) => TERMS.filter((s) => implicant(F, s) && s.every((c, i) => c === '∗' || !implicant(F, wide(s, i)))).sort((s, t) => stars(t) - stars(s));
export default {
  height: 352,
  controls: [{ name: 'F', label: '함수 번호', min: 0, max: 255, step: 1, value: 31 }, { name: 'j', label: '몇 번째 주항 (0은 모두)', min: 0, max: 6, step: 1, value: 0 }],
  check() {
    const show = (F) => primes(F).map(word).sort().join(); let most = 0;
    for (let F = 0; F < 256; F++) {
      const imp = TERMS.filter((s) => implicant(F, s)); const inside = (s, t) => Q(s).every((a) => Q(t).some((b) => word(a) === word(b)));
      const def = imp.filter((s) => imp.every((t) => t === s || !inside(s, t))); claim(def.map(word).sort().join() === show(F), '정의와 (1)이 같다');
      claim(PTS.every((a) => value(F, a) === +def.some((t) => Q(t).some((b) => word(a) === word(b)))), '(3)'); most = Math.max(most, def.length);
      const on = PTS.filter((a) => value(F, a)); if (!on.some((a) => on.some((b) => a.filter((v, i) => v !== b[i]).length === 1))) claim(show(F) === on.map(word).sort().join(), '(4)의 (iii)');
    }
    claim(most === 6 && primes(126).length === 6, '주항은 많아야 여섯'); claim(show(0) === '' && show(255) === '∗∗∗', '(4)의 (i), (ii)');
    claim(show(23) === ['∗11', '1∗1', '11∗'].sort().join() && show(31) === ['1∗∗', '∗11'].sort().join() && show(0b11000001) === ['00∗', '111'].sort().join(), '예시와 확인 질문');
  },
  draw({ F, j }) {
    const L = primes(F); const pick = j ? L.slice(j - 1, j) : L; const s = j ? pick[0] : null; const k = PTS.filter((a) => value(F, a)).length; let g = frame(); let pts = '';
    for (const t of pick) {
      const q = Q(t); const on = (a) => q.some((b) => word(a) === word(b)); if (stars(t) === 2) g += path(ring(t).map(P), 'f2 none', true);
      g += EDGES.filter((e) => e.every(on)).map(([a, b]) => line(P(a), P(b), 's2 thick')).join(''); if (stars(t) === 0) pts += circle(P(q[0]), 10, 's2 thick');
    }
    // 고른 주항에서 글자 하나를 지웠을 때 새로 덮이는 값 0 의 점
    const bad = s ? s.map((c, i) => (c === '∗' ? null : [wide(s, i), Q(wide(s, i)).filter((a) => !value(F, a))])).filter(Boolean) : [];
    for (const a of PTS) pts += (value(F, a) ? dot(P(a), 'p2', 6) : circle(P(a), 4, 'hole s0 thin')) + label(a, value(F, a) ? { 'font-weight': 700 } : {});
    let t = text([180, 242], k === 0 ? 'f = 0: 값이 1인 점이 없다' : k === 8 ? 'f = 1: 모든 점에서 값이 1이다' : `값이 1인 점 ${k}개 (주황 점)`); const names = L.map(word);
    const list = !L.length ? '주항이 없다' : `주항 ${L.length}개: ${names.join(', ')}`;
    t += text([180, 264], list);
    if (!j) { const e = L.map(lit); if (e.length) t += e.length <= 3 ? math([180, 290], e.join(',   ')) : math([180, 290], `${e.slice(0, 3).join(',   ')},`) + math([180, 312], e.slice(3).join(',   ')); } else if (!s) t += text([180, 290], `${j}번째 주항은 없다`);
    else { t += math([180, 288], `${word(s)}:   ${lit(s)}`); bad.forEach(([u, Z], i) => { t += text([180, 308 + 18 * i], `글자를 지운 ${word(u)}은 값이 0인 ${Z.map(word).join(', ')}도 덮는다`); }); if (!bad.length) t += text([180, 310], '지울 글자가 없다'); }
    return g + pts + t;
  },
};
