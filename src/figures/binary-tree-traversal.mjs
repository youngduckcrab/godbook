// 첫 예시의 나무를 한 바퀴 돌며(진술 (4)) 마디를 첫째, 둘째, 셋째로 지날 때 적는 것이 전위, 중위, 후위 순회이다.
import { line, circle, text, path, dot, claim } from '../lib/fig.mjs';
const LAB = { '': '는', 0: '무', 1: '서', '00': '나', '01': '읽', 10: '순', '010': '를' }; const T = Object.keys(LAB); const has = (u) => T.includes(u); const R = 13; const D = 21;
const rec = (u, j) => (has(u) ? [...(j === 1 ? [u] : []), ...rec(`${u}0`, j), ...(j === 2 ? [u] : []), ...rec(`${u}1`, j), ...(j === 3 ? [u] : [])] : []); // 재귀의 정의
/** (4)의 상태를 (ε, 1) 부터 (ε, 3) 까지. */
const TOUR = (() => { const out = [['', 1]]; for (;;) { const [u, j] = out.at(-1); if (u === '' && j === 3) return out; out.push(j === 1 ? (has(`${u}0`) ? [`${u}0`, 1] : [u, 2]) : j === 2 ? (has(`${u}1`) ? [`${u}1`, 1] : [u, 3]) : [u.slice(0, -1), u.at(-1) === '0' ? 2 : 3]); } })();
const IN = rec('', 2); const P = Object.fromEntries(T.map((u) => [u, [46 + 45 * IN.indexOf(u), 38 + 62 * u.length]]));
/** 나무의 변에서 D 만큼 떨어져 도는 길. pts 는 길의 점들, at[i] 는 i 번째 상태의 자리(pts 의 번호). */
const { pts, at } = (() => {
  const pts = []; const at = []; const ang = (a, b) => Math.atan2(-(b[1] - a[1]), b[0] - a[0]); const TAU = 2 * Math.PI; const mod = (x) => ((x % TAU) + TAU) % TAU; const on = (u, t, r = D) => [P[u][0] + r * Math.cos(t), P[u][1] - r * Math.sin(t)];
  for (let i = 0; i < TOUR.length;) {
    const u = TOUR[i][0]; let e = i; while (e + 1 < TOUR.length && TOUR[e + 1][0] === u) e++; // 마디 u 에 머무는 상태 i..e
    const from = i ? ang(P[TOUR[i - 1][0]], P[u]) - Math.PI / 2 : Math.PI / 2; const to = e + 1 < TOUR.length ? ang(P[u], P[TOUR[e + 1][0]]) - Math.PI / 2 : Math.PI / 2; const turn = mod(to - from + 1e-9);
    if (turn <= Math.PI + 1e-6) { const want = TOUR.slice(i, e + 1).map(([, j]) => { const w = mod([Math.PI, 1.5 * Math.PI, 0][j - 1] - from); return w <= turn ? w : w - turn < TAU - w ? turn : 0; }); let next = 0; const m = Math.max(1, Math.ceil(turn / 0.2)); const stops = [...Array(m + 1).keys()].map((z) => turn * z / m).concat(want).sort((a, b) => a - b); for (const z of stops) { pts.push(on(u, from + z)); while (next < want.length && want[next] <= z + 1e-9) at[i + next++] = pts.length - 1; } } else { const half = (TAU - turn) / 2; pts.push(on(u, from - half, D / Math.cos(half))); at[i] = pts.length - 1; claim(e === i, '안쪽 모퉁이에서는 상태가 하나'); }
    i = e + 1;
  }
  return { pts, at };
})();
const NAME = ['전위', '중위', '후위']; const word = ['첫째', '둘째', '셋째']; const nm = (u) => u || 'ε';
export default {
  height: 340,
  controls: [{ name: 'j', label: '몇째로 지날 때 적는가', min: 1, max: 3, step: 1, value: 2 }, { name: 'k', label: '적은 마디 수', min: 0, max: 7, step: 1, value: 4 }],
  check() {
    claim(TOUR.length === 3 * T.length && new Set(TOUR.join(' ').split(' ')).size === 21, '(4) 모든 상태를 한 번씩, 3|T| − 1 걸음'); claim(TOUR.filter(([u], i) => i && u !== TOUR[i - 1][0]).length === 2 * (T.length - 1), '(4) 변을 따라 옮겨 가는 걸음'); claim(at.length === 21 && at.every((x, i) => !i || x >= at[i - 1]), '그림의 길이 상태의 차례를 따른다');
    const want = ['는무나읽를서순', '나무를읽는순서', '나를읽무순서는']; for (const j of [1, 2, 3]) { const got = TOUR.filter((z) => z[1] === j).map((z) => z[0]); claim(got.join() === rec('', j).join() && got.map((u) => LAB[u]).join('') === want[j - 1], `${NAME[j - 1]} 순회`); }
    for (const [x, y] of pts) for (const u of T) claim(Math.hypot(x - P[u][0], y - P[u][1]) > R + 3, '길이 마디를 지나지 않는다');
  },
  draw({ j, k }) {
    const seq = rec('', j); const spots = TOUR.map((z, i) => [z, i]).filter(([z]) => z[1] === j).map(([, i]) => at[i]); const end = k ? spots[k - 1] : 0; let g = '';
    for (const u of T) if (u) g += line(P[u.slice(0, -1)], P[u], 's0'); g += path(pts.slice(end), 'sm dash') + (k ? path(pts.slice(0, end + 1), 's2 thick') : '');
    T.forEach((u) => { const on = seq.indexOf(u) < k; g += circle(P[u], R, on ? 'p1 dot' : 'hole s0') + text([P[u][0], P[u][1] + 4.5], LAB[u], on ? { class: 'num' } : {}); });
    spots.forEach((i, z) => { g += z < k ? dot(pts[i], 'p2', z === k - 1 ? 6 : 4.5) : circle(pts[i], 3, 'hole sm'); });
    const X = (i) => 84 + 38 * i; let o = text([180, 272], `${NAME[j - 1]} 순회: 마디를 ${word[j - 1]}로 지날 때 적는다`) + text([24, 300], '꼬리표', { 'text-anchor': 'start' }) + text([24, 324], '마디', { 'text-anchor': 'start' });
    seq.slice(0, k).forEach((u, i) => { o += text([X(i), 300], LAB[u]) + text([X(i), 324], nm(u)); }); for (let i = k; i < 7; i++) o += text([X(i), 300], '·') + text([X(i), 324], '·');
    return g + o;
  },
};
