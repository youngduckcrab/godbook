// 위: 제1사분면의 닫힌 궤도. 아래: 시각에 따른 두 좌표. (s, 1) 에서 출발한다(예시는 α = 2, s = 2).
import { view, line, path, dot, arrow, math, text, clip, claim, near } from '../lib/fig.mjs';
const H = 0.02;
const rk = (al, [x, y], h) => { const F = (x, y) => [(1 - y) * x, al * (x - 1) * y]; const a = F(x, y); const b = F(x + (h / 2) * a[0], y + (h / 2) * a[1]); const c = F(x + (h / 2) * b[0], y + (h / 2) * b[1]); const d = F(x + h * c[0], y + h * c[1]); return [x + (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + d[0]), y + (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + d[1])]; };
// 한 바퀴: x₁ > 1 쪽에서 x₂ = 1 을 아래에서 위로 다시 지날 때까지
function turn(al, s, h = H) { let z = [s, 1]; const o = [z]; for (let i = 0; i < 2000; i++) { const w = rk(al, z, h); if (z[1] < 1 && w[1] >= 1 && w[0] > 1) return { o, T: (o.length - 1 + (1 - z[1]) / (w[1] - z[1])) * h }; z = w; o.push(z); } throw new Error('돌아오지 않는다'); }
const L = (al, x, y) => al * (x - 1 - Math.log(x)) + y - 1 - Math.log(y);
export default {
  height: 420,
  controls: [{ name: 's', label: '출발점 (s, 1)의 s', min: 1, max: 2.5, step: 0.1, value: 2 }, { name: 'al', label: 'α 바꾸기', min: 0.5, max: 2.5, step: 0.1, value: 2 }],
  check() {
    for (const al of [0.5, 1.3, 2, 2.5]) for (const s of [1.1, 2, 2.5]) { const { o, T } = turn(al, s); claim(o.every((z) => near(L(al, ...z), L(al, s, 1), 1e-5)), 'L 이 변하지 않는다'); const mean = (j) => (o.slice(0, -1).reduce((a, z, i) => a + (z[j] + o[i + 1][j]) / 2, 0) * H + ((o.at(-1)[j] + o[0][j]) / 2) * (T - (o.length - 1) * H)) / T; claim(near(mean(0), 1, 2e-3) && near(mean(1), 1, 2e-3), `한 주기의 평균 (α = ${al}, s = ${s})`); }
    const { o, T } = turn(2, 2); const X = o.map((z) => z[0]); const Y = o.map((z) => z[1]); claim(near(T, 4.79, 0.01) && near(Math.min(...X), 0.406, 1e-3) && near(Math.max(...X), 2, 1e-3) && near(Math.min(...Y), 0.258, 1e-3) && near(Math.max(...Y), 2.55, 1e-3), '예시의 값');
  },
  draw({ s, al }) {
    const v = view({ x: [0, 2.9], y: [0, 3.9], left: 28, top: 8, width: 174 }); const P = v.P;
    let g = ''; for (const r of [1.3, 1.8, 2.5]) if (Math.abs(r - s) > 0.15) g += path(turn(al, r, 0.04).o.map(P), 'sm thin', true);
    const w = view({ x: [0, 12], y: [0, 3.9], left: 28, top: 272, width: 318, ky: 26 }); let z = [s, 1]; const ts = [z]; for (let i = 0; i < 240; i++) { z = rk(al, rk(al, z, 0.025), 0.025); ts.push(z); }
    let T = 0; let lines = ['(1, 1)은 평형점이다', '', ''];
    if (s > 1) {
      const t = turn(al, s); T = t.T; g += path(t.o.filter((_, i) => i % 3 === 0).map(P), 's3 thick', true);
      for (const q of s < 1.45 ? [] : [0.3, 0.8]) { const a = t.o[Math.floor(q * t.o.length)]; g += arrow(P(a), [(1 - a[1]) * a[0], -al * (a[0] - 1) * a[1]], 'p3', 6); }
      g += arrow([v.X(s), v.Y(1) - 9], [0, -1], 'p3', 6); lines = ['주기해', `가장 작은 주기 약 ${T.toFixed(2)}`, '한 주기의 평균은'];
    }
    const o = { 'text-anchor': 'start' }; const ax = (q, x, y) => line(q.P([0, 0]), q.P([x, 0]), 'sm') + line(q.P([0, 0]), q.P([0, y]), 'sm');
    return ax(v, 2.9, 3.9) + clip(28, 8, 174, v.height, g) + dot(P([1, 1]), 'p0', 4) + dot(P([s, 1]), 'p3', 4.8)
      + text([v.X(1), v.Y(1) + (s > 1 && s < 1.45 ? 30 : 17)], '(1, 1)') + math([v.X(2.9) + 10, v.Y(0) + 5], 'x_1') + math([v.X(0) - 13, v.Y(3.9) + 11], 'x_2') + text([v.X(1), v.Y(0) + 15], '1') + text([v.X(2), v.Y(0) + 15], '2') + text([v.X(0) - 9, v.Y(1) + 4], '1') + text([v.X(0) - 9, v.Y(2) + 4], '2') + text([v.X(0) - 9, v.Y(3) + 4], '3')
      + text([216, 60], lines[0], o) + text([216, 84], lines[1], o) + text([216, 108], lines[2], o) + (s > 1 ? text([216, 126], '두 좌표 모두 1', o) : '')
      + line([216, 160], [240, 160], 's1') + text([246, 164], '첫째 좌표 u', o) + line([216, 182], [240, 182], 's2 dash') + text([246, 186], '둘째 좌표 v', o)
      + ax(w, 12, 3.9) + line(w.P([0, 1]), w.P([12, 1]), 's0 hair') + (T ? line(w.P([T, 0]), w.P([T, 3.9]), 's3 thin dash') + math([w.X(T), w.Y(0) + 15], 'T') : '')
      + path(ts.map((q, i) => w.P([i / 20, q[0]])), 's1') + path(ts.map((q, i) => w.P([i / 20, q[1]])), 's2 dash')
      + text([w.X(0) - 9, w.Y(1) + 4], '1') + text([w.X(0) - 9, w.Y(3) + 4], '3') + text([w.X(0), w.Y(0) + 15], '0') + text([w.X(12) - 4, w.Y(0) + 15], '12') + math([w.X(11.1), w.Y(0) + 15], 't') + text([187, 412], `α = ${al.toFixed(1)}, (${s.toFixed(1)}, 1)에서 출발한 해`);
  },
};
