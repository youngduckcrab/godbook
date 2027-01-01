// 정사각형 Q 를 말아 좌우의 변을(0→1), 다시 휘어 위아래의 변을(1→2) 붙인다. 모양은 고무판처럼 늘여 그린 것이고, 점의 짝은 e_0 에서 계산한다.
import { arrow, dot, line, math, path, rect, text, claim, near } from '../lib/fig.mjs';
import { add, camera, curve, grid, occluder, paint, range, spot } from '../lib/fig3d.mjs';
const r = 0.55; const W = 2 * Math.PI * r; const R = 1.45; const TAU = 2 * Math.PI;
function bend(k) {
  const a = Math.min(1, k); const b = Math.max(0, k - 1); const L = W + (TAU * R - W) * b;
  return (s, t) => {
    const [x, y] = a < 1e-9 ? [0, W * (s - 0.5)] : ((p) => [(W / (TAU * a)) * (1 - Math.cos(p)), (W / (TAU * a)) * Math.sin(p)])(TAU * a * (s - 0.5));
    if (b < 1e-9) return [x, y, L * (t - 0.5)];
    const c = L / (TAU * b); const p = TAU * b * (t - 0.5); return [x, c - (c - y) * Math.cos(p), (c - y) * Math.sin(p)];
  };
}
const num = (x) => String(Math.round(x * 100) / 100);
export default {
  height: 300,
  controls: [{ name: 'k', label: '붙이는 정도', min: 0, max: 2, step: 0.05, value: 1.8 }, { name: 's', label: '점의 자리 s', min: 0, max: 1, step: 0.05, value: 0.35 }, { name: 'az', label: '보는 방향', min: -60, max: 60, step: 5, value: -30, unit: '°' }],
  check() {
    const E = (s, t) => [Math.cos(TAU * s), Math.sin(TAU * s), Math.cos(TAU * t), Math.sin(TAU * t)]; const f = bend(2); const cyl = bend(1); const N = 12; const far = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) for (let p = 0; p <= N; p++) for (let q = 0; q <= N; q++) {
      const same = far(E(i / N, j / N), E(p / N, q / N)) < 1e-9; claim(same === far(f(i / N, j / N), f(p / N, q / N)) < 1e-9, '그린 원환면에서 겹치는 점은 E 의 값이 같은 점뿐이다');
      claim((j === q && Math.abs(i - p) % N === 0) === far(cyl(i / N, j / N), cyl(p / N, q / N)) < 1e-9, '원통에서는 좌우의 변만 붙는다');
    }
    for (const t of [0.1, 0.6]) { const [x, y, z] = f(0.3, t); claim(near((Math.hypot(y - R, z) - R) ** 2 + (x - r) ** 2, r * r), '회전 원환면의 방정식'); }
  },
  draw({ k, s, az }) {
    const f = bend(k); const us = range(0, 1, 18); const vs = range(0, 1, k > 1 ? 24 : 12); const faces = grid(f, us, vs);
    let cam = camera({ az, el: 14, k: 37, at: [262, 112] }); const all = faces.flatMap((q) => q.q.map(cam.P)); const mid = [0, 1].map((i) => (Math.min(...all.map((p) => p[i])) + Math.max(...all.map((p) => p[i]))) / 2);
    cam = camera({ az, el: 14, k: 37, at: [524 - mid[0], 224 - mid[1]] }); const hid = occluder(cam, faces, 0.08); let out = paint(cam, faces, { line: 's1 hair', tint: [0.1, 0.5] });
    const side = (u) => vs.map((t) => f(u, t)); const end = (v) => us.map((t) => f(t, v)); const mark = (g, t, c, two) => { let o = ''; for (const e of two ? [-0.045, 0.045] : [0]) { const p = g(t + e); if (!hid(p)) { const a = cam.P(g(t + e - 0.01)); const b = cam.P(g(t + e + 0.01)); o += arrow(cam.P(p), [b[0] - a[0], b[1] - a[1]], c, 5); } } return o; };
    for (const u of [0, 1]) out += curve(cam, side(u), 's0 thick', hid, 's0 thin dash') + mark((t) => f(u, t), 0.62, 'p0', false);
    for (const v of [0, 1]) out += curve(cam, end(v), 's2 thick', hid, 's2 thin dash') + mark((t) => f(t, v), 0.68, 'p2', true);
    const corner = s === 0 || s === 1; const mates = corner ? [[0, 0], [1, 0], [0, 1], [1, 1]] : [[s, 0], [s, 1]];
    for (const [u, v] of mates) { const p = f(u, v); out += spot(cam.P(p), hid(p), '3'); }
    // 왼쪽: 정사각형 Q
    const [x0, y0, w] = [28, 42, 120]; const Q = ([u, v]) => [x0 + w * u, y0 + w * (1 - v)];
    out += rect(x0, y0, w, w, 'f1 none'); for (const u of [0, 1]) out += line(Q([u, 0]), Q([u, 1]), 's0 thick') + arrow(Q([u, 0.62]), [0, -1], 'p0', 5); for (const v of [0, 1]) out += line(Q([0, v]), Q([1, v]), 's2 thick') + arrow(Q([0.635, v]), [1, 0], 'p2', 5) + arrow(Q([0.725, v]), [1, 0], 'p2', 5);
    for (const m of mates) out += dot(Q(m), 'p3', 5);
    if (!corner) out += path([Q([s, 0]), Q([s, 1])], 's3 thin dash');
    out += math([x0 + w / 2, 26], 'Q') + math([x0 - 10, y0 + w + 15], '0') + math([x0 + w + 9, y0 + w + 15], '1') + math([x0 - 12, y0 + 5], '1') + (s > 0.1 && s < 0.9 ? math([Q([s, 0])[0], y0 + w + 19], 's') : '');
    const o = { 'text-anchor': 'start' }; const state = k === 0 ? '아직 아무 변도 붙지 않았다.' : k < 1 ? '좌우의 변을 가까이 가져가는 중이다.' : k === 1 ? '좌우의 변만 붙은 원통이다.' : k < 2 ? '좌우는 붙었고, 위아래의 변을 가져가는 중이다.' : '두 쌍이 모두 붙은 원환면이다.';
    return out + text([14, 236], state, o) + text([14, 260], '초록 점의 동치류:', o) + text([14, 284], corner ? '{(0, 0), (0, 1), (1, 0), (1, 1)}' : `{(${num(s)}, 0), (${num(s)}, 1)}`, o);
  },
};
