// 닫힌 곡선 γ 와 기준점 a. 아래는 u_{γ,a} 의 들어올림 ũ 의 그래프이고, 두 끝의 차가 W(γ, a) 이다. 곡선은 점 20 개를 지나는 매끈한 닫힌 곡선(캣멀–롬)이다.
import { view, line, path, dot, arrow, math, text, claim } from '../lib/fig.mjs';
const A = (deg, r) => [-1 + r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
const KNOT = [A(60, 1.5), A(105, 1.62), A(150, 1.65), A(195, 1.6), A(240, 1.5), A(285, 1.25), A(330, 0.95), A(15, 0.78), A(65, 0.72), A(120, 0.72), A(175, 0.75), A(225, 0.9), A(270, 1.3), A(310, 1.55), [0.75, -0.35], [1.35, 0.72], [2.2, 0.95], [2.95, 0.1], [2.4, -0.85], [1.4, -0.72], [0.55, 0.45]];
const M = KNOT.length; const g = (t) => { const s = (((t % 1) + 1) % 1) * M; const i = Math.floor(s); const u = s - i; const [a, b, c, d] = [-1, 0, 1, 2].map((k) => KNOT[(i + k + M) % M]); return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3)); };
const N = M * 40; const PTS = Array.from({ length: N + 1 }, (_, i) => g(i / N));
/** 들어올림: 처음 값은 (−1/2, 1/2] 에서 고르고 그다음은 끊기지 않게 잇는다. */
function lift(a) { const ang = ([x, y]) => Math.atan2(y - a[1], x - a[0]) / (2 * Math.PI); const u = [ang(PTS[0])]; for (let i = 1; i <= N; i++) { const d = ang(PTS[i]) - ang(PTS[i - 1]); u.push(u[i - 1] + d - Math.round(d)); } return u; }
const dist = (a) => { let m = Infinity; for (let i = 0; i < N; i++) { const [p, q] = [PTS[i], PTS[i + 1]]; const d = [q[0] - p[0], q[1] - p[1]]; const k = Math.max(0, Math.min(1, ((a[0] - p[0]) * d[0] + (a[1] - p[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); m = Math.min(m, Math.hypot(p[0] + k * d[0] - a[0], p[1] + k * d[1] - a[1])); } return m; };
/** 다른 길: 오른쪽으로 그은 반직선을 위로 건너면 +1, 아래로 건너면 −1. */
const byRay = (a) => { let w = 0; for (let i = 0; i < N; i++) { const [p, q] = [PTS[i], PTS[i + 1]]; if (p[1] <= a[1] === q[1] <= a[1]) continue; const x = p[0] + ((a[1] - p[1]) / (q[1] - p[1])) * (q[0] - p[0]); if (x > a[0]) w += q[1] > p[1] ? 1 : -1; } return w; };
const X = { name: 'x', label: '점 a의 가로 자리', min: -2.83, max: 3.17, step: 0.1, value: -1.03 }; const Y = { name: 'y', label: '점 a의 세로 자리', min: -1.79, max: 1.71, step: 0.1, value: 0.01 };
const minus = (x) => String(x).replace('-', '−');
export default {
  height: 438,
  controls: [X, Y, { name: 't', label: 't', min: 0, max: 1, step: 0.01, value: 0.3 }],
  check() {
    const seen = new Set();
    for (let x = X.min; x < X.max + 0.01; x += 0.1) for (let y = Y.min; y < Y.max + 0.01; y += 0.1) { const a = [x, y]; const u = lift(a); const d = u[N] - u[0]; claim(dist(a) > 5e-4, `a = (${x.toFixed(2)}, ${y.toFixed(2)}) 는 곡선 위에 있지 않다`); claim(Math.abs(d - byRay(a)) < 1e-9, '들어올림의 두 끝의 차와 반직선으로 센 수'); seen.add(Math.round(d)); }
    claim([...seen].sort((p, q) => p - q).join() === '-1,0,1,2', '감는 수는 −1, 0, 1, 2 가 모두 나온다');
  },
  draw({ x, y, t }) {
    const a = [x, y]; const v = view({ x: [-3.15, 3.4], y: [-1.9, 1.9], left: 8, width: 344, top: 4 }); const u = lift(a); const W = Math.round(u[N] - u[0]); const i = Math.round(t * N); const close = dist(a) * v.k < 5.5;
    let s = path(PTS.map(v.P), 's1 thick'); for (const k of [0.13, 0.43, 0.81]) { const j = Math.round(k * N); s += arrow(v.P(PTS[j]), [PTS[j + 1][0] - PTS[j - 1][0], PTS[j - 1][1] - PTS[j + 1][1]], 'p1', 7); }
    const q = v.P(PTS[i]); const p = v.P(a); s += line(p, q, 's2') + arrow([p[0] + (q[0] - p[0]) * 0.6, p[1] + (q[1] - p[1]) * 0.6], [q[0] - p[0], q[1] - p[1]], 'p2', 6) + dot(q, 'p1', 5.5) + dot(p, 'p0', 5.5);
    const up = q[1] < 30; s += math([q[0] + (q[0] > 310 ? -20 : 20), q[1] + (up ? 18 : -8)], 'γ(t)') + math([p[0] + (q[0] > p[0] ? -12 : 12), p[1] + 5], 'a');
    // 들어올림의 그래프
    const lo = Math.floor(Math.min(...u)); const hi = Math.ceil(Math.max(...u)); const G = { l: 52, r: 290, t: 240, b: 372 }; const gx = (z) => G.l + (G.r - G.l) * z; const ky = (G.b - G.t) / Math.max(1, hi - lo); const gy = (z) => G.b - ky * (z - lo);
    s += text([180, 222], '들어올림 ũ(t)의 그래프 (오른쪽 화살표는 ũ(1) − ũ(0))');
    for (let k = Math.ceil(lo); k <= hi; k++) s += line([G.l, gy(k)], [G.r, gy(k)], 'sm hair') + text([G.l - 8, gy(k) + 4], minus(k), { 'text-anchor': 'end' });
    s += line([G.l, G.t - 6], [G.l, G.b + 4], 'sm') + line([G.r, G.t - 6], [G.r, G.b + 4], 'sm') + text([G.l, G.b + 18], 0) + text([G.r, G.b + 18], 1) + math([(G.l + G.r) / 2, G.b + 18], 't');
    s += path(u.filter((_, j) => j % 4 === 0).map((z, j) => [gx((4 * j) / N), gy(z)]), 's2 thick') + dot([gx(t), gy(u[i])], 'p2', 5.5) + dot([gx(0), gy(u[0])], 'p0', 4) + dot([gx(1), gy(u[N])], 'p0', 4);
    s += line([G.r + 14, gy(u[0])], [G.r + 14, gy(u[N])], 's0') + (W ? arrow([G.r + 14, gy(u[N])], [0, -W], 'p0', 5) : '') + line([G.l, gy(u[0])], [G.r + 14, gy(u[0])], 's0 thin dash') + text([G.r + 24, (gy(u[0]) + gy(u[N])) / 2 + 5], W > 0 ? `+${W}` : minus(W), { 'text-anchor': 'start' });
    return s + math([180, 412], `W(γ, a) = ${minus(W)}`) + (close ? text([180, 431], 'a가 곡선에 아주 가깝다 (곡선 위는 아니다)') : '');
  },
};
