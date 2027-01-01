// 삼차곡선 x³ + y³ = 9 의 실수점. 항등원 O = (1, 2) 는 변곡점이 아니다. 점의 자리는 d = x − y 이고, 무한원점은 I = [1 : −1 : 0] 하나이다(null 로 적는다).
import { view, line, path, rect, dot, square, math, text, clip, claim, near } from '../lib/fig.mjs';
/** x − y = d 인 점. s = x + y 는 s³ + 3sd² = 36 의 하나뿐인 실근이다. */
function at(d) { let [a, b] = [0, 3.4]; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (m * (m * m + 3 * d * d) < 36) a = m; else b = m; } return [(a + d) / 2, (a - d) / 2]; }
const O = [1, 2]; const eq = (P, Q) => (P && Q ? Math.hypot(P[0] - Q[0], P[1] - Q[1]) < 1e-7 : P === Q);
const dir = (P, Q) => (eq(P, Q) ? [P[1] ** 2, -(P[0] ** 2)] : [Q[0] - P[0], Q[1] - P[1]]); // 같은 점이면 접선의 방향
/** 셋째 교점 t(P, Q) */
function third(P, Q) {
  if (!P && !Q) return null; if (!P || !Q) { const R = P ?? Q; return [R[1], R[0]]; } // I 를 지나는 직선은 x + y 가 일정하다
  const u = dir(P, Q); const a = u[0] ** 3 + u[1] ** 3; const b = 3 * (P[0] * u[0] ** 2 + P[1] * u[1] ** 2); if (Math.abs(a) < 1e-9 * Math.hypot(...u) ** 3) return null;
  const k = -b / a - (eq(P, Q) ? 0 : 1); return [P[0] + k * u[0], P[1] + k * u[1]];
}
const add = (P, Q) => third(O, third(P, Q));
const num = (x) => (Math.round(x * 100) / 100 + 0).toFixed(2).replace('-', '−');
export default {
  height: 398,
  controls: [{ name: 'p', label: '점 P의 x − y', min: -6, max: 6, step: 0.5, value: 5 }, { name: 'q', label: '점 Q의 x − y', min: -6, max: 6, step: 0.5, value: -3 }],
  check() {
    const on = (P) => !P || near((P[0] ** 3 + P[1] ** 3 - 9) / (1 + Math.abs(P[0]) ** 3), 0, 1e-7); const close = (P, Q) => (P && Q ? Math.hypot(P[0] - Q[0], P[1] - Q[1]) < 1e-5 * (1 + Math.hypot(...P) ** 2) : P === Q || Math.hypot(...(P ?? Q)) > 1e4);
    claim(near(at(-1)[0], 1) && near(at(1)[0], 2) && third(O, at(1)) === null, '예시의 t(O, P) = I'); const N = third(O, O); claim(near(N[0], -17 / 7) && near(N[1], 20 / 7), '예시의 N'); claim(close(third(null, N), [20 / 7, -17 / 7]), 'I 의 역원');
    const S = []; for (let d = -6; d <= 6; d += 0.5) S.push(at(d));
    for (const P of S) { claim(on(P) && close(add(P, O), P) && close(add(P, third(P, N)), O), '항등원과 역원'); for (const Q of S) { const R = third(P, Q); claim(on(R) && on(add(P, Q)), '셋째 교점과 합은 곡선 위에 있다'); } }
    for (let i = 0; i < 25; i += 3) for (let j = 1; j < 25; j += 4) for (let k = 2; k < 25; k += 5) claim(close(add(add(S[i], S[j]), S[k]), add(S[i], add(S[j], S[k]))), '결합법칙');
  },
  draw({ p, q }) {
    const [P, Q] = [at(p), at(q)]; const R = third(P, Q); const S = third(O, R); const same = p === q; const W = 4.9;
    const v = view({ x: [-W, W], y: [-W, W], left: 15, width: 330, top: 2 }); const h = v.height; const inside = (z) => z && Math.abs(z[0]) < W && Math.abs(z[1]) < W;
    const ray = (A, B, c) => { const u = B ? dir(A, B) : [1, -1]; const l = 16 / Math.hypot(...u); return line(v.P([A[0] - l * u[0], A[1] - l * u[1]]), v.P([A[0] + l * u[0], A[1] + l * u[1]]), c); };
    let g = line(v.P([-W, 0]), v.P([W, 0]), 'sm') + line(v.P([0, -W]), v.P([0, W]), 'sm') + path(Array.from({ length: 161 }, (_, i) => v.P(at((i - 80) / 7))), 's1 thick') + ray(P, Q, 's0 thin') + ray(O, R, 's2 dash');
    // 이름은 곡선의 오른쪽 위에 두고, 겹친 점은 이름을 묶는다.
    const pts = [[P, 'P', 'p0'], [Q, 'Q', 'p0'], [O, 'O', 'p3'], [R, 't(P, Q)', 'hole s1'], [S, 'P + Q', 'p2']]; const groups = [];
    for (const [z, s, c] of pts) { if (!inside(z)) continue; const e = groups.find((y) => eq(y.z, z)); if (e) { e.s += ` = ${s}`; e.c = c === 'hole s1' ? e.c : c; } else groups.push({ z, s, c }); }
    g += groups.map(({ z, c }) => (c === 'p2' ? square(v.P(z), c, 5) : dot(v.P(z), c, 5))).join('');
    // 곡선이 오른쪽 아래로 내려가므로 이름은 점의 오른쪽 위나 왼쪽 아래에 두고, 앞의 이름과 겹치면 다음 자리로 간다.
    const boxes = []; const w = (s) => 7.5 * s.length + 4;
    g += groups.map(({ z, s }) => {
      const spots = [[9, -8, 'start'], [-9, 18, 'end'], [9, -25, 'start'], [-9, 35, 'end'], [9, -42, 'start']].map(([dx, dy, o]) => ({ x: v.X(z[0]) + dx, y: v.Y(z[1]) + dy, o })).map((q) => ({ ...q, l: q.o === 'start' ? q.x : q.x - w(s) }));
      const free = (q) => q.l > 16 && q.l + w(s) < 344 && q.y > 14 && q.y < 328 && boxes.every((c) => q.l > c.l + c.w || c.l > q.l + w(s) || Math.abs(q.y - c.y) > 15) && groups.every((e) => eq(e.z, z) || v.X(e.z[0]) < q.l - 5 || v.X(e.z[0]) > q.l + w(s) + 5 || v.Y(e.z[1]) < q.y - 16 || v.Y(e.z[1]) > q.y + 8);
      const q = spots.find(free) ?? spots[0]; boxes.push({ l: q.l, y: q.y, w: w(s) }); return math([q.x, q.y], s, { 'text-anchor': q.o });
    }).join('');
    const say = (z, s) => (z ? `${s} = (${num(z[0])}, ${num(z[1])})${inside(z) ? '' : ' 그림 밖'}` : `${s}는 무한원점 [1 : −1 : 0]`);
    return rect(15, 2, 330, h, 'sm') + clip(15, 2, 330, h, g) + text([180, h + 22], `실선: ${same ? 'P에서의 접선' : '직선 PQ'} · 점선: ${R && eq(R, O) ? 'O에서의 접선' : 'O와 t(P, Q)의 직선'}`) + text([180, h + 42], say(R, 't(P, Q)')) + text([180, h + 62], say(S, 'P + Q'));
  },
};
