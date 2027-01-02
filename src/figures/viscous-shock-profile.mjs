// 버거스 방정식의 점성 충격파. 위: F(s) = s²/2 와 현 L 의 틈. 아래: ν U' = F(U) − L(U) 의 해 U 와 계단 S.
import { view, line, path, dot, square, math, text, clip, claim, near } from '../lib/fig.mjs';
const F = (s) => (s * s) / 2; const U = (x, a, b, n) => (a + b) / 2 - ((a - b) / 2) * Math.tanh(((a - b) * x) / (4 * n)); const sg = (v, k = 3) => (+v.toFixed(k) === 0 ? '0' : String(+v.toFixed(k)).replace('-', '−')); const R = 5;
export default {
  height: 416,
  controls: [{ name: 'n', label: '점성 ν', min: 0.05, max: 1, step: 0.05, value: 0.5 }, { name: 'a', label: '왼쪽 극한 a', min: -1.5, max: 1.5, step: 0.1, value: 1 }, { name: 'b', label: '오른쪽 극한 b', min: -1.5, max: 1.5, step: 0.1, value: -1 }],
  check() {
    claim(near(U(0.06, 1, -1, 0.01), -Math.tanh(3)), '예시의 값'); const e = 1e-4;
    for (const n of [0.05, 0.4, 1]) for (const [a, b] of [[1, -1], [1.5, 0.3], [0.2, 0], [-0.4, -1.5]]) {
      const s = (a + b) / 2; for (const z of [-1.2, -0.3, 0, 0.7]) { const x = (z * 4 * n) / (a - b); const H = (e * 4 * n) / (a - b) * 10; const u = U(x, a, b, n); const d = (U(x + H, a, b, n) - U(x - H, a, b, n)) / (2 * H); const d2 = (U(x + H, a, b, n) - 2 * u + U(x - H, a, b, n)) / (H * H); claim(near(-s * d + u * d, n * d2, 1e-3 * (1 + (a - b) ** 3 / n)), '방정식'); const L = F(a) + s * (u - a); claim(near(n * d, F(u) - L, 1e-4), 'νU′ = F − L'); }
      let A = 0; const M = 20000; const W = (80 * n) / (a - b); for (let i = 0; i < M; i++) { const x = (W * (i + 0.5)) / M; A += a - U(-x, a, b, n) + U(x, a, b, n) - b; } claim(near((A * W) / M, 4 * n * Math.LN2, 1e-3 * n * 4), '넓이 4ν ln 2');
    }
  },
  draw({ n, a, b }) {
    a = +a.toFixed(1); b = +b.toFixed(1); const v = view({ x: [-1.7, 1.7], y: [-0.08, 1.3], left: 30, width: 300, top: 8, ky: 96 }); const w = view({ x: [-R, R], y: [-1.6, 1.6], left: 20, width: 328, top: 168, ky: 42 }); const same = a === b; const ok = a > b; const s = (a + b) / 2; const L = (k) => F(a) + s * (k - a); let o = line(v.P([-1.7, 0]), v.P([1.7, 0]), 'sm') + line(v.P([0, 0]), v.P([0, 1.3]), 'sm');
    if (!same) for (let i = 1; i < 16; i++) { const k = b + ((a - b) * i) / 16; o += line(v.P([k, F(k)]), v.P([k, L(k)]), 's3 thin'); }
    o += path(Array.from({ length: 65 }, (_, i) => -1.6 + i / 20).map((k) => v.P([k, F(k)])), 's1 thick') + line(v.P([a, F(a)]), v.P([b, F(b)]), 's2 thick') + dot(v.P([a, F(a)]), 'p0', 4.8) + square(v.P([b, F(b)]), 'p0', 4.4);
    const sh = same || Math.abs(a - b) > 0.25 ? 0 : a > b ? 5 : -5; o += math([v.X(a) + sh, v.Y(0) + 15], same ? 'a = b' : 'a') + (same ? '' : math([v.X(b) - sh, v.Y(0) + 15], 'b')) + math([v.X(1.7) - 2, v.Y(0) + 15], 'k') + math([v.X(0) + 22, v.Y(1.2) + 4], 'F(k)');
    const pts = Array.from({ length: 401 }, (_, i) => -R + (i * R) / 200); o += line(w.P([-R, 0]), w.P([R, 0]), 'sm') + line(w.P([0, -1.6]), w.P([0, 1.6]), 'sm'); const step = (c) => line(w.P([-R, a]), w.P([0, a]), c) + line(w.P([0, a]), w.P([0, b]), c) + line(w.P([0, b]), w.P([R, b]), c);
    if (ok) { const l = pts.filter((x) => x <= 0); const r = pts.filter((x) => x >= 0); o += path([...l.map((x) => w.P([x, U(x, a, b, n)])), w.P([0, a]), w.P([-R, a])], 'f2 none', true) + path([...r.map((x) => w.P([x, U(x, a, b, n)])), w.P([R, b]), w.P([0, b])], 'f2 none', true) + step('s0 dash') + path(pts.map((x) => w.P([x, U(x, a, b, n)])), 's1 thick'); } else o += step('s0 dash');
    o += math([w.X(-R) + 9, w.Y(a) + (a >= b ? -7 : 16)], 'a') + math([w.X(R) - 9, w.Y(b) + (a >= b ? 16 : -7)], 'b') + math([w.X(R) - 6 - (Math.abs(b) < 0.5 ? 24 : 0), w.Y(0) + (b < 0 ? -7 : 15)], 'ξ') + [-4, -2, 2, 4].map((k) => line(w.P([k, 0]), [w.X(k), w.Y(0) + 4], 'sm') + text([w.X(k), w.Y(-1.6) + 12], String(k).replace('-', '−'))).join('') + text([w.X(0), w.Y(-1.6) + 12], '0');
    const T = (i, q) => text([180, 340 + 20 * i], q);
    if (same) return o + T(0, 'a = b: 이을 두 값이 같아 충격파가 없다');
    if (!ok) return o + T(0, 'a < b: 그래프가 현보다 아래에 있다') + T(1, 'νU′ = F(U) − L(U) < 0이라 올라갈 수 없다') + T(2, 'a에서 b로 가는 점성 충격파는 없다');
    return o + T(0, `빠르기 s = (a + b)/2 = ${sg(s)}`) + T(1, `가장 가파른 기울기 −(a − b)²/(8ν) = ${sg(-((a - b) ** 2) / (8 * n))}`) + T(2, `계단과의 사이의 전체 넓이 4ν ln 2 ≈ ${sg(4 * n * Math.LN2)}`) + T(3, 'a > b인 한 a, b를 바꾸어도 이 넓이는 그대로이다');
  },
};
