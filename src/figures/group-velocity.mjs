// 예시의 파군: c = m = 1, 진폭 𝔞(ξ) = exp(−1/(1 − (ξ − 0.1)²/0.09)). 속도 v 로 가는 관찰자가 보는 값과 (2)의 어림을 견준다.
import { view, line, path, dot, rect, text, claim, near } from '../lib/fig.mjs';
const TAU = 2 * Math.PI; const amp = (x) => { const s = (x - 0.1) / 0.3; return Math.abs(s) >= 1 ? 0 : Math.exp(-1 / (1 - s * s)); }; const om = (x) => Math.sqrt((TAU * x) ** 2 + 1);
const table = (M) => Array.from({ length: M - 1 }, (_, i) => { const x = -0.2 + (0.6 * (i + 1)) / M; return [x, (amp(x) * 0.6) / M, om(x)]; });
const val = (tb, x, t) => { let s = 0; for (const [k, a, w] of tb) s += a * Math.cos(TAU * k * x - w * t); return s; }; // 매끄럽고 양 끝에서 0 이므로 사다리꼴 공식이 아주 정확하다
const xiv = (v) => v / (TAU * Math.sqrt(1 - v * v)); const env = (v, t) => (Math.abs(v) >= 1 ? 0 : amp(xiv(v)) * Math.sqrt(TAU / (t * 4 * Math.PI ** 2 * (1 - v * v) ** 1.5)));
const app = (v, t) => env(v, t) * Math.cos(Math.sqrt(1 - v * v) * t + Math.PI / 4); const gv = (x) => (TAU * x) / om(x); const LO = gv(-0.2); const HI = gv(0.4);
const TB = table(100); const f4 = (x) => x.toFixed(4).replace('-', '−').replace(/^−(0\.0+)$/, '$1'); const f2 = (x) => x.toFixed(2).replace('-', '−');
export default {
  height: 318,
  controls: [{ name: 't', label: '시각 t', min: 0, max: 40, step: 0.5, value: 25 }, { name: 'v', label: '관찰자의 속도 v', min: -1.1, max: 1.1, step: 0.05, value: 0.5 }],
  check() {
    const big = table(3000); for (const [t, a, b] of [[50, 0.012828, 0.012816], [200, -0.002416, -0.002317], [800, -0.002484, -0.002492], [3200, 0.000612, 0.000611]]) claim(near(val(big, -t / 2, t), a, 6e-7) && near(app(-0.5, t), b, 6e-7), `예시의 표 (t = ${t})`);
    claim(near(LO, -0.78, 5e-3) && near(HI, 0.93, 5e-3) && near(xiv(-0.5), -0.0919, 5e-5), '군속도의 범위');
    for (const [x, t] of [[0, 0], [44, 40], [-44, 40], [13, 31], [-20, 25]]) claim(near(val(TB, x, t), val(big, x, t), 1e-7), '적분의 어림');
    for (let i = -19; i < 20; i++) { const v = i / 20; const x = xiv(v); claim(near((om(x + 1e-5) - om(x - 1e-5)) / 2e-5 / TAU, v, 1e-8), 'ξ_v 의 군속도'); claim(near((om(x + 1e-3) + om(x - 1e-3) - 2 * om(x)) / 1e-6, 4 * Math.PI ** 2 * (1 - v * v) ** 1.5, 2e-3), 'ω″(ξ_v)'); }
    for (let t = 10; t <= 40; t += 5) for (let i = -22; i <= 22; i++) { const v = i / 20; claim(Math.abs(val(TB, v * t, t) - (Math.abs(v) >= 1 ? 0 : app(v, t))) <= 0.5 / t, '(1), (2)의 오차'); }
  },
  draw({ t, v: q }) {
    const X = 45; const xs = Array.from({ length: 451 }, (_, i) => -X + i / 5); const ys = xs.map((x) => val(TB, x, t)); const m = Math.max(...ys.map(Math.abs)); const big = t >= 10 ? Math.max(m, ...xs.filter((x) => Math.abs(x) < t).map((x) => env(x / t, t))) : m; const now = val(TB, q * t, t);
    const v = view({ x: [-X, X], y: [-1.15, 1.15], left: 12, width: 336, top: 26, ky: 68 }); const P = v.P; const o = { 'text-anchor': 'start' }; const late = t >= 10; const fast = Math.abs(q) >= 1 - 1e-9; const k = fast ? 0 : xiv(q); const has = !fast && amp(k) > 0;
    const es = xs.filter((x) => Math.abs(x) < t); const px = v.X(q * t);
    return rect(v.X(LO * t), v.top, v.X(HI * t) - v.X(LO * t), v.height, 'f1 none') + line(P([-X, 0]), P([X, 0]), 'sm') + (t > 0 ? [-1, 1].map((e) => line(P([e * t, -1.15]), P([e * t, 1.15]), 's0 dash thin')).join('') : '')
      + (late ? path(es.map((x) => P([x, env(x / t, t) / big])), 's2 dash') + path(es.map((x) => P([x, -env(x / t, t) / big])), 's2 dash') : '') + path(xs.map((x, i) => P([x, ys[i] / big])), 's1') + line([px, v.top], [px, v.top + v.height], 's3 thick') + dot(P([q * t, now / big]), 'p3', 5)
      + (t >= 7 ? text([v.X(-t), 18], '−ct') + text([v.X(t), 18], 'ct') : '') + text([Math.max(34, Math.min(326, px)), v.top + v.height + 15], 'x = vt') 
      + [-40, -20, 0, 20, 40].map((x) => text([v.X(x), v.top + v.height + 32], String(x).replace('-', '−'))).join('')
      + text([180, 236], `가장 큰 |u| = ${m.toFixed(3)} (세로 배율은 시각마다 맞추었다)`)
      + text([180, 258], t === 0 ? 't = 0: 모든 물결이 아직 원점 둘레에 겹쳐 있다' : `u(vt, t) = ${f4(now)}${late ? `,  (2)의 어림 ${fast ? '없음' : f4(app(q, t))}` : ''}`)
      + text([180, 280], fast ? '|v| ≥ c: 군속도가 v인 주파수가 없다' : `군속도가 v인 주파수 ξ_v = ${k.toFixed(3).replace('-', '−')}`.replace('ξ_v', 'ξ<tspan class="sub" dy="3">v</tspan><tspan dy="-3">&#8203;</tspan>')) + text([180, 302], fast ? '(1): |u(vt, t)| ≤ C/t' : has ? '파군에 든 주파수이다: 크기가 1/√t 정도로 준다' : '파군에 없는 주파수이다: |u(vt, t)| ≤ C/t');
  },
};
