// f(s) = s(1 − s)(s − a). 위: 왼쪽 칸이 1, 오른쪽 칸이 0 인 처음 값에서 격자 방정식의 시각 t 의 값(룽게–쿠타로 푼 수치)과 원래 방정식의 진행파. 아래: (h, a) 평면과 조건 h ≥ 2/a.
import { view, line, path, circle, dot, math, text, claim, near } from '../lib/fig.mjs';
const f = (s, a) => s * (1 - s) * (s - a); const X = 140; const X0 = 30; const speed = (a) => (1 - 2 * a) / Math.SQRT2;
const setup = (h, x0 = X0, xe = X) => { const j0 = Math.max(1, Math.round(x0 / h - 0.5)); return { j0, J: Math.max(j0 + 2, Math.ceil(xe / h)), mid: (j0 + 0.5) * h }; };
const march = (u, h, a, T) => { const q = 1 / (h * h); const n = u.length - 1; const g = (v) => v.map((x, j) => q * ((v[j - 1] ?? v[1]) - 2 * x + (v[j + 1] ?? v[n - 1])) + f(x, a)); const N = Math.ceil(T / Math.min(0.5, 0.35 * h * h)); const k = T / (N || 1); for (let i = 0; i < N; i++) { const b = g(u); const c = g(u.map((x, j) => x + (k / 2) * b[j])); u = u.map((x, j) => x + k * c[j]); } return u; };
const half = (u, h) => { let j = 0; while (j < u.length - 1 && u[j + 1] >= 0.5) j++; return j === u.length - 1 ? j * h : (j + (u[j] - 0.5) / (u[j] - u[j + 1])) * h; };
export default {
  height: 432,
  controls: [{ name: 'h', label: '격자의 간격 h', min: 1, max: 10, step: 0.5, value: 5 }, { name: 'a', label: '문턱 a', min: 0.2, max: 0.45, step: 0.05, value: 0.4 }, { name: 't', label: '시각 t', min: 0, max: 200, step: 10, value: 150 }],
  check() {
    // 본문의 표: j ≤ 20 에서 1, 시각 400
    for (const [h, d, e] of [[5, 0.161, 0.002], [4.5, 0.225, 0.002], [4.1, 0.365, 0.003], [3.5, 32.1, 0.3], [3, 43.5, 0.2], [2, 52.9, 0.2]]) { const u = march(Array.from({ length: 21 + Math.ceil(90 / h) }, (_, j) => (j <= 20 ? 1 : 0)), h, 0.4, 400); claim(near(half(u, h) - 20.5 * h, d, e), `옮겨 간 거리 (h = ${h}): ${half(u, h) - 20.5 * h}`); }
    for (const a of [0.2, 0.3, 0.4, 0.45]) for (const h of [4.5, 5, 7, 10]) { const { j0, J } = setup(h); const u = march(Array.from({ length: J + 1 }, (_, j) => (j <= j0 ? 1 : 0)), h, a, 200); let ok = false; for (let i = 1; i < 400; i++) if (1 / (h * h) <= ((a * a * i) / 400) * (1 - i / 400) + 1e-12) ok = true; claim(ok === h >= 2 / a - 1e-9, '조건을 만족하는 α 는 h ≥ 2/a 일 때만'); if (ok) claim(u.slice(j0 + 1).every((x) => x <= a / 2 + 1e-9) && u.slice(0, j0 + 1).every((x) => x >= (1 + a) / 2), `건너가지 못한다 (h = ${h}, a = ${a})`); }
    const c = speed(0.4); const p = (z) => 1 / (1 + Math.exp(z / Math.SQRT2)); for (const z of [-2, 0, 1.3]) { const e = 1e-3; claim(near((p(z + e) - 2 * p(z) + p(z - e)) / (e * e) + (c * (p(z + e) - p(z - e))) / (2 * e) + f(p(z), 0.4), 0, 1e-6), '진행파의 방정식'); }
  },
  draw({ h, a, t }) {
    const v = view({ x: [0, 130], y: [0, 1], left: 30, width: 316, top: 36, ky: 120 }); const w = view({ x: [1, 10.3], y: [0.18, 0.47], left: 30, width: 316, top: 232, ky: 410 }); const P = v.P; const Q = w.P; const o = { 'text-anchor': 'start' }; const end = { 'text-anchor': 'end' }; const { j0, J, mid } = setup(h); const u = march(Array.from({ length: J + 1 }, (_, j) => (j <= j0 ? 1 : 0)), h, a, t); const c = speed(a); const pin = h >= 2 / a - 1e-9; const go = half(u, h) - mid;
    const wave = []; for (let x = 0; x <= 130; x += 1) wave.push(P([x, 1 / (1 + Math.exp((x - mid - c * t) / Math.SQRT2))])); const nodes = u.map((y, j) => [j * h, y]).filter(([x]) => x <= 130); let s = line(P([0, 0]), P([130, 0]), 'sm') + line(P([0, 0]), P([0, 1]), 'sm') + line(P([mid, 0]), P([mid, 1.05]), 'sm dash') + line(P([0, a]), P([130, a]), 'sm hair') + path(wave, 's2 thick') + path(nodes.map(P), 's1 thin'); for (const p of nodes) s += dot(P(p), 'p1', h < 1.8 ? 2.4 : 3.6);
    for (const x of [0, 50, 100]) s += text([v.X(x), v.Y(0) + 16], String(x)); s += math([v.X(130) - 4, v.Y(0) + 16], 'x'); for (const y of [0, 1]) s += text([24, v.Y(y) + 4], String(y), end); s += math([20, v.Y(a) + 4], 'a');
    const cu = []; for (let y = 0.47; y > 2 / 10.3; y -= 0.005) cu.push(Q([2 / y, y])); cu.push(Q([10.3, 2 / 10.3])); s += path([...cu, Q([10.3, 0.47])], 'f3 none', true) + path(cu, 's3 thick') + line(Q([1, 0.18]), Q([10.3, 0.18]), 'sm') + line(Q([1, 0.18]), Q([1, 0.47]), 'sm') + dot(Q([h, a]), 'p1', 5);
    for (const x of [1, 2, 4, 6, 8, 10]) s += text([w.X(x), w.Y(0.18) + 16], String(x)); s += math([w.X(9), w.Y(0.18) + 16], 'h'); for (const y of [0.2, 0.3, 0.4]) s += text([26, w.Y(y) + 4], String(y), end); s += math([18, w.Y(0.35) + 4], 'a');
    const eq = Math.abs(h - 2 / a) < 1e-9;
    return s + dot([24, 14], 'p1', 3.6) + line([14, 14], [34, 14], 's1 thin') + text([39, 18], '격자 방정식의 값', o) + line([166, 14], [186, 14], 's2 thick') + text([191, 18], '원래 방정식의 진행파', o) + line([14, 212], [34, 212], 's3 thick') + text([39, 216], '조건의 경계 h = 2/a. 오른쪽에서는 건너가지 못한다', o)
      + text([180, 394], `h = ${h} ${eq ? '=' : pin ? '>' : '<'} 2/a${eq ? '' : Math.abs(2 / a - Math.round(2 / a)) < 1e-9 ? ` = ${Math.round(2 / a)}` : ` ≈ ${(2 / a).toFixed(2)}`}: ${pin ? '오른쪽 값은 늘 a/2 이하이다' : '(2)가 멈춘다고 말하지 않는다'}`) + text([180, 418], `값이 ½인 자리가 간 거리: 격자 ${go.toFixed(1)}, 진행파 ${(c * t).toFixed(1)}`);
  },
};
