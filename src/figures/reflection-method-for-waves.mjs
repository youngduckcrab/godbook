// n = 1, c = 1 인 반직선 x ≥ 0. 벽으로 오는 파동 φ(x + t) 에 거울 속에서 오는 파동 ∓φ(−x + t) 를 더한다. 왼쪽이 디리클레, 오른쪽이 노이만.
import { view, line, path, rect, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const A = 2.2; const phi = (y) => { const s = y - A; return Math.abs(s) >= 1 ? 0 : (1 - s * s) ** 4 * (1 + 0.8 * s); };
const d1 = (f, x, h = 1e-4) => (f(x + h) - f(x - h)) / (2 * h); const u = (e, x, t) => phi(x + t) + e * phi(-x + t);
const num = (x) => (Math.abs(x) < 5e-4 ? '0' : x.toFixed(2).replace('-', '−'));
export default {
  height: 380,
  controls: [{ name: 't', label: '시각 t', min: 0, max: 5, step: 0.05, value: 1.9 }],
  check() {
    for (const e of [-1, 1]) {
      // 연장한 자료를 달랑베르 공식에 넣은 것과 같다
      const f = (x) => (x >= 0 ? phi(x) : e * phi(-x)); const g = (x) => (x >= 0 ? d1(phi, x) : e * d1(phi, -x));
      for (const [x, t] of [[0.3, 2], [1, 2.5], [0.5, 1.2], [2, 4], [0, 2.2]]) { let I = 0; const M = 4000; for (let i = 0; i < M; i++) I += g(x - t + (2 * t * (i + 0.5)) / M); claim(near((f(x + t) + f(x - t)) / 2 + (I * t) / M, u(e, x, t), 1e-5), '달랑베르 공식'); }
      for (let i = 0; i <= 100; i++) { const t = i / 20; claim(near(e < 0 ? u(e, 0, t) : d1((x) => u(e, x, t), 0), 0, 1e-9), '벽의 조건'); for (const x of [0.5, 1, 3]) claim(near(u(e, -x, t), e * u(e, x, t)), '거울 대칭'); }
      for (let x = 0; x < 5; x += 0.1) claim(near(u(e, x, 0), phi(x)) && near(u(e, x, 5), e * phi(5 - x)), '처음 모양과 돌아온 모양');
    }
  },
  draw({ t }) {
    let s = ''; const o = { 'text-anchor': 'start' }; const xs = Array.from({ length: 181 }, (_, i) => -4.5 + i / 20); const ss = Array.from({ length: 81 }, (_, i) => A - 1 + i / 40);
    [-1, 1].forEach((e, k) => {
      const v = view({ x: [-4.5, 4.5], y: [-1.25, 2.35], left: 10, width: 340, top: 24 + k * 158, ky: 34 }); const P = v.P; const sl = d1((x) => u(e, x, t), 0);
      const y0 = v.Y(0); s += rect(v.X(-4.5), v.top, v.X(0) - v.X(-4.5), v.height, 'f0 none') + line(P([-4.5, 0]), P([4.5, 0]), 'sm') + line(P([0, -1.25]), P([0, 2.35]), 's0')
        + clip(10, v.top, 340, v.height, path(ss.map((y) => P([y - t, phi(y)])), 's3 dash') + path(ss.map((y) => P([t - y, e * phi(y)])), 's2 dash')
          + path(xs.filter((x) => x >= -1e-9).map((x) => P([x, u(e, x, t)])), 's1 thick') + (e > 0 ? line(P([-0.45, u(e, 0, t)]), P([0.45, u(e, 0, t)]), 's0 thin') : '')) + dot(P([0, u(e, 0, t)]), 'p1', 4.8)
        + text([10, v.top - 8], e < 0 ? '디리클레: 홀연장, 부호 −1' : '노이만: 짝연장, 부호 +1', o) + text([350, v.top - 8], e < 0 ? `u(0, t) = 0, 벽의 기울기 ${num(sl)}` : `u(0, t) = ${num(u(e, 0, t))}, 벽의 기울기 0`, { 'text-anchor': 'end' })
        + text([v.X(-3.6), v.Y(1.9)], '거울 속') + math([v.X(4.5) - 6, y0 + 15], 'x') + text([v.X(0) + 8, y0 + 15], '0');
    });
    return s + line([14, 340], [34, 340], 's1 thick') + math([40, 344], 'u', o) + line([70, 340], [90, 340], 's3 dash') + text([96, 344], '벽으로 오는 파동', o) + line([206, 340], [226, 340], 's2 dash') + text([232, 344], '거울 속에서 온 파동', o)
      + text([180, 368], t <= A - 1 ? '아직 벽에 닿지 않았다' : t < A + 1 ? '벽에서 두 파동이 겹친다' : '지나갔다: 왼쪽으로 가던 파동은 거울 속으로 사라졌다');
  },
};
