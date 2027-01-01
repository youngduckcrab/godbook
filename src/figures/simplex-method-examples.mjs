// 항목의 세 문제를 블랜드 규칙으로 풀며 점을 옮긴다. 기저 번호 집합, u_B, 나가고 들어오는 번호는 모두 여기서 계산한다.
import { view, line, path, rect, dot, circle, arrow, math, text, clip, claim, near } from '../lib/fig.mjs';
const EX = [
  { A: [[1, 1], [2, 1], [-1, 0], [0, -1]], b: [4, 6, 0, 0], c: [3, 2], start: [3, 4], obj: '3x₁ + 2x₂', win: { x: [-0.9, 5.1], y: [-0.9, 4.7] }, tags: [[0.45, 3.55], [1.15, 3.7], [0, 2.4], [2.2, 0]] },
  { A: [[1, -1], [-1, 0], [0, -1]], b: [1, 0, 0], c: [1, 1], start: [2, 3], obj: 'x₁ + x₂', win: { x: [-0.9, 5.1], y: [-0.9, 4.7] }, tags: [[4.3, 3.3], [0, 2.6], [3, 0]] },
  { A: [[1, -1], [0, 1], [-1, 0], [0, -1]], b: [0, 1, 0, 0], c: [1, 0], start: [3, 4], obj: 'x₁', win: { x: [-0.35, 1.65], y: [-0.35, 1.517] }, tags: [[0.8, 0.8], [0.5, 1], [0, 0.5], [0.8, 0]] },
];
const solve2 = (p, q, r, s) => { const D = p[0] * q[1] - p[1] * q[0]; return [(r * q[1] - s * p[1]) / D, (p[0] * s - q[0] * r) / D]; }; // p·x = r, q·x = s
const dt = (p, q) => p[0] * q[0] + p[1] * q[1];
/** 블랜드 규칙으로 푼 단계들. 마지막 단계의 end 는 '최적' 이나 '유계 아님' 이다. */
function run({ A, b, c, start }) {
  const out = []; let B = start;
  for (let k = 0; k < 10; k++) {
    const [i, j] = B; const [p, q] = [A[i - 1], A[j - 1]]; const x = solve2(p, q, b[i - 1], b[j - 1]); const u = solve2([p[0], q[0]], [p[1], q[1]], c[0], c[1]); const st = { B, x, u, val: dt(c, x) }; out.push(st);
    const l = u.findIndex((z) => z < 0); if (l < 0) { st.end = '최적'; break; }
    st.leave = B[l]; st.d = solve2(p, q, l === 0 ? -1 : 0, l === 1 ? -1 : 0); let best = Infinity;
    A.forEach((r, m) => { const e = dt(r, st.d); if (e > 0) { const t = (b[m] - dt(r, x)) / e; if (t < best) { best = t; st.enter = m + 1; } } });
    if (best === Infinity) { st.end = '유계 아님'; break; } B = [B[1 - l], st.enter].sort((m, n) => m - n);
  }
  return out;
}
const SUB = ['₁', '₂', '₃']; const num = (x) => String(Math.round(x * 100) / 100 + 0).replace('-', '−'); const pair = (x) => `(${num(x[0])}, ${num(x[1])})`;
/** 창을 반평면 a·x ≤ b 들로 잘라 가능 영역을 얻는다. */
const region = ({ A, b, win: { x: [x0, x1], y: [y0, y1] } }) => A.reduce((P, a, i) => P.flatMap((p, k) => { const q = P[(k + 1) % P.length]; const [s, t] = [b[i] - dt(a, p), b[i] - dt(a, q)]; const cut = s * t < 0 ? [[p[0] + ((q[0] - p[0]) * s) / (s - t), p[1] + ((q[1] - p[1]) * s) / (s - t)]] : []; return s >= 0 ? [p, ...cut] : cut; }), [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
export default {
  height: 414,
  controls: [{ name: 'e', label: '문제의 번호', min: 1, max: 3, step: 1, value: 1 }, { name: 'k', label: '단계 k', min: 1, max: 3, step: 1, value: 3 }],
  check() {
    const R = EX.map(run); const B = (i) => R[i].map((s) => s.B.join('')).join(' ');
    claim(B(0) === '34 24 12' && B(1) === '23 13' && B(2) === '34 14 12', '기저 번호 집합의 열'); claim(R[0].map((s) => s.val).join(' ') === '0 9 10' && R[0][2].u.join(' ') === '1 1', '(1)의 값과 쌍대의 해');
    claim(R[0][2].end === '최적' && R[1][1].end === '유계 아님' && R[2][2].end === '최적' && R[2][0].x.every((z) => near(z, 0)) && R[2][1].x.every((z) => near(z, 0)) && near(R[2][2].x[1], 1), '끝나는 까닭과 (3)의 점');
    EX.forEach((e, i) => { e.tags.forEach((p, m) => claim(near(dt(e.A[m], p), e.b[m]), '번호표는 그 직선 위에 있다')); R[i].forEach((s) => claim(e.A.every((a, m) => dt(a, s.x) <= e.b[m] + 1e-9), '점은 가능하다')); });
    for (let s = 0; s < 5; s++) claim(EX[1].A.every((a, m) => dt(a, [1 + s, s]) <= EX[1].b[m]) && dt(EX[1].c, [1 + s, s]) === 1 + 2 * s, '(2)의 반직선');
  },
  draw({ e, k }) {
    const E = EX[e - 1]; const S = run(E); const last = k > S.length; const K = Math.min(k, S.length); const s = S[K - 1]; const v = view({ ...E.win, top: 26 }); const h = v.height;
    const wall = (a, b, c) => { const q = dt(a, a); const p = [(a[0] * b) / q, (a[1] * b) / q]; const r = 12 / Math.sqrt(q); return line(v.P([p[0] - r * a[1], p[1] + r * a[0]]), v.P([p[0] + r * a[1], p[1] - r * a[0]]), c); };
    let g = path(region(E).map(v.P), 's1 f1 none', true) + E.A.map((a, m) => wall(a, E.b[m], s.B.includes(m + 1) ? 's2 thick' : 's0 thin')).join('') + wall(E.c, s.val, 's3 dash');
    for (let i = 1; i < K; i++) { const [p, q] = [v.P(S[i - 1].x), v.P(S[i].x)]; const L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L > 1) g += line(p, q, 's1 thick') + arrow([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [q[0] - p[0], q[1] - p[1]], 's1 p1', 7); }
    if (s.end === '유계 아님') { const p = v.P(s.x); const q = v.P([s.x[0] + 2.6 * s.d[0], s.x[1] + 2.6 * s.d[1]]); g += line(p, q, 's1 thick') + arrow(q, [q[0] - p[0], q[1] - p[1]], 's1 p1', 8); }
    g += S.slice(0, K - 1).map((t) => dot(v.P(t.x), 'hole s1', 4.5)).join('') + dot(v.P(s.x), 'p1', 6);
    g += E.tags.map((p, m) => circle(v.P(p), 9, s.B.includes(m + 1) ? 'p2 none' : 'p0 none') + text([v.X(p[0]), v.Y(p[1]) + 4.3], m + 1, { class: 'num', 'text-anchor': 'middle' })).join('');
    const u = s.B.map((i, m) => `u_B(${i}) = ${num(s.u[m])}`).join(', '); const stay = s.enter && near(Math.hypot(S[K].x[0] - s.x[0], S[K].x[1] - s.x[1]), 0);
    const next = s.end === '최적' ? '음수가 없으므로 여기서 최적으로 끝난다' : s.end ? `${s.leave}이 나가지만 막는 부등식이 없다: 위로 유계가 아니다` : `${s.leave}${s.leave === 2 || s.leave === 4 ? '가' : '이'} 나가고 ${s.enter}${s.enter === 2 || s.enter === 4 ? '가' : '이'} 들어온다${stay ? ' (점은 그대로이다)' : ''}`;
    return text([180, 16], `(${e}) ${E.obj} 최대화`) + rect(v.left, v.top, v.width, h, 'sm') + clip(v.left, v.top, v.width, h, g)
      + text([180, h + 48], `B${SUB[K - 1]} = {${s.B.join(', ')}}, 점 ${pair(s.x)}, 값 ${num(s.val)}${last ? ' (이 단계에서 끝났다)' : ''}`) + math([180, h + 68], u) + text([180, h + 88], next);
  },
};
