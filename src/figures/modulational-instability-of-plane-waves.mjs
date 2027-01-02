// σ = 1, γ = κA₀². 위: 무늬 cos(qx + δ) 의 성장률 λ = √(−Δ), Δ = (q²/2)(q²/2 + 2γ). 아래: α(0) = β(0) = 1 인 무늬의 α(t).
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const Del = (q, g) => ((q * q) / 2) * ((q * q) / 2 + 2 * g); const lam = (q, g) => Math.sqrt(Math.max(0, -Del(q, g)));
const alpha = (t, q, g) => { const d = Del(q, g); const a = (q * q) / 2; if (Math.abs(d) < 1e-9) return 1 + a * t; const w = Math.sqrt(Math.abs(d)); return d > 0 ? Math.cos(w * t) + (a / w) * Math.sin(w * t) : Math.cosh(w * t) + (a / w) * Math.sinh(w * t); };
const num = (x, d = 2) => x.toFixed(d).replace(/^-(0\.?0*)$/, '$1').replace('-', '−');
export default {
  height: 434,
  controls: [{ name: 'A', label: '진폭 A₀', min: 0.5, max: 1.5, step: 0.1, value: 1 }, { name: 'q', label: '무늬의 파수 q', min: 0.2, max: 3.6, step: 0.1, value: 1.4 }, { name: 'k', label: '계수 κ', min: -1, max: 1, step: 0.5, value: -1 }],
  check() {
    // 원래의 비선형 방정식을 작은 무늬(크기 10⁻⁵)에서 출발해 분할 단계 방법으로 풀고 w = u/U − 1 의 cos(qx) 성분을 잰다
    const M = 8; for (const [A, q, k] of [[1, 1.4, -1], [1, 2, -1], [1, 3, -1], [1.5, 0.6, -1], [0.8, 1, 0.5], [1, 1, 0], [1.2, 2.5, 1]]) { const g = k * A * A; const e = 1e-5; const h = 0.005; const c = Array.from({ length: M }, (_, j) => Math.cos((2 * Math.PI * j) / M)); let re = c.map((x) => A * (1 + e * x)); let im = c.map((x) => A * e * x);
      const pot = (r) => { for (let j = 0; j < M; j++) { const p = -k * (re[j] ** 2 + im[j] ** 2) * r; const C = Math.cos(p); const S = Math.sin(p); [re[j], im[j]] = [re[j] * C - im[j] * S, re[j] * S + im[j] * C]; } };
      const kin = () => { const a = new Array(M).fill(0); const b = new Array(M).fill(0); for (let m = -3; m <= 4; m++) { let x = 0; let y = 0; for (let j = 0; j < M; j++) { const C = c[(((m * j) % M) + M) % M]; const S = c[(((m * j - 2) % M) + M) % M]; x += re[j] * C + im[j] * S; y += im[j] * C - re[j] * S; } const p = (-m * m * q * q * h) / 2; const C = Math.cos(p); const S = Math.sin(p); const X = (x * C - y * S) / M; const Y = (x * S + y * C) / M; for (let j = 0; j < M; j++) { const C2 = c[(((m * j) % M) + M) % M]; const S2 = c[(((m * j - 2) % M) + M) % M]; a[j] += X * C2 - Y * S2; b[j] += X * S2 + Y * C2; } } re = a; im = b; };
      for (let i = 1; i <= 400; i++) { pot(h / 2); kin(); pot(h / 2); if (i % 100 === 0) { const t = i * h; const C = Math.cos(g * t) / A; const S = Math.sin(g * t) / A; let r = 0; for (let j = 0; j < M; j++) r += ((re[j] * C - im[j] * S - 1) * c[j] * 2) / M; claim(near(r / e, alpha(t, q, g), 2e-3 * (1 + Math.abs(alpha(t, q, g)))), `무늬의 성장 (A₀ = ${A}, q = ${q}, κ = ${k}, t = ${t})`); } } }
    for (const g of [-0.25, -1, -2.25]) { let m = 0; let at = 0; for (let q = 0; q < 4; q += 0.001) { const l = lam(q, g); if (l > m) { m = l; at = q; } claim(l > 0 === (q > 0 && q * q < -4 * g), '자라는 범위'); } claim(near(m, -g, 1e-5) && near(at, Math.sqrt(-2 * g), 2e-3), '가장 빠른 무늬'); } claim(near(lam(1, -1), Math.sqrt(3) / 2), '둘레가 2π 인 원의 q = 1');
  },
  draw({ A, q, k }) {
    const g = k * A * A; const d = Del(q, g); const zero = Math.abs(d) < 1e-9; const l = zero ? 0 : lam(q, g); const v = view({ x: [0, 3.6], y: [0, 2.4], left: 30, width: 310, top: 34, ky: 58 }); const w = view({ x: [0, 6], y: [-4, 8], left: 30, width: 310, top: 226, ky: 10.5 }); const P = v.P; const o = { 'text-anchor': 'start' };
    let s = line(P([0, 0]), P([3.6, 0]), 'sm') + line(P([0, 0]), P([0, 2.4]), 'sm');
    if (k < 0) { const e = 2 * Math.sqrt(-g); const pts = Array.from({ length: 121 }, (_, i) => e * (1 - Math.cos((i / 120) * Math.PI)) / 2).map((x) => P([x, lam(x, g)])); s += path(pts, 'f1 none', true) + path([...pts, P([3.6, 0])], 's1 thick') + line(P([e / Math.SQRT2, 0]), P([e / Math.SQRT2, -g]), 's2 dash') + line(P([0, -g]), P([e / Math.SQRT2, -g]), 's2 dash'); } else s += line(P([0, 0]), P([3.6, 0]), 's1 thick');
    s += dot(P([q, l]), 'p1', 5); for (const x of [0, 1, 2, 3]) s += text([v.X(x), v.Y(0) + 16], String(x)); for (const y of [0, 1, 2]) s += text([24, v.Y(y) + 4], String(y), { 'text-anchor': 'end' });
    s += line(w.P([0, 0]), w.P([6, 0]), 'sm') + line(w.P([0, -4]), w.P([0, 8]), 'sm') + clip(30, 224, 312, 130, path(Array.from({ length: 401 }, (_, i) => i * 0.015).map((t) => w.P([t, Math.max(-20, Math.min(40, alpha(t, q, g)))])), 's3 thick')); for (const x of [0, 2, 4]) s += text([w.X(x), w.Y(-4) + 15], String(x)); for (const y of [0, 4, 8]) s += text([24, w.Y(y) + 4], String(y), { 'text-anchor': 'end' });
    return s + math([v.X(3.6) - 2, v.Y(0) + 16], 'q') + math([w.X(6) - 2, w.Y(-4) + 15], 't') + line([14, 14], [34, 14], 's1 thick') + text([39, 18], '성장률 λ', o) + (k < 0 ? line([124, 14], [144, 14], 's2 dash') + text([149, 18], '가장 빠른 무늬', o) : '') + line([14, 210], [34, 210], 's3 thick') + text([39, 214], '무늬의 실수부의 진폭 α(t)', o)
      + text([180, 390], k < 0 ? `γ = ${num(g)}: 가장 빠른 q = √(2|γ|) ≈ ${num(Math.sqrt(-2 * g))}, 그때 λ = ${num(-g)}` : `γ = ${num(g)} ≥ 0: 지수적으로 자라는 무늬가 없다`) + text([180, 414], zero ? `q = ${num(q, 1)}: q² = 4|γ|, α가 t에 비례해 커진다` : d < 0 ? `q = ${num(q, 1)}: q² < 4|γ|, 성장률 λ ≈ ${num(l, 3)}` : `q = ${num(q, 1)}: ${k < 0 ? 'q² > 4|γ|, ' : ''}각진동수 √Δ ≈ ${num(Math.sqrt(d), 3)}, 진동한다`);
  },
};
