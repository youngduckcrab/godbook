// n = 2. 왼쪽: 벡터장(방향만, 길이를 같게 그림)과 영점 0 둘레의 단위원. 오른쪽: 원 위의 점이 e₁ 에서 θ 만큼 도는 동안 벡터의 방향이 돈 각.
// k > 0 이면 x^k, k < 0 이면 conj(x)^{|k|}, k = 0 이면 (x₁², x₂) 이고, 여기에 회전 R_a 를 이어 붙인다.
import { view, line, path, circle, dot, arrow, math, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const rad = PI / 180;
function field(k, a, [x, y]) { let p = 1; let q = 0; if (k === 0) { p = x * x; q = y; } else for (let i = 0; i < Math.abs(k); i++) { const s = k > 0 ? y : -y; [p, q] = [p * x - q * s, p * s + q * x]; } const c = Math.cos(a * rad); const s = Math.sin(a * rad); return [c * p - s * q, s * p + c * q]; }
// 원 위의 각 t 까지 가는 동안 벡터의 방향이 돈 각(라디안). 잘게 나눈 각의 차를 더한다.
function turned(k, a, t) { const n = Math.max(1, Math.ceil(Math.abs(t) / 0.02)); let s = 0; let u = field(k, a, [1, 0]); for (let i = 1; i <= n; i++) { const w = field(k, a, [Math.cos((t * i) / n), Math.sin((t * i) / n)]); s += Math.atan2(u[0] * w[1] - u[1] * w[0], u[0] * w[0] + u[1] * w[1]); u = w; } return s; }
export default {
  height: 352,
  controls: [{ name: 'k', label: '벡터장 k', min: -3, max: 3, step: 1, value: 2 }, { name: 'th', label: '원 위의 점 θ', min: 0, max: 360, step: 5, value: 120, unit: '°' }, { name: 'a', label: '벡터를 돌리기', min: 0, max: 180, step: 15, value: 0, unit: '°' }],
  check() {
    for (let k = -3; k <= 3; k++) for (const a of [0, 15, 90, 180]) {
      claim(near(turned(k, a, 2 * PI), 2 * PI * k, 1e-9), `원을 한 바퀴 돌 때의 회전수 (k = ${k})`);
      // 정칙값 위의 부호의 합으로도 센다: k ≠ 0 이면 v(x) = R_a e₁ 의 해는 k 제곱근 |k| 개이고 부호는 모두 det Dv 의 부호
      if (k) { let S = 0; const h = 1e-5; for (let j = 0; j < Math.abs(k); j++) { const z = [Math.cos((2 * PI * j) / k), Math.sin((2 * PI * j) / k)]; const w = field(k, a, z); claim(near(w[0], Math.cos(a * rad)) && near(w[1], Math.sin(a * rad)), '제곱근'); const d = [[h, 0], [0, h]].map((e) => { const p = field(k, a, [z[0] + e[0], z[1] + e[1]]); const m = field(k, a, [z[0] - e[0], z[1] - e[1]]); return [(p[0] - m[0]) / (2 * h), (p[1] - m[1]) / (2 * h)]; }); S += Math.sign(d[0][0] * d[1][1] - d[0][1] * d[1][0]); } claim(S === k, '차수'); }
    }
    claim(near(field(1, 90, [0.3, 0.7])[0], -0.7) && near(field(1, 90, [0.3, 0.7])[1], 0.3) && near(field(-1, 0, [0.3, 0.7])[1], -0.7), '예시의 벡터장');
  },
  draw({ k, th, a }) {
    const v = view({ x: [-1.65, 1.65], y: [-1.65, 1.65], left: 4, top: 8, width: 216 }); const P = v.P; const t = th * rad; let s = '';
    const vec = (z, len, c, r) => { const w = field(k, a, z); const m = Math.hypot(...w); const u = [w[0] / m, -w[1] / m]; const p = P(z); const e = [p[0] + len * u[0], p[1] + len * u[1]]; return line(p, e, c) + arrow(e, u, `p${c[1] === 'm' ? 0 : c[1]}`, r); };
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const z = [i * 0.37, j * 0.37]; if ((i || j) && Math.abs(Math.hypot(...z) - 1) > 0.09) { const w = field(k, a, z); const m = Math.hypot(...w); const q = P(z); s += vec([z[0] - (w[0] / m) * 0.09, z[1] - (w[1] / m) * 0.09], 10, 'sm', 2.6); } }
    s += circle(P([0, 0]), v.k, 's1 thin') + path(Array.from({ length: 61 }, (_, i) => P([Math.cos((t * i) / 60), Math.sin((t * i) / 60)])), 's1 thick');
    for (let i = 0; i < 12; i++) s += vec([Math.cos((PI * i) / 6), Math.sin((PI * i) / 6)], 17, 's1 thin', 4);
    const z = [Math.cos(t), Math.sin(t)]; s += vec(z, 27, 's2 thick', 6) + dot(P(z), 'p2', 4.8) + circle(P([0, 0]), 3.6, 's0 hole');
    // 방향판: 바늘이 지나간 길을 조금씩 벌어지는 나선으로 남긴다
    const C = [290, 104]; const R = 56; const A = a * rad; const tot = turned(k, a, t); const n = 120; const sp = []; let acc = 0; for (let i = 0; i <= n; i++) { const s1 = (t * i) / n; acc = i ? acc + step(k, a, (t * (i - 1)) / n, s1) : 0; sp.push([C[0] + (17 + (28 * s1) / (2 * PI)) * Math.cos(A + acc), C[1] - (17 + (28 * s1) / (2 * PI)) * Math.sin(A + acc)]); }
    const dir = [Math.cos(A + tot), -Math.sin(A + tot)]; const st = [Math.cos(A), -Math.sin(A)]; const pt = (u, r) => [C[0] + r * u[0], C[1] + r * u[1]];
    s += circle(C, R, 'sm') + line(C, pt(st, R), 's1 thin dash') + (t > 0 ? path(sp, 's2') : '') + line(C, pt(dir, R - 5), 's2 thick') + arrow(pt(dir, R - 5), dir, 'p2', 6) + dot(C, 'p0', 3);
    const g = Math.round(tot / rad); const sg = (x) => String(x).replace('-', '−'); const name = k === 0 ? '(x₁², x₂)' : k > 0 ? `x${['', '', '²', '³'][k]}` : `x̄${['', '', '²', '³'][-k]}`;
    return s + text([290, 30], '벡터의 방향') + text([290, 184], `${Math.abs(g)}° 돌았다`) + text([290, 204], g === 0 ? '' : g > 0 ? '시계 반대 방향' : '시계 방향') + text([180, 256], `v(x) = ${name}${a ? `, 벡터를 모두 ${a}° 돌림` : ''}`) + text([180, 280], `원 위의 점이 ${th}° 도는 동안 벡터는 ${sg(g)}° 돈다`) + text([180, 304], k === 0 ? '한 바퀴에 벡터는 떠난 방향으로 되돌아온다' : `한 바퀴에 벡터는 시계 ${k > 0 ? '반대 ' : ''}방향으로 ${Math.abs(k)}바퀴 돈다`) + text([180, 330], `0에서의 지표 = ${sg(k)}`, { 'font-weight': 700 });
  },
};
const step = (k, a, s, t) => { const u = field(k, a, [Math.cos(s), Math.sin(s)]); const w = field(k, a, [Math.cos(t), Math.sin(t)]); return Math.atan2(u[0] * w[1] - u[1] * w[0], u[0] * w[0] + u[1] * w[1]); };
