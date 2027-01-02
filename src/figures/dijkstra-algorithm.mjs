// 예시의 유향그래프에서 데이크스트라의 알고리즘을 k 걸음 한 상태. 무게 w(1, 2) 를 바꿀 수 있다.
import { line, circle, arrow, text, math, claim } from '../lib/fig.mjs';
const P = { 1: [40, 112], 2: [160, 44], 3: [160, 180], 4: [310, 44], 5: [310, 180] }; const V = [1, 2, 3, 4, 5]; const R = 14;
const arcs = (w) => [[1, 2, w], [1, 3, 2], [2, 4, 1], [3, 2, 3], [3, 4, 8], [3, 5, 9], [4, 5, 2]];
const WT = { '1,2': [92, 66], '1,3': [92, 166], '2,4': [235, 35], '3,2': [150, 116], '3,4': [226, 106], '3,5': [235, 197], '4,5': [321, 116] };
/** 걸음마다의 상태 {S, t, p}. */
function run(w) {
  const E = arcs(w); const t = { 1: 0 }; const p = {}; const S = []; const out = [{ S: [], t: { ...t }, p: {} }];
  for (;;) { const wait = V.filter((v) => v in t && !S.includes(v)); if (!wait.length) return out; const u = wait.reduce((a, b) => (t[b] < t[a] ? b : a)); S.push(u); for (const [x, v, c] of E) if (x === u && !S.includes(v) && !(t[v] <= t[u] + c)) { t[v] = t[u] + c; p[v] = u; } out.push({ S: [...S], t: { ...t }, p: { ...p } }); }
}
const walk = (p, v) => (v in p ? [...walk(p, p[v]), v] : [v]);
function edge(a, b, c, p, size) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; const q = (z) => [a[0] + e[0] * z, a[1] + e[1] * z]; return line(q(R), q(l - R - size), c) + arrow(q(l - R - size), e, p, size); }
export default {
  height: 318,
  controls: [{ name: 'k', label: '걸음 수 k', min: 0, max: 5, step: 1, value: 2 }, { name: 'w', label: '무게 w(1, 2)', min: 0, max: 8, step: 1, value: 7 }],
  check() {
    for (let w = 0; w <= 8; w++) {
      const best = {}; const go = (v, c, seen) => { best[v] = Math.min(best[v] ?? Infinity, c); for (const [a, b, d] of arcs(w)) if (a === v && !seen.includes(b)) go(b, c + d, [...seen, b]); }; go(1, 0, [1]); // 단사인 걸음을 모두 센다
      const st = run(w); claim(st.length === 6, `꼭 다섯 걸음 (w = ${w})`); const end = st[5];
      for (const { S, t } of st) for (const u of S) claim(t[u] === best[u] && end.t[u] === t[u], `(2) 확정한 값은 최단 무게 (w = ${w}, u = ${u})`);
      end.S.forEach((u, i) => claim(!i || best[end.S[i - 1]] <= best[u], '(2)의 차례')); for (const v of V) claim(walk(end.p, v)[0] === 1 && walk(end.p, v).reduce((s, x, i, a) => (i ? s + arcs(w).find(([f, g]) => f === a[i - 1] && g === x)[2] : 0), 0) === best[v], '(3) 최단 걸음 나무');
    }
    const row = ({ S, t }) => V.filter((v) => v in t && !S.includes(v)).map((v) => `${v}:${t[v]}`).join(' ');
    claim(run(7).map(row).join('|') === '1:0|2:7 3:2|2:5 4:10 5:11|4:6 5:11|5:8|' && run(7)[5].S.join() === '1,3,2,4,5', '예시의 표');
  },
  draw({ k, w }) {
    const { S, t, p } = run(w)[k]; const wait = V.filter((v) => v in t && !S.includes(v)); let g = '';
    for (const [u, v, c] of arcs(w)) { const used = p[v] === u; g += used ? (S.includes(v) ? edge(P[u], P[v], 's1 strand', 'p1', 8) : edge(P[u], P[v], 's2 thick dash', 'p2', 7)) : edge(P[u], P[v], 'sm', 'p0', 5); g += text(WT[`${u},${v}`], c); }
    for (const v of V) { const q = [P[v][0], P[v][1] + 4.3]; g += S.includes(v) ? circle(P[v], R, 'p1 dot') + text(q, v, { class: 'num' }) : circle(P[v], R, wait.includes(v) ? 'hole s2 thick' : 'hole sm') + text(q, v); if (v in t) g += math([P[v][0], P[v][1] + (v === 2 || v === 4 ? -21 : 32)], `t=${t[v]}`); }
    const L = (i, s) => text([24, 242 + 21 * i], s, { 'text-anchor': 'start' });
    return g + L(0, S.length ? `확정한 차례: ${S.join(', ')}` : '확정한 것이 아직 없다') + L(1, S.length ? `그 값: ${S.map((v) => t[v]).join(', ')}` : '그 값: 없음') + L(2, wait.length ? `기다리는 것 : 값 — ${wait.map((v) => `${v} : ${t[v]}`).join(', ')}` : '기다리는 것이 없다. 끝난 상태이다')
      + L(3, 5 in t ? `지금 적힌 5까지의 걸음: ${walk(p, 5).join(', ')} (무게 ${t[5]})` : '5는 아직 만나지 않았다');
  },
};
