// T 의 삼각형 열넷을 평면에 펼친 것. 격자점 (x, y) 의 꼭짓점 이름은 x + 3y 를 7 로 나눈 나머지. 표의 순서대로 기본 붕괴를 한 뒤 남은 것을 그린다.
import { path, line, math, text, claim } from '../lib/fig.mjs';
const ROWS = [[0, 1], [-1, 0, 1], [-1, 0]]; // 높이 y 의 줄에 놓는 칸의 x
const name = ([x, y]) => (((x + 3 * y) % 7) + 7) % 7; const key = (s) => [...s].sort().join('');
const TRI = ROWS.flatMap((r, y) => r.flatMap((x) => [[[x, y], [x + 1, y], [x, y + 1]], [[x + 1, y], [x + 1, y + 1], [x, y + 1]]])).map((p) => ({ p, k: key(p.map(name)) }));
const LIST = '013 015 023 026 045 046 124 126 134 156 235 245 346 356'.split(' '); // 항목의 목록
const STEPS = '01 015,03 023,02 026,05 045,04 046,13 134,14 124,12 126,15 156,23 235,24 245,34 346,35 356,0 06,1 16,3 36'.split(',').map((x) => x.split(' ')); // 항목의 표
const Q = ['25', '26', '45', '46', '56'];
const pairs = (k) => [[0, 1], [0, 2], [1, 2]].map(([i, j]) => k[i] + k[j]);
const full = () => new Set([...LIST, ...LIST.flatMap(pairs), ...'0123456']);
const after = (n) => { const K = full(); K.delete('013'); for (const [a, b] of STEPS.slice(0, n)) { K.delete(a); K.delete(b); } return K; };
const over = (K, a) => [...K].filter((s) => s !== a && [...a].every((c) => s.includes(c)));
const set = (k) => `{${[...k].join(', ')}}`;
const U = 88; const H = (U * Math.sqrt(3)) / 2; const P = ([x, y]) => [70 + U * (x + y / 2), 16 + H * (3 - y)];
export default {
  height: 334,
  controls: [{ name: 'n', label: '기본 붕괴 단계', min: 0, max: 16, step: 1, value: 0 }],
  check() {
    claim(TRI.map((t) => t.k).sort().join(' ') === LIST.join(' '), '그린 삼각형은 항목의 열넷이고 한 번씩 나온다');
    const K = full(); const edges = [...K].filter((s) => s.length === 2); claim(K.size === 42 && edges.length === 21 && edges.every((e) => over(K, e).length === 2), '꼭짓점 7, 변 21, 삼각형 14, 변마다 삼각형 둘');
    // 그림에서 이웃한 삼각형이 만나는 변의 이름도 맞다: 변마다 그림에 한 번(두 삼각형 사이)이나 두 번(가장자리)
    const seen = {}; for (const t of TRI) for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) { const a = key([name(t.p[i]), name(t.p[j])]); const w = [t.p[i], t.p[j]].map(String).sort().join(';'); ((seen[a] ??= {})[w] ??= 0); seen[a][w]++; }
    claim(Object.values(seen).every((m) => Object.values(m).reduce((a, b) => a + b) === 2), '변마다 삼각형 둘');
    const C = after(0); for (const [a, b] of STEPS) { const o = over(C, a); claim(C.has(a) && o.length === 1 && o[0] === b && b.length === a.length + 1, `${a} 는 자유롭다`); C.delete(a); C.delete(b); }
    claim([...C].sort().join() === [...Q, '2', '4', '5', '6'].sort().join(), '마지막에 K(Q) 가 남는다');
  },
  draw({ n }) {
    const K = after(n); const now = n ? STEPS[n - 1] : ['', '']; let s = '';
    for (const t of TRI) s += path(t.p.map(P), `${K.has(t.k) ? 'f1' : t.k === now[1] ? 'f2' : ''} none`, true);
    const done = new Set(); for (const t of TRI) for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) { const e = [t.p[i], t.p[j]]; const w = e.map(String).sort().join(';'); if (done.has(w)) continue; done.add(w); const k = key(e.map(name)); s += line(P(e[0]), P(e[1]), k === now[0] ? 's2 strand' : k === now[1] ? 's2 dash' : K.has(k) ? (n === 16 ? 's1 strand' : 's1 thick') : 'sm hair dash'); }
    const pts = new Map(TRI.flatMap((t) => t.p).map((p) => [String(p), p]));
    for (const p of pts.values()) { const k = String(name(p)); const [x, y] = P(p); const c = K.has(k) ? 'p1' : k === now[0] ? 'p2' : ''; s += `<circle class="${c || 'hole sm'} ${c && 'dot'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10.5"/>` + (c ? `<text class="num" x="${x.toFixed(1)}" y="${(y + 4.3).toFixed(1)}" text-anchor="middle">${k}</text>` : text([x, y + 4.3], k)); }
    if (n === 0) { const t = TRI.find((x) => x.k === '013').p.map(P); s += math([(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3 + 5], 't'); }
    const count = [1, 2, 3].map((l) => [...K].filter((x) => x.length === l).length);
    return s + text([180, 284], n === 0 ? 'T에서 삼각형 t = {0, 1, 3}만 뺀 T′' : `단계 ${n}: τ = ${set(now[0])}, σ = ${set(now[1])}`) + text([180, 305], `남은 단체: 꼭짓점 ${count[0]}개, 변 ${count[1]}개, 삼각형 ${count[2]}개`) + text([180, 326], n === 16 ? '그래프 Q의 복합체 K(Q)만 남았다' : '이름이 같은 꼭짓점과 변은 하나이다');
  },
};
