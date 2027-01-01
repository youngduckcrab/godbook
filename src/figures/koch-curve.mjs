// 꺾은선 P_n 과 코흐 곡선의 점 γ(k/64). 점은 진술의 f_1, …, f_4 를 0 과 1 에 거듭 적용해 얻는다.
import { view, line, path, dot, text, math, raw, claim, near } from '../lib/fig.mjs';
const H = Math.sqrt(3) / 2; const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const w = [0.5, H]; const v = [0.5, -H];
const F = [(z) => [z[0] / 3, z[1] / 3], (z) => { const u = mul(w, z); return [(1 + u[0]) / 3, u[1] / 3]; }, (z) => { const u = mul(v, z); return [(1 + w[0] + u[0]) / 3, (w[1] + u[1]) / 3]; }, (z) => [(2 + z[0]) / 3, z[1] / 3]];
function P(n) { let p = [[0, 0], [1, 0]]; for (let i = 0; i < n; i++) p = F.flatMap((f, j) => p.slice(j ? 1 : 0).map(f)); return p; }
// γ((t + i − 1)/4) = f_i(γ(t)) 를 64 등분점에 쓴다.
const gamma = (k, m = 64) => { if (k === 0) return [0, 0]; if (k === m) return [1, 0]; const i = Math.min(3, Math.floor((4 * k) / m)); return F[i](gamma(4 * k - i * m, m)); };
const TOP = [0.5, Math.sqrt(3) / 6];
export default {
  height: 272,
  controls: [{ name: 'n', label: '단계 n', min: 0, max: 5, step: 1, value: 3 }, { name: 'k', label: 't = k/64의 k', min: 0, max: 64, step: 1, value: 20 }],
  check() {
    for (let n = 0; n <= 5; n++) {
      const p = P(n); claim(p.length === 4 ** n + 1, '꼭짓점은 4ⁿ + 1개'); let len = 0;
      for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); claim(near(l, 3 ** -n, 1e-12), '이웃한 두 점의 거리는 3⁻ⁿ'); len += l; }
      claim(near(len, (4 / 3) ** n, 1e-9), '길이는 (4/3)ⁿ');
      for (const [x, y] of p) claim(y > -1e-12 && y <= Math.min(x, 1 - x) / Math.sqrt(3) + 1e-12, '삼각형 V 안에 있다');
    }
    const p3 = P(3); for (let k = 0; k <= 64; k++) claim(near(p3[k][0], gamma(k)[0]) && near(p3[k][1], gamma(k)[1]), 'P₃ 의 k번째 꼭짓점은 γ(k/64)');
    for (const [k, x, y] of [[16, 1 / 3, 0], [32, ...TOP], [48, 2 / 3, 0]]) claim(near(gamma(k)[0], x) && near(gamma(k)[1], y), '예시의 값');
  },
  draw({ n, k }) {
    const q = view({ x: [0, 1], y: [0, TOP[1]], left: 20, top: 26, width: 320 }); const p = P(n);
    const piece = (i) => p.slice((i * (p.length - 1)) / 4, ((i + 1) * (p.length - 1)) / 4 + 1).map(q.P);
    const c = n > 2 ? ' thin' : ''; let s = path([[0, 0], [1, 0], TOP].map(q.P), 'sm dash', true);
    s += n === 0 ? path(p.map(q.P), 's1') : [0, 1, 2, 3].map((i) => path(piece(i), (i % 2 ? 's3' : 's1') + c)).join('');
    const g = gamma(k); const [x, y] = q.P(g); const low = g[1] < 0.02; const mid = Math.abs(k - 32) > 7 && Math.abs(k - 32) < 16; // 이름표는 곡선이 없는 쪽에 둔다: 밑변 아래, 삼각형의 가운데, 지붕 위
    const a = k < 32 ? -1 : 1; const lx = low ? Math.min(Math.max(x, 26), 332) : mid ? x - 23 * a : x + 20 * a; const ly = low ? y + 17 : mid ? y + 6 : q.Y(Math.min(lx - 20, 340 - lx) / 320 / Math.sqrt(3)) - 8;
    s += dot([x, y], 'p2', 4.5) + math([lx, ly], 'γ(t)');
    const Y = 246; const u = 75; const L = (4 / 3) ** n; const x0 = 20;
    s += text([180, 157], `n = ${n}: 길이가 ${n ? `1/${3 ** n}` : '1'}인 선분 ${4 ** n}개`) + text([180, 177], `t = ${k}/64, γ(t) ${[0, 64].includes(k) ? '=' : '≈'} ${[0, 64].includes(k) ? g[0] : g[0].toFixed(3)}${g[1] > 1e-9 ? ` + ${g[1].toFixed(3)}i` : ''}`);
    s += text([180, 211], `곧게 펴면 길이 (4/3)${'⁰¹²³⁴⁵'[n]} ${n ? '≈' : '='} ${n ? L.toFixed(3) : 1}`) + line([x0, Y], [x0 + 4.3 * u, Y], 'sm') + line([x0, Y - 6], [x0 + L * u, Y - 6], 's2 thick');
    for (let i = 0; i <= 4; i++) s += line([x0 + i * u, Y - 3], [x0 + i * u, Y + 3], 'sm') + text([x0 + i * u, Y + 18], i);
    return s;
  },
};
