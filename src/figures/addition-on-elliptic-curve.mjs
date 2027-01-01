// y² = x³ − 4x + 1 (항목의 예시와 같은 곡선) 위에서 P, Q 를 옮긴다. 자리 0–39 는 닫힌 부분, 40–80 은 뻗어 나가는 부분이다.
import { view, line, path, rect, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const f = (x) => x ** 3 - 4 * x + 1;
const root = (a, b) => { for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } return (a + b) / 2; };
const [r1, r2, r3] = [root(-3, -1), root(-1, 1), root(1, 3)];
function at(j) { // 아래 절반은 위 절반을 뒤집어 −P 가 정확히 나오게 한다
  if (j < 40) { const k = j <= 20 ? j : 40 - j; const x = (r1 + r2) / 2 - ((r2 - r1) / 2) * Math.cos((Math.PI * k) / 20); return [x, k === 0 || k === 20 ? 0 : (j < 20 ? 1 : -1) * Math.sqrt(Math.max(0, f(x)))]; }
  const t = (j - 60) / 20; const x = r3 + 1.5 * t * t; return [x, Math.sign(t) * Math.sqrt(Math.max(0, f(x)))];
}
const slope = ([x1, y1], [x2, y2]) => (x1 === x2 ? (3 * x1 * x1 - 4) / (2 * y1) : (y2 - y1) / (x2 - x1));
/** 합. null 은 무한원점이다. */
function add(P, Q) { if (P[0] === Q[0] && P[1] === -Q[1]) return null; const l = slope(P, Q); const x = l * l - P[0] - Q[0]; return [x, -P[1] - l * (x - P[0])]; }
export default {
  height: 376,
  controls: [{ name: 'p', label: '점 P 옮기기', min: 0, max: 80, step: 1, value: 3 }, { name: 'q', label: '점 Q 옮기기', min: 0, max: 80, step: 1, value: 23 }],
  check() {
    const S = add([0, 1], [2, 1]); claim(near(S[0], -2) && near(S[1], -1) && near(add([2, 1], [2, 1])[0], 12) && near(add([2, 1], [2, 1])[1], -41) && add([0, 1], [0, -1]) === null, '예시의 합');
    for (let p = 0; p <= 80; p++) for (let q = 0; q <= 80; q++) { const s = add(at(p), at(q)); if (s) claim(near(s[1] ** 2 / (1 + Math.abs(s[0]) ** 3), f(s[0]) / (1 + Math.abs(s[0]) ** 3), 1e-6), `합은 곡선 위에 있다 (${p}, ${q})`); }
  },
  draw({ p, q }) {
    const P = at(p); const Q = at(q); const S = add(P, Q); const same = p === q;
    const v = view({ x: [-2.8, 4.2], y: [-5.7, 5.7], left: 10, width: 340, top: 8, ky: 28 }); const h = v.height;
    const oval = Array.from({ length: 121 }, (_, i) => { const k = (2 * Math.PI * i) / 120; const x = (r1 + r2) / 2 - ((r2 - r1) / 2) * Math.cos(k); return [x, Math.sign(Math.sin(k)) * Math.sqrt(Math.max(0, f(x)))]; });
    const arm = Array.from({ length: 121 }, (_, i) => { const k = (i - 60) / 60; const x = r3 + 2 * k * k; return [x, Math.sign(k) * Math.sqrt(Math.max(0, f(x)))]; });
    let g = line(v.P([-2.8, 0]), v.P([4.2, 0]), 'sm') + path(oval.map(v.P), 's1', true) + path(arm.map(v.P), 's1'); let end;
    const num = (x) => (Math.round(x * 100) / 100 + 0).toFixed(2).replace('-', '−'); const name = same ? 'P + P' : 'P + Q';
    const inView = (z) => z && z[0] < 4.15 && Math.abs(z[1]) < 5.6;
    if (!S) { g += line(v.P([P[0], -9]), v.P([P[0], 9]), 's0 thin'); end = [`${same ? '접선' : '직선'}이 세로이다: Q = −P`, `${name}는 무한원점`]; } else {
      const k = slope(P, Q); const L = (x) => [x, P[1] + k * (x - P[0])]; const T = [S[0], -S[1]];
      const far = Math.min(60, 40 / (1 + Math.abs(k))); g += line(v.P(L(P[0] - far)), v.P(L(P[0] + far)), 's0 thin');
      if (inView(S)) g += line(v.P(S), v.P(T), 's2 dash') + dot(v.P(T), 'hole s1', 4.5) + dot(v.P(S), 'p2', 5);
      const side = (z) => [v.X(z[0]) + (z[0] > 2.4 ? -34 : 30), v.Y(z[1]) + ((z[1] || (z === T ? 1 : -1)) > 0 ? -12 : 20)];
      if (inView(S)) g += math(side(T), `−(${name})`) + math(side(S), name);
      end = [`${same ? 'P에서의 접선' : 'P와 Q를 지나는 직선'}`, `${name} = (${num(S[0])}, ${num(S[1])})${inView(S) ? '' : ' (그림 밖)'}`];
    }
    const tag = (z, s) => math([v.X(z[0]) - 11, v.Y(z[1]) + (z[1] >= 0 && z[1] < 4.9 || z[1] < -4.9 ? -9 : 19)], s);
    g += dot(v.P(P), 'p0', 5) + (same ? '' : dot(v.P(Q), 'p0', 5)) + (same ? tag(P, 'P = Q') : tag(P, 'P') + tag(Q, 'Q'));
    return rect(10, 8, 340, h, 'sm') + clip(10, 8, 340, h, g) + text([180, h + 27], end[0]) + text([180, h + 47], end[1]);
  },
};
