// 진술 (1)의 유향그래프에서 모든 무게에 c 를 더할 때, 1 에서 4 로 가는 두 걸음의 무게 3 + 3c 와 4 + c.
import { line, circle, arrow, text, math, dot, square, raw, view, n, claim, near } from '../lib/fig.mjs';
const Q = { 1: [40, 100], 2: [133, 100], 3: [227, 100], 4: [320, 100] }; const R = 14; const W = { '1,2': 1, '2,3': 1, '3,4': 1, '1,4': 4 };
const s = (x) => String(x).replace('-', '−'); const A = (c) => 3 + 3 * c; const B = (c) => 4 + c;
const v = view({ x: [-1.25, 3.25], y: [0, 12.6], left: 34, top: 150, width: 300, ky: 13 });
const weigh = (g, c) => g.slice(1).reduce((a, x, i) => a + W[`${g[i]},${x}`] + c, 0);
/** 1 에서 4 로 가는 걸음 전부(순환이 없으므로 유한하다)에서 가장 가벼운 것들. */
function best(c) { const all = []; const go = (g) => { const u = g.at(-1); if (u === 4) all.push(g); for (const e of Object.keys(W)) { const [a, b] = e.split(',').map(Number); if (a === u) go([...g, b]); } }; go([1]); const m = Math.min(...all.map((g) => weigh(g, c))); return { all, min: all.filter((g) => near(weigh(g, c), m)).map((g) => g.join()).sort() }; }
export default {
  height: 412,
  controls: [{ name: 'c', label: '더하는 수 c', min: -1, max: 3, step: 0.5, value: 2 }],
  check() {
    claim(best(0).all.length === 2, '걸음은 둘'); for (let c = -1; c <= 3; c += 0.5) { claim(near(weigh([1, 2, 3, 4], c), A(c)) && near(weigh([1, 4], c), B(c)), `w' = w + kc (c = ${c})`); claim(best(c).min.join(' ') === (c < 0.5 ? '1,2,3,4' : c > 0.5 ? '1,4' : '1,2,3,4 1,4'), `최단 걸음 (c = ${c})`); }
  },
  draw({ c }) {
    const long = A(c) <= B(c); const short = B(c) <= A(c); let g = '';
    for (const u of [1, 2, 3]) { const z = Q[u + 1][0] - R - (long ? 8 : 5); g += line([Q[u][0] + R, 100], [z, 100], long ? 's1 strand' : 'sm') + arrow([z, 100], [1, 0], long ? 'p1' : 'p0', long ? 8 : 5) + text([(Q[u][0] + Q[u + 1][0]) / 2, 122], s(1 + c)); }
    // 호: (40, 100) 과 (320, 100) 을 잇고 꼭대기가 (180, 30) 인 이차 곡선. 원 밖의 부분만 그린다.
    const q = (t) => [40 + 280 * t, 100 - 280 * t * (1 - t)]; const sl = (t) => -(1 - 2 * t); const t0 = 0.036; const t1 = short ? 0.944 : 0.952; const a = q(t0); const b = q(t1); const m = [(a[0] + b[0]) / 2, a[1] + sl(t0) * (b[0] - a[0]) / 2];
    g += raw(`M${n(a[0])} ${n(a[1])}Q${n(m[0])} ${n(m[1])} ${n(b[0])} ${n(b[1])}`, short ? 's2 strand' : 'sm') + arrow(b, [1, sl(t1)], short ? 'p2' : 'p0', short ? 8 : 5) + text([180, 20], s(4 + c));
    for (const u of [1, 2, 3, 4]) g += circle(Q[u], R, 'hole s0') + text([Q[u][0], 104.3], u);
    let o = line(v.P([-1.25, 0]), v.P([3.25, 0]), 'sm') + line(v.P([0, 0]), v.P([0, 12.6]), 'sm');
    for (const x of [-1, 0, 1, 2, 3]) o += line(v.P([x, 0]), [v.X(x), v.Y(0) + 4], 'sm') + text([v.X(x), v.Y(0) + 17], s(x)); for (const y of [3, 4]) o += text([v.X(0) + (y === 3 ? 7 : -7), v.Y(y) + (y === 3 ? 12 : -3)], y, { 'text-anchor': y === 3 ? 'start' : 'end' });
    o += math([v.X(3.25) + 9, v.Y(0) + 4], 'c') + line(v.P([-1, A(-1)]), v.P([3, A(3)]), 's1 thick') + line(v.P([-1, B(-1)]), v.P([3, B(3)]), 's2 thick dash') + line([v.X(c), v.Y(0)], [v.X(c), v.Y(Math.max(A(c), B(c)))], 's0 thin');
    o += math([v.X(1.62), v.Y(9.6)], '3+3c') + math([v.X(2.75), v.Y(4.9)], '4+c') + dot(v.P([c, A(c)]), 'p1', 5) + square(v.P([c, B(c)]), 'p2', 4.5);
    const say = long && short ? '두 걸음이 모두 최단이다' : `최단 걸음은 ${long ? '1, 2, 3, 4' : '1, 4'} 하나이다`; const plus = `${c < 0 ? '−' : '+'} `; const k = Math.abs(c);
    return g + o + text([180, 358], `걸음 1, 2, 3, 4의 무게: 3 ${plus}${3 * k} = ${s(A(c))}`) + text([180, 379], `걸음 1, 4의 무게: 4 ${plus}${k} = ${s(B(c))}`) + text([180, 400], say);
  },
};
