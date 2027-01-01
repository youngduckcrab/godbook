// 중심이 0, 4, 2 + 2√3 i 인 세 원. 부호마다 (2)의 이차방정식을 풀어 T > 0 인 답과 T < 0 인 답을 그린다.
import { view, circle, rect, dot, text, clip, claim, near } from '../lib/fig.mjs';
const M = [[0, 0], [4, 0], [2, 2 * Math.sqrt(3)]]; const SIGNS = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1]];
const dt = (a, b) => a[0] * b[0] + a[1] * b[1]; const E = 1e-9;
function solve(r, e) {
  const s = e.map((x, j) => x * r[j]); const [, v2, v3] = M; const t2 = s[1] - s[0]; const t3 = s[2] - s[0];
  const g2 = (dt(v2, v2) - t2 * t2) / 2; const g3 = (dt(v3, v3) - t3 * t3) / 2; const m = v2[0] * v3[1] - v2[1] * v3[0];
  const it = (a, x, b, y) => [-(a * x[1] - b * y[1]) / m, (a * x[0] - b * y[0]) / m]; const P = it(g3, v2, g2, v3); const Q = it(t2, v3, t3, v2); // i/m 을 곱한다
  const A = dt(Q, Q) - 1; const B = dt(P, Q); const C = dt(P, P); let U = [];
  if (Math.abs(A) < E) U = Math.abs(B) < E ? [] : [-C / (2 * B)]; else { const D = B * B - A * C; U = D < -E ? [] : D < E ? [-B / A] : [(-B + Math.sqrt(D)) / A, (-B - Math.sqrt(D)) / A]; }
  return U.map((u) => ({ T: u - s[0], Z: [P[0] + u * Q[0], P[1] + u * Q[1]], s }));
}
// (3): T = 0 이거나 주어진 원과 같으면 답이 아니다.
const good = (r, o) => Math.abs(o.T) > 1e-7 && !M.some((c, j) => Math.hypot(c[0] - o.Z[0], c[1] - o.Z[1]) < 1e-7 && near(Math.abs(o.T), r[j], 1e-7));
const all = (r) => SIGNS.map((e) => solve(r, e).filter((o) => good(r, o)));
const sign = (e) => e.map((x) => (x > 0 ? '1' : '−1')).join(', ');
export default {
  height: 462,
  controls: [1, 2, 3].map((j) => ({ name: `r${j}`, label: `Γ${'₁₂₃'[j - 1]}의 반지름`, min: 0.5, max: 3, step: 0.25, value: 1 })),
  check() {
    const w = Math.sqrt(3); for (let a = 0.5; a <= 3; a += 0.25) for (let b = 0.5; b <= 3; b += 0.25) for (let c = 0.5; c <= 3; c += 0.25) {
      const r = [a, b, c]; for (const o of all(r).flat()) M.forEach((m, j) => { const d = Math.hypot(m[0] - o.Z[0], m[1] - o.Z[1]); const R = Math.abs(o.T); claim(near(d, R + r[j], 1e-6) || (near(d, Math.abs(R - r[j]), 1e-6) && d > 1e-7), '구한 원이 세 원에 모두 접한다'); });
    }
    const l = all([1, 1, 1]); const has = (i, Z, R) => claim(l[i].some((o) => near(o.Z[0], Z[0], 1e-9) && near(o.Z[1], Z[1], 1e-9) && near(Math.abs(o.T), R, 1e-9)), '(4)의 원'); claim(l.every((x) => x.length === 2), '(4): 여덟 개');
    has(0, [2, 2 / w], 4 / w - 1); has(0, [2, 2 / w], 4 / w + 1); const f = ([x, y]) => [4 - (x + w * y) / 2, (w * x - y) / 2];
    [[[2, (3 + w) / 2], (3 * w - 1) / 2, [1, 2, 3]], [[2, (w - 3) / 2], (3 * w + 1) / 2, [1, 2, 3]]].forEach(([Z, R]) => { for (let i = 0; i < 3; i++) { claim(l.slice(1).flat().some((o) => near(o.Z[0], Z[0], 1e-9) && near(o.Z[1], Z[1], 1e-9) && near(Math.abs(o.T), R, 1e-9)), '(4)의 (ii), (iii)'); Z = f(Z); } });
  },
  draw({ r1, r2, r3 }) {
    const r = [r1, r2, r3]; const sol = all(r); const W = 166; let count = 0;
    const s = SIGNS.map((e, i) => {
      const x = 10 + (i % 2) * 174; const y = 8 + (i > 1 ? 206 : 0); const v = view({ x: [-2.9, 6.9], y: [1.155 - 4.9, 1.155 + 4.9], left: x, top: y, width: W }); count += sol[i].length;
      const g = M.map((c, j) => circle(v.P(c), v.k * r[j], 's0 f0') + text([v.X(c[0]), v.Y(c[1]) + 4], `Γ${'₁₂₃'[j]}`)).join('');
      return rect(x, y, W, W, 'sm') + clip(x, y, W, W, g + sol[i].map((o) => circle(v.P(o.Z), v.k * Math.abs(o.T), o.T > 0 ? 's2' : 's1 dash')).join('')) + text([x + W / 2, y + W + 16], `(${sign(e)}): ${sol[i].length}개`);
    }).join('');
    return s + text([180, 426], '주황 실선: T > 0, 파랑 점선: T < 0') + text([180, 448], `세 원에 모두 접하는 원: ${count}개`);
  },
};
