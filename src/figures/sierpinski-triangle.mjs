// 단계 n = 0, 1, 2, 3 과 n = 6. 가운데 큰 그림은 첫 글자에 따라 세 조각으로 칠한다.
import { view, n, raw, math, claim, near } from '../lib/fig.mjs';
const V = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]];
const step = (ts) => V.flatMap((v) => ts.map((t) => t.map((p) => [(p[0] + v[0]) / 2, (p[1] + v[1]) / 2])));
const level = (k) => { let ts = [V]; for (let i = 0; i < k; i++) ts = step(ts); return ts; };
const area = ([a, b, c]) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / 2;
export default {
  height: 382,
  check() { for (let k = 0; k <= 6; k++) claim(near(level(k).reduce((s, t) => s + area(t), 0), 0.75 ** k * area(V)), `단계 ${k} 의 넓이`); },
  draw() {
    const tri = (v, ts, c) => raw(ts.map(([a, , top]) => { const [x, y] = v.P(a); const w = v.k * (Math.hypot(top[0] - a[0], top[1] - a[1])); return `M${n(x)} ${n(y)}h${n(w)}L${n(x + w / 2)} ${n(y - (w * Math.sqrt(3)) / 2)}Z`; }).join(''), c);
    let s = '';
    for (let k = 0; k < 4; k++) { const v = view({ x: [0, 1], y: [0, Math.sqrt(3) / 2], left: 8 + k * 88, top: 8, width: 78 }); s += tri(v, level(k), 'p0 none') + math([v.left + 39, 92], `n = ${k}`); }
    const v = view({ x: [0, 1], y: [0, Math.sqrt(3) / 2], left: 45, top: 120, width: 270 }); const big = level(6);
    for (let i = 0; i < 3; i++) s += tri(v, big.slice(i * 243, (i + 1) * 243), `p${i + 1} none`);
    return s + math([32, 360], 'v_1') + math([330, 360], 'v_2') + math([180, 113], 'v_3') + math([112, 374], 'f_1(K)') + math([248, 374], 'f_2(K)') + math([262, 176], 'f_3(K)');
  },
};
