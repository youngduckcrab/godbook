// ℓ = c = 1, 처음 모양 A sin πx, 처음 속도 0. 힘 u³ 과 −u³ 의 해를 차분법으로 어림해 나란히 그린다. E₀ = π²A²/4 − 3A⁴/32 는 힘 u³ 의 에너지이다.
import { view, line, path, text, clip, claim, near } from '../lib/fig.mjs';
const N = 400; // ck = h 인 도약법에 힘을 더한 것
const run = (A, e, t, M = N) => { const J = Math.round(t * M); const k2 = 1 / M / M; let a = Float64Array.from({ length: M + 1 }, (_, i) => (i % M ? A * Math.sin((Math.PI * i) / M) : 0)); let b = a.map((y, i) => (i % M ? (a[i + 1] + a[i - 1]) / 2 + (e * k2 * y ** 3) / 2 : 0)); if (J === 0) return { u: a };
  for (let j = 1; j < J; j++) { const n = new Float64Array(M + 1); let m = 0; for (let i = 1; i < M; i++) { n[i] = b[i + 1] + b[i - 1] - a[i] + e * k2 * b[i] * b[i] * b[i]; const z = Math.abs(n[i]); if (z > m) m = z; } if (m > 1e4) return { end: (j + 1) / M }; a = b; b = n; } return { u: b, a }; };
const E0 = (A) => (Math.PI ** 2 * A * A) / 4 - (3 * A ** 4) / 32; const AC = Math.PI * Math.sqrt(8 / 3);
export default {
  height: 296,
  controls: [{ name: 'A', label: '처음 크기 A', min: 1, max: 8, step: 0.1, value: 6 }, { name: 't', label: '시각 t', min: 0, max: 1, step: 0.01, value: 0.28 }],
  check() {
    for (const A of [1, 4, 5.1, 5.2, 6, 8]) { let s = 0; const M = 2000; for (let i = 0; i < M; i++) { const x = (i + 0.5) / M; s += ((A * Math.PI * Math.cos(Math.PI * x)) ** 2 / 2 - (A * Math.sin(Math.PI * x)) ** 4 / 4) / M; } claim(near(s, E0(A), 1e-8) && E0(A) < 0 === A > AC, `E₀ (A = ${A})`); }
    claim(near(E0(6), -32.7, 0.05) && near(E0(4), 15.5, 0.05), '예시의 E₀'); claim(near(run(6, 1, 1).end, 0.35, 0.008) && near(run(4, 1, 1).end, 0.71, 0.008), '예시의 시각');
    for (const A of [4, 6, 8]) for (const t of [0.3, 1]) { const { u, a } = run(A, -1, t); let s = 0; for (let i = 0; i < N; i++) { const m = (u[i] + u[i + 1] + a[i] + a[i + 1]) / 4; s += (((u[i] - a[i]) * N) ** 2 / 2 + (((u[i + 1] - u[i] + a[i + 1] - a[i]) / 2) * N) ** 2 / 2 + m ** 4 / 4) / N; } const e = (Math.PI ** 2 * A * A) / 4 + (3 * A ** 4) / 32; claim(near(s / e, 1, 0.02), `힘이 −u³ 일 때의 에너지 (A = ${A}, t = ${t}): ${s / e}`); }
  },
  draw({ A, t }) {
    let s = ''; const e0 = E0(A); let end;
    [1, -1].forEach((e, k) => {
      const v = view({ x: [0, 1], y: [-10, 24], left: 30 + k * 172, width: 140, top: 28, ky: 4.8 }); const P = v.P; const R = run(A, e, t); if (e > 0) end = R.end; const xs = Array.from({ length: 101 }, (_, i) => i / 100);
      s += line(P([0, 0]), P([1, 0]), 'sm') + line(P([0, -10]), P([0, 24]), 'sm') + line(P([1, -10]), P([1, 24]), 'sm') + text([v.X(0.5), 18], e > 0 ? '힘 u³' : '힘 −u³') + [-10, 0, 10, 20].map((y) => line(P([-0.03, y]), P([0, y]), 'sm') + (k ? '' : text([v.X(0) - 7, v.Y(y) + 4], String(y).replace('-', '−'), { 'text-anchor': 'end' }))).join('')
        + path(xs.map((x) => P([x, A * Math.sin(Math.PI * x)])), 'sm dash') + (R.u ? clip(v.X(0) - 3, v.top, 146, v.height, path([...R.u].filter((_, i) => i % 4 === 0).map((y, i) => P([i / 100, Math.min(y, 400)])), e > 0 ? 's2 thick' : 's1 thick')) : text([v.X(0.5), v.Y(15)], '계산한 값이') + text([v.X(0.5), v.Y(11.5)], '10⁴을 넘었다'));
      if (R.u && Math.max(...R.u) > 24) s += text([v.X(0.5), v.Y(-6)], `가장 큰 값 약 ${Math.round(Math.max(...R.u))}`);
    });
    return s + text([180, 216], `힘 u³의 에너지 E₀ = ${e0.toFixed(1).replace('-', '−')} ${e0 < 0 ? '< 0' : '> 0'}   (경계는 A ≈ 5.13)`) + text([180, 239], e0 < 0 ? '(2)에 의해 유한한 시각에 폭발한다' : '(2)는 이 자료에 대하여 아무 말도 하지 않는다')
      + text([180, 262], end ? `힘 u³: 시각 약 ${end.toFixed(2)}에 |u|가 10⁴을 넘는다(차분법의 어림)` : `힘 u³: 이 시각까지 계산한 값이 10⁴을 넘지 않았다`) + text([180, 285], '힘 −u³: 해가 모든 시각에 있고 유계이다');
  },
};
