// (4)의 쐐기 S_β 와 u = ρ^{π/β} cos(πθ/β). 등위선 u = c 는 ρ = (c / cos(πθ/β))^{β/π} 로 정확히 적힌다. 기울기의 크기는 θ 와 상관없이 (π/β)ρ^{π/β − 1}.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const u = (b, r, t) => r ** (Math.PI / b) * Math.cos((Math.PI * t) / b);
const slope = (b, r) => (Math.PI / b) * r ** (Math.PI / b - 1);
const LEVELS = [0.1, 0.3, 0.5, 0.7, 0.9];
function level(b, c, K = 80) { const T = (b / Math.PI) * Math.acos(c); return Array.from({ length: K + 1 }, (_, i) => { const t = T * ((2 * i) / K - 1); return [(c / Math.cos((Math.PI * t) / b)) ** (b / Math.PI), t]; }); }
const num = (x) => x >= 100 ? String(Math.round(x)) : x >= 10 ? x.toFixed(1) : x >= 0.01 || x === 0 ? x.toFixed(2) : x.toPrecision(1).replace(/e-(\d+)/, ' × 10^−$1');
export default {
  height: 420,
  controls: [{ name: 'beta', label: '벌어진 각 β', min: 30, max: 350, step: 5, value: 270, unit: '°' }, { name: 'rho', label: '꼭짓점까지의 거리 ρ', min: 0.01, max: 1, step: 0.01, value: 0.1 }],
  check() {
    for (let d = 30; d <= 350; d += 10) {
      const b = (d * Math.PI) / 180; const f = (x, y) => u(b, Math.hypot(x, y), Math.atan2(y, x)); const h = 1e-3;
      for (const r of [0.3, 0.7]) for (const q of [-0.4, 0, 0.3]) {
        const [x, y] = [r * Math.cos(q * b), r * Math.sin(q * b)]; if (Math.abs(q * b) > 3) continue;
        claim(Math.abs(f(x + h, y) + f(x - h, y) + f(x, y + h) + f(x, y - h) - 4 * f(x, y)) / h / h < 3e-3, `조화 (β = ${d}도)`);
        claim(near(Math.hypot(f(x + h, y) - f(x - h, y), f(x, y + h) - f(x, y - h)) / 2 / h, slope(b, r), 2e-3), `기울기의 크기 (β = ${d}도)`);
      }
      claim(near(u(b, 0.5, b / 2), 0, 1e-12) && near(u(b, 0.5, -b / 2), 0, 1e-12), '두 변에서 0');
      for (const c of LEVELS) for (const [r, t] of level(b, c, 10)) claim(r <= 1 + 1e-12 && Math.abs(t) < b / 2 && near(u(b, r, t), c, 1e-9), '등위선');
    }
    claim(near(Math.PI / ((270 * Math.PI) / 180), 2 / 3), 'ㄱ자의 지수 2/3');
  },
  draw({ beta, rho }) {
    const b = (beta * Math.PI) / 180; const e = Math.PI / b; const c = [180, 112]; const R = 100; const at = (r, t) => [c[0] + R * r * Math.cos(t), c[1] - R * r * Math.sin(t)];
    const fan = (t0, t1, r) => [c, ...Array.from({ length: 61 }, (_, i) => at(r, t0 + ((t1 - t0) * i) / 60))]; const al = Math.min(90, 180 - beta / 2); const A = (al * Math.PI) / 180;
    let s = path(fan(-b / 2, b / 2, 1), 'f1 none', true) + path(fan(Math.PI - A, Math.PI + A, 0.55), 'f2 s2', true) + path(fan(-b / 2, b / 2, 1).slice(1), 'sm dash') + LEVELS.map((k) => path(level(b, k).map(([r, t]) => at(r, t)), 's1 thin')).join('')
      + line(c, at(1, b / 2), 's0 thick') + line(c, at(1, -b / 2), 's0 thick') + dot(c, 'p0', 3.6) + dot(at(rho, 0), 'p3', 5);
    const o = { 'text-anchor': 'start' }; s += text([8, 20], `α = ${al % 1 ? al.toFixed(1) : al}°`, o) + text([8, 38], '바깥 원뿔', o) + text([352, 20], `π/β = ${e.toFixed(3)}`, { 'text-anchor': 'end' });
    const v = view({ x: [0, 1], y: [0, 1], left: 40, top: 238, width: 286, ky: 112 }); const y0 = rho ** e; const g = slope(b, rho);
    const xs = Array.from({ length: 121 }, (_, i) => (i / 120) ** 3); const w = 0.16 / Math.hypot(1, (g * v.ky) / v.k); // 접선은 화면에서 같은 길이로
    s += line(v.P([0, 0]), v.P([1, 0]), 's0 thin') + line(v.P([0, 0]), v.P([0, 1]), 's0 thin') + line(v.P([0, 0]), v.P([1, 1]), 'sm dash') + path(xs.map((x) => v.P([x, x ** e])), 's1')
      + clip(v.left - 6, v.top - 6, v.width + 12, v.height + 12, line(v.P([rho - w, y0 - g * w]), v.P([rho + w, y0 + g * w]), 's3 thick')) + dot(v.P([rho, y0]), 'p3', 5)
      + text([30, v.Y(0) + 5], '0') + text([30, v.Y(1) + 5], '1') + text([v.X(1), v.Y(0) + 17], '1') + math([v.X(0.5), v.Y(0) + 17], 'ρ') + math([v.X(0) + 12, v.top - 9], 'u');
    const how = beta > 180 ? 'ρ → 0일 때 기울기가 한없이 커진다' : beta < 180 ? 'ρ → 0일 때 기울기가 0으로 간다' : '기울기의 크기가 어디서나 1이다';
    return s + text([180, 390], `ρ = ${rho.toFixed(2)}, θ = 0에서 u = ${num(y0)}, 기울기의 크기 ${num(g)}`) + text([180, 410], how);
  },
};
