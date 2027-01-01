// 칸을 이어 만든 소용돌이 모양의 띠의 둘레. 안쪽인지를 (1) 칸, (2) 오른쪽으로 그은 반직선이 만나는 횟수의 홀짝, (3) 감는 수로 따로 셈해 견준다.
import { view, line, path, dot, circle, math, text, claim } from '../lib/fig.mjs';
const TURN = [[0, 0], [10, 0], [10, 8], [0, 8], [0, 2], [8, 2], [8, 6], [2, 6], [2, 4], [6, 4]];
const key = (x, y) => `${x},${y}`;
const CELLS = (() => { const s = new Set(); TURN.slice(1).forEach(([x, y], i) => { let [a, b] = TURN[i]; s.add(key(a, b)); while (a !== x || b !== y) { a += Math.sign(x - a); b += Math.sign(y - b); s.add(key(a, b)); } }); return s; })();
/** 띠의 둘레를 시계 반대 방향으로 따라간 꼭짓점. */
const CURVE = (() => {
  const next = {}; for (const c of CELLS) { const [x, y] = c.split(',').map(Number); for (const [dx, dy, a, b] of [[0, -1, [x, y], [x + 1, y]], [1, 0, [x + 1, y], [x + 1, y + 1]], [0, 1, [x + 1, y + 1], [x, y + 1]], [-1, 0, [x, y + 1], [x, y]]]) if (!CELLS.has(key(x + dx, y + dy))) (next[key(...a)] ??= []).push(b); }
  const all = Object.values(next); const out = [[0, 0]]; for (;;) { const q = next[key(...out.at(-1))][0]; if (q[0] === 0 && q[1] === 0) break; out.push(q); }
  return { simple: all.every((x) => x.length === 1) && out.length === all.length, pts: out.filter((p, i) => { const a = out.at(i - 1); const b = out[(i + 1) % out.length]; return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]); }) };
})();
const J = CURVE.pts; const edges = J.map((p, i) => [p, J[(i + 1) % J.length]]);
const onCurve = (x, y) => edges.some(([a, b]) => a[0] === b[0] && a[0] === x && Math.min(a[1], b[1]) <= y && y <= Math.max(a[1], b[1])); // 막대의 y 는 정수가 아니므로 세로 변만 본다
const hits = (x, y) => edges.filter(([a, b]) => a[0] === b[0] && a[0] > x && Math.min(a[1], b[1]) < y && y < Math.max(a[1], b[1])).map(([a]) => a[0]).sort((p, q) => p - q);
const winding = (x, y) => Math.round(edges.reduce((s, [a, b]) => { const u = [a[0] - x, a[1] - y]; const v = [b[0] - x, b[1] - y]; return s + Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]); }, 0) / (2 * Math.PI));
export default {
  height: 334,
  controls: [{ name: 'x', label: '점의 가로 자리', min: -1, max: 12, step: 0.5, value: 4.5 }, { name: 'y', label: '점의 세로 자리', min: -0.75, max: 9.75, step: 0.5, value: 4.25 }],
  check() {
    claim(CURVE.simple, '둘레는 자기 자신과 만나지 않는 고리 하나이다');
    for (let x = -1; x <= 12; x += 0.5) for (let y = -0.75; y <= 9.75; y += 0.5) { if (onCurve(x, y)) continue; const cell = CELLS.has(key(Math.floor(x), Math.floor(y))); claim(cell === (hits(x, y).length % 2 === 1) && winding(x, y) === (cell ? 1 : 0), `(${x}, ${y}) 의 안팎`); }
    // 바깥 칸은 모두 이어져 있다 (성분은 둘)
    const out = new Set(); for (let x = -1; x <= 11; x++) for (let y = -1; y <= 9; y++) if (!CELLS.has(key(x, y))) out.add(key(x, y)); const seen = new Set(['-1,-1']); const st = [[-1, -1]]; while (st.length) { const [x, y] = st.pop(); for (const q of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (out.has(key(...q)) && !seen.has(key(...q))) { seen.add(key(...q)); st.push(q); } } claim(seen.size === out.size, '바깥쪽은 하나로 이어져 있다');
  },
  draw({ x, y }) {
    const v = view({ x: [-1.3, 12.8], y: [-1.1, 10.1], left: 8, width: 344, top: 4 }); const p = [x, y]; const on = onCurve(x, y); const h = hits(x, y); const inside = h.length % 2 === 1;
    let s = path(J.map(v.P), 's1 f1 thick', true) + math(v.P([11.55, 9.35]), 'J');
    if (!on) { s += line(v.P(p), v.P([12.8, y]), 's2 dash'); for (const a of h) s += circle(v.P([a, y]), 4.2, 's2 hole'); }
    s += dot(v.P(p), on ? 'p0' : 'p2', 6);
    return s + text([180, 300], on ? '점이 곡선 J 위에 있다: 안쪽에도 바깥쪽에도 들지 않는다' : `점은 J의 ${inside ? '안쪽' : '바깥쪽'}에 있다`) + text([180, 322], on ? '' : `오른쪽으로 그은 반직선은 J를 ${h.length}번 건넌다 (${inside ? '홀수' : '짝수'})`);
  },
};
