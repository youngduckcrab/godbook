// 경계 자료 g(ω) = (적도 아래 0, 위 1, 적도 둘레 |s| ≤ δ 에서 일차식), s = ω₃. 연속이므로 진술 (1)이 그대로 맞는다.
// g 의 l 차 성분은 c_l Leg_l(s), c_l = (2l + 1)/2 · ∫ g Leg_l ds. 부분적분을 두 번 하면 르장드르 다항식의 값만으로 적힌다.
import { view, line, path, circle, dot, rect, math, text, claim, near } from '../lib/fig.mjs';
const D = 0.1; const N = 260; const g = (s) => Math.min(1, Math.max(0, 0.5 + s / (2 * D)));
const leg = (s, L) => { const p = [1, s]; for (let l = 1; l < L; l++) p.push(((2 * l + 1) * s * p[l] - l * p[l - 1]) / (l + 1)); return p; };
/** Leg_l 의 원시함수 q_l = (Leg_{l+1} − Leg_{l−1})/(2l + 1), 그 원시함수 Q_l. ∫g Leg_l = −(1/2δ)∫_{−δ}^{δ} q_l */
function coefficients(d, L) { const p = leg(d, L + 3); const q = (l) => (p[l + 1] - p[l - 1]) / (2 * l + 1); const Q = (l) => (l < 2 ? null : (q(l + 1) - q(l - 1)) / (2 * l + 1)); const c = [0.5]; for (let l = 1; l <= L; l++) { if (l % 2 === 0) { c.push(0); continue; } const I = l === 1 ? -((d ** 3 / 3 - d) / (2 * d)) : -(2 * Q(l)) / (2 * d); c.push(((2 * l + 1) / 2) * I); } return c; }
const C = coefficients(D, N); const ANG = Array.from({ length: 121 }, (_, i) => i * 1.5); const P = ANG.map((a) => leg(Math.cos((a * Math.PI) / 180), N));
const sum = (r, L, i) => { let s = 0; let q = 1; for (let l = 0; l <= L; l++) { s += C[l] * q * P[i][l]; q *= r; } return s; };
const exact = (r, i) => r === 1 ? g(Math.cos((ANG[i] * Math.PI) / 180)) : sum(r, N, i);
const num = (x) => x < 5e-4 ? '0.001 미만' : x.toFixed(3);
export default {
  height: 420,
  controls: [{ name: 'L', label: '더한 차수 L', min: 0, max: 21, step: 1, value: 5 }, { name: 'r', label: '반지름 r', min: 0, max: 1, step: 0.05, value: 0.8 }],
  check() {
    for (const l of [0, 1, 2, 3, 4, 7, 12, 15, 21]) { const K = 20000; let I = 0; for (let i = 0; i < K; i++) { const s = -1 + (2 * (i + 0.5)) / K; I += (g(s) * leg(s, l + 1)[l] * 2) / K; } claim(near(((2 * l + 1) / 2) * I, C[l], 2e-5), `성분 ${l}`); }
    // 축 위의 값을 푸아송 적분으로 다시 구한다
    for (const r of [0.3, 0.5, 0.8]) { const K = 20000; let I = 0; for (let i = 0; i < K; i++) { const s = -1 + (2 * (i + 0.5)) / K; I += ((1 - r * r) / (1 - 2 * r * s + r * r) ** 1.5) * g(s) / K; } claim(near(I, sum(r, N, 0), 1e-5), `축 위의 값 r = ${r}`); }
    const thin = coefficients(1e-3, 61); claim(near(thin.reduce((s, c, l) => s + c * 0.5 ** l, 0), 0.82918, 1e-4) && near(thin[1], 3 / 4, 1e-5) && near(thin[3], -7 / 16, 1e-5) && near(thin[5], 11 / 32, 1e-4), '폭이 0 으로 가면 예시의 급수');
    claim(0.95 ** N / 0.05 < 4e-5, '해는 260차까지의 합으로 충분하다');
  },
  draw({ L, r }) {
    const v = view({ x: [0, 180], y: [-0.2, 1.2], left: 34, top: 20, width: 312, ky: 142 }); const ix = ANG.map((_, i) => i); const S = ix.map((i) => sum(r, L, i)); const E = ix.map((i) => exact(r, i)); const err = Math.max(...ix.map((i) => Math.abs(S[i] - E[i])));
    const o = { 'text-anchor': 'start' };
    const gs = [0, ...[-1, 1].map((e) => (Math.acos(-e * D) * 180) / Math.PI), 180];
    let s = line(v.P([0, 0]), v.P([180, 0]), 's0 thin') + line(v.P([0, -0.2]), v.P([0, 1.2]), 's0 thin') + line(v.P([90, -0.2]), v.P([90, 1.2]), 'sm') + (r < 1 ? path([[0, 1], [gs[1], 1], [gs[2], 0], [180, 0]].map(v.P), 's0 thin dash') : '')
      + path(ix.map((i) => v.P([ANG[i], E[i]])), 's2 strand') + path(ix.map((i) => v.P([ANG[i], S[i]])), 's1')
      + text([24, v.Y(0) + 4], '0') + text([24, v.Y(1) + 4], '1') + text([42, v.Y(-0.2) + 15], '북극') + text([v.X(90), v.Y(-0.2) + 15], '적도') + text([338, v.Y(-0.2) + 15], '남극')
      + line([206, 22], [226, 22], 's2 strand') + text([232, 26], r === 1 ? '경계값 g' : '해 u', o) + line([206, 42], [226, 42], 's1') + text([232, 46], `${L}차까지의 부분합`, o) + (r < 1 ? line([206, 62], [226, 62], 's0 thin dash') + text([232, 66], '경계값 g', o) : '');
    const w = view({ x: [-0.8, 22], y: [0, 0.8], left: 34, top: 264, width: 312, ky: 110 }); s += line(w.P([-0.8, 0]), w.P([22, 0]), 's0 thin');
    for (let l = 0; l <= 21; l++) { const h = Math.abs(C[l]) * r ** l; if (h > 0) { const y = w.Y(h); s += rect(w.X(l) - 4.5, y, 9, w.Y(0) - y, l <= L ? 'p1 none' : 'sm'); } }
    for (const l of [0, 5, 10, 15, 20]) s += text([w.X(l), w.Y(0) + 16], String(l)); s += math([w.X(21.8), w.Y(0) + 16], 'l') + text([352, 272], '성분의 크기 (북극에서의 절댓값)', { 'text-anchor': 'end' });
    return s + text([180, 390], `r = ${r.toFixed(2)}인 구면에서 부분합과 ${r === 1 ? 'g' : '해'}의 가장 큰 차: ${num(err)}`) + text([180, 411], r === 0 ? '중심에는 g의 평균 1/2만 남는다' : r === 1 ? '경계에서는 r의 거듭제곱이 항을 줄여 주지 않는다' : '안으로 갈수록 높은 차수의 항이 먼저 작아진다');
  },
};
