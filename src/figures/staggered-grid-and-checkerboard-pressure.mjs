// 위: n = 2 에서 값을 놓는 자리. 아래: n = 1, 짝수 N 에서 압력 p(l) = cos(hl) + c(−1)^l 과 두 격자가 재는 기울기.
import { view, line, path, rect, arrow, dot, square, math, text, claim, near } from '../lib/fig.mjs';
const grid = (N, c) => { const h = (2 * Math.PI) / N; const p = (l) => Math.cos(h * l) + c * (((l % 2) + 2) % 2 ? -1 : 1); return { h, p, gc: (l) => (p(l + 1) - p(l - 1)) / (2 * h), gs: (l) => (p(l + 1) - p(l)) / h }; };
const num = (x) => x.toFixed(2);
export default {
  height: 470,
  controls: [{ name: 'c', label: '번갈아 바뀌는 성분 c', min: 0, max: 0.6, step: 0.05, value: 0.3 }, { name: 'N', label: '격자점의 수 N', min: 8, max: 16, step: 4, value: 12 }],
  check() {
    for (const N of [8, 12, 16]) for (const c of [0, 0.3, 0.6]) { const a = grid(N, c); const b = grid(N, 0); for (let l = 0; l < N; l++) { claim(near(a.gc(l), b.gc(l), 1e-12), '한 점에 모은 격자에는 보이지 않는다'); claim(near(Math.abs(a.gs(l) - b.gs(l)), (2 * c) / a.h, 1e-12), '엇갈린 격자가 재는 크기'); claim(near(b.gs(l), -Math.sin(a.h * (l + 0.5)), a.h ** 2 / 24 + 1e-12) && near(b.gc(l), -Math.sin(a.h * l), a.h ** 2 / 6 + 1e-12), '정확도'); claim(Math.abs(a.gs(l)) < 4.3, '그림의 범위'); } }
    // 평면: 예시의 네 무리(N = 4)와 홀수 격자의 표
    const q = (i, j) => [[3, -1], [0.5, 2]][((i % 2) + 2) % 2][((j % 2) + 2) % 2]; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) claim(q(i + 1, j) === q(i - 1, j) && q(i, j + 1) === q(i, j - 1), '홀짝만으로 정해지는 압력');
    for (const [N, A, B] of [[7, 0.684, 3.07], [15, 0.702, 6.72], [31, 0.706, 13.9]]) { const h = (2 * Math.PI) / N; const m = (N - 1) / 2; let sc = 0; let ss = 0; const E = (a, b) => [Math.cos(h * m * (a + b)), Math.sin(h * m * (a + b))]; const d = (x, y) => (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2; for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { sc += (d(E(a + 1, b), E(a - 1, b)) + d(E(a, b + 1), E(a, b - 1))) / (4 * h * h); ss += (d(E(a + 1, b), E(a, b)) + d(E(a, b + 1), E(a, b))) / (h * h); } claim(near(Math.sqrt(sc) / N, A, 6e-4) && near(Math.sqrt(ss) / N, B, B > 10 ? 6e-2 : 6e-3), `홀수 격자의 표 (N = ${N})`); }
  },
  draw({ c, N }) {
    const o = { 'text-anchor': 'start' }; const en = { 'text-anchor': 'end' }; const k = 38; let s = text([92, 15], '한 점에 모은 격자') + text([268, 15], '엇갈린 격자'); const V = (x, y, h, cls) => (h ? line([x - 8, y], [x + 5, y], `${cls}`) + arrow([x + 5, y], [1, 0], `p${cls[1]} none`, 4) : line([x, y + 8], [x, y - 5], cls) + arrow([x, y - 5], [0, -1], `p${cls[1]} none`, 4));
    for (const x0 of [92 - 1.5 * k, 268 - 1.5 * k]) { for (let i = 0; i <= 3; i++) s += line([x0 + i * k, 33], [x0 + i * k, 33 + 2 * k], 'sm thin'); for (let j = 0; j <= 2; j++) s += line([x0, 33 + j * k], [x0 + 3 * k, 33 + j * k], 'sm thin'); }
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = 92 - k + i * k; const y = 33 + (j + 0.5) * k; s += line([x, y], [x + 9, y], 's1') + arrow([x + 9, y], [1, 0], 'p1 none', 4) + line([x, y], [x, y - 9], 's1') + arrow([x, y - 9], [0, -1], 'p1 none', 4) + dot([x, y], 'p0', 3.5) + dot([x + 176, y], 'p0', 3.5); }
    for (let i = 0; i <= 3; i++) for (let j = 0; j < 2; j++) s += V(268 - 1.5 * k + i * k, 33 + (j + 0.5) * k, true, 's2'); for (let i = 0; i < 3; i++) for (let j = 0; j <= 2; j++) s += V(268 - k + i * k, 33 + j * k, false, 's2');
    const g = grid(N, c); const PI2 = 2 * Math.PI; const v = view({ x: [0, PI2], y: [-1.6, 1.6], left: 34, width: 306, top: 156, ky: 24 }); const w = view({ x: [0, PI2], y: [-4.3, 4.3], left: 34, width: 306, top: 268, ky: 15.5 }); const xs = Array.from({ length: 101 }, (_, i) => (i * PI2) / 100); const ls = Array.from({ length: N + 1 }, (_, i) => i);
    s += line(v.P([0, 0]), v.P([PI2, 0]), 'sm') + path(xs.map((x) => v.P([x, Math.cos(x)])), 'sm dash') + path(ls.map((l) => v.P([g.h * l, g.p(l)])), 's0 thin'); for (const l of ls) s += dot(v.P([g.h * l, g.p(l)]), 'p0', 3.5);
    s += line(w.P([0, 0]), w.P([PI2, 0]), 'sm') + path(xs.map((x) => w.P([x, -Math.sin(x)])), 'sm dash') + path(ls.slice(0, N).map((l) => w.P([g.h * (l + 0.5), g.gs(l)])), 's2 thin'); for (const l of ls) s += (l < N ? square(w.P([g.h * (l + 0.5), g.gs(l)]), 'p2', 3.5) : '') + dot(w.P([g.h * l, g.gc(l)]), 'p1', 3.8);
    for (const y of [-1, 0, 1]) s += text([26, v.Y(y) + 4], String(y).replace('-', '−'), en); for (const y of [-4, -2, 0, 2, 4]) s += text([26, w.Y(y) + 4], String(y).replace('-', '−'), en);
    return s + line([34, 139], [54, 139], 's0 thin') + dot([44, 139], 'p0', 3.5) + text([59, 143], 'n = 1인 압력 p', o) + line([170, 139], [190, 139], 'sm dash') + text([195, 143], 'c = 0일 때의 cos x', o)
      + dot([40, 252], 'p1', 3.8) + text([48, 256], '한 점에 모은 격자', o) + square([158, 252], 'p2', 3.5) + text([166, 256], '엇갈린 격자', o) + line([244, 252], [264, 252], 'sm dash') + text([269, 256], '−sin x', o)
      + text([180, 430], c === 0 ? 'c = 0: 두 격자의 기울기가 모두 −sin x에 가깝다' : '번갈아 바뀌는 성분의 기울기를 재면') + text([180, 454], c === 0 ? `h = 2π/N ≈ ${num(g.h)}` : `한 점에 모은 격자는 0, 엇갈린 격자는 ±2c/h ≈ ±${num((2 * c) / g.h)}`);
  },
};
