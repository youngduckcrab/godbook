// 아래 예시의 f(t) = t/(1 + t²) 에서 x₁ 부터 접선을 따라가는 뉴턴 반복열. ν(t) = −2t³/(1 − t²).
// 막대의 0.58 은 정확히 1/√3 으로 바꾸어 두 점을 오가는 경우를 보인다.
import { view, line, path, circle, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const f = (t) => t / (1 + t * t); const fp = (t) => (1 - t * t) / (1 + t * t) ** 2; const step = (t) => t - f(t) / fp(t);
const C = 1 / Math.sqrt(3); const snap = (x) => (near(x, 0.58, 1e-6) ? C : x);
const run = (x, k) => { const o = [x]; while (o.length < k && !near(Math.abs(o.at(-1)), 1)) o.push(x === C ? -o.at(-1) : step(o.at(-1))); return o; };
const show = (x) => { const a = Math.abs(x); const t = a === 0 ? '0' : a < 0.0005 ? '0에 매우 가까움' : a < 10 ? a.toFixed(3) : a < 1e5 ? a.toFixed(0) : '10만보다 큼'; if (a >= 1e5) return x < 0 ? '−10만보다 작음' : t; return (x < 0 && a >= 0.0005 ? '−' : '') + t; };
export default {
  height: 352,
  controls: [{ name: 'x', label: '출발점 x₁', min: 0, max: 2, step: 0.01, value: 0.5 }, { name: 'k', label: '그릴 접선의 수', min: 1, max: 5, step: 1, value: 2 }],
  check() {
    for (let i = 0; i <= 200; i++) {
      const x = i / 100; if (i === 100) { claim(fp(x) === 0, '1 에서 접선이 수평'); continue; }
      claim(near(step(x), (-2 * x ** 3) / (1 - x * x), 1e-9 * (1 + Math.abs(step(x)))), '뉴턴 반복 함수'); const y = step(x); claim(near(f(x) + fp(x) * (y - x), 0, 1e-9), '접선이 가로축과 만나는 점');
      if (i === 58) continue; let z = x; for (let j = 0; j < 60 && Math.abs(z) < 1e6; j++) z = step(z); claim(x < C ? Math.abs(z) < 1e-12 : Math.abs(z) >= 1e6, `먼 뒤의 모습 (x₁ = ${x})`);
    }
    claim(near(step(C), -C, 1e-12) && near(step(2), 16 / 3), '반례의 값');
  },
  draw({ x, k }) {
    x = snap(x); const v = view({ x: [-2.3, 2.3], y: [-0.72, 0.72], left: 8, top: 8, width: 344, ky: 148 }); const P = v.P; const o = run(x, k + 1); let g = '';
    for (let i = 0; i < k && i < o.length; i++) {
      const a = o[i]; const flat = near(Math.abs(a), 1); if (Math.abs(a) > 30) break;
      g += line(P([a, 0]), P([a, f(a)]), 's2 thin dash') + (flat ? line(P([-2.3, f(a)]), P([2.3, f(a)]), 's2') : line(P([a, f(a)]), P([Math.max(-1e3, Math.min(1e3, o[i + 1])), Math.abs(o[i + 1]) > 1e3 ? f(a) + fp(a) * (Math.sign(o[i + 1]) * 1e3 - a) : 0]), 's2')) + dot(P([a, f(a)]), 'p2', 3.6);
    }
    let pts = ''; const used = []; for (let i = o.length - 1; i >= 0; i--) if (Math.abs(o[i]) <= 2.25) pts += dot(P([o[i], 0]), 'p1', i ? 3.6 : 5);
    for (let i = 0; i < o.length; i++) { const X = v.X(o[i]); if (Math.abs(o[i]) > 2.2 || Math.abs(X - v.X(0)) < 14 || used.some((u) => Math.abs(u - X) < 20)) continue; used.push(X); pts += math([X, v.Y(0) + (o[i] > 0 ? 18 : -9)], `x_${i + 1}`); }
    const fate = x === 0 ? ['0이 근이므로 모든 항이 0이다', ''] : x === C ? ['x₁ = 1/√3 (약 0.577)', '두 점을 오가며 수렴하지 않는다'] : near(x, 1) ? ['f′(1) = 0: 접선이 가로축과 만나지 않는다', '둘째 항이 없다'] : x < C ? ['반복열이 근 0으로 수렴한다', ''] : ['항의 절댓값이 한없이 커진다', ''];
    const s = { 'text-anchor': 'start' }; const row = o.slice(0, 6).map((z, i) => { const c = i % 2; const r = (i - c) / 2; return math([20 + c * 176, 252 + r * 21], `x_${i + 1}`, s) + text([40 + c * 176, 252 + r * 21], `${near(z, x) && i === 0 && x !== C ? '=' : z === 0 ? '=' : '≈'} ${show(z)}`.replace(/≈ (0에|−?10만)/, ': $1'), s); }).join('');
    return line(P([-2.3, 0]), P([2.3, 0]), 'sm') + line(P([0, -0.72]), P([0, 0.72]), 'sm') + path(Array.from({ length: 116 }, (_, i) => -2.3 + i / 25).map((t) => P([t, f(t)])), 's0') + clip(8, 8, 344, v.height, g) + pts + circle(P([0, 0]), 4, 's0 hole')
      + math([v.X(1.85), v.Y(0.3)], 'y = f(t)') + math([v.X(2.3) - 5, v.Y(0) - 7], 't') + text([v.X(0) - 9, v.Y(0) + 17], '0') + row + text([180, fate[1] ? 322 : 332], fate[0]) + (fate[1] ? text([180, 341], fate[1]) : '');
  },
};
