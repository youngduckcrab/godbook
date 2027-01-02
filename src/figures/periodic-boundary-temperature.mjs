// 온도파 w(x, t) = e^{−ax} sin(ωt − ax), a = √(ω/2). 위는 한 시각의 깊이에 따른 온도, 아래는 끝과 고른 깊이 x = qπ/a 의 온도가 한 주기 동안 변하는 모양(깊은 쪽은 e^{ax} 배로 키운 것).
import { view, line, path, dot, square, math, text, claim, near } from '../lib/fig.mjs';
const up = (s) => `<tspan class="sub" dy="-4.5">${s}</tspan><tspan dy="4.5">&#8203;</tspan>`; const sub = (s) => `<tspan class="sub" dy="3">${s}</tspan><tspan dy="-3">&#8203;</tspan>`;
const pi = Math.PI; const W = (x, t, o) => { const a = Math.sqrt(o / 2); return Math.exp(-a * x) * Math.sin(o * t - a * x); };
const dec = (x, k = 3) => (Math.abs(x) < 0.5 * 10 ** -k ? '0' : x.toFixed(k)).replace('-', '−'); const pil = (q) => (near(q, 1) ? 'π' : `${+q.toFixed(2)}π`);
export default {
  height: 404,
  controls: [{ name: 'p', label: '위상 ωt ÷ π', min: 0, max: 2, step: 0.05, value: 0.5 }, { name: 'o', label: '진동수 ω', min: 0.5, max: 8, step: 0.5, value: 2 }, { name: 'q', label: '깊이 ax ÷ π', min: 0.05, max: 1.25, step: 0.05, value: 0.5 }],
  check() {
    for (let i = 1; i <= 16; i++) { const o = i / 2; const a = Math.sqrt(o / 2); for (const x of [0.2, 1, 3]) for (const t of [0, 0.3, 1.1]) { const e = 1e-3; claim(near((W(x, t + e, o) - W(x, t - e, o)) / (2 * e), (W(x + e, t, o) - 2 * W(x, t, o) + W(x - e, t, o)) / (e * e), 1e-3), `열방정식 (ω = ${o})`); claim(Math.abs(W(x, t, o)) <= Math.exp(-a * x), '포락선'); }
      for (const t of [0.1, 0.7]) { claim(near(W(pi / a, t, o), -Math.exp(-pi) * Math.sin(o * t), 1e-12), '(3) 뒤집히는 깊이'); const e = 1e-5; claim(near(-(4 * W(e, t, o) - 3 * W(0, t, o) - W(2 * e, t, o)) / (2 * e), Math.sqrt(o) * Math.sin(o * t + pi / 4), 1e-5), '(4)의 열류'); } claim((1.25 * pi) / a < 8, '고른 깊이가 그림 안에 든다'); }
  },
  draw({ p, o, q }) {
    const a = Math.sqrt(o / 2); const th = p * pi; const x = (q * pi) / a; const amp = Math.exp(-q * pi); const val = amp * Math.sin(th - q * pi);
    const v = view({ x: [0, 8], y: [-1.1, 1.1], left: 30, width: 308, top: 8, ky: 72 }); const w = view({ x: [0, 2], y: [-1.1, 1.1], left: 30, width: 308, top: 206, ky: 52 }); const P = v.P; const st = { 'text-anchor': 'start' }; const g = Array.from({ length: 201 }, (_, i) => (i / 200) ** 1.5 * 8); const c = Array.from({ length: 101 }, (_, i) => i / 50);
    return line(P([0, 0]), P([8, 0]), 'sm') + line(P([0, -1.1]), P([0, 1.1]), 'sm') + [1, -1].map((s) => path(g.map((y) => P([y, s * Math.exp(-a * y)])), 's3 dash thin')).join('') + line(P([pi / a, -0.45]), P([pi / a, 0.45]), 'sm dash') + text([v.X(pi / a), v.Y(-0.45) + 14], 'π/a')
      + path(g.map((y) => P([y, Math.exp(-a * y) * Math.sin(th - a * y)])), 's1') + square(P([0, Math.sin(th)]), 'p2', 4.2) + dot(P([x, val]), 'p1', 4.5) + text([v.X(0) - 9, v.Y(1) + 4], '1') + text([v.X(0) - 9, v.Y(0) + 4], '0') + text([v.X(0) - 11, v.Y(-1) + 4], '−1') + math([v.X(8) + 9, v.Y(0) + 4], 'x')
      + line([196, 24], [218, 24], 's1') + text([224, 28], '시각 t의 온도 w', st) + line([196, 44], [218, 44], 's3 dash thin') + text([224, 48], `±e${up('−ax')}`, st)
      + line(w.P([0, 0]), w.P([2, 0]), 'sm') + line(w.P([0, -1.1]), w.P([0, 1.1]), 'sm') + line(w.P([p, -1.1]), w.P([p, 1.1]), 'sm dash') + path(c.map((s) => w.P([s, Math.sin(s * pi)])), 's2') + path(c.map((s) => w.P([s, Math.sin((s - q) * pi)])), 's1') + square(w.P([p, Math.sin(th)]), 'p2', 4.2) + dot(w.P([p, Math.sin(th - q * pi)]), 'p1', 4.5)
      + text([w.X(0) - 9, w.Y(1) + 4], '1') + text([w.X(0) - 9, w.Y(0) + 4], '0') + text([w.X(0) - 11, w.Y(-1) + 4], '−1') + [[0, '0'], [1, 'π'], [2, '2π']].map(([s, n]) => text([w.X(s), w.Y(-1.1) + 15], n)).join('') + math([w.X(1.5), w.Y(-1.1) + 15], 'ωt')
      + square([42, 352], 'p2', 4.2) + text([52, 356], '끝의 온도', st) + dot([132, 352], 'p1', 4.5) + text([142, 356], `깊이 x = ${dec(x, 2)}의 온도 × e${up('ax')}`, st)
      + text([180, 376], `이 깊이의 흔들림의 크기 e${up('−ax')} = ${dec(amp)}`) + text([180, 396], `끝보다 늦은 위상 ax = ${pil(q)}${near(q, 1) ? ' (끝과 정반대)' : ''}`);
  },
};
