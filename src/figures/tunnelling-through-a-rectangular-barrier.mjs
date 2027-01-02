// 높이 V₀ = 2, 폭 a 인 장벽. 위: 왼쪽에서 진폭 1 로 들어온 파동의 |ψ|². 아래: 투과 계수 T 와 에너지 E. T 는 진술의 식이고 ψ 는 장벽 안의 해 C, S 로 적는다.
import { view, line, path, rect, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const V = 2; const eq = (E, v) => Math.abs(E - v) < 1e-9;
const S = (x, E, v) => { if (eq(E, v)) return x; const k = Math.sqrt(2 * Math.abs(v - E)); return E < v ? Math.sinh(k * x) / k : Math.sin(k * x) / k; };
const C = (x, E, v) => { if (eq(E, v)) return 1; const k = Math.sqrt(2 * Math.abs(v - E)); return E < v ? Math.cosh(k * x) : Math.cos(k * x); };
// 진술의 세 식
const T = (E, a, v = V) => { if (eq(E, v)) return 1 / (1 + (v * a * a) / 2); const k = Math.sqrt(2 * Math.abs(v - E)); return E < v ? 1 / (1 + (v * Math.sinh(k * a)) ** 2 / (4 * E * (v - E))) : 1 / (1 + (v * Math.sin(k * a)) ** 2 / (4 * E * (E - v))); };
// 오른쪽 끝에서 ψ(a) = 1, ψ′(a) = ik 로 놓고 왼쪽으로 푼 해. 들어오는 진폭 A 의 크기의 제곱으로 나누어 |ψ|² 을 얻는다.
const psi2 = (E, a) => { const k = Math.sqrt(2 * E); const at = (x) => { const y = a - x; return [C(y, E, V), -k * S(y, E, V)]; }; const [c, s] = at(0); // ψ(0) = c + is
  const d = 2 * (V - E) * S(a, E, V); const c1 = C(a, E, V); // ψ′(0) = −d + ik c1
  const A = [(c + c1) / 2, (s + d / k) / 2]; const B = [(c - c1) / 2, (s - d / k) / 2]; const n = A[0] ** 2 + A[1] ** 2;
  return { inv: 1 / n, f: (x) => { if (x >= a) return 1 / n; if (x > 0) { const [u, w] = at(x); return (u * u + w * w) / n; } const co = Math.cos(k * x); const si = Math.sin(k * x); return ((A[0] * co - A[1] * si + B[0] * co + B[1] * si) ** 2 + (A[1] * co + A[0] * si + B[1] * co - B[0] * si) ** 2) / n; } }; };
const num = (T) => (T < 1e-3 ? T.toFixed(5) : T > 0.9995 && T < 1 ? '0.999…' : T.toFixed(3));
export default {
  height: 424,
  controls: [{ name: 'E', label: '에너지 E', min: 0.1, max: 8, step: 0.1, value: 1.4 }, { name: 'a', label: '장벽의 폭 a', min: 0.2, max: 3, step: 0.1, value: 1.3 }],
  check() {
    // 룽게–쿠타로 방정식을 직접 적분해 투과 계수와 |ψ|² 을 얻는다
    const shoot = (E, a, v) => { const k = Math.sqrt(2 * E); let y = [1, 0, 0, k]; const N = 600; const h = -a / N; const F = (y) => [y[2], y[3], 2 * (v - E) * y[0], 2 * (v - E) * y[1]]; const ad = (y, z, c) => y.map((x, i) => x + c * z[i]); const mid = []; for (let i = 0; i < N; i++) { if (i === N / 2) mid.push(y[0] ** 2 + y[1] ** 2); const a1 = F(y); const a2 = F(ad(y, a1, h / 2)); const a3 = F(ad(y, a2, h / 2)); const a4 = F(ad(y, a3, h)); y = y.map((x, j) => x + (h / 6) * (a1[j] + 2 * a2[j] + 2 * a3[j] + a4[j])); } const A = [(y[0] + y[3] / k) / 2, (y[1] - y[2] / k) / 2]; const n = A[0] ** 2 + A[1] ** 2; return [1 / n, mid[0] / n, (y[0] ** 2 + y[1] ** 2) / n]; };
    for (const E of [0.1, 0.7, 1.4, 2, 2.3, 3.1, 5, 8]) for (const a of [0.2, 1.3, 2, 3]) { const r = shoot(E, a, V); const w = psi2(E, a); claim(near(r[0], T(E, a), 1e-7) && near(w.inv, T(E, a), 1e-9), `투과 계수 (E = ${E}, a = ${a})`); claim(near(r[1], w.f(a / 2), 1e-6) && near(r[2], w.f(-1e-12), 1e-6), `장벽 안의 |ψ|² (E = ${E}, a = ${a})`); }
    claim(near(shoot(1, 2, 5)[0], 3.12432e-5, 5e-10) && near(shoot(3.1, 1.3, 2)[0], 0.795, 5e-4) && near(shoot(10, Math.PI, 8)[0], 1, 1e-7) && near(shoot(10, Math.PI, 6.875)[0], 0.726, 5e-4), '예시의 값');
  },
  draw({ E, a }) {
    const v = view({ x: [-6, 6], y: [0, 4], left: 30, width: 316, top: 32, ky: 34 }); const w = view({ x: [0, 8], y: [0, 1], left: 30, width: 316, top: 236, ky: 104 }); const P = v.P; const Q = w.P; const { f } = psi2(E, a); const Tn = T(E, a); const o = { 'text-anchor': 'start' };
    const pts = []; for (let x = -6; x <= 6.0001; x += 0.04) pts.push(P([x, f(x)])); let s = rect(v.X(0), v.Y(4), v.k * a, v.height, 'f2 none') + line(P([0, 0]), P([0, 4]), 's2 thin') + line(P([a, 0]), P([a, 4]), 's2 thin') + line(P([-6, 0]), P([6, 0]), 'sm') + line(P([-6, 1]), P([6, 1]), 'sm dash') + path(pts, 's1 thick');
    for (const y of [0, 1, 2, 3, 4]) s += text([v.X(-6) - 7, v.Y(y) + 4], String(y), { 'text-anchor': 'end' });
    s += text([v.X(0) - 2, v.Y(0) + 16], '0') + math([v.X(a) + 3, v.Y(0) + 16], 'a') + math([v.X(6) - 2, v.Y(0) + 16], 'x');
    const t = []; for (let i = 1; i <= 400; i++) t.push(Q([i / 50, T(i / 50, a)])); s += line(Q([0, 0]), Q([8, 0]), 'sm') + line(Q([0, 0]), Q([0, 1]), 'sm') + line(Q([0, 1]), Q([8, 1]), 'sm dash') + line(Q([V, 0]), Q([V, 1]), 's2 dash') + line(Q([E, 0]), Q([E, Tn]), 's0 thin') + clip(30, 230, 318, 112, path([Q([0, 0]), ...t], 's3 thick')) + dot(Q([E, Tn]), 'p1', 5);
    for (let e = 0; e <= 8; e += 2) s += text([w.X(e), w.Y(0) + 16], e === 2 ? 'V₀ = 2' : String(e)); s += text([w.X(0) - 7, w.Y(1) + 4], '1', { 'text-anchor': 'end' }) + math([w.X(7), w.Y(0) + 16], 'E');
    const res = Math.sqrt(2 * Math.max(0, E - V)) * a; const word = eq(E, V) ? 'E = V₀: 장벽의 높이와 같은 에너지' : E < V ? 'E < V₀: 터널링' : 'E > V₀: 높이를 넘는 에너지';
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '|ψ(x)|²', o) + rect(104, 8, 16, 11, 'f2 s2') + text([126, 18], '장벽 V = V₀', o) + line([214, 14], [234, 14], 'sm dash') + text([239, 18], '들어오는 파동만', o) + line([38, 220], [58, 220], 's3 thick') + text([63, 224], '투과 계수 T', o)
      + text([180, 386], word) + text([180, 410], `T = ${num(Tn)},  R = ${Tn < 1e-3 ? (1 - Tn).toFixed(5) : Tn > 0.9995 ? '0.000…' : (1 - Number(num(Tn))).toFixed(3)}${E > V && Tn < 0.9995 ? `,  qa = ${(res / Math.PI).toFixed(2)}π` : ''}`);
  },
};
