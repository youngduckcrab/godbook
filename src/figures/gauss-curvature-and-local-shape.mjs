// 진술 (5)의 이차식의 그래프 h(w) = (a w₁² + b w₂²)/2 와 원점의 접평면. 접평면 아래의 부분, 접평면, 위의 부분의 차례로 그리면 위에서 볼 때 앞뒤가 맞는다.
import { dot, math, text, claim, near } from '../lib/fig.mjs';
import { camera, curve, grid, num, paint, range, vector } from '../lib/fig3d.mjs';
const S = 1.2; const TAU = 2 * Math.PI;
const H = (a, b, x, y) => (a * x * x + b * y * y) / 2;
// 높이의 부호가 바뀌는 방향에서 나눈 각의 눈금
function angles(a, b) { const cut = [0, TAU]; if (a * b < 0) { const z = Math.atan(Math.sqrt(-a / b)); cut.push(z, Math.PI - z, Math.PI + z, TAU - z); } cut.sort((x, y) => x - y); return cut.slice(1).flatMap((z, i) => range(cut[i], z, Math.max(2, Math.round((z - cut[i]) / (TAU / 32)))).slice(i ? 1 : 0)); }
function verdict(a, b) {
  const K = a * b; if (near(K, 0)) return near(a, b) ? ['K = 0, 두 주곡률이 모두 0이다.', '이 곡면은 접평면과 같다.'] : ['K = 0, 한 주곡률만 0이다.', '이 곡면은 접평면의 한쪽에 머물고, 한 직선을 따라 만난다.'];
  return K > 0 ? [`K > 0, H ${a > 0 ? '>' : '<'} 0이다.`, `p 밖에서 높이 g는 ${a > 0 ? '양수' : '음수'}이다.`] : ['K < 0이다.', 'p의 아무리 가까운 곳에도 g > 0인 점과 g < 0인 점이 있다.'];
}
export default {
  height: 334,
  controls: [{ name: 'a', label: 'w₁ 방향의 주곡률', min: -1.2, max: 1.2, step: 0.1, value: -0.8 }, { name: 'b', label: 'w₂ 방향의 주곡률', min: -1.2, max: 1.2, step: 0.1, value: 1.2 }, { name: 'az', label: '보는 방향', min: 0, max: 90, step: 5, value: 35, unit: '°' }],
  check() {
    for (let i = -15; i <= 15; i++) for (let j = -15; j <= 15; j++) {
      const [a, b] = [i / 10, j / 10]; const e = 1e-3; const f = (x, y) => H(a, b, x, y); claim(near((f(e, 0) + f(-e, 0)) / e / e, a, 1e-6) && near((f(0, e) + f(0, -e)) / e / e, b, 1e-6) && near(f(e, e) - f(e, -e), 0), '헤세 행렬은 diag(a, b)');
      let [up, down] = [0, 0]; for (let m = 0; m < 720; m++) { const v = f(0.01 * Math.cos((m * TAU) / 720), 0.01 * Math.sin((m * TAU) / 720)); if (v > 1e-12) up++; if (v < -1e-12) down++; } const w = verdict(a, b)[1];
      claim(w.includes('g > 0인') ? up && down : w.includes('양수') ? up === 720 : w.includes('음수') ? down === 720 : w.includes('같다') ? !up && !down : !(up && down) && up + down > 0 && up + down < 720, `높이의 부호 (${a}, ${b})`);
    }
  },
  draw({ a, b, az }) {
    const cam = camera({ az, el: 20, k: 90, at: [180, 124] }); const f = (r, t) => { const [x, y] = [r * Math.cos(t), r * Math.sin(t)]; return [x, y, H(a, b, x, y)]; }; const flat = near(a, 0) && near(b, 0);
    const F = grid(f, range(0, S, 6), angles(a, b)); const low = F.filter((g) => g.q.reduce((s, p) => s + p[2], 0) < -1e-9); const high = F.filter((g) => !low.includes(g)); const sq = 1.35; const plane = grid((x, y) => [x, y, 0], range(-sq, sq, 1), range(-sq, sq, 1));
    const axis = (x, y) => range(-S, S, 40).map((t) => [x * t, y * t, H(a, b, x * t, y * t)]); const part = (pts, up) => { let o = ''; for (const half of [pts.slice(0, 21), pts.slice(20)]) { const m = half[half.length >> 1][2]; if (m < -1e-9 !== up) o += curve(cam, half, 's0 thick'); } return o; };
    const tint = [0.1, 0.5]; let s = paint(cam, low, { tint }) + part(axis(1, 0), false) + part(axis(0, 1), false) + paint(cam, plane, { c: 'f2', line: 's2', clear: true, tint: [0.22, 0.22] }) + (flat ? paint(cam, high, { tint, clear: true }) : paint(cam, high, { tint }));
    // 접평면과 만나는 직선은 아래 조각과 위 조각의 경계이다.
    const meet = a * b < 0 ? [Math.atan(Math.sqrt(-a / b)), -Math.atan(Math.sqrt(-a / b))] : near(a * b, 0) && !flat ? [near(a, 0) ? 0 : Math.PI / 2] : []; for (const t of meet) s += curve(cam, [f(-S, t), f(S, t)], 's2 thick dash');
    s += part(axis(1, 0), true) + part(axis(0, 1), true) + vector(cam, [0, 0, 0], [0, 0, 0.75], 's3 thick', 'p3', 6) + dot(cam.P([0, 0, 0]), 'p0', 5);
    const at = (x, y) => { const q = cam.P([x, y, H(a, b, x, y)]); return [q[0], q[1] + 16]; }; const N = cam.P([0, 0, 0.75]); const O = cam.P([0, 0, 0]);
    s += math(at(S, 0), 'w_1') + math(at(0, S), 'w_2') + math([N[0] + 11, N[1] + 3], 'ν') + math([O[0] - 13, O[1] + 15], 'x(p)');
    const o = { 'text-anchor': 'start' }; const [v1, v2] = verdict(a, b); const [k1, k2] = [Math.min(a, b), Math.max(a, b)];
    return s + math([14, 270], `k_1 = ${num(k1, 1)},  k_2 = ${num(k2, 1)},  K = ${num(a * b)},  H = ${num((a + b) / 2)}`, o) + text([14, 296], v1, o) + text([14, 318], v2, o);
  },
};
