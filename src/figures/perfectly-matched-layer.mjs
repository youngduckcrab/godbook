// 예시의 층: β = 10, ℓ = 1, L = 1/2, τ = 1, h = 1/N. m 은 흡수의 평균(𝖠 = m/2). 위: m 에 대한 반사의 크기. 아래: 지금의 m 에서 격자 위의 |U_j|(나가는 파의 크기로 나눔).
import { view, line, path, rect, dot, square, triangle, text, clip, claim, near } from '../lib/fig.mjs';
const B = 10; const L = 0.5;
const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; const div = (a, b) => { const q = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / q, (a[1] * b[0] - a[0] * b[1]) / q]; }; const abs = (a) => Math.hypot(a[0], a[1]); const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]; const cis = (p) => [Math.cos(p), Math.sin(p)];
const sqrt = ([a, b]) => { const r = Math.hypot(a, b); const x = Math.sqrt((r + a) / 2); return [x, b / (2 * x)]; }; // 실수부가 양수인 제곱근 (b ≠ 0)
/** 칸의 가운데에서 잰 s 의 허수부. */
const alpha = (kind, m, N, c) => { const j = c - N; return j < 0 ? 0 : kind === 'jump' ? m : 3 * m * ((j + 0.5) / (L * N)) ** 2; };
/** x = 3/2 에서 0 인 격자의 해를 오른쪽 끝에서부터 (4)의 식으로 거슬러 올라간다. */
const lattice = (kind, m, N) => { const M = N * (1 + L); const t2 = (B / N) ** 2; const U = Array(M + 1); U[M] = [0, 0]; U[M - 1] = [1, 0]; for (let j = M - 1; j > 0; j--) { const sp = [1, alpha(kind, m, N, j)]; const sm = [1, alpha(kind, m, N, j - 1)]; const sj = [1, (sp[1] + sm[1]) / 2]; const f = sub(div(sub(U[j + 1], U[j]), sp), [-t2 * mul(sj, U[j])[0], -t2 * mul(sj, U[j])[1]]); U[j - 1] = sub(U[j], mul(sm, f)); } return U; };
/** x = 1 바로 앞의 두 값에서 나가는 파와 되돌아오는 파의 계수를 읽는다. */
const split = (U, N) => { const th = 2 * Math.asin(B / N / 2); const a = U[N - 2]; const b = U[N - 1]; const z = cis(th); const w = [0, 2 * Math.sin(th)]; return [div(sub(b, mul(a, [z[0], -z[1]])), w), div(sub(mul(a, z), b), w)]; };
const refl = (kind, m, N) => { const [o, i] = split(lattice(kind, m, N), N); return abs(i) / abs(o); };
const rho = (m, N) => { const t2 = (B / N) ** 2; const a = Math.sqrt(1 - t2 / 4); const b = sqrt([1 - ((1 - m * m) * t2) / 4, (-2 * m * t2) / 4]); return abs(div([a - b[0], -b[1]], [a + b[0], b[1]])); }; // (4)의 (i), s_* = 1 + im
const cut = (m) => Math.exp(-2 * B * m * L); // (2)의 |𝗋|
const SUP = (k) => String(k).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
const num = (x) => { if (x >= 0.001) return x.toFixed(x < 0.1 ? 4 : 3); const k = Math.floor(Math.log10(x)); return `${(x / 10 ** k).toFixed(1)} × 10${SUP(k)}`; };
const MS = Array.from({ length: 80 }, (_, i) => (i + 1) / 10); const LO = -6;
export default {
  height: 492,
  controls: [{ name: 'm', label: '흡수의 평균 m', min: 0.1, max: 8, step: 0.1, value: 2 }, { name: 'N', label: '단위길이의 칸 수 N = 1/h', min: 20, max: 200, step: 10, value: 40 }],
  check() {
    for (const [N, ...v] of [[40, 0.022, 0.18, 0.0023, 0.0014, 0.0056], [80, 0.0055, 0.058, 0.0024, 3.5e-4, 0.0014], [160, 0.0014, 0.016, 0.0025, 8.6e-5, 3.5e-4], [320, 3.5e-4, 0.004, 0.0025, 2.2e-5, 8.8e-5]]) [['jump', 2], ['jump', 8], ['quad', 0.6], ['quad', 2], ['quad', 8]].forEach(([k, m], i) => claim(near(refl(k, m, N) / v[i], 1, 0.03), `반례의 표 (N = ${N}, ${k}, m = ${m}): ${refl(k, m, N)}`));
    // 다른 길: U_0 = 1, U_M = 0 인 연립방정식을 왼쪽부터 소거하여 풀고 x = 1 앞에서 같은 비를 읽는다
    for (const N of [20, 40, 90, 200]) for (const m of [0.1, 0.6, 2, 8]) { for (const kind of ['jump', 'quad']) { const M = N * 1.5; const t2 = (B / N) ** 2; const s = (c) => [1, alpha(kind, m, N, c)]; const inv = (z) => div([1, 0], z); const C = [[0, 0]]; const Y = [[1, 0]]; for (let j = 1; j < M; j++) { const p = inv(s(j)); const q = inv(s(j - 1)); const d = [p[0] + q[0] - t2, p[1] + q[1] - (t2 * (s(j)[1] + s(j - 1)[1])) / 2]; const den = sub(d, mul(q, C[j - 1])); C.push(div(p, den)); Y.push(div(mul(q, Y[j - 1]), den)); } const U = Array(M + 1); U[M] = [0, 0]; for (let j = M - 1; j >= 0; j--) { const x = mul(C[j], U[j + 1]); U[j] = [Y[j][0] + x[0], Y[j][1] + x[1]]; } const [o, i] = split(U, N); claim(near(abs(i) / abs(o), refl(kind, m, N), 1e-9), `소거법 (N = ${N}, m = ${m}, ${kind})`); }
      // (4)의 (i): 층 안의 한 칸의 비 ξ(|ξ| < 1)를 이차방정식으로 구해 입구의 식에 넣는다
      const t = B / N; const s = [1, m]; const c = mul(mul(s, s), [(-t * t) / 2, 0]); const h = [1 + c[0], c[1]]; const q = mul(h, h); const g = sqrt([q[0] - 1, q[1]]); let x = [h[0] + g[0], h[1] + g[1]]; if (abs(x) > 1) x = [h[0] - g[0], h[1] - g[1]]; const sj = [1, m / 2]; const z = cis(2 * Math.asin(t / 2)); const e = div([x[0] - 1, x[1]], s); const k = [1 - e[0] - t * t * sj[0], -e[1] - t * t * sj[1]]; const r = div(sub([z[0], -z[1]], k), sub(k, z)); claim(near(abs(r), rho(m, N), 1e-10) && abs(r) < 1, `(4)의 반사 계수 (N = ${N}, m = ${m})`); }
    for (const [m, v] of [[0.1, 0.37], [0.3, 0.05], [0.6, 0.0025], [1, 4.5e-5]]) { claim(near(cut(m) / v, 1, 0.02), '|r| 의 표'); claim(near(refl('quad', m, 4000) / cut(m), 1, 0.02), '칸을 줄이면 |r| 로 간다'); }
  },
  draw({ m, N }) {
    const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' }; const J = MS.map((a) => refl('jump', a, N)); const Q = MS.map((a) => refl('quad', a, N)); const lg = (r) => Math.max(LO - 1, Math.log10(r)); let s = '';
    const v = view({ x: [0, 8], y: [LO, 0], left: 42, width: 304, top: 54, ky: 28 }); for (let y = LO; y <= 0; y++) s += line(v.P([0, y]), v.P([8, y]), y === LO ? 'sm' : 'sm hair') + (y % 2 === 0 ? text([v.X(0) - 6, v.Y(y) + 4], y ? `10${SUP(y)}` : '1', e) : ''); s += line(v.P([0, LO]), v.P([0, 0]), 'sm');
    const cv = (f) => path(MS.map((a, i) => v.P([a, lg(f(a, i))])), ''); const pt = (f, c) => cv(f).replace('class=""', `class="${c}"`);
    s += clip(42, 52, 306, 172, pt((a) => rho(a, N), 's1 thin') + pt((a, i) => Q[i], 's3 thick') + pt((a, i) => J[i], 's1 thick') + pt((a) => cut(a), 's2 dash thick')) + line(v.P([m, LO]), v.P([m, 0]), 's0 thin');
    const rj = refl('jump', m, N); const rq = refl('quad', m, N); const rc = cut(m); if (rc > 10 ** LO) s += square(v.P([m, lg(rc)]), 'p2', 4); s += triangle(v.P([m, lg(rq)]), 'p3', 5.8) + dot(v.P([m, lg(rj)]), 'p1', 4.6);
    for (const a of [0, 2, 4, 6]) s += text([v.X(a), v.Y(LO) + 16], String(a)); s += text([v.X(8), v.Y(LO) + 16], 'm', e);
    const w = view({ x: [0, 1.5], y: [0, 1.5], left: 42, width: 304, top: 276, ky: 84 }); s += rect(w.X(1), w.Y(1.5), w.X(1.5) - w.X(1), w.Y(0) - w.Y(1.5), 'f0 none'); for (const y of [0, 0.5, 1]) s += line(w.P([0, y]), w.P([1.5, y]), y ? 'sm hair' : 'sm') + text([w.X(0) - 6, w.Y(y) + 4], String(y), e); s += line(w.P([0, 0]), w.P([0, 1.5]), 'sm');
    for (const [kind, c] of [['quad', 's3 thick'], ['jump', 's1 thick']]) { const U = lattice(kind, m, N); const a = abs(split(U, N)[0]); s += path(U.map((u, j) => w.P([j / N, abs(u) / a])), c); }
    for (const [x, l] of [[0, '0'], [0.5, '0.5'], [1, '1']]) s += text([w.X(x), w.Y(0) + 16], l); s += text([w.X(1.5), w.Y(0) + 16], 'x', e) + text([w.X(1.25), w.Y(1.5) + 15], '흡수층') + text([w.X(0), 269], '격자 위의 파동의 크기 |U|', o);
    const best = (a) => MS[a.indexOf(Math.min(...a))].toFixed(1);
    return s + line([14, 10], [34, 10], 's2 dash thick') + text([39, 14], '층을 끊은 반사 |r|', o) + line([178, 10], [198, 10], 's1 thin') + text([203, 14], '끝없는 층의 격자 반사 (4)', o) + line([14, 32], [34, 32], 's1 thick') + text([39, 36], '격자: 바로 켠 흡수', o) + line([178, 32], [198, 32], 's3 thick') + text([203, 36], '격자: 천천히 켠 흡수', o)
      + text([180, 440], `m = ${m.toFixed(1)}: |r| ${num(rc)}, 바로 ${num(rj)}, 천천히 ${num(rq)}`) + text([180, 463], `반사가 가장 작은 m: 바로 켜면 ${best(J)}, 천천히 켜면 ${best(Q)}`) + text([180, 484], `한 파장에 칸 약 ${((2 * Math.PI * N) / B).toFixed(0)}개`);
  },
};
