// 위: 가리개와 세 영역, 모서리를 중심으로 한 원. 아래: 그 원 위의 |u∓| (굵은 선)와 기하광학의 |g∓| (점선)을 각 θ 의 함수로.
import { view, line, path, circle, arrow, dot, math, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const rad = PI / 180;
// 𝔉(τ) = ∫_τ^∞ e^{it²}dt: |τ| ≤ 4 는 거듭제곱급수, 그 밖은 부분적분을 되풀이한 전개
const F0 = Math.sqrt(PI / 8); const pos = (t) => { const X = t * t; if (t <= 4) { let re = 0; let im = 0; let c = t; for (let n = 0; n < 90; n++) { const v = c / (2 * n + 1); const q = n % 4; if (q === 0) re += v; else if (q === 1) im += v; else if (q === 2) re -= v; else im -= v; c *= X / (n + 1); } return [F0 - re, F0 - im]; } let a = 0; let b = 0; let c = 1; for (let n = 0; n < 12; n++) { const q = n % 4; if (q === 0) a += c; else if (q === 1) b -= c; else if (q === 2) a -= c; else b += c; c *= (n + 0.5) / X; } const C = Math.cos(X) / (2 * t); const S = Math.sin(X) / (2 * t); return [-(C * b + S * a), C * a - S * b]; };
const Fr = (t) => { if (t >= 0) return pos(t); const [a, b] = pos(-t); return [2 * F0 - a, 2 * F0 - b]; };
const V = (kr, th, al) => { const f = Fr(-Math.sqrt(2 * kr) * Math.cos((th - al) / 2)); const p = -kr * Math.cos(th - al) - PI / 4; const c = Math.cos(p) / Math.sqrt(PI); const s = Math.sin(p) / Math.sqrt(PI); return [f[0] * c - f[1] * s, f[0] * s + f[1] * c]; };
const U = (kr, th, t0, e) => { const a = V(kr, th, t0); const b = V(kr, th, -t0); return [a[0] + e * b[0], a[1] + e * b[1]]; }; // e = −1 부드러운, +1 단단한
const Gm = (kr, th, t0, e) => { if (th > PI + t0) return [0, 0]; const p = -kr * Math.cos(th - t0); const g = [Math.cos(p), Math.sin(p)]; if (th < PI - t0) { const q = -kr * Math.cos(th + t0); g[0] += e * Math.cos(q); g[1] += e * Math.sin(q); } return g; };
export default {
  height: 448,
  controls: [{ name: 'a', label: '들어오는 쪽의 각 θ₀', min: 15, max: 165, step: 5, value: 60, unit: '°' }, { name: 'R', label: '모서리에서의 거리 r/λ', min: 0.5, max: 10, step: 0.5, value: 3 }, { name: 'w', label: '가리개 (0 부드러운, 1 단단한)', min: 0, max: 1, step: 1, value: 0 }],
  check() {
    // 적분의 길을 45° 돌려 빠르게 줄어드는 적분으로 𝔉 를 따로 계산한다
    for (const t of [0, 0.4, 1.3, 2.9, 3.95, 4.05, 6, 11]) { let a = 0; let b = 0; const M = 4000; const r = Math.SQRT1_2; for (let i = 0; i <= M; i++) { const s = (7 * i) / M; const w = ((i === 0 || i === M ? 1 : i % 2 ? 4 : 2) * 7) / (3 * M); const m = w * Math.exp(-s * s - 2 * t * s * r); const p = 2 * t * s * r + t * t + PI / 4; a += m * Math.cos(p); b += m * Math.sin(p); } const f = pos(t); claim(near(f[0], a, 1e-6) && near(f[1], b, 1e-6), `프레넬 적분 (τ = ${t})`); }
    for (const t0 of [0.3, 1, PI / 2, 2.8]) for (const e of [-1, 1]) for (const kr of [PI, 12, 20 * PI]) { for (const th of [0.5, 2, 3.5, 5]) { const g = (x, y) => { let q = Math.atan2(y, x); if (q < 0) q += 2 * PI; return U(Math.hypot(x, y), q, t0, e); }; const x = kr * Math.cos(th); const y = kr * Math.sin(th); const h = 0.01; const l = [0, 1].map((i) => (g(x + h, y)[i] + g(x - h, y)[i] + g(x, y + h)[i] + g(x, y - h)[i] - 4 * g(x, y)[i]) / (h * h) + g(x, y)[i]); claim(Math.hypot(...l) < 2e-3, `방정식 (θ₀ = ${t0}, kr = ${kr}, θ = ${th})`);
      const ab = (al) => Math.abs(Math.sqrt(2 * kr) * Math.cos((th - al) / 2)); const A = U(kr, th, t0, e); const G = Gm(kr, th, t0, e); claim(Math.hypot(A[0] - G[0], A[1] - G[1]) <= (1 / ab(t0) + 1 / ab(-t0)) / Math.sqrt(PI), '빛과 그림자'); }
      for (const s of [0, 2 * PI]) { const d = 1e-4; const q = s ? -d : d; const A = U(kr, s, t0, e); const B = U(kr, s + q, t0, e); claim(e < 0 ? Math.hypot(...A) < 1e-6 : Math.hypot(B[0] - A[0], B[1] - A[1]) / d < 1e-3 * kr * kr, '가리개의 조건'); } }
    const D = (e) => Math.hypot(...U(20 * PI, (7 * PI) / 4, PI / 2, e)); claim(near(D(1), 0.093, 1.5e-3) && near(D(-1), 0.039, 1.5e-3), '담 뒤에서 들리는 소리');
  },
  draw({ a, R, w }) {
    const t0 = a * rad; const kr = 2 * PI * R; const e = w ? 1 : -1; const o = { 'text-anchor': 'start' }; const cx = 180; const cy = 128; const r = 92; const at = (d, q = r) => [cx + q * Math.cos(d * rad), cy - q * Math.sin(d * rad)];
    const sec = (d0, d1, c) => path([[cx, cy], ...Array.from({ length: 41 }, (_, i) => at(d0 + ((d1 - d0) * i) / 40))], `${c} none`, true); const b1 = 180 - a; const b2 = 180 + a;
    let s = sec(0, b1, 'f3') + sec(b2, 360, 'f0') + circle([cx, cy], r, 's1 thin') + line(at(b1, 0), at(b1, r + 6), 's3 dash') + line(at(b2, 0), at(b2, r + 6), 's2 dash') + line([cx, cy], [cx + r + 40, cy], 's0 strand') + dot([cx, cy], 'p0', 4);
    const d = [-Math.cos(t0), Math.sin(t0)]; for (const q of [-12, 0, 12]) { const p = at(a, r + 30); const n = [-d[1], d[0]]; const A = [p[0] + q * n[0], p[1] + q * n[1]]; const B = [A[0] + 22 * d[0], A[1] + 22 * d[1]]; s += line(A, B, 's1') + arrow(B, d, 's1 p1', 5); }
    const lab = (d0, d1, t) => (d1 - d0 >= 40 ? text([at((d0 + d1) / 2, 58)[0], at((d0 + d1) / 2, 58)[1] + 4], t) : ''); s += lab(0, b1, '빛과 반사') + lab(b1, b2, '빛') + lab(b2, 360, '그림자') + text([cx + r + 44, cy + 20], '가리개', { 'text-anchor': 'end' });
    const v = view({ x: [0, 360], y: [0, 2.5], left: 30, width: 312, top: 262, ky: 46 }); const pts = []; const g = [[], [], []]; for (let i = 0; i <= 720; i++) { const q = i / 2; pts.push(v.P([q, Math.hypot(...U(kr, q * rad, t0, e))])); g[q < b1 ? 0 : q < b2 ? 1 : 2].push(v.P([q, Math.hypot(...Gm(kr, q * rad, t0, e))])); }
    const near1 = Math.hypot(...U(kr, PI + t0, t0, e)); s += line(v.P([0, 0]), v.P([360, 0]), 'sm') + line(v.P([0, 0]), v.P([0, 2.5]), 'sm') + line(v.P([b1, 0]), v.P([b1, 2.5]), 's3 dash') + line(v.P([b2, 0]), v.P([b2, 2.5]), 's2 dash') + g.map((p) => (p.length > 1 ? path(p, 's0 dash') : '')).join('') + path(pts, 's1 thick') + dot(v.P([b2, near1]), 'p2', 5);
    for (const y of [0, 1, 2]) s += text([24, v.Y(y) + 4], String(y), { 'text-anchor': 'end' }); for (const x of [0, 90, 180, 270, 360]) s += text([v.X(x) - (x === 360 ? 6 : 0), v.Y(0) + 16], `${x}°`); s += math([v.X(315), v.Y(0) + 16], 'θ');
    const mid = (PI + t0 + 2 * PI) / 2; return s + line([14, 244], [34, 244], 's1 thick') + text([39, 248], `원 위의 |u|, ${w ? '단단한' : '부드러운'} 가리개`, o) + line([218, 244], [238, 244], 's0 dash') + text([243, 248], '기하광학 |g|', o)
      + text([180, 420], `그림자의 경계 θ = ${b2}°에서 |u| ≈ ${near1.toFixed(3)}`) + text([180, 443], `그림자의 한가운데 θ = ${((mid / rad)).toFixed(1).replace('.0', '')}°에서 |u| ≈ ${Math.hypot(...U(kr, mid, t0, e)).toFixed(3)}`);
  },
};
