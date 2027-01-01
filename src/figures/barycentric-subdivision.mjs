// {0, 1, 2} 위의 꽉 찬 단체 K 의 무게중심 세분. 새 꼭짓점을 단체의 무게중심에 놓고 그린다. 색칠한 곳은 꼭짓점 열 w 가 주는 단체 F_w.
import { view, raw, path, dot, math, text, claim, near, n as num } from '../lib/fig.mjs';
const V = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]];
const ORDERS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
const code = (s) => s.reduce((a, v) => a + 4 ** v, 0); // 항목의 번호 c: c({0}) = 1, c({1}) = 4, c({1, 2}) = 20 (음이 아닌 원소일 때)
const mid = (ps) => [0, 1].map((k) => ps.reduce((a, p) => a + p[k], 0) / ps.length);
/** 삼각형 하나를 깃발 여섯에 대응하는 여섯으로. */
const split = (t) => ORDERS.map((w) => [1, 2, 3].map((k) => mid(w.slice(0, k).map((i) => t[i]))));
const level = (ts, m) => { for (let i = 0; i < m; i++) ts = ts.flatMap(split); return ts; };
const area = ([a, b, c]) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
const set = (s) => `{${[...s].sort((a, b) => a - b).join(', ')}}`;
const FACES = [[0], [1], [2], [0, 1], [1, 2], [0, 2], [0, 1, 2]];
export default {
  height: 366,
  controls: [{ name: 'm', label: '세분한 횟수', min: 1, max: 3, step: 1, value: 1 }, { name: 'w', label: '꼭짓점 열 w의 번호', min: 1, max: 6, step: 1, value: 4 }],
  check() {
    for (let m = 1; m <= 3; m++) { const ts = level([V], m); claim(ts.length === 6 ** m && ts.every((t) => near(area(t), area(V) / 6 ** m)), `${m} 번 세분하면 넓이가 같은 삼각형 6^${m} 개`); }
    claim([[0], [1], [0, 1], [1, 2], [0, 1, 2]].map(code).join() === '1,4,5,20,21', '항목의 번호');
    // 포함으로 견줄 수 있는 것끼리의 부분집합을 모두 세면 꼭짓점 7, 변 12, 삼각형 6 이고, 삼각형은 F_w 여섯이다
    const fits = (a, b) => a.every((x) => b.includes(x)) || b.every((x) => a.includes(x)); const count = [0, 0, 0]; const tri = [];
    for (let k = 1; k < 128; k++) { const s = FACES.filter((_, i) => (k >> i) & 1); if (s.every((a) => s.every((b) => fits(a, b)))) { count[s.length - 1]++; if (s.length === 3) tri.push(set(s.map(code))); } }
    claim(count.join() === '7,12,6' && tri.sort().join() === ORDERS.map((w) => set([1, 2, 3].map((k) => code(w.slice(0, k))))).sort().join(), 'Sd K 의 단체');
  },
  draw({ m, w }) {
    const v = view({ x: [0, 1], y: [0, Math.sqrt(3) / 2], left: 46, width: 268, top: 32 }); const W = ORDERS[w - 1]; const flag = [1, 2, 3].map((k) => W.slice(0, k));
    const F = split(V)[w - 1]; const d = (ts) => ts.map((t) => `M${t.map((p) => v.P(p).map(num).join(' ')).join('L')}Z`).join('');
    let s = path(F.map(v.P), 'f2 none', true) + raw(d(level([V], m)), m === 3 ? 's1 hair' : m === 2 ? 's1 thin' : 's1') + path(V.map(v.P), 's0', true) + path(F.map(v.P), 's2 thick', true);
    if (m === 1) for (const f of FACES) { const p = v.P(mid(f.map((i) => V[i]))); const on = flag.some((g) => set(g) === set(f)); s += dot(p, on ? 'p2' : 'p1', 5); }
    const LAB = { 1: [[0, 20], 'middle'], 4: [[0, 20], 'middle'], 16: [[0, -12], 'middle'], 5: [[0, 20], 'middle'], 20: [[10, 0], 'start'], 17: [[-10, 0], 'end'], 21: [[0, 24], 'middle'] };
    if (m === 1) for (const f of FACES) { const p = v.P(mid(f.map((i) => V[i]))); const [o, a] = LAB[code(f)]; s += text([p[0] + o[0], p[1] + o[1]], code(f), { 'text-anchor': a }); }
    else s += [0, 1, 2].map((i) => math([v.X(V[i][0]), v.Y(V[i][1]) + (i === 2 ? -10 : 20)], String(i))).join('');
    return s + text([180, 312], m === 1 ? 'Sd K: 꼭짓점 7개, 변 12개, 삼각형 6개' : `${m}번 세분한 것: 삼각형 ${6 ** m}개`)
      + math([180, 335], `w = (${W.join(', ')}),   F_w = ${set(flag.map(code))}`) + text([180, 357], `깃발 ${set(flag[0])} ⊂ ${set(flag[1])} ⊂ ${set(flag[2])}`);
  },
};
