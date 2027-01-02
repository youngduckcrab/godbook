// 원 위의 계단 함수 f = 1 ([0, 2πm/12)) 의 시각 t = 4πp/q 의 |u|². 진술 (2)의 (i), 곧 복사본의 합 Σ c_j f(x − 2πj/q) 로 계산한다. 아래: |c_j|².
import { view, line, path, rect, math, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const red = (p, q) => { const g = gcd(p, q) || 1; return [p / g, q / g]; };
const coef = (p, q) => Array.from({ length: q }, (_, j) => { let a = 0; let b = 0; for (let k = 0; k < q; k++) { const h = (2 * PI * ((((j * k - p * k * k) % q) + q) % q)) / q; a += Math.cos(h) / q; b += Math.sin(h) / q; } return [a, b]; });
// 원을 12q 칸으로 나누면 해는 칸마다 상수이다
const cells = (p, q, m) => { const c = coef(p, q); const M = 12 * q; return Array.from({ length: M }, (_, i) => { let a = 0; let b = 0; for (let j = 0; j < q; j++) if ((((i - 12 * j) % M) + M) % M < m * q) { a += c[j][0]; b += c[j][1]; } return [a, b]; }); };
const frac = (a, b) => (a === 0 ? '0' : a === b ? '1' : `${a}/${b}`);
export default {
  height: 392,
  controls: [{ name: 'q', label: '분모 q', min: 1, max: 12, step: 1, value: 3 }, { name: 'p', label: '분자 p', min: 0, max: 12, step: 1, value: 1 }, { name: 'm', label: '계단의 폭 ÷ (2π/12)', min: 1, max: 4, step: 1, value: 2 }],
  check() {
    // 그린 계단의 푸리에 계수를 칸마다 적분해 e^{−ik²t/2} f̂(k) 와 견준다
    for (let q = 1; q <= 12; q++) for (let p = 0; p <= q; p++) for (const m of [1, 4]) {
      const [P, Q] = red(p, q); const u = cells(P, Q, m); const M = 12 * Q; const h = (2 * PI) / M; const t = (4 * PI * p) / q;
      for (const k of [1, 2, 3, 5, 7, 10, 13]) { let a = 0; let b = 0; for (let i = 0; i < M; i++) { const c = (Math.sin(k * h * (i + 1)) - Math.sin(k * h * i)) / k; const d = (Math.cos(k * h * (i + 1)) - Math.cos(k * h * i)) / k; a += u[i][0] * c - u[i][1] * d; b += u[i][0] * d + u[i][1] * c; }
        const w = (2 * PI * m) / 12; const fa = Math.sin(k * w) / k; const fb = (Math.cos(k * w) - 1) / k; const e = (-k * k * t) / 2; claim(near(a, fa * Math.cos(e) - fb * Math.sin(e), 1e-9) && near(b, fa * Math.sin(e) + fb * Math.cos(e), 1e-9), `푸리에 계수 (p/q = ${p}/${q}, k = ${k})`); }
      if (gcd(p, q) === 1) coef(p, q).forEach(([a, b], j) => claim(near(a * a + b * b, q % 2 ? 1 / q : (q % 4 === 0) === (j % 2 === 0) ? 2 / q : 0), `|c_j|² (q = ${q}, j = ${j})`));
    }
    claim(cells(1, 3, 4).every(([a, b]) => near(a * a + b * b, 1 / 3)), '시각 4π/3 의 |u|² = 1/3'); claim(cells(1, 2, 2).every(([a, b], i) => near(a * a + b * b, i >= 12 && i < 16 ? 1 : 0)), '시각 2π 에는 반 바퀴 돌린 것');
  },
  draw({ q, p, m }) {
    const [a, b] = red(p, q); const u = cells(a, b, m).map(([x, y]) => x * x + y * y); const c = coef(a, b).map(([x, y]) => x * x + y * y); const M = u.length; const o = { 'text-anchor': 'start' };
    const v = view({ x: [0, 1], y: [0, 1.4], left: 32, width: 300, top: 32, ky: 114 }); const w = view({ x: [0, 1], y: [0, 1], left: 32, width: 300, top: 234, ky: 70 }); const P = v.P;
    const pts = [[0, u[0]]]; for (let i = 1; i < M; i++) if (Math.abs(u[i] - u[i - 1]) > 1e-9) pts.push([i / M, u[i - 1]], [i / M, u[i]]); pts.push([1, u[M - 1]]);
    let s = path([P([0, 0]), ...pts.map(P), P([1, 0])], 'f1 none', true) + line(P([0, 0]), P([1, 0]), 'sm') + line(P([0, 0]), P([0, 1.4]), 'sm') + path([[0, 1], [m / 12, 1], [m / 12, 0]].map(P), 's2 dash') + path(pts.map(P), 's1 thick');
    for (const [y, l] of [[0, '0'], [1, '1']]) s += text([v.X(0) - 6, v.Y(y) + 4], l, { 'text-anchor': 'end' });
    [['0', 0], ['2π/3', 1 / 3], ['4π/3', 2 / 3], ['2π', 1]].forEach(([l, x]) => { s += line(P([x, 0]), [v.X(x), v.Y(0) + 4], 'sm') + text([v.X(x), v.Y(0) + 17], l); });
    s += line(w.P([0, 0]), w.P([1, 0]), 'sm') + line(w.P([0, 0]), w.P([0, 1]), 'sm') + text([w.X(0) - 6, w.Y(1) + 4], '1', { 'text-anchor': 'end' }) + text([w.X(0) - 6, w.Y(0) + 4], '0', { 'text-anchor': 'end' });
    c.forEach((h, j) => { const x = w.X((j + 0.5) / b); if (h > 1e-9) s += rect(x - 7, w.Y(h), 14, 70 * h, 'f3 s3'); else s += line([x - 7, w.Y(0)], [x + 7, w.Y(0)], 's3 thick'); s += text([x, w.Y(0) + 16], String(j)); });
    const live = c.filter((h) => h > 1e-9).length; const top = b % 2 ? [1, b] : red(2, b);
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '|u(x, t)|²', o) + line([126, 14], [146, 14], 's2 dash') + text([151, 18], '처음의 |f(x)|²', o) + math([346, v.Y(0) + 5], 'x') + text([44, 234], '복사본의 몫 |c_j|²', o).replace('c_j', 'c<tspan class="sub" dy="3">j</tspan><tspan dy="-3">&#8203;</tspan>') + math([346, w.Y(0) + 5], 'j')
      + text([180, 348], `시각 t = 4π · ${p}/${q}${(a !== p || b !== q) ? ` = 4π · ${frac(a, b)}` : ''}`) + text([180, 372], b === 1 ? '처음 상태로 정확히 되돌아온다' : b === 2 ? '처음 상태를 반 바퀴 돌린 것이다' : `복사본 ${live}개, 크기의 제곱은 저마다 ${frac(...top)}`);
  },
};
