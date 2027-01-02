// a = ν = 1. 두 벽 사이의 정상 평행류 w_s(y) = (G/2)(1 − y²) + (U/2)(y + 1) 과 그 두 부분. 거꾸로 흐르는 부분은 (4)의 구간이다.
import { view, line, path, rect, arrow, math, text, claim, near } from '../lib/fig.mjs';
const P0 = (y, G) => (G / 2) * (1 - y * y); const C0 = (y, U) => (U / 2) * (y + 1); const ws = (y, U, G) => P0(y, G) + C0(y, U);
const num = (x, d = 2) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
const back = (U, G) => U > 0 && G + U / 2 < -1e-9; const top = (U, G) => 1 + U / G;
const arr = (p, q, c, f) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 1.5) return ''; const r = Math.min(4, l * 0.5); const u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; return line(p, [q[0] - u[0] * r, q[1] - u[1] * r], c) + arrow([q[0] - u[0] * r, q[1] - u[1] * r], u, f, r); };
export default {
  height: 326,
  controls: [{ name: 'U', label: '위쪽 벽의 속도 U', min: 0, max: 2, step: 0.1, value: 1 }, { name: 'G', label: '압력 기울기 G', min: -3, max: 3, step: 0.1, value: -1.5 }],
  check() {
    // 열방정식 ∂w/∂t = G + ∂²w/∂y² 을 차분으로 오래 풀어 얻은 정상류에서 유량, 벽의 마찰, 거꾸로 흐르는 부분을 잰다
    const N = 40; const h = 2 / N; const dt = 0.45 * h * h;
    for (const [U, G] of [[1, -1.5], [2, 3], [0, 2], [1, -0.5], [2, -3], [0.4, -0.3], [1.3, 0]]) {
      let w = Array.from({ length: N + 1 }, (_, i) => (i === N ? U : 0)); for (let k = 0; k < 9000; k++) w = w.map((x, i) => (i === 0 || i === N ? x : x + dt * (G + (w[i + 1] - 2 * x + w[i - 1]) / (h * h))));
      claim(w.every((x, i) => near(x, ws(-1 + i * h, U, G), 1e-6)), `정상류 (U = ${U}, G = ${G})`);
      let q = 0; for (let i = 0; i < N; i += 2) q += (h / 3) * (w[i] + 4 * w[i + 1] + w[i + 2]); claim(near(q, (2 * G) / 3 + U, 1e-5), '유량');
      const s0 = (-3 * w[0] + 4 * w[1] - w[2]) / (2 * h); const s1 = (3 * w[N] - 4 * w[N - 1] + w[N - 2]) / (2 * h); claim(near(s0, G + U / 2, 1e-5) && near(-s1, G - U / 2, 1e-5) && near(s0 - s1, 2 * G, 1e-5), '벽의 마찰');
      if (U > 0) { const neg = w.map((x, i) => [x, -1 + i * h]).filter(([x]) => x < -1e-6).map((p) => p[1]); claim(neg.length > 0 === back(U, G), '거꾸로 흐르는 조건'); if (neg.length) claim(near(Math.max(...neg), top(U, G), h + 1e-6) && Math.min(...neg) < -1 + 1.5 * h, '거꾸로 흐르는 구간'); } }
    claim(near(top(1, -1.5), 1 / 3), '유량이 0 인 그릇');
    for (let U = 0; U <= 2; U += 0.1) for (let G = -3; G <= 3; G += 0.1) for (let y = -1; y <= 1; y += 0.1) claim(ws(y, U, G) > -1.66 && ws(y, U, G) < 2.86, '그림의 범위');
  },
  draw({ U, G }) {
    const v = view({ x: [-1.7, 2.9], y: [-1, 1], left: 36, width: 314, top: 58, ky: 82 }); const P = v.P; const o = { 'text-anchor': 'start' }; const ys = Array.from({ length: 81 }, (_, i) => -1 + i / 40); const x0 = v.X(-1.7); const x1 = v.X(2.9);
    const edge = (f) => ys.map((y) => P([f(y), y])); let s = '';
    if (back(U, G)) { const t = top(U, G); s += rect(x0, v.Y(t), x1 - x0, v.Y(-1) - v.Y(t), 'f2 none') + line([x0, v.Y(t)], [x1, v.Y(t)], 's2 dash'); }
    s += rect(x0, v.Y(1) - 7, x1 - x0, 7, 'f0 none') + rect(x0, v.Y(-1), x1 - x0, 7, 'f0 none') + line([x0, v.Y(1)], [x1, v.Y(1)], 's0') + line([x0, v.Y(-1)], [x1, v.Y(-1)], 's0') + line(P([0, -1]), P([0, 1]), 'sm');
    s += path(edge((y) => C0(y, U)), 's3 dash') + path(edge((y) => P0(y, G)), 's3 thin');
    for (let i = 1; i < 10; i++) { const y = -1 + i / 5; const w = ws(y, U, G); s += arr(P([0, y]), P([w, y]), w < 0 ? 's2' : 's1', w < 0 ? 'p2 none' : 'p1 none'); }
    s += path(edge((y) => ws(y, U, G)), 's1 thick') + arr([v.X(0), v.Y(1) - 14], [v.X(U), v.Y(1) - 14], 's0', 'p0 none') + (U > 0 ? math([v.X(U) + 11, v.Y(1) - 9], 'U') : text([v.X(0), v.Y(1) - 11], '멈춘 벽'));
    for (const [y, t] of [[1, 'a'], [0, '0'], [-1, '−a']]) s += math([31, v.Y(y) + 5], t, { 'text-anchor': 'end' });
    const e0 = Math.abs(G) < 1e-9; const word = U === 0 ? (e0 ? 'U = G = 0: 흐르지 않는다' : `U = 0: 푸아죄유 흐름, ${G > 0 ? '오른쪽' : '왼쪽'}으로 흐른다`) : back(U, G) ? `거꾸로 흐르는 부분: −a &lt; y &lt; y₀, y₀ = a + νU/(Ga) ≈ ${num(top(U, G))}` : Math.abs(G + U / 2) < 1e-9 ? 'G = −νU/(2a²): 아래쪽 벽의 마찰만 0, 역류는 없다' : e0 ? 'G = 0: 쿠에트 흐름' : 'G > −νU/(2a²): 거꾸로 흐르는 곳이 없다';
    const f = (x) => num(Math.abs(x) < 1e-9 ? 0 : x);
    return s + line([14, 14], [34, 14], 's1 thick') + math([48, 18], 'w_s') + line([72, 14], [94, 14], 's3 dash') + text([99, 18], '벽이 끄는 부분', o) + line([196, 14], [218, 14], 's3 thin') + text([223, 18], '압력이 미는 부분', o)
      + text([180, 262], word) + text([180, 286], `유량 2Ga³/(3ν) + Ua ≈ ${f((2 * G) / 3 + U)}`) + text([180, 310], `유체가 끄는 힘: 아래쪽 벽 ${f(G + U / 2)}, 위쪽 벽 ${f(G - U / 2)}`);
  },
};
