// 3변수 불 함수의 표. 값이 1 인 줄에는 최소항, 0 인 줄에는 최대항을 적고 두 표준형을 아래에 묶는다.
// 함수 번호를 이진법 여덟 자리로 적으면 점 000, 001, …, 111 에서의 값이 차례로 나온다.
import { line, rect, math, text, claim } from '../lib/fig.mjs';
const PTS = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => [k >> 2, (k >> 1) & 1, k & 1]); const word = (a) => a.join('');
const value = (F, k) => (F >> (7 - k)) & 1;
const ones = (F) => PTS.filter((_, k) => value(F, k)); const zeros = (F) => PTS.filter((_, k) => !value(F, k));
const min = (a) => a.map((v, i) => `x_${i + 1}${v ? '' : '′'}`).join(' ∧ '); const max = (a) => a.map((v, i) => `x_${i + 1}${v ? '′' : ''}`).join(' ∨ ');
/** 적힌 식을 읽어 점 b 에서의 값을 구한다(check 에서 쓴다). */
const read = (s, b) => { const v = s.split(/ [∧∨] /).map((t) => (t.endsWith('′') ? 1 - b[t[2] - 1] : b[t[2] - 1])); return s.includes('∧') ? Math.min(...v) : Math.max(...v); };
export default {
  height: 372,
  controls: [{ name: 'F', label: '함수 번호', min: 0, max: 255, step: 1, value: 23 }],
  check() {
    const made = new Set(); const made2 = new Set();
    for (let F = 0; F < 256; F++) {
      const f = PTS.map((b) => +[...F.toString(2).padStart(8, '0')][parseInt(word(b), 2)]);
      const A = PTS.map((b) => Math.max(0, ...ones(F).map((a) => read(min(a), b)))); const B = PTS.map((b) => Math.min(1, ...zeros(F).map((a) => read(max(a), b))));
      claim(word(A) === word(f) && word(B) === word(f), '(1), (2)'); claim(ones(F).length + zeros(F).length === 8, '(4)'); made.add(word(A)); made2.add(word(B));
    }
    claim(made.size === 256 && made2.size === 256, '(3) 점의 집합이 다르면 함수가 다르다');
    claim(ones(23).map(word).join() === '011,101,110,111' && zeros(23).map(word).join() === '000,001,010,100', '다수결');
    claim(PTS.every((b, k) => value(241, k) === Math.max(1 - b[0], Math.min(b[1], b[2]))) && zeros(241).map(word).join() === '100,101,110', '둘째 예시');
  },
  draw({ F }) {
    const y0 = 32; const H = 26; let s = ''; const I = ones(F); const O = zeros(F);
    let t = math([32, 21], 'a') + math([78, 21], 'f(a)') + text([164, 21], '최소항') + text([291, 21], '최대항');
    PTS.forEach((a, k) => {
      const y = y0 + H * k; const v = value(F, k); const ty = y + 18;
      s += v ? rect(102, y + 1.5, 124, H - 3, 'f2 s2 thin') : rect(229, y + 1.5, 124, H - 3, 'f1 s1 thin');
      t += text([32, ty], word(a)) + text([78, ty], v, { 'font-weight': 700 }) + (v ? math([164, ty], min(a)) : math([291, ty], max(a)));
    });
    s += line([10, y0 - 3], [353, y0 - 3], 'sm') + line([10, y0 + 8 * H + 3], [353, y0 + 8 * H + 3], 'sm') + line([55, 8], [55, y0 + 8 * H + 3], 'sm hair');
    const form = (L, M, op, big, unit, y) => {
      const e = L.map((a) => `${M}_{${word(a)}}`);
      if (!e.length) return math([180, y + 9], `f = ${big}∅ = ${unit}`);
      if (e.length === 1) return math([180, y + 9], `f = ${e[0]}`);
      if (e.length <= 4) return math([180, y + 9], `f = ${e.join(` ${op} `)}`);
      return math([180, y], `f = ${e.slice(0, 4).join(` ${op} `)}`) + math([192, y + 20], `${op} ${e.slice(4).join(` ${op} `)}`);
    };
    return s + t + form(I, 'm', '∨', '⋁', 0, 268) + form(O, 'M', '∧', '⋀', 1, 314) + text([180, 362], `최소항 ${I.length}개, 최대항 ${O.length}개: ${I.length} + ${O.length} = 8 = 2³`);
  },
};
