// g = 1, v_l = d/2, v_r = −d/2. 위: (h, v) 평면의 두 곡선 v = v_l − φ_l(h), v = v_r + φ_r(h) 와 교점. 아래: 시각 1 의 물의 높이.
import { view, line, path, rect, dot, square, arrow, circle, math, text, clip, claim, near } from '../lib/fig.mjs';
const phi = (h, k) => (h <= k ? 2 * (Math.sqrt(h) - Math.sqrt(k)) : (h - k) * Math.sqrt((h + k) / (2 * h * k)));
function solve(l, r, d) {
  const cl = Math.sqrt(l); const cr = Math.sqrt(r); const vl = d / 2; const vr = -d / 2; if (vr - vl >= 2 * (cl + cr) - 1e-12) return { dry: true, vl, vr, cl, cr, one: 2, two: 2, w1: [vl - cl, vl + 2 * cl], w2: [vr - 2 * cr, vr + cr] };
  let a = 0; let b = 40; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (phi(m, l) + phi(m, r) < d) a = m; else b = m; } const h = (a + b) / 2; const v = (vl - phi(h, l) + vr + phi(h, r)) / 2; const c = Math.sqrt(h); const kind = (k) => (Math.abs(h - k) < 1e-9 ? 0 : h > k ? 1 : 2);
  const s1 = vl - Math.sqrt((h * (l + h)) / (2 * l)); const s2 = vr + Math.sqrt((h * (h + r)) / (2 * r)); const one = kind(l); const two = kind(r); return { h, v, vl, vr, cl, cr, one, two, w1: one === 2 ? [vl - cl, v - c] : one ? [s1, s1] : [vl - cl, vl - cl], w2: two === 2 ? [v + c, vr + cr] : two ? [s2, s2] : [vr + cr, vr + cr] };
}
/** 시각 1 의 깊이와 속도 */
function state(q, l, r, x) { if (x < q.w1[0]) return [l, q.vl]; if (q.one === 2 && x < q.w1[1]) { const w = q.vl + 2 * q.cl; return [(w - x) ** 2 / 9, (w + 2 * x) / 3]; } if (x < q.w2[0]) return q.dry ? [0, 0] : [q.h, q.v]; if (q.two === 2 && x < q.w2[1]) { const w = q.vr - 2 * q.cr; return [(x - w) ** 2 / 9, (w + 2 * x) / 3]; } return [r, q.vr]; }
const sg = (v, k = 3) => (+v.toFixed(k) === 0 ? '0' : String(+v.toFixed(k)).replace('-', '−')); const NAME = ['상수함수', '충격파', '희박파'];
export default {
  height: 456,
  controls: [{ name: 'l', label: '왼쪽 깊이', min: 0.2, max: 3, step: 0.1, value: 3 }, { name: 'r', label: '오른쪽 깊이', min: 0.2, max: 3, step: 0.1, value: 1 }, { name: 'd', label: '다가오는 속도 d', min: -6, max: 3, step: 0.1, value: 0 }],
  check() {
    let q = solve(1, 1, -2); claim(near(q.h, 0.25, 1e-9) && near(q.v, 0, 1e-9) && near(q.w1[1], -0.5, 1e-9), '갈라지는 물'); q = solve(3, 3, 2); claim(near(q.h, 4.9315, 1e-4) && near(q.w1[0], -1.5532, 1e-4), '마주 달려오는 물'); q = solve(1, 1, -6); claim(q.dry && near(q.w1[1], -1) && near(q.w2[0], 1), '마르는 물'); claim(solve(3, 1, 0).one === 2 && solve(3, 1, 0).two === 1, '확인 질문');
    for (const l of [0.2, 1, 3]) for (const r of [0.2, 0.9, 3]) for (const d of [-6, -3, -1, 0, 1.3, 3]) { // 물의 양과 운동량의 보존
      q = solve(l, r, d); const X = 9; const M = 20000; let A = 0; let B = 0; for (let i = 0; i < M; i++) { const [h, v] = state(q, l, r, -X + (2 * X * (i + 0.5)) / M); A += h; B += h * v; } const k = (2 * X) / M; claim(near(A * k, X * (l + r) + l * q.vl - r * q.vr, 0.01) && near(B * k, X * (l * q.vl + r * q.vr) + l * q.vl ** 2 + (l * l) / 2 - r * q.vr ** 2 - (r * r) / 2, 0.03), `보존 (${l}, ${r}, ${d})`); claim(q.w1[1] <= q.w2[0] + 1e-9, '파가 겹치지 않는다');
    }
  },
  draw({ l, r, d }) {
    const q = solve(l, r, d); const v = view({ x: [0, 6.3], y: [-3.6, 3.6], left: 30, width: 318, top: 20, ky: 25 }); const w = view({ x: [-5, 5], y: [0, 6.3], left: 14, width: 332, top: 236, ky: 20 }); const hs = Array.from({ length: 161 }, (_, i) => (i / 160) ** 2 * 6.3); const cv = (f, k, c) => path(hs.filter((h) => h < k).concat(k).map((h) => v.P([h, f(h)])), `${c} thick`) + path([k, ...hs.filter((h) => h > k)].map((h) => v.P([h, f(h)])), `${c} dash`); const fl = (h) => q.vl - phi(h, l); const fr = (h) => q.vr + phi(h, r);
    let o = clip(30, 18, 320, v.height + 4, cv(fl, l, 's1') + cv(fr, r, 's2')) + line(v.P([0, 0]), v.P([6.3, 0]), 'sm') + line(v.P([0, -3.6]), v.P([0, 3.6]), 'sm') + dot(v.P([l, q.vl]), 'p1', 5) + square(v.P([r, q.vr]), 'p2', 4.6) + (q.dry ? '' : circle(v.P([q.h, q.v]), 5.6, 's0'));
    for (let k = 1; k <= 5; k++) o += line(v.P([k, 0]), [v.X(k), v.Y(0) + 4], 'sm'); for (const k of [-3, 0, 3]) o += text([20, v.Y(k) + 4], String(k).replace('-', '−'));
    o += math([v.X(6.3) - 6, v.Y(0) + 15], 'h') + math([30, 14], 'v') + dot([34, 216], 'p1', 5) + text([44, 220], '왼쪽, 1-파 곡선', { 'text-anchor': 'start' }) + square([148, 216], 'p2', 4.6) + text([158, 220], '오른쪽, 2-파 곡선', { 'text-anchor': 'start' }) + (q.dry ? '' : circle([276, 216], 5.2, 's0') + text([287, 220], '가운데', { 'text-anchor': 'start' }));
    const top = [[-5, l]]; const fan = (e) => Array.from({ length: 25 }, (_, i) => e[0] + ((e[1] - e[0]) * i) / 24); top.push([q.w1[0], l]); if (q.one === 2) for (const x of fan(q.w1)) top.push([x, (q.vl + 2 * q.cl - x) ** 2 / 9]); const m = q.dry ? 0 : q.h; top.push([q.w1[1], m], [q.w2[0], m]); if (q.two === 2) for (const x of fan(q.w2)) top.push([x, (x - q.vr + 2 * q.cr) ** 2 / 9]); top.push([q.w2[1], r], [5, r]); const pt = top.map(w.P);
    o += path([...pt, w.P([5, 0]), w.P([-5, 0])], 'f1 none', true) + line(w.P([-5, 0]), w.P([5, 0]), 's0') + path(pt, 's1 thick');
    const ar = (x, h, s) => { if (Math.abs(s) < 0.05) return ''; const y = w.Y(h) - 13; const L = 9 * s; return line([x - L / 2, y], [x + L / 2, y], 's0') + arrow([x + L / 2, y], [s, 0], 'p0', 4.5); }; o += ar(w.X(-5) + 20, l, q.vl) + ar(w.X(5) - 20, r, q.vr) + (q.dry ? '' : ar(w.X((q.w1[1] + q.w2[0]) / 2), q.h, q.v));
    o += text([w.X(0), w.Y(0) + 16], '0') + line(w.P([0, 0]), [w.X(0), w.Y(0) + 4], 'sm') + math([w.X(5) - 6, w.Y(0) + 15], 'x'); const T = (i, s) => text([180, 401 + 21 * i], s);
    return o + (q.dry ? T(0, '두 곡선이 만나지 않는다: 가운데가 마른다') + T(1, `시각 1의 마른 바닥: ${sg(q.w1[1])} ≤ x ≤ ${sg(q.w2[0])}`) + T(2, `d가 −2(√${sg(l)} + √${sg(r)}) ≈ ${sg(-2 * (q.cl + q.cr))} 이하이다`) : T(0, `가운데 깊이 ${sg(q.h)}, 속도 ${sg(q.v)}`) + T(1, `1-파: ${NAME[q.one]},  2-파: ${NAME[q.two]}`) + T(2, '아래: 시각 1의 물의 높이와 속도(화살표)'));
  },
};
