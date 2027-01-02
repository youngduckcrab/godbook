// 위: 축 둘레로 돌리면 Ω 가 되는 단면. 아래: 곡선 ϱ = e^{−c/(2x₁)} 을 따라간 w 와 반대쪽 축의 w. 굵기가 10 의 −수천 제곱까지 작아지므로 ln ϱ 로 계산한다.
import { view, line, path, circle, dot, square, math, text, clip, claim, near } from '../lib/fig.mjs';
/** (1)의 식. q = ln ϱ */
function w(x, q) { const r2 = Math.exp(2 * q); const a = Math.sqrt((1 - x) ** 2 + r2); const b = Math.sqrt(x * x + r2); const sum = x > 0 ? Math.log(x + b) : 2 * q - Math.log(b - x); /* x₁ + b = ϱ²/(b − x₁) */ return a - b + x * (Math.log(1 - x + a) + sum - 2 * q); }
const axis = (t) => 1 - t * Math.log(1 + 1 / t); // x = (−t, 0, 0) 에서의 w
/** x₁ 을 고정하면 w 는 ϱ 에 대해 감소한다: w = L 인 ln ϱ 를 이분법으로 찾는다. 없으면 null */
function solve(x, L) { let lo = x > 0 ? -2 / x - 4 : -40; let hi = 0.5; if (w(x, lo) < L || w(x, hi) > L) return null; for (let i = 0; i < 46; i++) { const m = (lo + hi) / 2; if (w(x, m) > L) lo = m; else hi = m; } return (lo + hi) / 2; }
const LEVELS = [0.8, 1.25, 1.5, 1.75]; const XS = Array.from({ length: 101 }, (_, i) => -0.5 + i / 100).filter((x) => x !== 0);
let cache; const curves = () => cache ??= Object.fromEntries([...LEVELS, 2].map((L) => { let t = null; if (L < 1) { let [lo, hi] = [1e-9, 2]; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (axis(m) > L) lo = m; else hi = m; } t = lo; } const pts = XS.map((x) => [x, solve(x, L)]).filter((p) => p[1] !== null).map(([x, q]) => [x, Math.exp(q)]); return [L, [t === null ? [0, 0] : [-t, 0], ...pts]]; }));
const num = (x, d = 3) => x.toFixed(d);
export default {
  height: 470,
  controls: [{ name: 'c', label: '곡선의 c', min: 0.5, max: 2.5, step: 0.1, value: 0.5 }, { name: 'k', label: 'x₁ = 10⁻ᵏ의 k', min: 0.7, max: 4, step: 0.1, value: 1 }],
  check() {
    const quad = (x, r) => { let s = 0; const K = 20000; for (let i = 0; i < K; i++) { const t = (i + 0.5) / K; s += t / Math.hypot(x - t, r) / K; } return s; };
    for (const [x, r] of [[0.3, 0.1], [-0.2, 0.05], [0.1, 0.02], [-0.4, 0.3], [0.45, 0.2]]) claim(near(w(x, Math.log(r)), quad(x, r), 1e-5), `(1)의 식과 적분 (${x}, ${r})`);
    for (const t of [0.01, 0.2, 0.5]) claim(near(axis(t), w(-t, Math.log(1e-7)), 1e-6), '반대쪽 축');
    for (const [x, r] of [[0.4, 0.104], [0.2, 0.0241], [0.1, 0.00149], [0.05, 7.3e-6]]) claim(Math.abs(Math.exp(solve(x, 2)) / r - 1) < 0.01, `굵기의 표 ${x}`);
    for (const [x, want] of [[0.1, 1.698], [0.01, 1.948], [0.001, 1.993]]) claim(near(w(x, -1 / (2 * x)), want, 6e-4), `c = 1 의 값 ${x}`);
    for (let j = 5; j <= 25; j++) { const c = j / 10; claim(near(w(1e-6, -c / 2e-6), 1 + c, 1e-4), `극한 1 + c (c = ${c})`); for (let i = 7; i <= 40; i++) { const x = 10 ** (-i / 10); claim(Math.hypot(x, Math.exp(-c / (2 * x))) < 0.5 && w(x, -c / (2 * x)) < 1 + c, '막대로 가는 점은 공 안에 있고 w < 1 + c'); } }
  },
  draw({ c, k }) {
    const C = curves(); const v = view({ x: [-0.5, 0.5], y: [-0.5, 0.5], left: 52, top: 8, width: 256 }); const o = v.P([0, 0]); const R = v.k / 2;
    const both = (pts, cl) => path([...pts.map(([x, y]) => [x, -y]).reverse(), ...pts].map(v.P), cl); let g = '';
    for (const L of LEVELS) g += both(C[L], 's1 thin'); const sp = C[2];
    g += path([...sp.map(([x, y]) => [x, -y]).reverse(), ...sp].map(v.P), 'hole s0', true);
    const x1 = 10 ** -k; const q = -c / (2 * x1); const val = w(x1, q); const P = v.P([x1, Math.exp(q)]);
    const way = Array.from({ length: 100 }, (_, i) => (i + 1) / 200).map((x) => [x, Math.exp(-c / (2 * x))]); g += path([[0, 0], ...way].map(v.P), 's2 dash');
    // 등위선의 이름표는 공의 테와 만나는 곳의 바깥에 둔다
    let s = circle(o, R, 'f1 none') + `<g>${ring(v, g)}</g>` + circle(o, R, 's0');
    for (const L of [...LEVELS, 2]) { const i = C[L].findIndex((p) => Math.hypot(...p) >= 0.5); const [a, b] = [C[L][i - 1], C[L][i]]; const h = (0.5 - Math.hypot(...a)) / (Math.hypot(...b) - Math.hypot(...a)); const p = [a[0] + h * (b[0] - a[0]), a[1] + h * (b[1] - a[1])]; s += text([v.X(1.03 * p[0]), v.Y((L === 2 ? 1.03 : -1.03) * p[1]) + (L < 1 ? 10 : L === 2 ? 3 : 5)], String(L), { 'text-anchor': 'start' }); }
    s += text([v.X(0.4), o[1] + 4], '가시') + dot(o, 'p0', 3.6) + text([o[0] - 9, o[1] - 6], '0') + dot(P, 'p2', 5) + math([v.X(-0.37), v.Y(0.22)], 'Ω') + square(v.P([-x1, 0]), 'p3', 4.2);
    const u = view({ x: [0.7, 4], y: [0.6, 3.6], left: 34, top: 290, width: 296, ky: 37.7 }); const ks = Array.from({ length: 67 }, (_, i) => 0.7 + i / 20).map((z) => Math.min(4, z));
    s += line(u.P([0.7, 0.6]), u.P([4, 0.6]), 's0 thin') + line(u.P([0.7, 0.6]), u.P([0.7, 3.6]), 's0 thin') + [1, 2, 3].map((y) => text([24, u.Y(y) + 4], String(y))).join('') + line(u.P([0.7, 2]), u.P([4, 2]), 's0 thin') + line(u.P([0.7, 1 + c]), u.P([4, 1 + c]), 's2 thin dash')
      + path(ks.map((z) => u.P([z, w(10 ** -z, -c / (2 * 10 ** -z))])), 's2') + path(ks.map((z) => u.P([z, axis(10 ** -z)])), 's3') + dot(u.P([k, val]), 'p2', 5) + square(u.P([k, axis(x1)]), 'p3', 4.2)
      + text([344, u.Y(1 + c) + (near(c, 1) ? -2 : c > 0.8 && c < 1 ? 8 : c > 1 && c < 1.3 ? -1 : 4)], near(c, 1) ? '' : '1+c') + math([44, 284], 'w') + math([344, u.Y(0.6) + 3], 'x_1') + [1, 2, 3, 4].map((z) => text([u.X(z) - (z === 4 ? 8 : 0), u.Y(0.6) + 16], ['0.1', '0.01', '0.001', '0.0001'][z - 1])).join('');
    const d = -q / Math.LN10;
    return s + text([180, 440], `x₁ = ${x1 >= 0.01 ? num(x1) : num(x1, 5)}, ϱ = 10<tspan class="sub" dy="-5">−${d < 10 ? d.toFixed(2) : d.toFixed(0)}</tspan><tspan dy="5">:</tspan> w = ${num(val)}, Ω의 ${val < 2 ? '안' : '밖'}`)
      + text([180, 461], `끝으로 가면 곡선(주황) ${num(1 + c, 1)}, 반대쪽 축(초록 네모) 1`);
  },
};
// 공 안만 보이게 자른다(clip 은 네모만 자르므로 여기에 따로 둔다).
let id = 0; function ring(v, inner) { const i = `spine-${++id}`; return `<clipPath id="${i}"><circle cx="${v.X(0)}" cy="${v.Y(0)}" r="${v.k / 2}"/></clipPath><g clip-path="url(#${i})">${inner}</g>`; }
