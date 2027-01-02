// F(s) = s³ 의 리만 문제. 위: 그래프와 a, b 사이의 껍질. 아래: x/t 에 대한 해 Υ(x/t). 곧은 부분이 충격파, 그래프에 붙은 부분이 희박파이다.
import { view, line, path, dot, square, math, text, claim, near } from '../lib/fig.mjs';
const F = (s) => s ** 3;
/** 껍질이 a 에서 m 까지 곧고 m 에서 b 까지 그래프에 붙는다. */
const turn = (a, b) => (a * (b - a) >= -1e-12 ? a : Math.abs(b) <= Math.abs(a) / 2 + 1e-12 || a * b > 0 ? b : -a / 2); const spd = (a, m) => a * a + a * m + m * m;
function val(a, b, x) { const m = turn(a, b); if (Math.abs(m - a) > 1e-12 && x < spd(a, m)) return a; if (Math.abs(m - a) < 1e-12 && x < 3 * a * a) return a; if (Math.abs(m - b) < 1e-12 || x >= 3 * b * b) return b; return Math.sign(b) * Math.sqrt(Math.max(x, 0) / 3); }
const sg = (v, k = 3) => (+v.toFixed(k) === 0 ? '0' : String(+v.toFixed(k)).replace('-', '−'));
export default {
  height: 424,
  controls: [{ name: 'a', label: '왼쪽 값 a', min: -1, max: 1, step: 0.05, value: 1 }, { name: 'b', label: '오른쪽 값 b', min: -1, max: 1, step: 0.05, value: -1 }],
  check() {
    claim(near(turn(1, -1), -0.5) && near(spd(1, -0.5), 0.75) && near(val(1, -1, 1.5), -Math.sqrt(0.5)) && val(1, -1, 0.7) === 1 && val(1, -1, 3.1) === -1, '(5)의 해');
    claim(near(turn(-1, 1), 0.5) && near(val(-1, 1, 1.5), Math.sqrt(0.5)), '확인 질문의 해');
    for (let a = -1; a < 1.01; a += 0.25) for (let b = -1; b < 1.01; b += 0.2) { if (Math.abs(a - b) < 1e-9) continue; const M = 800; const lo = Math.min(a, b); const len = Math.abs(a - b);
      for (let x = -0.33; x < 3.3; x += 0.1171) { let best = Infinity; let at = 0; for (let i = 0; i <= M; i++) { const k = lo + (len * i) / M; const c = (a < b ? 1 : -1) * (F(k) - x * k); if (c < best - 1e-13) { best = c; at = k; } } const m = turn(a, b); if (Math.abs(x - spd(a, m)) < 0.01) continue; claim(near(at, val(a, b, x), 0.02), `오셔의 공식 (a = ${a}, b = ${b}, ξ = ${x}): ${at} ${val(a, b, x)}`); } }
  },
  draw({ a, b }) {
    a = +a.toFixed(2); b = +b.toFixed(2); const v = view({ x: [-1.15, 1.15], y: [-1.1, 1.1], left: 40, width: 280, top: 10, ky: 84 }); const w = view({ x: [-0.5, 3.5], y: [-1.12, 1.12], left: 30, width: 318, top: 236, ky: 44 }); const same = a === b; const m = turn(a, b); const shock = !same && Math.abs(m - a) > 1e-9; const fan = !same && Math.abs(m - b) > 1e-9; const G = (p, q, c, n = 40) => path(Array.from({ length: n + 1 }, (_, i) => p + ((q - p) * i) / n).map((s) => v.P([s, F(s)])), c); const S = spd(a, m);
    let o = line(v.P([-1.15, 0]), v.P([1.15, 0]), 'sm') + line(v.P([0, -1.1]), v.P([0, 1.1]), 'sm') + G(-1.03, 1.03, 's1', 80) + (fan ? G(m, b, 's3 strand') : '') + (shock ? line(v.P([a, F(a)]), v.P([m, F(m)]), 's2 thick') : '') + (shock && fan ? dot(v.P([m, F(m)]), 'p0', 3.4) : '') + dot(v.P([a, F(a)]), 'p0', 4.8) + square(v.P([b, F(b)]), 'p0', 4.4);
    const lab = (s, t, other) => { const up = s === other ? t === 'a' : s > other; return math([v.X(s) + (up ? -13 : 14), v.Y(F(s)) + (up ? -3 : 13)], t); }; const close = Math.abs(a - b) < 0.2; const lab2 = (s, t, up) => math([v.X(s) + (up ? 7 : -7), v.Y(F(s)) + (up ? -9 : 19)], t); o += (same ? math([v.X(a) + (a > 0.6 ? -28 : 28), v.Y(F(a)) + (a > 0.6 ? -3 : 17)], 'a = b') : close ? lab2(a, 'a', a > b) + lab2(b, 'b', b > a) : lab(a, 'a', b) + lab(b, 'b', a)) + math([v.X(1.1), v.Y(0) + 14], 's') + math([v.X(0) + 24, v.Y(1) + 6], 'F(s)');
    o += line(w.P([-0.5, 0]), w.P([3.5, 0]), 'sm') + line(w.P([0, -1.12]), w.P([0, 1.12]), 'sm'); for (const k of [1, 2, 3]) o += line(w.P([k, 0]), [w.X(k), w.Y(0) + 4], 'sm') + text([w.X(k), w.Y(-1.12) + 15], String(k)); o += text([w.X(0), w.Y(-1.12) + 15], '0') + text([25, w.Y(1) + 4], '1', { 'text-anchor': 'end' }) + text([25, w.Y(-1) + 4], '−1', { 'text-anchor': 'end' });
    const e0 = shock ? S : fan ? 3 * a * a : spd(a, a); const e1 = fan ? 3 * b * b : e0; const f0 = fan ? 3 * m * m : e0;
    o += line(w.P([-0.5, a]), w.P([same ? 3.5 : e0, a]), 's1 thick') + (same ? '' : (shock ? line(w.P([S, a]), w.P([S, m]), 's2 dash thick') : '') + (fan ? path(Array.from({ length: 41 }, (_, i) => m + ((b - m) * i) / 40).map((k) => w.P([3 * k * k, k])), 's3 strand') : '') + line(w.P([e1, b]), w.P([3.5, b]), 's1 thick')) + math([w.X(3.5) - 10, w.Y(-1.12) + 15], 'x/t');
    const T = (i, s) => text([180, 372 + 20 * i], s); if (same) return o + T(0, 'a = b: 해는 상수이고 도약이 없다');
    return o + T(0, a < b ? 'a < b: 그래프 아래쪽에 실을 당긴다' : 'a > b: 그래프 위쪽에 실을 당긴다') + T(1, shock ? `곧은 부분: ${sg(a)}에서 ${sg(m)}${/[036]$/.test(sg(m)) ? '으' : ''}로 뛰는 빠르기 ${sg(S)}의 충격파` : '곧은 부분이 없다: 충격파가 없다') + T(2, fan ? `붙은 부분: ${sg(f0)} < x/t < ${sg(e1)}의 희박파` : '붙은 부분이 없다: 희박파가 없다');
  },
};
