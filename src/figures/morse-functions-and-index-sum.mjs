// 축을 눕혀 세운 원환면 (√(y² + z²) − 2)² + x² = 1 위의 높이함수 z. 임계점은 (0, 0, ±3), (0, 0, ±1). 높이 a 까지의 부분을 주황으로 칠한다.
import { text, line, dot, claim, near } from '../lib/fig.mjs';
import { camera, curve, grid, num, occluder, paint, range, spot } from '../lib/fig3d.mjs';
const TAU = 2 * Math.PI; const f = (b, a) => [Math.sin(b), (2 + Math.cos(b)) * Math.cos(a), (2 + Math.cos(b)) * Math.sin(a)]; const CRIT = [[-3, 0], [-1, 1], [1, 1], [3, 2]];
/** 높이 h 의 준위 곡선들. sin a = h/(2 + cos b) 를 푼다. */
function level(h) {
  const g = (b, s) => { const w = Math.asin(Math.max(-1, Math.min(1, h / (2 + Math.cos(b))))); return f(b, s ? w : Math.PI - w); };
  if (Math.abs(h) < 1) return [0, 1].map((s) => range(0, TAU, 72).map((b) => g(b, s)));
  if (Math.abs(h) > 3 - 1e-9) return []; const m = near(Math.abs(h), 1) ? Math.PI : Math.acos(Math.abs(h) - 2); const e = range(0, Math.PI, 60).map((t) => -m * Math.cos(t)); // 끝에서 촘촘하게
  return [[...e.map((b) => g(b, 0)), ...e.reverse().map((b) => g(b, 1))]];
}
// 면을 높이 h 에서 자른다.
function cut(q, h, below) { const s = below ? 1 : -1; const out = []; q.forEach((p, i) => { const r = q[(i + 1) % q.length]; const [u, v] = [s * (h - p[2]), s * (h - r[2])]; if (u >= 0) out.push(p); if (u * v < 0) out.push(p.map((x, k) => x + ((r[k] - x) * u) / (u - v))); }); return out; }
export default {
  height: 352,
  controls: [{ name: 'h', label: '높이', min: -3, max: 3, step: 0.1, value: 0 }, { name: 'az', label: '보는 방향', min: -70, max: 70, step: 5, value: 40, unit: '°' }],
  check() {
    // 임계점과 모스 지수를 수치로 구한다: 기울기가 0 인 곳과 헤세 행렬의 고윳값의 부호.
    const z = (b, a) => f(b, a)[2]; const e = 1e-4; const found = [];
    for (let i = 0; i < 48; i++) for (let j = 0; j < 48; j++) { const [b, a] = [(i * TAU) / 48, (j * TAU) / 48]; const gb = (z(b + e, a) - z(b - e, a)) / 2 / e; const ga = (z(b, a + e) - z(b, a - e)) / 2 / e; if (Math.hypot(ga, gb) > 1e-6) continue; const A = (z(b + e, a) + z(b - e, a) - 2 * z(b, a)) / e / e; const C = (z(b, a + e) + z(b, a - e) - 2 * z(b, a)) / e / e; const B = (z(b + e, a + e) - z(b + e, a - e) - z(b - e, a + e) + z(b - e, a - e)) / 4 / e / e; const det = A * C - B * B; claim(Math.abs(det) > 0.1, '비퇴화'); found.push([Math.round(z(b, a)), det < 0 ? 1 : A > 0 ? 0 : 2].join()); }
    claim(found.sort().join(' ') === CRIT.map((c) => c.join()).sort().join(' '), '임계점 넷과 그 모스 지수'); claim(CRIT.reduce((s, c) => s + (-1) ** c[1], 0) === 0, 'I(M) = 0');
    for (let i = -29; i <= 29; i++) for (const c of level(i / 10)) for (const p of c) claim(near((Math.hypot(p[1], p[2]) - 2) ** 2 + p[0] ** 2, 1, 1e-6) && near(p[2], i / 10, 1e-6), '준위 곡선은 원환면 위, 높이 h 에 있다');
  },
  draw({ h, az }) {
    const cam = camera({ az, el: 12, k: 42, at: [136, 140] }); const faces = grid(f, range(0, TAU, 16), range(0, TAU, 36)); const hid = occluder(cam, faces, 0.16); const F = [];
    for (const { q } of faces) { const z = q.map((p) => p[2]); if (Math.max(...z) <= h + 1e-9) F.push({ q, c: 'f2', line: 's2 hair' }); else if (Math.min(...z) >= h - 1e-9) F.push({ q }); else { const lo = cut(q, h, true); const hi = cut(q, h, false); if (lo.length > 2) F.push({ q: lo, c: 'f2', line: 's2 hair' }); if (hi.length > 2) F.push({ q: hi }); } }
    let s = paint(cam, F, { c: 'f0', line: 'sm hair', tint: [0.03, 0.22], cull: outward }); for (const c of level(h)) s += curve(cam, c, 's2 thick', hid);
    const o = { 'text-anchor': 'start' }; const X = 262; const Y = (z) => 140 - 42 * Math.cos((12 * Math.PI) / 180) * z;
    s += line([X, Y(-3) + 8], [X, Y(3) - 8], 's0 thin'); for (const [z, l] of CRIT) { const p = [0, 0, z]; const P = cam.P(p); const on = z <= h + 1e-9; s += line(P, [X, Y(z)], 'sm dash hair') + spot(P, hid(p), '0', 4.5) + dot([X, Y(z)], on ? 'p2' : 'p0', 3.5) + text([X + 9, Y(z) + 4], `높이 ${num(z, 0)}, 지수 ${l}`, o); }
    s += line([X - 12, Y(h)], [X + 5, Y(h)], 's2 thick'); const got = CRIT.filter((c) => c[0] <= h + 1e-9); const c = [0, 1, 2].map((l) => got.filter((g) => g[1] === l).length); const m = Math.abs(h);
    const what = near(m, 3) ? '점 하나' : near(m, 1) ? '한 점에서 만나는 8자 모양' : m < 1 ? '닫힌 곡선 둘' : '닫힌 곡선 하나';
    return s + text([14, 300], `높이 ${num(h, 1)}의 준위 집합: ${what}`, o) + text([14, 322], `이 높이까지의 임계점: 지수 0이 ${c[0]}개, 1이 ${c[1]}개, 2가 ${c[2]}개`, o) + text([14, 344], got.length === 4 ? '모두 세면 1 − 2 + 1 = 0이고, 이것이 I(M)이다.' : `여기까지의 교대합: ${c[0]} − ${c[1]} + ${c[2]} = ${num(c[0] - c[1] + c[2], 0)}`, o);
  },
};
const outward = -1;
