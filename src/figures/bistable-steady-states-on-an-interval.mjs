// f(s) = s(1 − s)(s − a). 위: 높이 m 인 정상해가 놓이는 길이 Λ(m) 과 수평선 L. 아래: 길이 L 인 구간의 양의 정상해. 해는 가운데(높이 m, 기울기 0)에서 룽게–쿠타로 쏜다.
import { view, line, path, rect, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const f = (s, a) => s * (1 - s) * (s - a); const F = (s, a) => (-a * s * s) / 2 + ((1 + a) * s ** 3) / 3 - s ** 4 / 4;
const m0 = (a) => (2 * (1 + a) - Math.sqrt(2 * (1 - 2 * a) * (2 - a))) / 3;
// 가운데에서 0 이 될 때까지. 걸린 거리의 두 배가 Λ(m) 이다.
const shoot = (m, a, keep) => { let u = m; let p = 0; const h = 0.05; const out = [[0, m]]; for (let i = 0; i < 300; i++) { const k1 = -f(u, a); const u2 = u + (h / 2) * p; const p2 = p + (h / 2) * k1; const k2 = -f(u2, a); const u3 = u + (h / 2) * p2; const p3 = p + (h / 2) * k2; const k3 = -f(u3, a); const u4 = u + h * p3; const p4 = p + h * k3; const v = u + (h / 6) * (p + 2 * p2 + 2 * p3 + p4); p += (h / 6) * (k1 + 2 * k2 + 2 * k3 - f(u4, a)); if (v <= 0) { const x = (i + u / (u - v)) * h; if (keep) { out.push([x, 0]); return out; } return 2 * x; } u = v; if (keep) out.push([(i + 1) * h, u]); } return keep ? out : 30; };
const lam = (m, a) => shoot(m, a); const memo = new Map();
const data = (a) => { if (memo.has(a)) return memo.get(a); const b = m0(a); const w = 1 - b; const ms = []; for (let e = -16; e < -2.5; e += 0.5) ms.push(b + w * Math.exp(e)); for (let i = 2; i <= 22; i++) ms.push(b + (w * i) / 24); for (let e = -2.5; e > -12; e -= 0.5) ms.push(1 - w * Math.exp(e)); const pts = ms.map((m) => [m, lam(m, a)]); let lo = b + w * 0.05; let hi = 1 - w * 0.05; for (let i = 0; i < 30; i++) { const p = lo + (hi - lo) / 3; const q = hi - (hi - lo) / 3; if (lam(p, a) < lam(q, a)) hi = q; else lo = p; } const mm = (lo + hi) / 2; const d = { b, pts, mm, L: lam(mm, a) }; memo.set(a, d); return d; };
const root = (L, a, lo, hi) => { const s = lam(lo, a) > L; for (let i = 0; i < 45; i++) { const c = (lo + hi) / 2; if (lam(c, a) > L === s) lo = c; else hi = c; } return (lo + hi) / 2; };
const roots = (L, a) => { const d = data(a); return L < d.L ? [] : [root(L, a, d.b + 1e-13, d.mm), root(L, a, d.mm, 1 - 1e-13)]; };
export default {
  height: 448,
  controls: [{ name: 'L', label: '구간의 길이 L', min: 5, max: 20, step: 0.5, value: 10 }, { name: 'a', label: '문턱 a', min: 0.1, max: 0.6, step: 0.05, value: 0.2 }],
  check() {
    // 길이 함수의 적분 식 Λ(m) = 2√(2m) ∫₀¹ R(m, y)^(−1/2) dy (R = (F(m) − F(m − my²))/(my²)) 과 쏘기를 견준다
    const quad = (m, a) => { const g = (y) => 1 / Math.sqrt(y < 1e-4 ? f(m, a) : (F(m, a) - F(m * (1 - y * y), a)) / (m * y * y)); let s = 0; const N = 800; for (let i = 0; i <= N; i++) s += (i === 0 || i === N ? 1 : i % 2 ? 4 : 2) * g(i / N); return (2 * Math.sqrt(2 * m) * s) / (3 * N); };
    for (const [a, m] of [[0.2, 0.35], [0.2, 0.6875], [0.2, 0.9159], [0.1, 0.5], [0.4, 0.8], [0.45, 0.93]]) claim(near(quad(m, a), lam(m, a), 2e-3), `길이 함수 (a = ${a}, m = ${m}): ${quad(m, a)} ${lam(m, a)}`);
    for (const [a, b, l] of [[0.2, 0.3101, 8.26], [0.25, 0.3924, 8.936], [0.4, 0.6667, 12.282]]) { claim(near(m0(a), b, 1e-4) && near(F(b, a), 0, 1e-4) && near(data(a).L, l, 2e-3), `m₀ 과 L* (a = ${a})`); claim(data(a).L > (2 * Math.PI) / (1 - a), 'L* 의 하한'); }
    claim(near(data(0.45).L, 14.656, 2e-3) && near(data(0.2).mm, 0.6875, 2e-3), 'L* 를 주는 높이'); const r = roots(10, 0.2); claim(near(r[0], 0.445, 1e-3) && near(r[1], 0.9159, 1e-3), 'L = 10 의 두 높이');
    for (const a of [0.5, 0.6]) for (let m = 0.01; m < 1; m += 0.01) claim(F(m, a) < 0, 'a ≥ ½ 이면 F < 0');
  },
  draw({ L, a }) {
    const v = view({ x: [0, 1], y: [0, 20], left: 30, width: 316, top: 32, ky: 7 }); const w = view({ x: [0, 20], y: [0, 1], left: 30, width: 316, top: 240, ky: 112 }); const P = v.P; const Q = w.P; const o = { 'text-anchor': 'start' }; const ok = a < 0.5 - 1e-9; const num = (x, d = 3) => x.toFixed(d);
    let s = line(P([0, 0]), P([1, 0]), 'sm') + line(P([0, 0]), P([0, 20]), 'sm') + line(P([0, L]), P([1, L]), 's2 thin'); let low = '';
    let msg = ['a ≥ ½: 허용되는 높이가 없다', '어떤 길이 L에서도 양의 정상해가 없다']; const end = { 'text-anchor': 'end' };
    if (ok) {
      const d = data(a); const r = roots(L, a); const c = d.pts.filter(([, y]) => y < 29.9).map(P); s += line(P([d.b, 0]), P([d.b, 20]), 's0 thin dash') + line(P([1, 0]), P([1, 20]), 's0 thin dash') + clip(30, 32, 318, 140, path(c, 's1 thick'));
      s += math([v.X(d.b), v.Y(0) + 17], 'm_0') + line(P([0, d.L]), P([d.mm, d.L]), 's0 thin dash') + math([v.X(0) + 14, v.Y(d.L) + (L < d.L ? -6 : 15)], 'L*');
      if (r.length) { const [x, y] = r; const mir = (m) => { const h = shoot(m, a, true); const q = h[h.length - 1][0]; return [...h.slice().reverse().map(([z, t]) => Q([q - z, t])), ...h.map(([z, t]) => Q([q + z, t]))]; }; low = path(mir(y), 's3 thick') + path(mir(x), 's2 thick dash'); s += dot(P([x, L]), 'p2', 5) + dot(P([y, L]), 'p3', 5); msg = [`L > L* ≈ ${num(d.L, 2)}: 그래프와 두 번 만난다`, `두 정상해의 높이 m₋ ≈ ${num(x)},  m₊ ≈ ${y > 0.9995 ? '0.999…' : num(y)}`]; } else msg = [`L < L* ≈ ${num(d.L, 2)}: 그래프와 만나지 않는다`, '양의 정상해가 없고, 음이 아닌 처음 값의 해는 0으로 간다'];
    }
    s += math([v.X(0) + 14, v.Y(L) + (L > 18 || (ok && L < data(a).L) ? 15 : -5)], 'L'); for (const y of [0, 10, 20]) s += text([24, v.Y(y) + 4], String(y), end); s += text([v.X(0), v.Y(0) + 16], '0') + text([v.X(1), v.Y(0) + 16], '1') + math([v.X(0.93), v.Y(0) + 16], 'm');
    s += line(Q([0, 0]), Q([20, 0]), 'sm') + line(Q([0, a]), Q([L, a]), 'sm dash') + low + line(Q([0, 0]), Q([0, 1]), 's0 thin') + line(Q([L, 0]), Q([L, 1]), 's0 thin') + line(Q([0, 0]), Q([L, 0]), 's0'); for (const y of [0, 1]) s += text([24, w.Y(y) + 4], String(y), end); s += math([20, w.Y(a) + 4], 'a') + text([w.X(0), w.Y(0) + 16], '0') + math([w.X(L), w.Y(0) + 16], 'L') + (L < 18.5 ? math([w.X(20) - 2, w.Y(0) + 16], 'x') : '');
    return s + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '길이 함수 Λ(m)', o) + line([150, 14], [170, 14], 's2 thin') + text([175, 18], '구간의 길이 L', o) + line([14, 218], [34, 218], 's3 thick') + text([39, 222], '높은 정상해', o) + line([130, 218], [150, 218], 's2 thick dash') + text([155, 222], '낮은 정상해', o) + text([180, 400], msg[0]) + text([180, 424], msg[1]);
  },
};
