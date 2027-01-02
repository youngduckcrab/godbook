// 왼쪽: 시각 0 에 갑자기 움직인 판 위의 w = U erfc(y/(2√(νt))). 오른쪽: U cos σt 로 흔들리는 판 위의 W = U e^{−y/δ} cos(σt − y/δ), δ = √(2ν/σ).
import { view, line, path, rect, dot, math, text, claim, near } from '../lib/fig.mjs';
const erfc = (z) => { if (z > 5) return 0; const N = 40; const h = z / N; let s = 1 + Math.exp(-z * z); for (let i = 1; i < N; i++) s += (i % 2 ? 4 : 2) * Math.exp(-i * i * h * h); return 1 - (2 / Math.sqrt(Math.PI)) * (h / 3) * s; };
const w1 = (y, t, nu) => erfc(y / (2 * Math.sqrt(nu * t))); const W = (y, t, nu, s) => { const d = Math.sqrt((2 * nu) / s); return Math.exp(-y / d) * Math.cos(s * t - y / d); };
const Z = (() => { let a = 1; let b = 3; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (erfc(m) > 0.01) a = m; else b = m; } return a; })();
const num = (x, d = 2) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
export default {
  height: 346,
  controls: [{ name: 't', label: '시각 t', min: 0.1, max: 4, step: 0.1, value: 2 }, { name: 'nu', label: '동점성계수 ν', min: 0.05, max: 0.5, step: 0.05, value: 0.25 }, { name: 's', label: '각진동수 σ', min: 0.5, max: 4, step: 0.5, value: 1 }],
  check() {
    // 열방정식을 차분으로 풀어 비교한다. 왼쪽은 0 에서, 오른쪽은 W 의 t = 0 에서 출발한다
    const h = 0.05; const M = 240; const run = (nu, T, f, g) => { const n = Math.ceil((nu * T) / (0.4 * h * h)); const dt = T / n; let w = Array.from({ length: M + 1 }, (_, i) => f(i * h)); for (let k = 1; k <= n; k++) { const c = (nu * dt) / (h * h); const z = new Array(M + 1); z[0] = g(k * dt); z[M] = 0; for (let i = 1; i < M; i++) z[i] = w[i] + c * (w[i + 1] - 2 * w[i] + w[i - 1]); w = z; } return w; };
    for (const [nu, T, s] of [[0.25, 2, 2], [0.5, 1, 0.5], [0.1, 3, 4]]) {
      const a = run(nu, T, (y) => (y === 0 ? 1 : 0), () => 1); claim(a.every((x, i) => near(x, w1(i * h, T, nu), 3e-3)), `갑자기 움직이는 판 (ν = ${nu})`);
      let m = 0; for (let i = 0; i < M; i++) m += (h * (a[i] + a[i + 1])) / 2; claim(near(m, 2 * Math.sqrt((T * nu) / Math.PI), 3e-3), '충격량과 운동량');
      const b = run(nu, T, (y) => W(y, 0, nu, s), (t) => Math.cos(s * t)); claim(b.every((x, i) => near(x, W(i * h, T, nu, s), 4e-3)), `흔들리는 판 (ν = ${nu}, σ = ${s})`); }
    for (const nu of [0.05, 0.5]) for (const t of [0.025, 0.1, 4]) for (let y = 0; y < 6; y += 0.05) { const q = w1(y, t, nu); claim(q >= w1(y + 0.05, t, nu) - 1e-9 && q > -1e-9 && 1 - q <= y / Math.sqrt(Math.PI * nu * t) + 1e-9, '높이에 대하여 줄고 (2)의 어림을 만족한다'); } claim(near(Z, 1.821, 5e-4) && near(2 * Z, 3.64, 5e-3) && near(Math.exp(-2 * Math.PI), 0.0019, 5e-5), '예시의 값'); claim(2 * Z * Math.sqrt(0.5 * 4) < 6, '그림의 범위');
  },
  draw({ t, nu, s: sg }) {
    const a = view({ x: [0, 1], y: [0, 6], left: 32, width: 130, top: 44, ky: 36 }); const b = view({ x: [-1, 1], y: [0, 6], left: 200, width: 146, top: 44, ky: 36 }); const o = { 'text-anchor': 'start' }; const d = Math.sqrt((2 * nu) / sg); const H = 2 * Z * Math.sqrt(nu * t);
    const ys = Array.from({ length: 121 }, (_, i) => i / 20); const fine = Array.from({ length: 301 }, (_, i) => 6 * (i / 300) ** 2); let s = '';
    for (const v of [a, b]) s += rect(v.left - 4, v.Y(0), v.width + 8, 7, 'f0 none') + line([v.left - 4, v.Y(0)], [v.left + v.width + 4, v.Y(0)], 's0') + line(v.P([0, 0]), v.P([0, 6]), 'sm');
    for (const y of [0, 2, 4, 6]) s += text([a.left - 9, a.Y(y) + 4], String(y), { 'text-anchor': 'end' });
    s += rect(a.left, a.Y(H), a.width, a.Y(0) - a.Y(H), 'f1 none') + line([a.left, a.Y(H)], [a.left + a.width, a.Y(H)], 's1 thin') + path(ys.map((y) => a.P([w1(y, t / 4, nu), y])), 's1 dash') + path(ys.map((y) => a.P([w1(y, t, nu), y])), 's1 thick') + dot(a.P([1, 0]), 'p1', 4);
    s += rect(b.left, b.Y(d), b.width, b.Y(0) - b.Y(d), 'f2 none') + line([b.left, b.Y(d)], [b.left + b.width, b.Y(d)], 's2 thin') + path(fine.map((y) => b.P([Math.exp(-y / d), y])), 'sm dash') + path(fine.map((y) => b.P([-Math.exp(-y / d), y])), 'sm dash') + path(fine.map((y) => b.P([W(y, t, nu, sg), y])), 's2 thick') + dot(b.P([Math.cos(sg * t), 0]), 'p2', 4);
    for (const [v, x, l] of [[a, 0, '0'], [a, 1, 'U'], [b, -1, '−U'], [b, 0, '0'], [b, 1, 'U']]) s += math([v.X(x), v.Y(0) + 22], l);
    return s + math([16, a.Y(5) + 4], 'y') + text([97, 15], '갑자기 움직인 판') + text([273, 15], '흔들리는 판') + line([40, 31], [60, 31], 's1 dash') + text([65, 35], '시각 t/4의 속도', o) + line([216, 31], [236, 31], 'sm dash') + text([241, 35], '흔들림의 크기', o)
      + text([a.left + a.width - 3, a.Y(H) - 6], '0.01U', { 'text-anchor': 'end' }) + math([b.left + b.width - 4, b.Y(d) - 6], 'δ', { 'text-anchor': 'end' })
      + text([180, 312], `속도가 0.01U인 높이: 2z√(νt) ≈ ${num(H)}`) + text([180, 335], `δ = √(2ν/σ) ≈ ${num(d)},  판의 속도 U cos σt ≈ ${num(Math.cos(sg * t))}U`);
  },
};
