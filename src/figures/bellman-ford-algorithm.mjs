// 예시의 유향그래프에서 t_0, …, t_k 의 표. 무게 w(4, 3) 을 0 이하로 내리면 순환 3, 2, 4, 3 이 음수 순환이 된다.
import { line, circle, arrow, text, math, rect, claim } from '../lib/fig.mjs';
const P = { 1: [40, 100], 2: [170, 40], 3: [170, 160], 4: [310, 100] }; const V = [1, 2, 3, 4]; const R = 14;
const arcs = (w) => [[1, 2, 4], [1, 3, 5], [2, 4, 2], [3, 2, -3], [4, 3, w]];
const WT = { '1,2': [98, 60], '1,3': [98, 150], '2,4': [246, 60], '3,2': [157, 104], '4,3': [248, 150] };
const s = (x) => String(x).replace('-', '−');
/** 줄 0, …, N. 줄마다 값 t 와, 바뀐 꼭짓점에 그 값을 준 u(번호가 가장 작은 것). */
function rows(w, N) { const out = [{ t: { 1: 0 }, by: {} }]; for (let k = 1; k <= N; k++) { const o = out[k - 1].t; const t = { ...o }; const by = {}; for (const [u, v, c] of arcs(w)) if (u in o && !(t[v] <= o[u] + c)) { t[v] = o[u] + c; by[v] = u; } out.push({ t, by }); } return out; }
function edge(a, b, c, p, size) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const e = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; const q = (z) => [a[0] + e[0] * z, a[1] + e[1] * z]; return line(q(R), q(l - R - size), c) + arrow(q(l - R - size), e, p, size); }
const X = (v) => 84 + 58 * v; const Y = (k) => 246 + 20 * k;
export default {
  height: 424,
  controls: [{ name: 'k', label: '층 k', min: 0, max: 6, step: 1, value: 3 }, { name: 'w', label: '무게 w(4, 3)', min: -2, max: 3, step: 1, value: 2 }],
  check() {
    for (let w = -2; w <= 3; w++) {
      const r = rows(w, 30); const best = Array.from({ length: 7 }, () => ({})); const go = (v, c, l) => { for (let k = l; k <= 6; k++) best[k][v] = Math.min(best[k][v] ?? Infinity, c); if (l < 6) for (const [a, b, d] of arcs(w)) if (a === v) go(b, c + d, l + 1); }; go(1, 0, 0); // 길이 6 이하인 걸음을 모두 센다
      for (let k = 0; k <= 6; k++) for (const v of V) claim(r[k].t[v] === best[k][v], `(1) 층의 뜻 (w = ${w}, k = ${k}, v = ${v})`);
      const neg = -3 + 2 + w < 0; claim(neg === V.some((v) => r[4].t[v] < r[3].t[v]), '(3)의 (i)과 (ii)'); for (let k = 0; k < 30; k++) { const moved = Object.keys(r[k + 1].by).length > 0; claim(neg ? moved : moved === (k < 3), `(3)의 (iii) (w = ${w}, k = ${k})`); } if (neg) claim(r[4].t[3] < r[3].t[3], '줄 4 에서 3 의 값이 준다');
    }
    const tab = (w, n) => rows(w, n).map(({ t }) => V.map((v) => t[v] ?? '').join()).join(' ');
    claim(tab(2, 4) === '0,,, 0,4,5, 0,2,5,6 0,2,5,4 0,2,5,4', '첫 예시의 표'); claim(tab(0, 6) === '0,,, 0,4,5, 0,2,5,6 0,2,5,4 0,2,4,4 0,1,4,4 0,1,4,3', '둘째 예시의 표');
  },
  draw({ k, w }) {
    const r = rows(w, 6); const { t, by } = r[k]; let g = ''; const c = w - 1;
    for (const [u, v, x] of arcs(w)) g += (by[v] === u ? edge(P[u], P[v], 's2 strand', 'p2', 8) : edge(P[u], P[v], 'sm', 'p0', 5)) + text(WT[`${u},${v}`], s(x));
    for (const v of V) { const q = [P[v][0], P[v][1] + 4.3]; g += v in t ? circle(P[v], R, v in by ? 'p2 dot' : 'p1 dot') + text(q, v, { class: 'num' }) : circle(P[v], R, 'hole sm') + text(q, v); if (v in t) g += math([P[v][0] + 8, P[v][1] + (v === 2 ? -21 : 32)], `t_${k}=`, { 'text-anchor': 'end' }) + text([P[v][0] + 11, P[v][1] + (v === 2 ? -21 : 32)], s(t[v]), { 'text-anchor': 'start' }); }
    let o = math([84, 226], 'k') + V.map((v) => text([X(v), 226], v)).join('') + line([66, 232], [338, 232], 'sm') + line([108, 214], [108, Y(6) + 6], 'sm');
    for (let j = 0; j <= 6; j++) { o += text([84, Y(j) + 1], j, j > k ? { style: 'fill:var(--muted)' } : {}); if (j === 3 || j === 4) o += math([46, Y(j) + 1], j === 3 ? 'n−1' : 'n'); if (j <= k) for (const v of V) if (v in r[j].t) o += (v in r[j].by ? rect(X(v) - 17, Y(j) - 12, 34, 17, 'f2 none') : '') + text([X(v), Y(j) + 1], s(r[j].t[v])); }
    const say = k < 3 ? `길이 ${k} 이하인 걸음의 가장 작은 무게이다` : k === 3 ? '음수 순환이 없다면 줄 3이 답이다' : c < 0 ? '줄 4에서 3의 값이 줄었다: 음수 순환이 있다' : '줄 4가 줄 3과 같다: 음수 순환이 없다';
    return g + o + text([180, 394], `순환 3, 2, 4, 3의 무게: −3 + 2 ${w < 0 ? '−' : '+'} ${Math.abs(w)} = ${s(c)}`) + text([180, 415], say);
  },
};
