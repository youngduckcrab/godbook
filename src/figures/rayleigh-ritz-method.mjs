// H = −½d²/dx² + ½x² + x⁴. 시험함수 e^{−bx²}, x²e^{−bx²}, x⁴e^{−bx²} 가운데 앞의 m 개. 위: 첫째 준위의 어림 λ₁ 을 b 의 함수로. 아래: 어림한 함수와 수치로 구한 첫째 고유함수.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
// ∫x^{2j}e^{−2bx²} 를 ∫e^{−2bx²} 로 나눈 값 (2j−1)!!/(4b)^j
const mom = (j, b) => { let r = 1; for (let i = 1; i <= j; i++) r *= (2 * i - 1) / (4 * b); return r; };
const mats = (m, b) => { const K = []; const M = []; for (let i = 0; i < m; i++) { K.push([]); M.push([]); for (let j = 0; j < m; j++) { const s = i + j; const g = (s > 0 && i * j > 0 ? 4 * i * j * mom(s - 1, b) : 0) - 4 * b * s * mom(s, b) + 4 * b * b * mom(s + 1, b); K[i].push(g / 2 + mom(s + 1, b) / 2 + mom(s + 2, b)); M[i].push(mom(s, b)); } } return [K, M]; };
// K c = λ M c 의 가장 작은 λ 와 c: 촐레스키로 바꾸어 야코비 회전
const ritz = (m, b) => { const [K, M] = mats(m, b); const sc = M.map((r, i) => 1 / Math.sqrt(r[i])); const L = M.map(() => new Array(m).fill(0)); for (let i = 0; i < m; i++) for (let j = 0; j <= i; j++) { let s = M[i][j] * sc[i] * sc[j]; for (let k = 0; k < j; k++) s -= L[i][k] * L[j][k]; L[i][j] = i === j ? Math.sqrt(s) : s / L[j][j]; }
  const fwd = (v) => { const r = []; for (let i = 0; i < m; i++) { let s = v[i]; for (let k = 0; k < i; k++) s -= L[i][k] * r[k]; r.push(s / L[i][i]); } return r; }; const tr = (A) => A[0].map((_, j) => A.map((r) => r[j]));
  const A = tr(K.map((r, i) => r.map((x, j) => x * sc[i] * sc[j])).map(fwd)).map(fwd); const V = A.map((_, i) => A.map((__, j) => (i === j ? 1 : 0)));
  for (let sw = 0; sw < 30; sw++) for (let p = 0; p < m; p++) for (let q = p + 1; q < m; q++) { if (Math.abs(A[p][q]) < 1e-15) continue; const th = Math.atan2(2 * A[p][q], A[q][q] - A[p][p]) / 2; const c = Math.cos(th); const s = Math.sin(th); for (let k = 0; k < m; k++) { const x = A[k][p]; const y = A[k][q]; A[k][p] = c * x - s * y; A[k][q] = s * x + c * y; } for (let k = 0; k < m; k++) { const x = A[p][k]; const y = A[q][k]; A[p][k] = c * x - s * y; A[q][k] = s * x + c * y; } for (let k = 0; k < m; k++) { const x = V[k][p]; const y = V[k][q]; V[k][p] = c * x - s * y; V[k][q] = s * x + c * y; } }
  let at = 0; for (let i = 1; i < m; i++) if (A[i][i] < A[at][at]) at = i; const y = V.map((r) => r[at]); const z = new Array(m).fill(0); for (let i = m - 1; i >= 0; i--) { let s = y[i]; for (let k = i + 1; k < m; k++) s -= L[k][i] * z[k]; z[i] = s / L[i][i]; } // Lᵀz = y
  const n = ((2 * b) / Math.PI) ** 0.25; const sg = z[0] < 0 ? -1 : 1; const c = z.map((x, i) => x * sc[i] * n * sg); return { E: A[at][at], f: (x) => { let p = 0; for (let i = m - 1; i >= 0; i--) p = p * x * x + c[i]; return p * Math.exp(-b * x * x); } }; };
