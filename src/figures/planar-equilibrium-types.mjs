// 위: (tr A, det A) 평면의 구역과 지금의 자리. 아래: 그 대각합과 행렬식을 갖는 행렬 하나의 궤도(4차 룽게–쿠타).
// A = [[t/2, s], [1, t/2]], s = t²/4 − det 로 두면 tr A = t, det A = det 이고 그림이 끊기지 않고 바뀐다.
import { view, line, path, rect, dot, arrow, math, text, clip, claim, near } from '../lib/fig.mjs';
const matrix = (t, D) => [[t / 2, (t * t) / 4 - D], [1, t / 2]];
const F = (A, [x, y]) => [A[0][0] * x + A[0][1] * y, A[1][0] * x + A[1][1] * y];
const EPS = 1e-9;
function kind(t, D) {
  if (near(D, 0)) return ['det A = 0', '종류를 정하지 않는다', t > EPS ? '불안정' : '(2)로는 판정되지 않는다'];
  if (D < 0) return ['안장형', '음수와 양수', '불안정'];
  if (near(t, 0)) return ['중심형', '순허수 둘', '안정 (점근 안정은 아님)'];
  return [4 * D <= t * t + EPS ? '마디형' : '나선형', 4 * D <= t * t + EPS ? (t < 0 ? '음수 둘' : '양수 둘') + (near(4 * D, t * t) ? ' (중근)' : '') : '켤레 복소수 둘', t < 0 ? '점근 안정' : '불안정'];
}
// 상자 밖에서는 멈춘다. 시간을 거꾸로 돌리면 h < 0.
function orbit(A, p, T, h) {
  const out = [p]; const add = (a, b, k) => [a[0] + k * b[0], a[1] + k * b[1]];
  for (let i = 0; i < T / Math.abs(h); i++) { const a = F(A, p); const b = F(A, add(p, a, h / 2)); const c = F(A, add(p, b, h / 2)); const e = F(A, add(p, c, h)); p = [p[0] + (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + e[0]), p[1] + (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + e[1])]; if (Math.max(Math.abs(p[0]), Math.abs(p[1])) > 2.2 || Math.hypot(...p) < 0.01) break; out.push(p); }
  return out;
}
export default {
  height: 424,
  controls: [{ name: 't', label: '대각합 tr A', min: -3, max: 3, step: 0.1, value: -0.6 }, { name: 'D', label: '행렬식 det A', min: -1.5, max: 3, step: 0.1, value: 1.4 }],
  check() {
    for (let i = -30; i <= 30; i++) for (let j = -15; j <= 30; j++) {
      const t = i / 10; const D = j / 10; const A = matrix(t, D); claim(near(A[0][0] + A[1][1], t) && near(A[0][0] * A[1][1] - A[0][1] * A[1][0], D), '대각합과 행렬식');
      const want = j === 0 ? 'det A = 0' : j < 0 ? '안장형' : i === 0 ? '중심형' : 40 * j <= i * i ? '마디형' : '나선형'; claim(kind(t, D)[0] === want, `종류 (tr = ${t}, det = ${D})`);
    }
    const o = orbit(matrix(0, 1.4), [1, 0], (2 * Math.PI) / Math.sqrt(1.4), (2 * Math.PI) / Math.sqrt(1.4) / 400); claim(o.some((p, i) => i > 390 && near(p[0], 1, 1e-4) && near(p[1], 0, 2e-2)), '중심형의 주기 2π/√det');
  },
  draw({ t, D }) {
    const v = view({ x: [-3.4, 3.4], y: [-1.8, 3.4], left: 10, top: 8, width: 340, ky: 33 });
    const par = Array.from({ length: 69 }, (_, i) => -3.4 + i / 10).map((x) => v.P([x, (x * x) / 4]));
    const top = [v.P([3.4, 3.4]), v.P([-3.4, 3.4])];
    let s = path([...par, ...top], 'f3 none', true) + rect(v.X(-3.4), v.Y(0), 340, v.Y(-1.8) - v.Y(0), 'f2 none') + path(par, 's3') + line(v.P([-3.4, 0]), v.P([3.4, 0]), 's0 thin') + line(v.P([0, -1.8]), v.P([0, 3.4]), 's0 thin')
      + math([346, v.Y(0) + 17], 'tr A', { 'text-anchor': 'end' }) + math([v.X(0) - 7, v.Y(3.4) + 13], 'det A', { 'text-anchor': 'end' })
      + text([v.X(-2.2), v.Y(-1.2) + 4], '안장형') + text([v.X(-2.9), v.Y(0.6) + 4], '마디형') + text([v.X(2.9), v.Y(0.6) + 4], '마디형') + text([v.X(-1.9), v.Y(2.3)], '나선형') + text([v.X(1.9), v.Y(2.3)], '나선형')
      + dot(v.P([t, D]), 'p2', 7);
    const A = matrix(t, D); const w = view({ x: [-1.6, 1.6], y: [-1.6, 1.6], left: 8, top: 196, width: 216 }); let g = '';
    const put = (o, c, at) => { if (o.length < 6) return; let m = o.findIndex((z, j) => j > 2 && Math.hypot(...z) < 1 !== Math.hypot(...o[0]) < 1); if (m < 0) m = Math.floor(o.length / 2); if (at !== undefined) m = at; const f = F(A, o[m]); g += path(o.filter((_, j) => j % 2 === 0).map(w.P), `${c} thin`) + arrow(w.P(o[m]), [f[0], -f[1]], `p${c[1]}`, 5); };
    const both = (p, c, T = 9) => { const back = orbit(A, p, T, -0.04).reverse(); put([...back, ...orbit(A, p, T, 0.04).slice(1)], c, near(D, 0) ? back.length - 1 : undefined); };
    const S = (t * t) / 4 - D;
    if (near(t, 0) && D > EPS) for (const r of [0.35, 0.7, 1.05, 1.4]) { const P = (2 * Math.PI) / Math.sqrt(D); const k = D > 1 ? 1 / Math.sqrt(D) : 1; put([...orbit(A, [0, r * k], P, P / 200), [0, r * k]], 's1'); }
    else if (S < -EPS) for (const a of [0, 1, 2, 3]) both([0.55 * Math.cos((a * Math.PI) / 2), 0.55 * Math.sin((a * Math.PI) / 2)], 's1', 12);
    else {
      // 같은 궤도를 두 번 그리지 않게 시작점을 고른다. 안장형은 고유벡터 사이의 네 부분에서, det A = 0 이면 평형점의 직선을 따라 고른다.
      const unit = (r) => [r / Math.hypot(r, 1), 1 / Math.hypot(r, 1)]; const r = Math.sqrt(Math.max(0, S)); const [e1, e2] = [unit(r), unit(-r)];
      if (D < -EPS) for (const i of [1, -1]) for (const j of [1, -1]) for (const k of [0.25, 0.6]) both([k * (i * e1[0] + j * e2[0]), k * (i * e1[1] + j * e2[1])], 's1');
      else if (near(D, 0) && near(t, 0)) for (const x of [-1.2, -0.8, -0.4, 0.4, 0.8, 1.2]) both([x, 0], 's1', 20);
      else if (near(D, 0)) { const [e, u] = t > 0 ? [e2, e1] : [e1, e2]; for (const k of [-1.4, -0.7, 0.7, 1.4]) for (const j of [0.8, -0.8]) both([k * e[0] + j * u[0], k * e[1] + j * u[1]], 's1'); }
      else for (let j = 0; j < 12; j++) { const a = (Math.PI * (j + 0.5)) / 6; both([0.8 * Math.cos(a), 0.8 * Math.sin(a)], 's1'); }
      // 고유벡터 방향의 직선 궤도
      for (const r of near(S, 0) ? [0] : [Math.sqrt(S), -Math.sqrt(S)]) { const l = Math.hypot(r, 1); for (const e of [0.8, -0.8]) if (!near(t / 2 + r, 0)) both([(e * r) / l, e / l], 's2'); }
      if (near(D, 0)) { const r = near(t, 0) ? 0 : -t / 2; const l = Math.hypot(r, 1); g += line(w.P([(3 * r) / l, 3 / l]), w.P([(-3 * r) / l, -3 / l]), 's0 dash'); } // 평형점으로 이루어진 직선
    }
    const [name, roots, st] = kind(t, D); const f = (x) => (Math.round(x * 100) / 100 + 0).toFixed(1).replace('-', '−'); const o = { 'text-anchor': 'start' };
    const lines = [near(D, 0) ? '종류를 정하지 않음' : name, st.startsWith('안정 ') ? '안정' : st.startsWith('(2)') ? '(2)로는' : st, st.startsWith('안정 ') ? '점근 안정은 아님' : st.startsWith('(2)') ? '판정되지 않는다' : ''];
    return s + rect(8, 196, 216, 216, 'sm') + clip(8, 196, 216, 216, g) + dot(w.P([0, 0]), 'p0', 4)
      + math([236, 222], `tr A = ${f(t)}`, o) + math([236, 246], `det A = ${f(D)}`, o)
      + text([236, 284], lines[0], o) + text([236, 306], lines[1], o) + text([236, 326], lines[2], o)
      + text([236, 364], '특성다항식의 근', o) + text([236, 384], roots === '종류를 정하지 않는다' ? '0과 tr A' : roots, o);
  },
};
