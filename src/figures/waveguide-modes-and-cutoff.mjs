// H = 1 인 띠, 부드러운 벽. 위: 모드 m = 1..4 의 x 방향 인수 e^{iβₘx} 의 실수부. 아래: kH/π 에 대한 βₘH/π. 위쪽이 실수인 βₘ, 아래쪽이 순허수 βₘ 의 크기.
import { view, line, path, rect, dot, math, text, claim, near } from '../lib/fig.mjs';
const PI = Math.PI; const M = 4;
const beta = (q, m) => { const d = q * q - m * m; return Math.abs(d) < 1e-9 ? [0, 0] : d > 0 ? [Math.sqrt(d), 0] : [0, Math.sqrt(-d)]; }; // βₘH/π, q = kH/π
const num = (x, d = 2) => x.toFixed(d).replace('-', '−');
export default {
  height: 470,
  controls: [{ name: 'q', label: 'kH/π', min: 0.5, max: 4.5, step: 0.05, value: 2.4 }],
  check() {
    // sin(mπy)e^{iβx} 이 방정식을 만족하는지 차분으로 확인한다
    for (const q of [0.5, 0.95, 1, 1.7, 2.4, 3, 4.5]) for (let m = 1; m <= M; m++) { const [a, b] = beta(q, m); const u = (y, x) => Math.sin(m * PI * y) * Math.exp(-b * PI * x) * Math.cos(a * PI * x + 0.3); const h = 1e-3; const y = 0.31; const x = 0.4; const r = (u(y + h, x) + u(y - h, x) + u(y, x + h) + u(y, x - h) - 4 * u(y, x)) / (h * h) + (q * PI) ** 2 * u(y, x); claim(near(r, 0, 0.02), `방정식 (q = ${q}, m = ${m})`); claim(a > 0 === q > m && b > 0 === q < m, '차단'); }
    const k = (f) => (2 * PI * f) / 340; const q1 = (k(1000) * 0.1) / PI; const q2 = (k(2000) * 0.1) / PI; claim(near(beta(q1, 1)[1] * PI * 10, 25.41, 5e-3) && near(Math.exp(-beta(q1, 1)[1] * PI), 0.079, 5e-4), '1000 Hz'); const B = beta(q2, 1)[0] * PI * 10; claim(near(B, 19.47, 5e-3) && near((k(2000) * 340) / B, 645, 0.6) && near((340 * B) / k(2000), 179, 0.6) && beta(2 * q2, 2)[0] > 0 && beta(2 * q2, 3)[0] === 0, '2000 Hz');
  },
  draw({ q }) {
    const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' }; let s = text([14, 18], '모드의 모양과 관을 따라간 실수부', o);
    for (let m = 1; m <= M; m++) { const top = 30 + (m - 1) * 46; const v = view({ x: [0, 3], y: [-1, 1], left: 84, width: 204, top, ky: 19 }); const [a, b] = beta(q, m); const on = a > 0; const c = on ? 's1' : b ? 's2' : 's3';
      const pr = Array.from({ length: 31 }, (_, i) => [65 + 12 * Math.sin((m * PI * i) / 30), v.Y(-1) - (i / 30) * 38]); s += line([65, v.Y(-1)], [65, v.Y(1)], 'sm') + path(pr, `${c}`) + rect(84, v.Y(1), 204, 38, on ? 'f1 none' : b ? 'f2 none' : 'f3 none') + line(v.P([0, 1]), v.P([3, 1]), 's0') + line(v.P([0, -1]), v.P([3, -1]), 's0') + line(v.P([0, 0]), v.P([3, 0]), 'sm');
      const pts = Array.from({ length: 151 }, (_, i) => { const x = i / 50; return v.P([x, 0.9 * Math.exp(-b * PI * x) * Math.cos(a * PI * x)]); }); s += path(pts, `${c} thick`) + text([14, v.Y(0) + 4], `m = ${m}`.replace(/ /g, ''), o) + text([294, v.Y(0) + 4], on ? '전파' : b ? '소멸' : '차단', o); }
    const B = 30 + 4 * 46; for (const x of [0, 1, 2, 3]) s += text([84 + 68 * x, B + 8], String(x));
    s += text([312, B + 8], 'x/H'); const w = view({ x: [0, 4.5], y: [-4, 4.5], left: 40, width: 300, top: 254, ky: 18 }); const P = w.P;
    s += line(P([0, 0]), P([4.5, 0]), 'sm') + line(P([0, -4]), P([0, 4.5]), 'sm') + line(P([0, 0]), P([4.5, 4.5]), 's3 glide'); let n = 0;
    for (let m = 1; m <= M; m++) { const pr = []; const ev = []; for (let i = 0; i <= 40; i++) { const t = (i / 40) ** 2; pr.push(P([m + (4.5 - m) * t, beta(m + (4.5 - m) * t, m)[0]])); ev.push(P([m * (1 - t), -beta(m * (1 - t), m)[1]])); } s += path(pr, 's1 thick') + path(ev, 's2 dash'); }
    s += line(P([q, -4]), P([q, 4.5]), 's0 thin'); for (let m = 1; m <= M; m++) { const [a, b] = beta(q, m); if (a) n++; s += dot(P([q, a || -b]), a ? 'p1' : b ? 'p2' : 'p3', 4.5); }
    for (const t of [-4, -2, 0, 2, 4]) s += text([34, w.Y(t) + 4], String(Math.abs(t)), e); for (let t = 0; t <= 4; t++) s += text([w.X(t), w.Y(-4) + 16], String(t)); s += text([330, w.Y(-4) + 16], 'kH/π');
    s += line([14, 240], [32, 240], 's1 thick') + text([36, 244], '전파: βₘH/π', o) + line([122, 240], [140, 240], 's2 dash') + text([144, 244], '소멸: |βₘ|H/π', o) + line([240, 240], [262, 240], 's3 glide') + text([266, 244], '단단한 벽 m=0', o);
    const [a] = beta(q, 1); const cut = Number.isInteger(+q.toFixed(6));
    return s + text([180, 444], `전파하는 모드: 부드러운 벽 ${n}개, 단단한 벽 ${n + 1}개${cut ? ` (m = ${Math.round(q)}${[1, 3].includes(Math.round(q)) ? '은' : '는'} 차단)` : ''}`) + text([180, 465], a ? `m = 1: 위상속도 ≈ ${num(q / a)}c, 군속도 ≈ ${num(a / q)}c` : cut ? 'm = 1이 차단 진동수에 있다: β₁ = 0' : '부드러운 벽의 관에서는 어느 모드도 나아가지 않는다');
  },
};