const one = (b) => b / 2 + 1 / (8 * b) + 3 / (16 * b * b); const MU = 0.8037706512; const gcache = {};
const truth = () => (gcache.t ??= ritz(9, 1.6)); // 첫째 고유함수: 짝함수 아홉 개로 어림한 것 (check 에서 사격법과 견준다)
const miss = (f) => { const e = truth().f; let d = 0; let n = 0; for (let x = -5; x <= 5; x += 0.02) { d += f(x) * e(x) * 0.02; n += f(x) ** 2 * 0.02; } return Math.sqrt(Math.max(0, n - d * d)); };
export default {
  height: 436,
  controls: [{ name: 'b', label: '매개변수 b', min: 0.5, max: 2.5, step: 0.05, value: 0.6 }, { name: 'm', label: '시험함수의 수', min: 1, max: 3, step: 1, value: 1 }],
  check() {
    // 사격법: ψ(0) = 1, ψ′(0) = 0 에서 출발한 해가 멀리서 어느 쪽으로 달아나는지로 첫째 준위를 찾는다
    const shoot = (E, X = 4.2, out) => { let y = 1; let p = 0; const h = 0.004; const q = (x) => x * x + 2 * x ** 4 - 2 * E; for (let i = 0; i * h < X; i++) { const x = i * h; if (out) out.push([x, y]); const a1 = p; const b1 = q(x) * y; const a2 = p + (h / 2) * b1; const b2 = q(x + h / 2) * (y + (h / 2) * a1); const a3 = p + (h / 2) * b2; const b3 = q(x + h / 2) * (y + (h / 2) * a2); const a4 = p + h * b3; const b4 = q(x + h) * (y + h * a3); y += (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4); p += (h / 6) * (b1 + 2 * b2 + 2 * b3 + b4); } return y; };
    let a = 0.7; let c = 0.9; for (let i = 0; i < 40; i++) { const e = (a + c) / 2; if (shoot(e) > 0) a = e; else c = e; } claim(near(a, MU, 1e-7) && near(truth().E, MU, 1e-7), '첫째 준위'); const o = []; shoot(a, 2, o); const t = truth().f; claim(o.every(([x, y]) => near(y * t(0), t(x), 1e-4)), '첫째 고유함수');
    for (let i = 0; i <= 42; i++) { const b = 0.4 + i * 0.05; const r = [1, 2, 3].map((m) => ritz(m, b).E); claim(near(r[0], one(b), 1e-10) && r[1] <= r[0] + 1e-10 && r[2] <= r[1] + 1e-10 && r[2] >= MU && one(b) >= 0.8125 - 1e-12, `시험함수를 늘리면 내려간다 (b = ${b})`); }
    claim(near(one(1), 0.8125) && near(ritz(2, 1).E, 0.8125, 1e-10) && near(ritz(3, 1).E, 0.80461, 5e-6), 'b = 1 의 예시');
    for (const [m, b] of [[1, 0.6], [2, 1.7], [3, 0.5]]) { const f = ritz(m, b).f; let k = 0; let n = 0; for (let x = -7; x < 7; x += 0.005) { const d = (f(x + 1e-4) - f(x - 1e-4)) / 2e-4; k += (d * d / 2 + (x * x / 2 + x ** 4) * f(x) ** 2) * 0.005; n += f(x) ** 2 * 0.005; } claim(near(n, 1, 1e-6) && near(k, ritz(m, b).E, 1e-5), '그린 함수의 에너지'); const s = miss(f); claim(s * s <= (k - MU) / (2.73789 - MU), '진술 (3)의 (ii)'); }
  },
  draw({ b, m }) {
    const v = view({ x: [0.3, 2.6], y: [0.76, 1.36], left: 40, width: 300, top: 36, ky: 243 }); const w = view({ x: [-3, 3], y: [0, 0.95], left: 40, width: 300, top: 240, ky: 118 }); const P = v.P; const Q = w.P; const r = ritz(m, b); const o = { 'text-anchor': 'start' }; const sg = Math.round(b * 100) / 100;
    const curve = (k) => Array.from({ length: 93 }, (_, i) => 0.3 + i / 40).map((x) => P([x, k === 1 ? one(x) : ritz(k, x).E])); let s = line(P([0.3, 0.76]), P([2.6, 0.76]), 'sm') + line(P([0.3, 0.76]), P([0.3, 1.36]), 'sm') + line(P([0.3, MU]), P([2.6, MU]), 's3 dash');
    s += clip(40, 34, 300, 148, (m > 1 ? path(curve(1), 'sm') : '') + path(curve(m), 's1 thick') + line(P([b, 0.76]), P([b, r.E]), 's0 thin')) + dot(P([b, r.E]), 'p1', 5);
    for (const x of [0.5, 1, 1.5, 2, 2.5]) s += text([v.X(x), v.Y(0.76) + 16], String(x)); for (const y of [0.8, 1, 1.2]) s += text([34, v.Y(y) + 4], y.toFixed(1), { 'text-anchor': 'end' });
    const xs = Array.from({ length: 121 }, (_, i) => -3 + i / 20); const e = truth().f; s += line(Q([-3, 0]), Q([3, 0]), 'sm') + path(xs.map((x) => Q([x, r.f(x)])), 's1 thick') + path(xs.map((x) => Q([x, e(x)])), 's3 dash'); for (const x of [-2, 0, 2]) s += text([w.X(x), w.Y(0) + 16], String(x).replace('-', '−'));
    const err = r.E - MU; const fm = (x) => (x < 1e-3 ? x.toFixed(5) : x.toFixed(4));
    return s + math([352, v.Y(0.76) + 5], 'b') + math([352, w.Y(0) + 5], 'x') + line([14, 16], [34, 16], 's1 thick') + text([39, 20], '첫째 준위의 어림', o) + line([176, 16], [196, 16], 's3 dash') + text([201, 20], '참값 약 0.80377', o) + line([44, 232], [64, 232], 's1 thick') + text([69, 236], '어림한 함수', o) + line([176, 232], [196, 232], 's3 dash') + text([201, 236], '참된 함수', o)
      + text([180, 398], `${['exp(−bx²) 하나', 'x²exp(−bx²)까지 둘', 'x⁴exp(−bx²)까지 셋'][m - 1]}, b = ${sg}: 어림 ${r.E.toFixed(5)}`) + text([180, 422], `에너지의 오차 ${fm(err)},  함수의 오차 ${fm(miss(r.f))}`);
  },
};
