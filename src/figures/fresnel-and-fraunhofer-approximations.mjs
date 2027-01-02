// 반지름 a = 1 인 둥근 구멍의 축 위. 위: 세기 |u|² 의 정확한 값, 프레넬, 프라운호퍼. 아래: |u − u_F| 와 (1)의 오른쪽. 가로축은 z/a 의 로그 눈금.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const ex = (k, z) => { const s = Math.hypot(z, 1); const q = z / s; return [Math.cos(k * z) - q * Math.cos(k * s), Math.sin(k * z) - q * Math.sin(k * s)]; }; // 레일리–조머펠트 회절 공식의 (3)
const fr = (k, z) => { const c = 1 - Math.cos(k / (2 * z)); const s = -Math.sin(k / (2 * z)); return [Math.cos(k * z) * c - Math.sin(k * z) * s, Math.sin(k * z) * c + Math.cos(k * z) * s]; };
const I = ([a, b]) => a * a + b * b; const err = (k, z) => { const a = ex(k, z); const b = fr(k, z); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const bd = (k, z) => (k / (2 * z)) * (1 / (k * z) + 1 / z ** 2 + k / (8 * z ** 3)); // N = π, P = 1
const num = (x) => (x >= 100 ? x.toFixed(0) : x >= 1 ? x.toFixed(2) : x >= 0.01 ? x.toFixed(3) : (() => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10⁻${String(-e).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`; })());
export default {
  height: 440,
  controls: [{ name: 'k', label: 'ka', min: 10, max: 200, step: 10, value: 60 }, { name: 'z', label: '구멍에서의 거리 z/a', min: 1, max: 100, step: 0.1, value: 4.8 }],
  check() {
    claim(near(err(200, 20), 0.0034, 5e-5) && near(bd(200, 20), 0.029, 5e-4) && near(err(200, 5), 0.19, 5e-3) && near(bd(200, 5), 4.8, 0.06), '예시의 값');
    for (const k of [10, 60, 200]) for (const z of [1, 3, 4.8, 20, 100]) { const M = 2000; const E = [0, 0]; const F = [0, 0]; for (let i = 0; i <= M; i++) { const r = i / M; const w = ((i === 0 || i === M ? 1 : i % 2 ? 4 : 2) * r) / (3 * M); const s = Math.hypot(z, r); const c = Math.cos(k * s); const S = Math.sin(k * s); const q = (w * z) / (s * s); E[0] += q * (c / s + k * S); E[1] += q * (S / s - k * c); const p = k * z + (k * r * r) / (2 * z); F[0] += (w * k * Math.sin(p)) / z; F[1] -= (w * k * Math.cos(p)) / z; } // 두 적분을 직접 계산한다
      const a = ex(k, z); const b = fr(k, z); claim(near(E[0], a[0], 1e-5) && near(E[1], a[1], 1e-5) && near(F[0], b[0], 1e-5) && near(F[1], b[1], 1e-5) && err(k, z) <= bd(k, z), `축 위의 적분 (ka = ${k}, z = ${z})`); }
    for (const k of [20, 60]) for (const m of [1, 2]) claim(I(fr(k, k / (4 * Math.PI * m))) < 1e-20 && I(ex(k, k / (4 * Math.PI * m))) > 1e-6, '프레넬 근사의 영점');
  },
  draw({ k, z }) {
    const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' }; const L = Math.log10; const v = view({ x: [0, 2], y: [0, 4.4], left: 46, width: 296, top: 32, ky: 34 }); const w = view({ x: [0, 2], y: [-6, 2], left: 46, width: 296, top: 236, ky: 16 }); const A = []; const B = []; const C = []; const D = []; const G = [];
    for (let i = 0; i <= 900; i++) { const x = ((i / 900) ** 1.5) * 2; const y = 10 ** x; A.push(v.P([x, I(ex(k, y))])); B.push(v.P([x, I(fr(k, y))])); } for (let i = 0; i <= 160; i++) { const x = i / 80; const y = 10 ** x; C.push(v.P([x, Math.min(6, (k / (2 * y)) ** 2)])); G.push(w.P([x, Math.min(5, L(bd(k, y)))])); } for (let i = 0; i <= 500; i++) { const x = i / 250; D.push(w.P([x, Math.max(-7, L(err(k, 10 ** x)))])); }
    const x = L(z); let s = ''; for (const [u, h0, h1] of [[v, 0, 4.4], [w, -6, 2]]) { s += line(u.P([0, h0]), u.P([2, h0]), 'sm') + line(u.P([0, h0]), u.P([0, h1]), 'sm'); for (const t of [1, 2, 5, 10, 20, 50, 100]) s += line(u.P([L(t), h0]), [u.X(L(t)), u.Y(h0) + 4], 'sm') + text([u.X(L(t)) - (t === 100 ? 6 : 0), u.Y(h0) + 17], String(t)); s += line(u.P([x, h0]), u.P([x, h1]), 's0 thin'); }
    s += clip(46, 32, 298, 150, path(C, 's3 glide') + path(A, 's1 thick') + path(B, 's2 dash')) + clip(46, 236, 298, 128, path(G, 's3') + path(D, 's1 thick')) + dot(v.P([x, I(ex(k, z))]), 'p1', 5) + dot(w.P([x, Math.max(-6, L(err(k, z)))]), 'p1', 5);
    for (const y of [0, 1, 2, 3, 4]) s += text([40, v.Y(y) + 4], String(y), e); [[-6, '10⁻⁶'], [-4, '10⁻⁴'], [-2, '0.01'], [0, '1'], [2, '100']].forEach(([y, t]) => { s += text([40, w.Y(y) + 4], t, e); });
    const P = k / (8 * z ** 3); const Q = k / (2 * z);
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '|u|²', o) + line([82, 14], [102, 14], 's2 dash') + text([107, 18], '프레넬', o) + line([164, 14], [184, 14], 's3 glide') + text([189, 18], '프라운호퍼 (4를 넘으면 생략)', o) + line([14, 220], [34, 220], 's1 thick') + math([39, 225], '|u − u_F|', o) + line([118, 220], [138, 220], 's3') + text([143, 224], '(1)의 오른쪽', o) + text([310, 224], '가로축 z/a')
      + text([180, 410], `|u|² ≈ ${num(I(ex(k, z)))}, 프레넬 ${num(I(fr(k, z)))}, 프라운호퍼 ${num(Q * Q)}`) + text([180, 433], `ka⁴/(8z³) ≈ ${num(P)},  ka²/(2z) ≈ ${num(Q)}`);
  },
};
