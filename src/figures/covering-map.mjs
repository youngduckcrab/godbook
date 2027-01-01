// e(t) = exp(2πit) 를 나선으로 편 그림. Y 는 ℝ 이거나 구간 (0, 2) 이다. U 는 중심이 e(c), 길이가 L(한 바퀴가 1)인 열린 호.
// 수는 100 을 곱한 정수로 바꾸어 끝점의 비교가 반올림에 흔들리지 않게 한다.
import { circle, dot, line, math, text, claim } from '../lib/fig.mjs';
import { camera, curve, range, num } from '../lib/fig3d.mjs';
const R = 1.5; const RISE = 1.05; const LOW = -0.6; const HIGH = 2.6;
const on = (t, z) => [R * Math.cos(2 * Math.PI * t), R * Math.sin(2 * Math.PI * t), z]; const h = (t) => on(t, 1.3 + RISE * t);
// e⁻¹(U) ∩ Y 의 구간들: [아래 끝, 위 끝, 통째로 들었는가]
function pieces(c, L, Y) {
  const [C, W] = [Math.round(c * 100), Math.round(L * 50)]; const [lo, hi] = Y ? [0, 200] : [-1e9, 1e9]; const out = [];
  for (let k = -2; k <= 4; k++) { const [a, b] = [C + 100 * k - W, C + 100 * k + W]; const [p, q] = [Math.max(a, lo), Math.min(b, hi)]; if (p < q) out.push({ k, a: p / 100, b: q / 100, full: p === a && q === b }); }
  return out;
}
const hasOne = (c, L) => { const [C, W] = [Math.round(c * 100), Math.round(L * 50)]; return [0, 100].some((m) => C - W < m && m < C + W); };
export default {
  height: 418,
  controls: [{ name: 'c', label: 'U의 중심 c', min: 0, max: 1, step: 0.05, value: 0.15 }, { name: 'L', label: 'U의 길이', min: 0.1, max: 0.9, step: 0.1, value: 0.2 }, { name: 'Y', label: 'Y (0: ℝ, 1: (0, 2))', min: 0, max: 1, step: 1, value: 0 }],
  check() {
    for (let i = 0; i <= 20; i++) for (let j = 1; j <= 9; j++) for (const Y of [0, 1]) {
      const c = i / 20; const L = j / 10; const ps = pieces(c, L, Y); claim(ps.every((p, m) => !m || ps[m - 1].b < p.a), '조각은 서로소이다'); claim(ps.every((p) => p.full) === !(Y && hasOne(c, L)), 'Y = (0, 2) 에서는 U 가 1 을 품을 때만 온전하지 않은 조각이 있다');
      // U 의 점 x = e(s) 마다 조각마다 점이 하나씩 있는지 직접 센다.
      const count = new Set(); for (let m = 1; m < 40; m++) { const s = c - L / 2 + (L * m) / 40 + 1e-7; const here = ps.map((p) => [-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].filter((z) => s + z > p.a && s + z < p.b).length); if (ps.every((p) => p.full)) claim(here.every((v) => v === 1), '판마다 점이 정확히 하나'); count.add(here.reduce((a, b) => a + b, 0)); }
      if (Y && !hasOne(c, L)) claim([...count].join() === '2', '(0, 2) 에서 1 을 품지 않는 U 위의 판은 둘');
    }
  },
  draw({ c, L, Y }) {
    const cam = camera({ az: 18, el: 20, k: 62, at: [120, 322] }); const back = (p) => p[0] * cam.dir[0] + p[1] * cam.dir[1] < 0; const arc = (a, b, f) => range(a, b, Math.max(8, Math.ceil((b - a) * 72))).map(f); const ps = pieces(c, L, Y); const bad = Y && hasOne(c, L); const [lo, hi] = Y ? [0, 2] : [LOW, HIGH];
    const shown = ps.map((p) => ({ ...p, a0: Math.max(p.a, lo), b0: Math.min(p.b, hi) })).filter((p) => p.a0 < p.b0); let s = '';
    s += curve(cam, arc(0, 1, (t) => on(t, 0)), 's0', back, 's0 thin') + curve(cam, arc(c - L / 2, c + L / 2, (t) => on(t, 0)), 's3 thick', back, 's3 thick');
    const X = on(c, 0); const fib = [-1, 0, 1, 2, 3].map((k) => c + k).filter((t) => (Y ? t > 1e-9 && t < 2 - 1e-9 : t >= lo && t <= hi)); if (fib.length) s += line(cam.P(h(Math.max(...fib))), cam.P(X), 'sm dash');
    const body = arc(lo, hi, h); s += curve(cam, body, 's0 thin', back, 's0 thin');
    for (const p of shown) { const k = p.full ? 's1' : 's2'; s += curve(cam, arc(p.a0, p.b0, h), `${k} strand`, back, `${k} thick`); }
    for (const p of shown) for (const t of [p.a, p.b]) if (t >= lo && t <= hi) s += circle(cam.P(h(t)), 3.4, `hole ${p.full ? 's1' : 's2'}`);
    const one = cam.P(on(0, 0)); if (c > 0.02 && c < 0.98) s += dot(one, 'p0', 3);
    for (const t of [c - L / 2, c + L / 2]) s += circle(cam.P(on(t, 0)), 3.4, 'hole s3'); if (Y) for (const t of [0, 2]) s += circle(cam.P(h(t)), 3.4, 'hole s0');
    for (const t of fib) s += dot(cam.P(h(t)), 'p0', 4.5); s += dot(cam.P(X), 'p0', 4.5);
    s += math([one[0] - 2, one[1] + 17], '1');
    if (!Y) for (const [t, dy] of [[LOW, 1], [HIGH, -1]]) { const q = cam.P(h(t)); for (const i of [1, 2, 3]) s += circle([q[0], q[1] + dy * 5 * i], 1, 'p0 none'); }
    const o = { 'text-anchor': 'start' }; const say = bad ? ['U가 1을 품으므로 고르게 덮여 있지 않다.', '주황 조각은 U의 일부만 덮는다.'] : ['U는 고르게 덮여 있다. 파랑 조각이 판이다.', Y ? '판은 둘이고, 판마다 x 위의 점이 하나씩 있다.' : '판은 정수마다 하나이고, 판마다 x 위의 점이 하나씩 있다.'];
    return s + math([244, 60], Y ? 'Y = (0, 2)' : 'Y = ℝ', o) + math([244, 326], 'X = 𝕋', o) + text([244, 348], `x = e(${num(c)})`, o) + text([14, 388], say[0], o) + text([14, 408], say[1], o);
  },
};
