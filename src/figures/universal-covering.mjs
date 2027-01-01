// 항목의 예시: 보편 피복 e : ℝ → 𝕋 에서 피복 q_n(z) = zⁿ 으로 가는 사상 h_k(t) = e((t + k)/n).
import { line, path, circle, dot, square, arrow, math, text, claim, near } from '../lib/fig.mjs';
const e = (t) => [Math.cos(2 * Math.PI * t), Math.sin(2 * Math.PI * t)];
const pow = (z, n) => { let w = [1, 0]; for (let i = 0; i < n; i++) w = [w[0] * z[0] - w[1] * z[1], w[0] * z[1] + w[1] * z[0]]; return w; };
const h = (n, k, t) => e((t + k) / n);
const same = (z, w) => near(z[0], w[0], 1e-9) && near(z[1], w[1], 1e-9);
const R = 56; const Y = [92, 196]; const X = [268, 196]; const LX = (t) => 46 + 53 * t; const LY = 42;
export default {
  height: 352,
  controls: [{ name: 'n', label: '피복 q_n의 n'.replace('q_n', 'qₙ'), min: 1, max: 5, step: 1, value: 3 }, { name: 'k', label: '시작점을 정하는 k', min: 0, max: 4, step: 1, value: 1 }, { name: 't', label: 't', min: 0, max: 5, step: 0.05, value: 1.25 }],
  check() {
    for (let n = 1; n <= 5; n++) {
      const fib = Array.from({ length: n }, (_, k) => h(n, k, 0)); claim(fib.every((z, i) => same(pow(z, n), [1, 0]) && fib.every((w, j) => i === j || !same(z, w))), `q_${n} 의 1 위의 섬유는 서로 다른 ${n} 점`);
      for (let k = 0; k <= 4; k++) { claim(same(h(n, k, 0), fib[k % n]), 'h_k(0) = e(k/n)'); for (let t = 0; t <= 5; t += 0.05) claim(same(pow(h(n, k, t), n), e(t)), 'q_n(h_k(t)) = e(t)'); }
    }
  },
  draw({ n, k, t }) {
    const on = (c, z, r = R) => [c[0] + r * z[0], c[1] - r * z[1]];
    const trail = (c, f, cls, turns) => { const N = Math.max(2, Math.ceil(t * 40)); return t > 0 ? path(Array.from({ length: N + 1 }, (_, i) => on(c, f((t * i) / N), R - 7 - ((turns * i) / N) * 4)), cls) : ''; };
    let s = line([LX(-0.5), LY], [LX(5.5), LY], 's0') + text([LX(-0.5) - 10, LY + 5], 'ℝ') + (t > 0 ? line([LX(0), LY], [LX(t), LY], 's1 strand') : '');
    for (let i = 0; i <= 5; i++) s += square([LX(i), LY], 'p0', 4) + text([LX(i), LY - 12], i);
    s += dot([LX(t), LY], 'p1', 6) + math([LX(t), LY + 22], 't');
    // 세 사상의 화살표
    const to = (a, b, name, off) => { const d = [b[0] - a[0], b[1] - a[1]]; return line(a, b, 'sm') + arrow(b, d, 'p0', 5) + math([(a[0] + b[0]) / 2 + off[0], (a[1] + b[1]) / 2 + off[1]], name); };
    s += to([128, 80], [108, 126], `h_${k}`, [-18, 2]) + to([232, 80], [252, 126], 'e', [16, 2]) + to([158, 196], [202, 196], `q_${n}`, [0, -9]);
    s += circle(Y, R, 's0') + circle(X, R, 's0') + trail(Y, (x) => h(n, k, x), 's1 thick', t / n) + trail(X, e, 's1 thick', t);
    for (let j = 0; j < n; j++) s += square(on(Y, e(j / n)), 'p0', 4);
    s += square(on(X, [1, 0]), 'p0', 4);
    const z0 = on(Y, h(n, k, 0), R + 0); s += circle(z0, 8, 's2 thick');
    s += dot(on(Y, h(n, k, t)), 'p1', 6) + dot(on(X, e(t)), 'p1', 6);
    const f = (x) => String(+x.toFixed(2));
    return s + text([Y[0], 276], `𝕋 (네모는 1 위의 섬유, ${n}점)`) + text([X[0], 276], '𝕋 (네모는 1)')
      + math([180, 304], `h_${k}(0) = e(${k}/${n})` + (k >= n ? ` = e(${k % n}/${n})` : '')) + math([180, 326], `h_${k}(t) = e(${f(t + k)}/${n}),   e(t) = e(${f(t)})`) + (k >= n ? text([180, 346], `k ≥ n이므로 h의 번호를 ${k % n}로 바꾸어도 같은 사상이다`.replace(/([013])로/, (m, a) => (a === '1' ? '1로' : `${a}으로`))) : '');
  },
};
