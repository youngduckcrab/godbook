// 예시 "삼각형 봉우리": F(s) = s²/2, f(y) = max{1 − |y|, 0}. 접힌 곡선 (X(y), f(y)) 를 수직선으로 자르고 양쪽 조각의 넓이를 견준다.
import { view, line, path, dot, triangle, math, text, clip, claim, near } from '../lib/fig.mjs';
const f = (y) => Math.max(1 - Math.abs(y), 0); const X = (y, t) => y + t * f(y); const xi = (t) => Math.sqrt(2 * (t + 1)) - 1;
const up = (x, t) => (x + 1) / (t + 1); const mid = (x, t) => (x - 1) / (t - 1); // 왼쪽 가지와 가운데 가지의 높이 (1 < x < t)
const areas = (x, t) => [((x - 1) * mid(x, t)) / 2, ((t - x) * (up(x, t) - mid(x, t))) / 2]; const X0 = -1.3; const X1 = 7.4; const s3 = (v) => v.toFixed(3);
export default {
  height: 296,
  controls: [{ name: 't', label: '시각 t', min: 0, max: 7, step: 0.1, value: 7 }, { name: 'x', label: '자르는 자리 x', min: 1, max: 7, step: 0.05, value: 3 }],
  check() {
    const h = (y) => (y < -1 ? -0.5 : y < 0 ? y + (y * y) / 2 : y < 1 ? y - (y * y) / 2 : 0.5); // f 의 적분
    claim(near(xi(7), 3) && near(up(3, 7), 0.5) && near(h(-0.5), -3 / 8), '예시의 값');
    for (const t of [1.1, 1.5, 2, 3.7, 7]) {
      for (const r of [0.1, 0.35, 0.5, 0.8]) { // (나)의 적분과 비용의 차로 두 넓이를 다시 센다
        const x = 1 + r * (t - 1); const y1 = up(x, t) - 1; const y3 = x; claim(near(X(y1, t), x) && near(X(y3, t), x), '같은 자리에 온다'); let s = 0; const M = 20000; for (let i = 0; i < M; i++) { const y = y1 + ((y3 - y1) * (i + 0.5)) / M; s += (X(y, t) - x) * (y < 0 ? 1 : y < 1 ? -1 : 0); } s *= (y3 - y1) / M;
        const [A, B] = areas(x, t); const cost = (y) => (x - y) ** 2 / (2 * t) + h(y); claim(near(Math.abs(s), Math.abs(A - B), 2e-3) && near(Math.abs(cost(y3) - cost(y1)), Math.abs(A - B), 1e-9), '넓이의 차'); claim(near(((x + 1) * up(x, t)) / 2, 1 + A - B, 1e-9), '자른 그래프의 넓이');
      }
      const [A, B] = areas(xi(t), t); claim(near(A, B) && xi(t) > 1 && xi(t) < t, '넓이가 같은 자리');
      let best = 9; let at = 0; const x = xi(t) + 0.05; for (let y = -3; y < 9; y += 0.001) { const c = (x - y) ** 2 / (2 * t) + h(y); if (c < best) { best = c; at = y; } } claim(at > 1, 'ξ 의 오른쪽에서는 최소점이 오른쪽 가지에 있다');
    }
  },
  draw({ t, x }) {
    const v = view({ x: [X0, X1], y: [0, 1.12], left: 12, width: 336, top: 12, ky: 138 }); const P = v.P; const fold = t > 1 + 1e-9; const cut = fold && x > 1 + 1e-9 && x < t - 1e-9; const s = xi(t); const same = cut && Math.abs(x - s) < 1e-6; let g = '';
    if (cut) g += path([P([1, 0]), P([x, 0]), P([x, mid(x, t)])], 'f1 none', true) + path([P([x, up(x, t)]), P([t, 1]), P([x, mid(x, t)])], 'f2 none', true);
    g += path([P([-1, 0]), P([0, 1]), P([1, 0])], 'sm dash') + path([P([X0, 0]), P([-1, 0]), P([t, 1]), P([1, 0]), P([X1, 0])], cut ? 's1 dash' : 's1 thick');
    if (cut) g += path([P([X0, 0]), P([-1, 0]), P([x, up(x, t)])], 's1 thick') + line(P([x, 0]), P([X1, 0]), 's1 thick') + line(P([x, up(x, t)]), P([x, 0]), 's2 thick');
    else if (fold) g += line(P([x, 0]), P([x, 1.08]), 's2 dash');
    let o = line(P([X0, 0]), P([X1, 0]), 'sm') + clip(4, 4, 352, v.height + 12, g) + dot(P([t, 1]), 'p1', 3.6); for (const k of [-1, 1, 2, 3, 4, 5, 6, 7]) o += line(P([k, 0]), [v.X(k), v.Y(0) + 4], 'sm') + text([v.X(k), v.Y(0) + 29], String(k).replace('-', '−'));
    if (fold) o += triangle([v.X(s), v.Y(0) + 9], 'p3', 5.5);
    const [A, B] = cut ? areas(x, t) : [0, 0]; const Y = 224; const L = (i, a) => text([180, Y + 21 * i], a);
    if (!fold) return o + L(0, Math.abs(t - 1) < 1e-9 ? 't = 1: 앞면이 수직이 되었다' : `t = ${+t.toFixed(1)} < 1: 접힌 데가 없다`) + L(1, '아직 자를 것이 없다') + L(2, '그래프 아래의 넓이 = 1');
    if (!cut) return o + L(0, `접힌 구간은 1 < x < ${+t.toFixed(1)}이다`) + L(1, '이 구간 안에서 잘라야 한다') + L(2, `▲: 두 넓이가 같은 자리 ξ = ${s3(s)}`);
    return o + L(0, `왼쪽에서 채운 넓이 ${s3(A)}`) + L(1, `오른쪽에서 잘라 낸 넓이 ${s3(B)}`) + L(2, `자른 그래프 아래의 넓이 ${s3(((x + 1) * up(x, t)) / 2)}`) + L(3, same ? '▲: 두 넓이가 같은 자리이고, 여기가 충격파이다' : `▲: 두 넓이가 같은 자리 ξ = ${s3(s)}`);
  },
};
