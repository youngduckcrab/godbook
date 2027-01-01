// 첫 예시의 표 4 2 1 / 2 1 / 1 을 층마다, 층 안에서는 행마다 상자를 하나씩 놓아 만든다. 등각 투영에서는 보이는 면이 모두 마름모이다.
import { path, rect, text, math, claim } from '../lib/fig.mjs';
import { camera, num } from '../lib/fig3d.mjs';
const FULL = [[4, 2, 1], [2, 1, 0], [1, 0, 0]]; const [A, H] = [3, 4]; const I3 = [0, 1, 2];
const ORDER = [1, 2, 3, 4].flatMap((k) => I3.flatMap((i) => I3.filter((j) => FULL[i][j] >= k).map((j) => [i, j, k])));
const table = (N) => I3.map((i) => I3.map((j) => ORDER.slice(0, N).filter((c) => c[0] === i && c[1] === j).length));
/** 보이는 마름모 모두(상자의 면, 바닥, 두 벽). k 는 그 면이 속한 상자의 층이고 벽과 바닥이면 0. */
function tiles(p) {
  const out = []; const at = (i, j) => p[i]?.[j] ?? 0;
  for (const i of I3) for (const j of I3) { const z = p[i][j]; out.push({ d: 0, k: z, q: [[i, j, z], [i + 1, j, z], [i + 1, j + 1, z], [i, j + 1, z]] }); }
  for (let z = 1; z <= H; z++) for (const s of I3) { const i = I3.filter((u) => at(u, s) >= z).length; out.push({ d: 1, k: i ? z : 0, q: [[i, s, z - 1], [i, s + 1, z - 1], [i, s + 1, z], [i, s, z]] }); const j = I3.filter((u) => at(s, u) >= z).length; out.push({ d: 2, k: j ? z : 0, q: [[s, j, z - 1], [s + 1, j, z - 1], [s + 1, j, z], [s, j, z]] }); }
  return out;
}
export default {
  height: 312,
  controls: [{ name: 'N', label: '상자의 수 |π|', min: 0, max: 11, step: 1, value: 11 }, { name: 'k', label: '칠할 층 k', min: 1, max: 4, step: 1, value: 2 }],
  check() {
    const cam = camera({ az: 45, el: (Math.atan(1 / Math.SQRT2) * 180) / Math.PI, k: 1, at: [0, 0] });
    for (let N = 0; N <= 11; N++) { const p = table(N); claim(p.flat().reduce((a, b) => a + b, 0) === N, '크기'); for (const i of I3) for (const j of I3) claim((i === 2 || p[i + 1][j] <= p[i][j]) && (j === 2 || p[i][j + 1] <= p[i][j]), `평면 분할의 조건 (${N}개)`);
      const T = tiles(p); claim([0, 1, 2].map((d) => T.filter((t) => t.d === d).length).join() === [A * A, A * H, A * H].join(), '방향마다 마름모의 수'); // 겹치지 않는지: 그림의 중심이 모두 다르다
      claim(new Set(T.map((t) => [0, 1].map((c) => Math.round(1e4 * t.q.reduce((s, v) => s + cam.P(v)[c], 0))).join())).size === T.length, '마름모는 겹치지 않는다'); }
    claim(JSON.stringify(table(11)) === JSON.stringify(FULL) && [1, 2, 3, 4].map((k) => FULL.map((r) => r.filter((v) => v >= k).length).filter((v) => v).join()).join(' ') === '3,2,1 2,1 1 1', '예시의 층');
  },
  draw({ N, k }) {
    const p = table(N); const cam = camera({ az: 45, el: (Math.atan(1 / Math.SQRT2) * 180) / Math.PI, k: 37, at: [106, 148] }); let s = ''; const shade = ['.1', '.28', '.5'];
    for (const t of tiles(p)) { const q = t.q.map(cam.P); s += t.k ? path(q, `${t.k === k ? 'f2' : 'f1'} s0`, true).replace('/>', ` style="fill-opacity:${shade[t.d]}"/>`) : path(q, 'sm', true); }
    const w = 30; const [x0, y0, y1] = [236, 40, 178]; const o = { 'text-anchor': 'start' }; const size = p.flat().filter((v) => v >= k).length;
    s += text([x0, 26], '표 π(i, j)', o); for (const i of I3) for (const j of I3) { const v = p[i][j]; s += rect(x0 + w * j, y0 + w * i, w, w, 'sm') + text([x0 + w * (j + 0.5), y0 + w * i + 20], `${v}`, v ? { 'font-weight': 700 } : { 'fill-opacity': 0.55 }); }
    s += text([x0, y1 - 14], `층 ${k}: π(i, j) ≥ ${k}인 칸`, o); for (const i of I3) for (const j of I3) s += rect(x0 + w * j, y1 + w * i, w, w, 'sm hair'); for (const i of I3) for (const j of I3) if (p[i][j] >= k) s += rect(x0 + w * j, y1 + w * i, w, w, 's2 f2');
    const P = (v, dx, dy, l) => { const q = cam.P(v); return math([q[0] + dx, q[1] + dy], l); }; s += P([3, 0, 0], -3, 17, 'i') + P([0, 3, 0], 3, 17, 'j');
    return s + text([14, 302], `층 ${k}에 상자 ${size}개, 모두 |π| = ${N}개`, o);
  },
};
