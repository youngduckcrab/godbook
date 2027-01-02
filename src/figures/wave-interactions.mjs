// 버거스 방정식, 초깃값 1 (x < 0), 0 (0 ≤ x < 1), b (x ≥ 1). b > 0 이면 충격파가 부채꼴로 들어가고, b < 0 이면 두 충격파가 합쳐진다.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const TM = 10; const out = (b) => (b > 0 ? (b > 1 - 1e-9 ? Infinity : 2 / (1 - b) ** 2) : 2 / (1 - b)); // 마지막으로 바뀌는 시각
/** 왼쪽 값이 1 인 충격파의 자리 */
function front(b, t) { if (Math.abs(b) < 1e-9) return t / 2; const T = out(b); if (b < 0) return t < T ? t / 2 : T / 2 + ((1 + b) / 2) * (t - T); return t < 2 ? t / 2 : t < T ? 1 + t - Math.sqrt(2 * t) : 1 + b * T + ((1 + b) / 2) * (t - T); }
/** 시각 t 의 그래프: 선분들의 점 [x, u] */
function graph(b, t, l, r) {
  const g = front(b, t); const p = [[l, 1], [g, 1]]; if (Math.abs(b) < 1e-9) return [...p, [g, 0], [r, 0]]; const T = out(b);
  if (b < 0) return t < T ? [...p, [g, 0], [1 + (b * t) / 2, 0], [1 + (b * t) / 2, b], [r, b]] : [...p, [g, b], [r, b]];
  if (t < 2) return [...p, [g, 0], [1, 0], [1 + b * t, b], [r, b]]; return t < T ? [...p, [g, (g - 1) / t], [1 + b * t, b], [r, b]] : [...p, [g, b], [r, b]];
}
const at = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x < pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return pts.at(-1)[1]; };
const sg = (v, k = 2) => String(+v.toFixed(k)).replace('-', '−'); const X0 = -1.4; const X1 = 8.4;
export default {
  height: 446,
  controls: [{ name: 't', label: '시각 t', min: 0, max: TM, step: 0.1, value: 5 }, { name: 'b', label: '오른쪽 값 b', min: -1, max: 1, step: 0.1, value: 0.5 }],
  check() {
    claim(near(out(0.5), 8) && near(front(0.5, 8), 5) && near(front(0.5, 9), 5.75) && near(front(0.5, 2), 1), '예시의 시각과 자리');
    for (let i = -10; i <= 10; i++) { const b = i / 10; const h = (y) => (y < 0 ? y : y < 1 ? 0 : b * (y - 1));
      for (const t of [0.5, 1.3, 2.4, 5, 7.9, 9.7]) { const G = graph(b, t, -30, 40); let I = 0; for (let j = 1; j < G.length; j++) I += ((G[j][1] + G[j - 1][1]) / 2) * (G[j][0] - G[j - 1][0]); claim(near(I, 30 + 39 * b + t * (0.5 - (b * b) / 2), 1e-9), `양의 보존 (b = ${b}, t = ${t})`);
        for (const x of [-0.7, 0.33, 0.9, 1.7, 2.9, 4.4, 6.1]) { if (Math.abs(x - front(b, t)) < 0.08 || (b < 0 && Math.abs(x - 1 - (b * t) / 2) < 0.08)) continue; let m = 1e9; let y0 = 0; for (let y = x - t - 0.5; y <= x + t + 0.5; y += 0.01) { const c = (x - y) ** 2 / (2 * t) + h(y); if (c < m) { m = c; y0 = y; } } claim(near((x - y0) / t, at(G, x), 0.03), `랙스–올레이닉 공식의 값 (b = ${b}, t = ${t}, x = ${x})`); } } }
  },
  draw({ t, b }) {
    const v = view({ x: [X0, X1], y: [0, TM], left: 22, width: 328, top: 8, ky: 20 }); const w = view({ x: [X0, X1], y: [-1.1, 1.2], left: 22, width: 328, top: 250, ky: 46 }); const P = v.P; const T = out(b); const zero = Math.abs(b) < 1e-9; let g = ''; const o = { 'text-anchor': 'start' };
    if (b > 1e-9) for (let i = 0; i <= 8; i++) { const k = (b * i) / 8; const e = Math.min(TM, k > 1 - 1e-9 ? TM : 2 / (1 - k) ** 2); g += line(P([1, 0]), P([1 + k * e, e]), i % 8 ? 's3 thin' : 's3'); }
    if (b < -1e-9) g += line(P([1, 0]), P([1 + (b * T) / 2, T]), 's2 thick');
    g += path(Array.from({ length: 101 }, (_, i) => P([front(b, i / 10), i / 10])), 's2 thick') + line(P([X0, t]), P([X1, t]), 's1');
    let s = clip(22, 8, 328, v.height + 1, g) + line(P([X0, 0]), P([X1, 0]), 'sm') + line(P([X0, 0]), P([X0, TM]), 'sm') + text([16, v.Y(t) + 4], 't', { 'font-style': 'italic' });
    const F = front(b, t); s += dot(P([F, t]), 'p2', 4.6) + text([v.X(-0.7), v.Y(0) + 16], 'u = 1') + text([v.X(0.5), v.Y(0) + 16], '0') + text([v.X(2.4), v.Y(0) + 16], `u = ${sg(b)}`) + line([v.X(0), v.Y(0)], [v.X(0), v.Y(0) + 6], 's0') + (zero ? '' : line([v.X(1), v.Y(0)], [v.X(1), v.Y(0) + 6], 's0')) + text([v.X(X1) - 2, v.Y(0) + 16], '초깃값', { 'text-anchor': 'end' });
    s += line(w.P([X0, 0]), w.P([X1, 0]), 'sm') + (t > 0 ? line([w.X(F), v.Y(t)], [w.X(F), v.Y(0)], 'sm dash') : '') + line([w.X(F), v.Y(0) + 21], w.P([F, 1]), 'sm dash') + path(graph(b, t, X0, X1 + 9).map(w.P).map((p) => [Math.min(p[0], 350), p[1]]).filter((p, i, a) => i === 0 || p[0] < 350 || a[i - 1][0] < 350), 's1 thick') + dot(w.P([F, 1]), 'p2', 4.6) + text([11, w.Y(1) + 4], '1') + text([11, w.Y(0) + 4], '0') + text([11, w.Y(-1) + 4], '−1');
    for (const k of [0, 2, 4, 6, 8]) s += line(w.P([k, 0]), [w.X(k), w.Y(0) + 4], 'sm') + text([w.X(k), w.Y(-1.1) + 15], String(k)); s += math([w.X(X1) - 3, w.Y(-1.1) + 15], 'x');
    const L = []; const inFan = b > 0 && !zero && t >= 2 - 1e-9 && t < T - 1e-9; const R = inFan ? (F - 1) / t : (b < 0 ? t < T - 1e-9 : t < 2 - 1e-9) || zero ? 0 : b; L[1] = (1 + R) / 2;
    const say = zero ? 'b = 0: 도약이 하나뿐이라 만날 파가 없다' : b < 0 ? (t < T - 1e-9 ? '두 충격파가 아직 만나지 않았다' : `두 충격파가 t = ${sg(T)}에 만나 하나가 되었다`) : t < 2 - 1e-9 ? '충격파와 희박파가 아직 만나지 않았다' : inFan ? (T === Infinity ? '충격파가 부채꼴 안에 있고 끝내 나오지 못한다' : `충격파가 부채꼴 안에 있다 (t = ${sg(T)}에 나온다)`) : `t = ${sg(T)}에 부채꼴을 다 지나왔다`;
    return s + text([185, 394], say) + text([185, 415], `${b < 0 && !zero && t < T - 1e-9 ? '왼쪽 ' : ''}충격파의 자리 ${sg(F, 3)}, 오른쪽 값 ${sg(R, 3)}`) + text([185, 436], `빠르기 = 양쪽 값의 평균 = ${sg(L[1], 3)}`);
  },
};
