// 괄호를 친 식에서 첫 괄호를 뺀 u' 을 앞에서부터 읽으며 괄호의 차 h 를 꺾은선으로 그린다. 기호를 하나 이상 읽고 처음 0 이 되는 곳까지가 왼쪽 식 s 이다.
import { line, path, rect, dot, circle, math, text, claim } from '../lib/fig.mjs';
const U = ['((x×(y+z))+(x×y))', '(((x+y)×z)+x)', '((x×y)+(x×(y+z)))', '((x+(y×(z+x)))×y)', '(x+(y×z))'];
const step = (c) => (c === '(' ? 1 : c === ')' ? -1 : 0);
/** hs[j] = h(u' 의 길이 j 인 앞부분), cut = 길이가 1 이상이고 h = 0 인 가장 짧은 앞부분의 길이 = len(s) */
function scan(u) { const hs = [0]; for (const c of u.slice(1)) hs.push(hs.at(-1) + step(c)); return { hs, cut: hs.findIndex((h, j) => j > 0 && h === 0) }; }
/** 정의대로 식인지 보고, (s*t) 로 읽는 방법을 모두 찾는다 (괄호의 차를 쓰지 않는다) */
const isExpr = (w) => /^[xyz]$/.test(w) || reads(w).length > 0;
const reads = (w) => (w.length < 5 || w[0] !== '(' || w.at(-1) !== ')' ? [] : [...w].flatMap((c, i) => ((c === '+' || c === '×') && isExpr(w.slice(1, i)) && isExpr(w.slice(i + 1, -1)) ? [i] : [])));
const glyph = (p, c) => (c === '×' ? math(p, '+').replace('>+<', '>×<') : math(p, c)); // 곱하기 표도 곧게 세운다
const D = 19; const Y0 = 192; const H = 27; const Y = (h) => Y0 - H * h; const S_ = { 'text-anchor': 'start' };
export default {
  height: 308,
  controls: [{ name: 'e', label: '식 고르기', min: 1, max: 5, step: 1, value: 1 }, { name: 'm', label: '읽은 기호의 수', min: 0, max: 16, step: 1, value: 9 }],
  check() {
    for (const u of U) { const { hs, cut } = scan(u); const r = reads(u); claim(r.length === 1, `(1) 읽는 방법이 하나: ${u}`); claim(r[0] === cut + 1, `(3) 찾은 자리: ${u}`); claim(hs.at(-1) === -1 && hs.slice(1, cut).every((h) => h >= 1) && Math.max(...hs) <= 3 && u.length <= 17, '꺾은선의 범위'); }
    claim(scan(U[0]).hs.slice(1, 10).join('') === '111222210' && U[0].slice(1, 10) === '(x×(y+z))' && U[0][10] === '+' && U[0].slice(11, -1) === '(x×y)', '예시의 표');
    claim(scan(U[1]).hs.slice(1, 10).join('') === '122221110' && reads(U[1])[0] + 1 === 11, '확인 질문: 11번째 기호');
    claim(scan(U[4]).cut === 1, '왼쪽 식이 변수이면 한 글자만에 0');
  },
  draw({ e, m }) {
    const u = U[e - 1]; const { hs, cut } = scan(u); const L = u.length - 1; const j = Math.min(m, L); const x0 = 190 - (L * D) / 2; const X = (i) => x0 + i * D; const done = j >= cut; const pt = (i) => [X(i), Y(hs[i])];
    let s = j ? rect(X(0.5), 20, j * D, 24, 'f0 none') : '';
    s += [...u].map((c, i) => glyph([X(i), 37], c)).join('') + line([X(-0.4), 43], [X(0.4), 21], 's0 thin');
    if (done) {
      const br = (a, b, name, c) => path([[X(a - 0.4), 49], [X(a - 0.4), 54], [X(b + 0.4), 54], [X(b + 0.4), 49]], c) + math([X((a + b) / 2), 70], name);
      s += br(1, cut, 's', 's1 thick') + br(cut + 2, L - 1, 't', 's3 thick') + circle([X(cut + 1), 32], 10.5, 's2 thick') + line([X(cut + 1), 45], [X(cut + 1), 76], 's2 dash') + text([Math.min(290, X(cut + 1)), 89], '바깥 연산 기호');
    }
    for (let h = -1; h <= 3; h++) s += line([X(0), Y(h)], [X(L), Y(h)], h ? 'sm hair' : 's0 thin') + text([X(0) - 12, Y(h) + 4.5], h < 0 ? `−${-h}` : h, { 'text-anchor': 'end' });
    s += math([X(0) - 29, Y(1) + 4.5], 'h');
    s += path(hs.slice(j).map((_, i) => pt(j + i)), 'sm dash') + path(hs.slice(0, j + 1).map((_, i) => pt(i)), 's1 thick') + hs.slice(0, j + 1).map((_, i) => (i === j || i === cut ? '' : dot(pt(i), 'p1', 3))).join('');
    if (done) s += line([X(cut), Y(0) + 7], [X(cut), Y(0) + 15], 's2') + circle(pt(cut), 7, 's2 thick') + dot(pt(cut), 'p2', 4);
    if (j !== cut) s += dot(pt(j), 'p1', 5);
    const val = hs[j] < 0 ? `−${-hs[j]}` : hs[j];
    s += text([180, 252], j === L ? `첫 괄호 뒤의 ${L}글자를 모두 읽었다: 괄호의 차 h = ${val}` : `읽은 ${j}글자의 괄호의 차 h = ${val}`);
    s += text([180, 274], done ? `${cut}글자 만에 처음으로 0이 되었다: 왼쪽 식 s의 끝` : j ? '아직 한 번도 0이 되지 않았다: s가 끝나지 않았다' : '아직 읽은 기호가 없다: 이때의 0은 세지 않는다');
    return s + text([180, 296], done ? `지운 첫 괄호까지 세면 바깥 연산 기호는 ${cut + 2}번째 기호` : '막대를 오른쪽으로 옮겨 더 읽는다');
  },
};
