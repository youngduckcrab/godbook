// 이웃한 근의 각이 180°/m 인 배치. m = 4, 6 에서는 길이가 번갈아 1, √2 와 1, √3 이고 나머지는 모두 같다.
import { view, line, path, arrow, math, text, claim, near } from '../lib/fig.mjs';
const LONG = { 4: Math.SQRT2, 6: Math.sqrt(3) }; const NAME = { 2: 'A₁ × A₁형', 3: 'A₂형', 4: 'B₂형', 6: 'G₂형' };
const roots = (m) => Array.from({ length: 2 * m }, (_, k) => { const r = k % 2 ? LONG[m] ?? 1 : 1; return [r * Math.cos((Math.PI * k) / m), r * Math.sin((Math.PI * k) / m)]; });
const ip = (v, w) => v[0] * w[0] + v[1] * w[1]; const n = (v, a) => (2 * ip(v, a)) / ip(a, a); const refl = (v, a) => v.map((x, i) => x - n(v, a) * a[i]);
const same = (v, w) => near(v[0], w[0], 1e-9) && near(v[1], w[1], 1e-9); const whole = (x) => near(x, Math.round(x), 1e-9);
const show = (x) => (whole(x) ? String(Math.round(x) + 0) : x.toFixed(2)).replace('-', '−');
export default {
  height: 352,
  controls: [{ name: 'm', label: '이웃한 근의 각 180° ÷ m', min: 2, max: 6, step: 1, value: 4 }, { name: 'k', label: '근 α 고르기', min: 0, max: 11, step: 1, value: 0 }],
  check() {
    for (let m = 2; m <= 6; m++) { const R = roots(m); let integral = true; for (const a of R) for (const b of R) { claim(R.some((c) => same(c, refl(b, a))), '반사가 배치를 지킨다'); integral &&= whole(n(b, a)); } claim(integral === (m !== 5), `n(β, α) 가 정수인가 (m = ${m})`); }
    const sq = [[1, 0], [0, 1], [1, 1], [-1, 1]].flatMap((v) => [v, v.map((x) => -x)]); claim(sq.every((v) => roots(4).some((w) => same(v, w))) && near(n([0, 1], [1, -1]), -1) && near(n([1, -1], [0, 1]), -2), '예시: 정사각형의 꼭짓점과 변의 중점');
    // 예시의 A₂: R³ 의 e_i − e_j 여섯 개의 내적 표가 m = 3 의 표의 두 배와 같다
    const e = (i, j) => [0, 1, 2].map((t) => (t === i) - (t === j)); const hex = [e(0, 1), e(0, 2), e(1, 2), e(1, 0), e(2, 0), e(2, 1)]; const R = roots(3); hex.forEach((a, i) => hex.forEach((b, j) => claim(near(a.reduce((s, x, t) => s + x * b[t], 0), 2 * ip(R[i], R[j])), '예시: 정육각형 모양의 근계')));
  },
  draw({ m, k }) {
    const R = roots(m); const i = k % (2 * m); const a = R[i]; const L = LONG[m] ?? 1; const v = view({ x: [-1.45 * L, 1.45 * L], y: [-1.3 * L, 1.3 * L], left: 20, top: 8, width: 320 }); const O = v.P([0, 0]); const u = a.map((x) => x / Math.hypot(...a)); const M = [-u[1] * 1.28 * L, u[0] * 1.28 * L];
    let s = line(v.P(M), v.P(M.map((x) => -x)), 's2 dash thick'); let t = '';
    R.forEach((b, j) => {
      const c = refl(b, a); if (j !== i && n(b, a) > 1e-9) s += line(v.P(b), v.P(c), 'sm dash'); // β 와 그 거울상
      const p = v.P(b); const r = Math.hypot(...b); const d = [b[0] / r, -b[1] / r]; const e = j === i ? 's1 thick' : 's0';
      t += line(O, [p[0] - d[0] * 5, p[1] - d[1] * 5], e) + arrow([p[0] - d[0] * 5, p[1] - d[1] * 5], d, j === i ? 'p1' : 'p0', j === i ? 7 : 5);
      const on = near(n(b, a), 0) ? 9 : 0; const q = [p[0] + d[0] * (show(n(b, a)).length > 2 ? 20 : 14) - d[1] * on, p[1] + d[1] * 13 + 4.5 + d[0] * on];
      t += text(q, show(n(b, a))); if (j === i) t += math([p[0] + d[0] * 32, p[1] + d[1] * 29 + 4.5], 'α');
    });
    return s + t + text([180, 318], NAME[m] ? `${NAME[m]}: 근 ${2 * m}개, n(β, α)가 모두 정수이다` : 'm = 5: 정십각형의 꼭짓점 10개') + text([180, 340], NAME[m] ? `근의 길이는 ${LONG[m] ? `두 가지이고 그 비는 √${m / 2}이다` : m === 2 ? '같게 그렸다(달라도 된다)' : '모두 같다'}` : 'n(β, α)에 정수가 아닌 값이 있어 근계가 아니다');
  },
};
