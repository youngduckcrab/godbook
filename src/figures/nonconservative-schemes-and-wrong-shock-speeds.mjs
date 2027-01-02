// a = 2, r = 1/4. 보존꼴이 아닌 점화식(주황 굵은 선), 보존꼴인 왼쪽 유량(파랑 가는 선), 엔트로피 해(점선)의 시각 t 의 그래프.
import { view, line, path, rect, math, text, clip, claim, near } from '../lib/fig.mjs';
const A = 2; const r = 1 / 4; const F = (s) => (s * s) / 2;
/** 칸 I_{-1}, I_0, … 의 값. 첫 칸은 언제나 a 이다. */
function run(N, steps, b, cons, a = A, q = r) { let u = [a, ...Array(steps + 1).fill(b)]; for (let n = 0; n < steps; n++) { const w = u.slice(); for (let j = 1; j <= Math.min(n + 1, u.length - 1); j++) w[j] = cons ? u[j] - q * (F(u[j]) - F(u[j - 1])) : u[j] - q * u[j] * (u[j] - u[j - 1]); u = w; } return u; }
const moved = (u, N, b) => u.slice(1).reduce((s, x) => s + x - b, 0) / N; const sg = (v) => v.toFixed(3); const X0 = -0.5; const X1 = 2.1;
export default {
  height: 350,
  controls: [{ name: 't', label: '시각 t', min: 0, max: 1, step: 0.05, value: 1 }, { name: 'N', label: '칸의 수 1/h', min: 5, max: 60, step: 5, value: 20 }, { name: 'b', label: '오른쪽 값 b', min: 0, max: 1.5, step: 0.1, value: 1 }],
  check() {
    const two = run(1, 2, 1, false); claim(near(two[1], 95 / 64) && near(two[2], 17 / 16) && near(run(1, 1, 1, false)[1], 5 / 4) && near(run(1, 1, 1, true)[1], 11 / 8), '두 걸음의 예'); claim(near(moved(run(100, 400, 1, false), 100, 1), 1.4072, 6e-5), '표의 빠르기');
    for (const N of [5, 20, 60]) for (const b of [0, 0.5, 1, 1.5]) { const u = run(N, 4 * N, b, false); claim(near(moved(run(N, 4 * N, b, true), N, b), F(A) - F(b), 1e-9), '보존꼴이 옮긴 양'); claim(moved(u, N, b) < F(A) - F(b) && u.every((x) => x >= b - 1e-12 && x <= A + 1e-12), '모자란 양과 범위'); if (b === 0) claim(u.slice(1).every((x) => x === 0), '움직이지 않는 충격파');
      let lost = 0; let w = [A, ...Array(4 * N + 1).fill(b)]; for (let i = 0; i < 4 * N; i++) { let s = 0; const z = w.slice(); for (let j = 1; j < w.length; j++) { s += (w[j] - w[j - 1]) ** 2; z[j] = w[j] - r * w[j] * (w[j] - w[j - 1]); } lost += (s * r) / N / 2; w = z; } claim(near(moved(u, N, b), F(A) - F(b) - lost, 1e-9), '(3)의 식'); }
  },
  draw({ t, N, b }) {
    b = +b.toFixed(1); const steps = Math.round(4 * N * t); const v = view({ x: [X0, X1], y: [0, 2.25], left: 24, width: 324, top: 8, ky: 84 }); const u = run(N, steps, b, false); const c = run(N, steps, b, true); const s = ((A + b) / 2) * t;
    const st = (w, k) => { const p = [v.P([X0, A]), v.P([0, A])]; const J = Math.ceil(X1 * N); for (let j = 0; j < J; j++) { const y = j + 1 < w.length ? w[j + 1] : b; p.push(v.P([j / N, y]), v.P([(j + 1) / N, y])); } return path(p, k); };
    let o = line(v.P([X0, 0]), v.P([X1, 0]), 'sm') + line(v.P([X0, 0]), v.P([X0, 2.25]), 'sm'); for (let j = Math.ceil(X0 * N); j <= X1 * N; j++) o += line(v.P([j / N, 0]), [v.X(j / N), v.Y(0) + 3.5], 'sm hair'); for (const k of [0, 1, 2]) o += text([v.X(k), v.Y(0) + 18], String(k)) + text([14, v.Y(k) + 4], String(k)); o += math([v.X(1.6), v.Y(0) + 18], 'x');
    o += clip(24, 4, 324, v.height + 6, st(c, 's1') + st(u, 's2 thick') + path([v.P([X0, A]), v.P([s, A]), v.P([s, b]), v.P([X1, b])], 's0 dash')); const e = F(A) - F(b); const m = moved(u, N, b); const mc = moved(c, N, b); const S = { 'text-anchor': 'start' }; const E = { 'text-anchor': 'end' }; const Y = 242;
    const row = (i, k, name, q) => line([22, Y + 21 * i - 4], [46, Y + 21 * i - 4], k) + text([54, Y + 21 * i], name, S) + text([346, Y + 21 * i], `옮긴 양 ${sg(q)}`, E);
    return o + row(0, 's0 dash', '엔트로피 해', t * e) + row(1, 's1', '보존꼴(왼쪽 유량)', mc) + row(2, 's2 thick', '보존꼴이 아닌 점화식', m) + text([180, Y + 68], t === 0 ? '아직 움직이지 않았다' : b === 0 ? 'b = 0: 칸을 아무리 줄여도 움직이지 않는다' : `평균 빠르기 ${sg(m / ((A - b) * t))} (참값 ${sg((A + b) / 2)})`) + text([180, Y + 90], `a = 2, 격자비 r = 1/4, ${steps}걸음`);
  },
};
