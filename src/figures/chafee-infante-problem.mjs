// 위: λ 마다 정상해의 부호 붙은 높이 ±m_j. 가지는 λ = (jΛ₁(m)/π)² 으로 그리고, Λ₁ 은 완전 타원적분으로 쓴다. 아래: 고른 j 의 U_j 와 −U_j.
import { view, line, path, circle, dot, math, text, claim, near } from '../lib/fig.mjs';
// s − s³ 의 해 m sn(√(1 − m²/2) x, k), k² = m²/(2 − m²) 에서 Λ₁(m) = 2K(k)/√(1 − m²/2). q = 1 − m 을 따로 받아 1 가까이의 자릿수를 지킨다.
const L1 = (m, q = 1 - m) => { let a = 1; let b = Math.sqrt((2 * q * (1 + m)) / (2 - m * m)); for (let i = 0; i < 12; i++) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return Math.PI / (a * Math.sqrt(1 - (m * m) / 2)); };
const height = (l, j) => { let lo = 0; let hi = 40; for (let i = 0; i < 60; i++) { const s = (lo + hi) / 2; if (j * L1(Math.tanh(s), 2 / (Math.exp(2 * s) + 1)) < Math.PI * Math.sqrt(l)) lo = s; else hi = s; } return Math.tanh(lo); };
const profile = (l, m, n = 200) => { let u = 0; let p = Math.sqrt(2 * l * ((m * m) / 2 - m ** 4 / 4)); const h = Math.PI / n; const g = (x) => -l * (x - x ** 3); const out = [[0, 0]]; for (let i = 1; i <= n; i++) { const a = g(u); const u2 = u + (h / 2) * p; const p2 = p + (h / 2) * a; const b = g(u2); const u3 = u + (h / 2) * p2; const p3 = p + (h / 2) * b; const c = g(u3); const u4 = u + h * p3; const p4 = p + h * c; u += (h / 6) * (p + 2 * p2 + 2 * p3 + p4); p += (h / 6) * (a + 2 * b + 2 * c + g(u4)); out.push([i * h, u]); } return out; };
const count = (l) => { let N = 0; while ((N + 1) ** 2 < l) N++; return N; };
export default {
  height: 438,
  controls: [{ name: 'l', label: '반응의 세기 λ', min: 0.5, max: 20, step: 0.5, value: 5 }, { name: 'j', label: '볼 정상해의 마디 수 j', min: 1, max: 4, step: 1, value: 2 }],
  check() {
    // 길이 함수의 적분 식으로 Λ₁ 을, 쏘기로 정상해의 수를 따로 센다
    const quad = (m) => { let s = 0; const N = 400; for (let i = 0; i < N; i++) { const y = (i + 0.5) / N; const b = m * (1 - y * y); const R = ((m * m - b * b) / 2 - (m ** 4 - b ** 4) / 4) / (m * y * y); s += 1 / Math.sqrt(R) / N; } return 2 * Math.sqrt(2 * m) * s; };
    for (const m of [0.05, 0.3, 0.5138, 0.8, 0.9717]) claim(near(quad(m), L1(m), 2e-3), `Λ₁(${m})`);
    claim(near(height(5, 1), 0.9717, 1e-4) && near(height(5, 2), 0.5138, 1e-4) && near(height(1.01, 1), 0.11487, 1e-5) && near(height(1.1, 1), 0.3474, 1e-4), '예시의 높이');
    for (const l of [0.5, 1, 3, 4, 5, 9, 9.5, 16, 17]) { // 왼쪽 끝의 기울기 비율 s ∈ (0, 1) 을 훑으며 u(π) 의 부호가 바뀌는 수를 센다
      let n = 0; let prev = null; for (let i = 1; i <= 120; i++) { const m = Math.tanh(i * 0.04 + (i > 60 ? (i - 60) * 0.05 : 0)); const e = profile(l, m, 120)[120][1]; if (prev !== null && e * prev < 0) n++; prev = e; } claim(n === count(l), `정상해의 수 (λ = ${l}): ${n}`); }
    for (const [l, j] of [[5, 2], [20, 3], [12, 3], [20, 4]]) { const u = profile(l, height(l, j), 240); for (let i = 1; i < j; i++) claim(near(u[(240 * i) / j][1], 0, 2e-4), '영점 πi/j'); claim(near(Math.max(...u.map((x) => x[1])), height(l, j), 2e-3), '높이'); }
    claim(near(height(1.0001, 1) / Math.sqrt(4e-4 / 3), 1, 1e-3) && near(height(4.0001, 2) / Math.sqrt(1e-4 / 3), 1, 1e-3), '갈라진 직후의 높이');
  },
  draw({ l, j }) {
    const v = view({ x: [0, 20], y: [-1.05, 1.05], left: 30, width: 316, top: 32, ky: 76 }); const w = view({ x: [0, Math.PI], y: [-1.05, 1.05], left: 30, width: 316, top: 240, ky: 56 }); const P = v.P; const Q = w.P; const o = { 'text-anchor': 'start' }; const N = count(l); const end = { 'text-anchor': 'end' };
    let s = line(P([0, -1.05]), P([0, 1.05]), 'sm') + line(P([0, 0]), P([1, 0]), 's1 thick') + line(P([1, 0]), P([20, 0]), 's2 dash') + line(P([l, -1.05]), P([l, 1.05]), 's0 thin');
    for (let i = 1; i <= 4; i++) { const c = []; let last = null; for (let t = 0; t < 12; t += 0.06) { const m = Math.tanh(t); const x = ((i * L1(m, 2 / (Math.exp(2 * t) + 1))) / Math.PI) ** 2; if (x > 20) { if (last) { const r = (20 - last[0]) / (x - last[0]); c.push([20, last[1] + r * (m - last[1])]); } break; } last = [x, m]; c.push(last); } for (const g of [1, -1]) s += path(c.map(([x, m]) => P([x, g * m])), i === 1 ? 's1 thick' : 's2 dash'); s += text([v.X(i * i) + (i === 1 ? -2 : 0), v.Y(-1.05) + 15], String(i * i)); }
    for (let i = 1; i <= N; i++) { const m = height(l, i); for (const g of [1, -1]) s += (i === j ? circle(P([l, g * m]), 8, 's0') : '') + dot(P([l, g * m]), i === 1 ? 'p1' : 'p2', 4.5); } s += dot(P([l, 0]), l <= 1 ? 'p1' : 'p2', 4.5);
    for (const y of [-1, 0, 1]) s += text([24, v.Y(y) + 4], String(y).replace('-', '−'), end) + text([24, w.Y(y) + 4], String(y).replace('-', '−'), end); s += math([v.X(20) - 6, v.Y(-1.05) + 15], 'λ') + text([v.X(0) - 2, v.Y(-1.05) + 15], '0');
    s += line(Q([0, 0]), Q([Math.PI, 0]), 'sm') + line(Q([0, -1.05]), Q([0, 1.05]), 'sm') + line(Q([Math.PI, -1.05]), Q([Math.PI, 1.05]), 'sm') + text([w.X(0) + 7, w.Y(-1.05) + 15], '0') + text([w.X(Math.PI), w.Y(-1.05) + 15], 'π') + math([w.X(1.57), w.Y(-1.05) + 15], 'x');
    let msg = `j² = ${j * j} ≥ λ: 마디가 ${j}개인 정상해는 없다`;
    if (j <= N) { const m = height(l, j); const u = profile(l, m); const c = j === 1 ? 's1' : 's2'; s += path(u.map(Q), `${c} thick`) + path(u.map(([x, y]) => Q([x, -y])), `${c} thin`); msg = `±U${'₁₂₃₄'[j - 1]}: 높이 m${'₁₂₃₄'[j - 1]} ≈ ${m > 0.9995 ? '0.999…' : m.toFixed(3)}, ${j === 1 ? '안정하다' : '불안정하다'}`; }
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '안정한 정상해', o) + line([140, 14], [160, 14], 's2 dash') + text([165, 18], '불안정한 정상해', o) + line([14, 224], [34, 224], `${j === 1 ? 's1' : 's2'} thick`) + math([48, 228], 'U_j', { 'text-anchor': 'middle' }) + line([76, 224], [96, 224], `${j === 1 ? 's1' : 's2'} thin`) + math([114, 228], '−U_j')
      + text([180, 400], N ? `${N * N} < λ ≤ ${(N + 1) ** 2}: 정상해는 2·${N} + 1 = ${2 * N + 1}개` : 'λ ≤ 1: 정상해는 0 하나') + text([180, 424], msg);
  },
};
