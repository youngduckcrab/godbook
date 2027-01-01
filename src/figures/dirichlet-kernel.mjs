// D_N(t) = 1 + 2Σcos nt 의 그래프. 파랑은 0 위, 주황은 0 아래의 넓이. 점선은 ±1/|sin(t/2)|.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const D = (N, t) => { let s = 1; for (let n = 1; n <= N; n++) s += 2 * Math.cos(n * t); return s; };
export default {
  height: 334,
  controls: [{ name: 'N', label: 'N 바꾸기', min: 0, max: 8, step: 1, value: 4 }],
  check() {
    for (let N = 0; N <= 8; N++) {
      let I = 0; const K = 2000; for (let i = 0; i < K; i++) { const t = -PI + (2 * PI * (i + 0.5)) / K; const y = D(N, t); I += (y * 2 * PI) / K; claim(near(y, Math.sin((N + 0.5) * t) / Math.sin(t / 2), 1e-8) && Math.abs(y) <= 2 * N + 1 && Math.abs(y) <= 1 / Math.abs(Math.sin(t / 2)) + 1e-9 && 1 / Math.abs(Math.sin(t / 2)) <= 6 / Math.abs(t), `몫의 꼴과 어림 (N = ${N})`); }
      claim(near(I, 2 * PI, 1e-9) && D(N, 0) === 2 * N + 1 && near(D(N, PI), N % 2 ? -1 : 1), '적분과 0, π 에서의 값'); for (let j = 1; j <= N; j++) claim(near(D(N, (2 * PI * j) / (2 * N + 1)), 0), '영점');
    }
  },
  draw({ N }) {
    const v = view({ x: [-PI, PI], y: [-4.2, 17.8], left: 34, top: 8, width: 296, ky: 12.4 }); const P = v.P; const z0 = (2 * PI) / (2 * N + 1);
    const K = 360; const ts = Array.from({ length: K + 1 }, (_, i) => -PI + (2 * PI * i) / K); let s = '';
    // 영점 사이마다 부호에 따라 칠한다
    const cuts = [-PI]; for (let j = -N; j <= N; j++) if (j !== 0) cuts.push(j * z0); cuts.push(PI);
    for (let i = 0; i + 1 < cuts.length; i++) { const [a, b] = [cuts[i], cuts[i + 1]]; const pos = D(N, (a + b) / 2) > 0; const m = Math.max(6, Math.round((b - a) * 24)); s += path([P([a, 0]), ...Array.from({ length: m + 1 }, (_, k) => a + ((b - a) * k) / m).map((t) => P([t, D(N, t)])), P([b, 0])], `${pos ? 'f1' : 'f2'} none`, true); }
    let env = ''; for (const g of [1, -1]) for (const u of [1, -1]) env += path(Array.from({ length: 90 }, (_, i) => 0.1 + ((PI - 0.1) * i) / 89).map((t) => P([u * t, g / Math.sin(t / 2)])), 'sm dash');
    s += line(P([-PI, 0]), P([PI, 0]), 'sm') + line(P([0, -4.2]), P([0, 17.8]), 'sm') + clip(34, 8, 296, v.height, env) + path(ts.map((t) => P([t, D(N, t)])), 's1') + dot(P([0, 2 * N + 1]), 'p1', 4.5) + text([v.X(0) + 10, v.Y(2 * N + 1) + (N > 7 ? 5 : -4)], String(2 * N + 1), { 'text-anchor': 'start' });
    if (N > 0) for (const g of [1, -1]) s += dot(P([g * z0, 0]), 'p0', 3.4);
    const o = { 'text-anchor': 'start' };
    return s + text([v.X(-PI), v.Y(0) + 31], '−π') + text([v.X(PI), v.Y(0) + 31], 'π') + math([v.X(PI) + 14, v.Y(0) + 5], 't')
      + line([46, 40], [68, 40], 's1') + math([74, 44], `D_{${N}}(t)`, o) + line([46, 64], [68, 64], 'sm dash') + text([74, 68], '±1/|sin(t/2)|', o)
      + text([226, 60], N > 0 ? '0에 가장 가까운' : '영점이 없다', o) + (N > 0 ? text([226, 78], `영점 ±2π/${2 * N + 1}`, o) : '')
      + text([180, 302], N > 0 ? '파란 넓이 − 주황 넓이 = 2π' : '파란 넓이 = 2π') + text([180, 322], `N = ${N}일 때 D${'₀₁₂₃₄₅₆₇₈'[N]}(0) = ${2 * N + 1}, D${'₀₁₂₃₄₅₆₇₈'[N]}(π) = ${N % 2 ? '−1' : '1'}`);
  },
};
