// 표의 열일곱 군을 식 그대로 무늬 하나(깃발)에 적용한다. 회전 중심, 거울, 미끄럼 거울은 군의 원소에서 구한다.
import { view, line, path, raw, rect, dot, square, triangle, text, clip, claim, near } from '../lib/fig.mjs';
const H = Math.sqrt(3) / 2; const Z2 = [[1, 0], [0, 1]]; const HEX = [[1, 0], [-0.5, H]];
const K = [1, 0, 0, -1]; const W = [0, 1, 1, 0]; const J = [-0.5, H, H, 0.5]; const mJ = J.map((x) => -x);
// 이름, 격자, m, 반사 행렬, w, r
const G = [
  ['p1', Z2, 1, null, null, 0], ['p2', Z2, 2, null, null, 0], ['p3', HEX, 3, null, null, 0], ['p4', Z2, 4, null, null, 0], ['p6', HEX, 6, null, null, 0],
  ['pm', Z2, 1, K, [0, 0], 1], ['pg', Z2, 1, K, [0.5, 0], 0], ['cm', Z2, 1, W, [0, 0], 1], ['pmm', Z2, 2, K, [0, 0], 2], ['pmg', Z2, 2, K, [0.5, 0], 1], ['pgg', Z2, 2, K, [0.5, 0.5], 0], ['cmm', Z2, 2, W, [0, 0], 2],
  ['p3m1', HEX, 3, mJ, [0, 0], 3], ['p31m', HEX, 3, J, [0, 0], 3], ['p4m', Z2, 4, K, [0, 0], 4], ['p4g', Z2, 4, K, [0.5, 0.5], 2], ['p6m', HEX, 6, J, [0, 0], 6],
];
// 깃발의 [아래끝의 x, y, 크기, 기울기(도)]. 거울과 회전 중심과 다른 깃발에서 떨어지도록 찾아 둔 값이다.
const FLAGS = { p1: [0.35, 0.3, 0.46, 0], p2: [0.718, 0.431, 0.46, 0], p3: [0.147, 0.226, 0.46, 90], p4: [0.327, 0.109, 0.428, -60], p6: [0.552, 0.142, 0.335, -60], pm: [0.765, 0.124, 0.409, 90], pg: [0.766, 0.21, 0.46, -45], cm: [0.519, 0.233, 0.46, -45], pmm: [0.6, 0.116, 0.329, -30], pmg: [0.352, 0.545, 0.343, 0], pgg: [0.334, 0.607, 0.414, -60], cmm: [0.489, 0.81, 0.376, 60], p3m1: [0.416, 0.725, 0.264, 180], p31m: [0.001, 0.775, 0.305, -90], p4m: [0.425, 0.68, 0.247, 45], p4g: [0.787, 0.165, 0.288, -60], p6m: [0.447, 0.616, 0.174, 180] };
const mm = (a, b) => [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3]];
const ap = (a, p, t = [0, 0]) => [a[0] * p[0] + a[1] * p[1] + t[0], a[2] * p[0] + a[3] * p[1] + t[1]];
// 점군의 원소마다 [행렬, 평행이동의 대표]. R^i 에는 0, R^i M 에는 w 이다.
function reps([, , m, M, w]) { const out = []; for (let i = 0; i < m; i++) { const t = (2 * Math.PI * i) / m; const R = [Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t)]; out.push([R, [0, 0]]); if (M) out.push([mm(R, M), w]); } return out; }
const key = (...x) => x.map((t) => Math.round(t * 1e4) + 0).join();
// 상자 |x − x0| ≤ h, |y − y0| ≤ h 둘레의 회전 중심(가장 큰 차수), 거울, 미끄럼 거울
function elements(g, N = 4) {
  const [, L] = g; const centres = new Map(); const mirrors = new Map(); const glides = new Map(); const ops = [];
  for (const [A, t0] of reps(g)) for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) {
    const t = [t0[0] + i * L[0][0] + j * L[1][0], t0[1] + i * L[0][1] + j * L[1][1]]; ops.push([A, t]); const det = A[0] * A[3] - A[1] * A[2];
    if (det > 0) { if (near(A[0], 1, 1e-9)) continue; const d = (1 - A[0]) ** 2 + A[1] ** 2; const c = [((1 - A[3]) * t[0] + A[1] * t[1]) / d, (A[2] * t[0] + (1 - A[0]) * t[1]) / d]; const k = key(...c); const o = Math.round((2 * Math.PI) / Math.acos(Math.max(-1, Math.min(1, A[0])))); if (!(centres.get(k)?.o > o)) centres.set(k, { c, o }); continue; }
    const f = Math.atan2(A[2], A[0]) / 2; const u = [Math.cos(f), Math.sin(f)]; const along = t[0] * u[0] + t[1] * u[1]; const off = (-t[0] * u[1] + t[1] * u[0]) / 2; (near(along, 0, 1e-9) ? mirrors : glides).set(key(f, off), { u, off });
  }
  for (const k of mirrors.keys()) glides.delete(k);
  return { centres: [...centres.values()], mirrors: [...mirrors.values()], glides: [...glides.values()], ops };
}
const flag = ([x, y, s, a]) => { const t = (a * Math.PI) / 180; return [[0, 0], [0, 1], [0.62, 0.76], [0, 0.52]].map(([p, q]) => [x + s * (p * Math.cos(t) - q * Math.sin(t)), y + s * (p * Math.sin(t) + q * Math.cos(t))]); };
const hexagon = ([x, y], r = 4.8) => path([0, 1, 2, 3, 4, 5].map((i) => [x + r * Math.cos((i * Math.PI) / 3), y + r * Math.sin((i * Math.PI) / 3)]), 'p0 dot', true);
const diamond = ([x, y], r = 4) => path([[x, y - r], [x + r * 0.75, y], [x, y + r], [x - r * 0.75, y]], 'p0 dot', true);
const MARK = { 2: diamond, 3: (p) => triangle(p, 'p0', 4.8), 4: (p) => square(p, 'p0', 3.6), 6: hexagon };
// 오비폴드 기호(콘웨이): 거울 밖의 회전 중심의 궤도 / 거울 위의 회전 중심의 궤도. check() 에서만 쓴다.
const CONES = { p1: '/', p2: '2222/', p3: '333/', p4: '442/', p6: '632/', pm: '/', pg: '/', cm: '/', pmm: '/2222', pmg: '22/', pgg: '22/', cmm: '2/22', p3m1: '/333', p31m: '3/3', p4m: '/442', p4g: '4/2', p6m: '/632' };
export default {
  height: 860,
  check() {
    for (const g of G) {
      const [name, L, m, M, , r] = g; const el = elements(g, 2); const P = reps(g); const inL = (t) => { const b = t[1] / L[1][1]; const a = t[0] - b * L[1][0]; return near(a, Math.round(a), 1e-9) && near(b, Math.round(b), 1e-9); };
      for (const [A, s] of P) for (const [B, t] of P) { const C = mm(A, B); const u = ap(A, t, s); claim(P.some(([D, v]) => D.every((x, i) => near(x, C[i], 1e-9)) && inL([u[0] - v[0], u[1] - v[1]])), `${name}: 합성에 닫혀 있다`); }
      claim(P.length === m * (M ? 2 : 1) && new Set(el.mirrors.map(({ u }) => key(u[0] * u[0], u[0] * u[1]))).size === r, `${name}: 거울의 방향은 ${r}개`);
      const seen = []; const sides = [[], []];
      for (const { c, o } of el.centres) { if (Math.abs(c[0]) > 1.01 || Math.abs(c[1]) > 1.01 || seen.some((d) => P.some(([A, t]) => { const e = ap(A, d, t); return inL([e[0] - c[0], e[1] - c[1]]); }))) continue; seen.push(c); sides[el.mirrors.some(({ u, off }) => near(-c[0] * u[1] + c[1] * u[0], off, 1e-9)) ? 1 : 0].push(o); }
      const sym = sides.map((x) => x.sort((a, b) => b - a).join('')).join('/'); claim(sym === CONES[name], `${name}: 회전 중심의 궤도 (셈: ${sym})`);
      const f = flag(FLAGS[name]); for (const { u, off } of el.mirrors) { const d = f.map((p) => -p[0] * u[1] + p[1] * u[0] - off); claim(Math.min(...d) > 0 || Math.max(...d) < 0, `${name}: 깃발이 거울에 걸치지 않는다`); }
    }
  },
  draw() {
    const size = 108; let out = '';
    G.forEach((g, i) => {
      const [name, L, , , , r] = g; const x = 8 + (i % 3) * 118; const y = 8 + Math.floor(i / 3) * 134; const hex = L === HEX; const c = hex ? [0.25, H / 2] : [0.5, 0.5]; const h = hex ? 0.86 : 0.8;
      const v = view({ x: [c[0] - h, c[0] + h], y: [c[1] - h, c[1] + h], left: x, top: y, width: size }); const el = elements(g, 3); const near2 = (p, e) => Math.abs(p[0] - c[0]) < h + e && Math.abs(p[1] - c[1]) < h + e;
      let s = path([[0, 0], L[0], [L[0][0] + L[1][0], L[0][1] + L[1][1]], L[1]].map(v.P), 'f0 none', true);
      const ax = (cls) => ({ u, off }) => { const d = (c[0] * u[0] + c[1] * u[1]); const p = [-off * u[1] + d * u[0], off * u[0] + d * u[1]]; return Math.hypot(p[0] - c[0], p[1] - c[1]) > 1.5 * h ? '' : line(v.P([p[0] - 2 * u[0], p[1] - 2 * u[1]]), v.P([p[0] + 2 * u[0], p[1] + 2 * u[1]]), cls); };
      s += el.glides.map(ax(`s3 dash ${i > 11 ? 'hair' : 'thin'}`)).join('') + el.mirrors.map(ax(i > 11 ? 's2 thin' : 's2')).join('');
      const f = flag(FLAGS[name]); const ink = ['', '']; for (const [A, t] of el.ops) { const q = f.map((p) => ap(A, p, t)); if (!near2(q[1], 0.25)) continue; const [a, b, e, d] = q.map((p) => v.P(p).map((z) => Math.round(z * 10) / 10).join(' ')); ink[A[0] * A[3] - A[1] * A[2] > 0 ? 0 : 1] += `M${a}L${b}L${e}L${d}`; }
      s += raw(ink[0], 's1 p1 thin') + (ink[1] ? raw(ink[1], 's1 hole thin') : '');
      for (const { c: p, o } of el.centres) if (near2(p, 0.05)) s += MARK[o](v.P(p));
      out += clip(x, y, size, size, s) + rect(x, y, size, size, 'sm') + text([x + size / 2, y + size + 16], `${name}, r = ${r}`);
    });
    const y = 820; const T = (x, yy, s) => text([x, yy + 4], s, { 'text-anchor': 'start' });
    return out + line([10, y], [32, y], 's2') + T(38, y, '거울') + line([82, y], [104, y], 's3 thin dash') + T(110, y, '미끄럼 거울') + path(flag([200, y + 7, -14, 0]).map(([a, b]) => [400 - a, b]), 's1 p1 thin', true) + T(216, y, '깃발') + path(flag([262, y + 7, -14, 0]), 's1 hole thin', true) + T(270, y, '뒤집힌 깃발')
      + [2, 3, 4, 6].map((o, i) => MARK[o]([44 + 78 * i, y + 26]) + T(54 + 78 * i, y + 26, `${360 / o}° 회전`)).join('');
  },
};
