// −u″ − k²u = f, f(x) = 1 + b(2x − 1). 위: 양 끝이 0 인 해. 아래: 파수에 대한 ‖u‖ (로그 눈금)와 (5)의 상계 ‖f‖/d, 양 끝에서 내보내는 (3)의 해의 크기.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const PI = Math.PI;
// s = x − ½. f 의 짝 부분 1 과 홀 부분 2s 를 따로 푼다
const sol = (x, k, b) => { const s = x - 0.5; return (Math.cos(k * s) / Math.cos(k / 2) - 1 + (b ? b * (Math.sin(k * s) / Math.sin(k / 2) - 2 * s) : 0)) / (k * k); };
const nrm = (k, b) => { const c = Math.cos(k / 2); const S = Math.sin(k / 2); const e = (0.5 + Math.sin(k) / (2 * k)) / (c * c) - (4 * S) / (k * c) + 1; const o = b ? (0.5 - Math.sin(k) / (2 * k)) / (S * S) - (8 / S) * (S / (k * k) - c / (2 * k)) + 1 / 3 : 0; return Math.sqrt(Math.max(0, e + b * b * o)) / (k * k); };
// 내보내는 해: u = e^{ik/2}cos(ks)/k² − 1/k² + b(−2s/k² + e^{ik/2}(2/k³ − i/k²) sin ks)
const rad = (x, k, b) => { const s = x - 0.5; const E = [Math.cos(k / 2), Math.sin(k / 2)]; const B = [(2 * E[0]) / k ** 3 + E[1] / k ** 2, (2 * E[1]) / k ** 3 - E[0] / k ** 2]; const c = Math.cos(k * s) / k ** 2; const q = Math.sin(k * s); return [E[0] * c - 1 / k ** 2 + b * (q * B[0] - (2 * s) / k ** 2), E[1] * c + b * q * B[1]]; };
const simp = (f, n = 40) => { let t = 0; for (let i = 0; i <= n; i++) t += f(i / n) * (i === 0 || i === n ? 1 : i % 2 ? 4 : 2); return t / (3 * n); };
const nrad = (k, b) => Math.sqrt(simp((x) => { const [p, q] = rad(x, k, b); return p * p + q * q; }));
const near0 = (k) => { const m = Math.max(1, Math.round(k / PI)); let r = m; for (const j of [m - 1, m + 1]) if (j > 0 && Math.abs(j * j * PI * PI - k * k) < Math.abs(r * r * PI * PI - k * k)) r = j; return r; };
const bound = (k, b) => Math.sqrt(1 + (b * b) / 3) / Math.abs((near0(k) * PI) ** 2 - k * k);
const num = (x) => (x >= 10 ? x.toFixed(1) : x >= 0.1 ? x.toFixed(3) : x.toFixed(4)).replace('-', '−');
export default {
  height: 440,
  controls: [{ name: 'k', label: '파수 k', min: 0.5, max: 14, step: 0.1, value: 2.8 }, { name: 'b', label: '힘의 기울기 b', min: 0, max: 1, step: 0.1, value: 0.5 }],
  check() {
    for (const k of [0.5, 2.8, 3.1, 6.3, 9.4, 10, 12.6, 14]) for (const b of [0, 0.5, 1]) {
      const f = (x) => 1 + b * (2 * x - 1); const S = (x) => Math.sin(k * x); // (1)(i)와 (3)의 그린 함수를 직접 적분한다
      for (const x of [0.2, 0.5, 0.9]) { const split = (F) => x * simp((t) => F(x * t), 200) + (1 - x) * simp((t) => F(x + (1 - x) * t), 200);
        const g = split((y) => (S(Math.min(x, y)) * S(1 - Math.max(x, y)) * f(y)) / (k * S(1))); claim(near(g / sol(x, k, b), 1, 1e-4) || near(g, sol(x, k, b), 1e-6), `그린 함수 (k = ${k}, b = ${b})`);
        const r = rad(x, k, b); claim(near(r[0], split((y) => (-Math.sin(k * Math.abs(x - y)) * f(y)) / (2 * k)), 1e-6) && near(r[1], split((y) => (Math.cos(k * Math.abs(x - y)) * f(y)) / (2 * k)), 1e-6), `내보내는 해 (k = ${k})`); }
      claim(near(nrm(k, b) / Math.sqrt(simp((x) => sol(x, k, b) ** 2, 400)), 1, 1e-5) && nrm(k, b) <= bound(k, b) * (1 + 1e-9), `크기와 상계 (k = ${k}, b = ${b})`); claim(near(nrad(k, b) / Math.sqrt(simp((x) => { const [p, q] = rad(x, k, b); return p * p + q * q; }, 400)), 1, 1e-3), '적분의 정밀도'); }
    claim(near(sol(0.5, 3.1, 0), 4.9, 5e-4) && near(sol(0.5, 10, 0), 0.02525, 5e-6) && near(bound(3.1, 0), 3.852, 1e-3), '예시의 값');
  },
  draw({ k, b }) {
    const xs = Array.from({ length: 161 }, (_, i) => i / 160); const us = xs.map((x) => sol(x, k, b)); const mx = Math.max(...us.map(Math.abs)); const p10 = 10 ** Math.floor(Math.log10(mx)); const M = [1, 2, 5, 10].map((t) => t * p10).find((t) => t >= mx); const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' };
    const v = view({ x: [0, 1], y: [-1, 1], left: 50, width: 290, top: 34, ky: 60 }); let s = line(v.P([0, 0]), v.P([1, 0]), 'sm') + line(v.P([0, -1]), v.P([0, 1]), 'sm') + line(v.P([1, -1]), v.P([1, 1]), 'sm') + path(xs.map((x, i) => v.P([x, us[i] / M])), 's1 thick') + dot(v.P([0, 0]), 'p1', 4) + dot(v.P([1, 0]), 'p1', 4);
    const lab = String(+M.toPrecision(1)); s += text([44, v.Y(1) + 6], lab, e) + text([44, v.Y(0) + 4], '0', e) + text([44, v.Y(-1) + 2], `−${lab}`, e) + text([v.X(0), v.Y(-1) + 15], '0') + text([v.X(1), v.Y(-1) + 15], '1') + math([v.X(0.5), v.Y(-1) + 15], 'x');
    const w = view({ x: [0, 14], y: [-3, 2], left: 50, width: 290, top: 222, ky: 26 }); const A = []; const B = []; const C = []; const ts = []; for (let t = 0.3; t <= 14.001; t += 0.02) ts.push(t); for (let m = 1; m <= 4; m++) for (const e of [1e-5, 1e-4, 1e-3, 4e-3]) ts.push(m * PI - e, m * PI + e); for (const t of ts.sort((x, y) => x - y)) { A.push(w.P([t, Math.max(-5, Math.min(5, Math.log10(nrm(t, b))))])); B.push(w.P([t, Math.min(5, Math.log10(bound(t, b)))])); } for (let t = 0.3; t <= 14.001; t += 0.1) C.push(w.P([t, Math.log10(nrad(t, b))]));
    for (let m = 1; m <= 4; m++) s += line(w.P([m * PI, -3]), w.P([m * PI, 2]), 'sm dash') + text([w.X(m * PI), w.Y(-3) + 16], `${m === 1 ? '' : m}π`);
    s += line(w.P([0, -3]), w.P([14, -3]), 'sm') + line(w.P([0, -3]), w.P([0, 2]), 'sm') + clip(50, 222, 292, 130, path(B, 's2 dash') + path(C, 's3') + path(A, 's1 thick')) + line(w.P([k, -3]), w.P([k, 2]), 's0 thin') + dot(w.P([k, Math.log10(nrm(k, b))]), 'p1', 5); [[-3, '0.001'], [-2, '0.01'], [-1, '0.1'], [0, '1'], [1, '10'], [2, '100']].forEach(([y, t]) => { s += text([44, w.Y(y) + 4], t, e); }); s += text([w.X(0), w.Y(-3) + 16], '0') + math([w.X(14) - 2, w.Y(-3) + 16], 'k');
    const m = near0(k); const silent = b === 0 && m % 2 === 0;
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], `양 끝이 0 인 해 u(x), f(x) = ${b ? `1 + ${b === 1 ? '' : b}(2x − 1)` : '1'}`, o) + line([14, 204], [34, 204], 's1 thick') + text([39, 208], '‖u‖', o) + line([78, 204], [98, 204], 's2 dash') + text([103, 208], '상계 ‖f‖/d', o) + line([184, 204], [204, 204], 's3') + text([209, 208], '양 끝에서 내보낼 때', o)
      + text([180, 400], `k = ${k.toFixed(1)}, 가장 가까운 공명 ${m === 1 ? '' : m}π ≈ ${(m * PI).toFixed(3)}`) + text([180, 424], `‖u‖ ≈ ${num(nrm(k, b))},  ‖f‖/d ≈ ${num(bound(k, b))}${silent ? '  (f가 이 공명을 키우지 않는다)' : ''}`);
  },
};
