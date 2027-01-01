// 진술의 다섯 점집합 X_T, X_O, X_C, X_I, X_D 의 볼록 껍질. 면은 점에서 직접 찾는다(세 점을 지나는 평면 가운데 나머지가 한쪽에 있는 것).
import { dot, path, rect, text, claim, near } from '../lib/fig.mjs';
import { add, camera, cross, dot3, paint, unit } from '../lib/fig3d.mjs';
const G = (1 + Math.sqrt(5)) / 2; const d = G - 1; const pm = [1, -1];
const XT = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]; const neg = (X) => X.map((p) => p.map((t) => -t));
const cyc = (a, b) => pm.flatMap((i) => pm.flatMap((j) => [[0, i * a, j * b], [j * b, 0, i * a], [i * a, j * b, 0]]));
const XO = [0, 1, 2].flatMap((i) => pm.map((s) => [0, 1, 2].map((j) => (i === j ? s : 0)))); const XC = [...XT, ...neg(XT)];
const SETS = [['정사면체', XT, 3, 3, 24], ['정팔면체', XO, 3, 4, 48], ['정육면체', XC, 4, 3, 48], ['정이십면체', cyc(1, G), 3, 5, 120], ['정십이면체', [...XC, ...cyc(G, d)], 5, 3, 120]];
function hull(X) {
  const faces = new Map();
  for (let i = 0; i < X.length; i++) for (let j = i + 1; j < X.length; j++) for (let k = j + 1; k < X.length; k++) {
    let m = cross(add(X[j], X[i], -1), add(X[k], X[i], -1)); if (Math.hypot(...m) < 1e-9) continue; m = unit(m); let c = dot3(m, X[i]); if (c < 0) { m = m.map((t) => -t); c = -c; }
    if (X.some((p) => dot3(m, p) > c + 1e-9)) continue;
    const on = X.flatMap((p, s) => (near(dot3(m, p), c) ? [s] : [])); if (faces.has(on.join())) continue;
    const u = unit(add(X[on[0]], m, -c)); const w = cross(m, u); const ang = (s) => Math.atan2(dot3(X[s], w), dot3(X[s], u));
    faces.set(on.join(), { m, on: on.sort((a, b) => ang(a) - ang(b)) });
  }
  const F = [...faces.values()]; const E = new Map();
  for (const f of F) f.on.forEach((a, i) => { const b = f.on[(i + 1) % f.on.length]; const key = [Math.min(a, b), Math.max(a, b)].join(); E.set(key, [...(E.get(key) ?? []), f]); });
  return { F, E: [...E].map(([key, fs]) => ({ e: key.split(',').map(Number), fs })) };
}
const SHAPES = SETS.map(([name, X, p, q, fig]) => ({ name, X, p, q, fig, r: Math.hypot(...X[0]), ...hull(X) }));
// 대칭변환의 개수: 일차독립인 세 점을 내적이 같은 세 점으로 옮기는 행렬 가운데 X 를 X 로 옮기는 것
function symmetries(X) {
  const B = [X[0]]; for (const p of X) if (B.length < 3 && (B.length === 1 ? Math.hypot(...cross(B[0], p)) > 1e-6 : Math.abs(dot3(cross(B[0], B[1]), p)) > 1e-6)) B.push(p);
  const det = dot3(cross(B[0], B[1]), B[2]); const dual = [cross(B[1], B[2]), cross(B[2], B[0]), cross(B[0], B[1])].map((v) => v.map((t) => t / det)); let count = 0;
  const ok = (a, b, i, j) => near(dot3(a, b), dot3(B[i], B[j]), 1e-9);
  for (const a of X) if (ok(a, a, 0, 0)) for (const b of X) if (ok(a, b, 0, 1) && ok(b, b, 1, 1)) for (const c of X) if (ok(a, c, 0, 2) && ok(b, c, 1, 2) && ok(c, c, 2, 2)) {
    if (X.every((p) => { const y = [0, 1, 2].map((s) => a[s] * dot3(dual[0], p) + b[s] * dot3(dual[1], p) + c[s] * dot3(dual[2], p)); return X.some((z) => Math.hypot(...add(z, y, -1)) < 1e-6); })) count++;
  }
  return count;
}
function solid(s, cam, big) {
  const r = (p) => p.map((t) => t / s.r); const Q = s.X.map(r); const seen = (f) => dot3(f.m, cam.dir) > 1e-9; let out = '';
  // 보는 방향으로 가장 앞에 나오는 꼭짓점 하나를 막대와 상관없이 고른다.
  const at = [1, 0.7, 0.55]; const v0 = Q.reduce((b, p, i) => (dot3(p, at) > dot3(Q[b], at) + 1e-9 ? i : b), 0);
  const edge = (e, c) => path(e.e.map((i) => cam.P(Q[i])), c); const mine = (e) => big && e.e.includes(v0);
  for (const e of s.E) if (!e.fs.some(seen)) out += edge(e, mine(e) ? 's2 dash' : 'sm dash');
  out += paint(cam, s.F.filter(seen).map((f) => ({ q: f.on.map((i) => Q[i]) })), { clear: true, line: 'none', tint: [0.1, 0.45] });
  for (const pass of [false, true]) for (const e of s.E) if (e.fs.some(seen) && mine(e) === pass) out += edge(e, pass ? 's2 thick' : big ? 's1' : 's1 thin');
  return out + (big ? dot(cam.P(Q[v0]), 'p2', 5) : '');
}
export default {
  height: 372,
  controls: [{ name: 'i', label: '도형', min: 1, max: 5, step: 1, value: 5 }, { name: 'az', label: '보는 방향', min: 0, max: 90, step: 3, value: 30, unit: '°' }],
  check() {
    const size = [[4, 6, 4], [6, 12, 8], [8, 12, 6], [12, 30, 20], [20, 30, 12]]; const len = [2 * Math.SQRT2, Math.SQRT2, 2, 2, 2 * d];
    SHAPES.forEach((s, i) => {
      claim([s.X.length, s.E.length, s.F.length].join() === size[i].join(), `${s.name}의 꼭짓점·모서리·면의 수`); claim(s.F.every((f) => f.on.length === s.p), `${s.name}의 면은 ${s.p}각형`);
      claim(s.X.every((_, v) => s.E.filter((e) => e.e.includes(v)).length === s.q), `${s.name}의 꼭짓점마다 모서리 ${s.q}개`); claim(s.E.every(({ e: [a, b] }) => near(Math.hypot(...add(s.X[a], s.X[b], -1)), len[i])), `${s.name}의 모서리의 길이`);
      claim(symmetries(s.X) === s.fig && s.fig === 4 * s.E.length, `${s.name}의 대칭변환의 개수`);
      const N = [neg(XT), XC, XO, SETS[4][1], SETS[3][1]][i].map(unit); claim(N.length === s.F.length && s.F.every((f) => N.some((m) => Math.hypot(...add(m, f.m, -1)) < 1e-9)), `${s.name}의 면의 법선`);
    });
  },
  draw({ i, az }) {
    const s = SHAPES[i - 1]; const o = { 'text-anchor': 'start' }; let out = solid(s, camera({ az, el: 20, k: 104, at: [122, 122] }), true);
    out += text([244, 46], s.name, { ...o, 'font-weight': 700 }) + text([244, 72], '유형', o) + text([274, 72], `{${s.p}, ${s.q}}`, o) + text([244, 104], `꼭짓점 ${s.X.length}개`, o) + text([244, 124], `모서리 ${s.E.length}개`, o) + text([244, 144], `면 ${s.F.length}개`, o)
      + text([244, 176], `면은 정${' 이삼사오'[s.p - 1]}각형`, o) + text([244, 196], `한 꼭짓점에`, o) + text([244, 214], `모서리 ${s.q}개`, o);
    SHAPES.forEach((t, j) => { const x = 36 + 72 * j; if (j === i - 1) out += rect(x - 35, 250, 70, 116, 's2 f2 thin'); out += solid(t, camera({ az, el: 20, k: 27, at: [x, 284] }), false) + text([x, 330], t.name) + text([x, 346], `${j + 1}`, {}) + text([x, 361], `{${t.p}, ${t.q}}`); });
    return out;
  },
};
