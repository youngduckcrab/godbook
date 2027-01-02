// 왼쪽에서 온 파동 F(t − x/c₁) 이 x = 0 에서 반사파와 투과파로 나뉜다. c₁ = Z₁ = 1 로 두고 임피던스의 비와 속도의 비를 따로 바꾼다.
import { view, line, path, rect, math, text, clip, claim, near } from '../lib/fig.mjs';
const T0 = 3; const W = 0.9; const F = (y) => { const s = (y - T0) / W; return Math.abs(s) >= 1 ? 0 : (1 - s * s) ** 3 * (1 - 0.5 * s); };
const co = (z) => [(1 - z) / (1 + z), 2 / (1 + z)]; const val = (x, t, z, c) => { const [r, q] = co(z); return x <= 0 ? F(t - x) + r * F(t + x) : q * F(t - x / c); };
const s3 = (x) => (Math.abs(x) < 5e-4 ? '0' : x.toFixed(3).replace('-', '−')); const s2 = (x) => String(+x.toPrecision(3)); const X0 = -5; const X1 = 6;
export default {
  height: 346,
  controls: [{ name: 'l', label: 'log₂(Z₂/Z₁)', min: -5, max: 5, step: 0.5, value: 1 }, { name: 'c', label: '속도의 비 c₂/c₁', min: 0.5, max: 2, step: 0.1, value: 0.5 }, { name: 't', label: '시각 t', min: 1, max: 5, step: 0.05, value: 4.6 }],
  check() {
    const near2 = (a, b) => near(a[0], b[0]) && near(a[1], b[1]); claim(near2(co(2), [-1 / 3, 2 / 3]) && near2(co(1 / 3), [1 / 2, 3 / 2]) && near2(co(1), [0, 1]) && near2(co(3), [-1 / 2, 1 / 2]), '예시의 계수');
    const e = 1e-5; for (const z of [1 / 32, 0.5, 1, 2, 32]) for (const c of [0.5, 1, 2]) {
      const p2 = z * c; const rho2 = z / c;
      for (let t = 2.2; t < 3.9; t += 0.1) { const v = (x) => val(x, t, z, c); claim(near(v(-1e-12), v(1e-12), 1e-9), '높이가 이어진다'); const L = (3 * v(0) - 4 * v(-e) + v(-2 * e)) / (2 * e); const R = (-3 * v(1e-13) + 4 * v(e) - v(2 * e)) / (2 * e); claim(near(L, p2 * R, 1e-4 * (1 + Math.abs(L))), '힘이 같다'); }
      const en = (a, b, t, rho, p) => { let s = 0; const M = 6000; for (let i = 0; i < M; i++) { const x = a + ((b - a) * (i + 0.5)) / M; const ut = (val(x, t + e, z, c) - val(x, t - e, z, c)) / 2 / e; const ux = (val(x + e, t, z, c) - val(x - e, t, z, c)) / 2 / e; s += (rho * ut * ut + p * ux * ux) / 2; } return (s * (b - a)) / M; };
      const all = en(-5, -1e-4, 1, 1, 1); const back = en(-5, -1e-4, 5, 1, 1); const go = en(1e-4, 6.5, 5, rho2, p2); claim(near(back / all, co(z)[0] ** 2, 2e-3) && near(go / all, z * co(z)[1] ** 2, 2e-3), `에너지의 나뉨 (Z = ${z}, c = ${c})`);
    }
  },
  draw({ l, c, t }) {
    const z = 2 ** l; const [r, q] = co(z); const v = view({ x: [X0, X1], y: [-1.15, 2.5], left: 10, width: 340, top: 26, ky: 46 }); const P = v.P; const o = { 'text-anchor': 'start' }; const N = 300; const L = Array.from({ length: N + 1 }, (_, i) => (X0 * (N - i)) / N); const R = Array.from({ length: N + 1 }, (_, i) => (X1 * i) / N); const phase = t <= T0 - W ? 0 : t < T0 + W ? 1 : 2; const tag = (x, y, s) => text([v.X(x), v.Y(y)], s);
    const e1 = r * r; const B = 320; const same = Math.abs(l) < 1e-9;
    return rect(v.X(0), v.top, v.X(X1) - v.X(0), v.height, 'f2 none') + line(P([X0, 0]), P([X1, 0]), 'sm') + line(P([0, -1.15]), P([0, 2.5]), 's0')
      + clip(10, v.top, 340, v.height, (phase === 1 ? path(L.filter((x) => Math.abs(t - x - T0) <= W).map((x) => P([x, F(t - x)])), 's3 dash') + (same ? '' : path(L.filter((x) => Math.abs(t + x - T0) <= W).map((x) => P([x, r * F(t + x)])), 's2 dash')) : '') + path(L.map((x) => P([x, val(x, t, z, c)])), 's1 thick') + path(R.map((x) => P([x, val(x + 1e-12, t, z, c)])), 's1 thick'))
      + text([12, 17], `매질 1: Z₁ = 1, c₁ = 1`, o) + text([348, 17], `매질 2: Z₂ = ${s2(z)}, c₂ = ${s2(c)}`, { 'text-anchor': 'end' }) + math([v.X(X1) - 7, v.Y(0) + 15], 'x') + text([v.X(0) - 8, v.Y(0) + 15], '0') + text([v.X(X0) + 14, v.Y(1) + 4], '1') + line(P([X0, 1]), P([X0 + 0.15, 1]), 'sm')
      + (phase === 0 ? tag(t - T0, 1.3, '들어오는 파동') : phase === 2 ? (same ? '' : tag(T0 - t - 0.4, r > 0 ? r + 0.25 : r - 0.33, '반사파')) + tag((t - T0) * c + 0.9, q + 0.22, '투과파') : '')
      + text([180, 217], `반사 계수 (Z₁ − Z₂)/(Z₁ + Z₂) = ${s3(r)}`) + text([180, 238], `투과 계수 2Z₁/(Z₁ + Z₂) = ${s3(q)}`)
      + rect(20, 250, B * e1, 16, 'f2 s2') + rect(20 + B * e1, 250, B * (1 - e1), 16, 'f1 s1') + text([180, 285], `에너지: 반사 ${(100 * e1).toFixed(1)}%,  투과 ${(100 - +(100 * e1).toFixed(1)).toFixed(1)}%`)
      + text([180, 309], same ? 'Z₁ = Z₂: 속도가 달라도 반사파가 없다' : r < 0 ? 'Z₁ < Z₂: 반사파가 뒤집힌다' : 'Z₁ > Z₂: 반사파가 뒤집히지 않고 투과파가 더 높다') + text([180, 331], Math.abs(c - 1) < 1e-9 ? '투과파의 너비는 들어온 파동과 같다' : `투과파의 너비는 들어온 파동의 ${s2(c)}배`);
  },
};
