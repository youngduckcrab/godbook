// 예시의 처음 속도 g(x) = (1 − ‖x‖²)³ (‖x‖ ≤ 1), f = 0, c = 1. 거리 ‖x‖ = d 에서 듣는 u 를 시각의 함수로, n = 3, 2, 1 에서 나란히 그린다.
import { view, line, path, dot, rect, math, text, claim, near } from '../lib/fig.mjs';
const pos = (x) => Math.max(x, 0); const g = (s) => pos(1 - s * s) ** 3;
const u3 = (d, t) => (d < 1e-6 ? t * pos(1 - t * t) ** 3 : (pos(1 - (d - t) ** 2) ** 4 - pos(1 - (d + t) ** 2) ** 4) / (16 * d));
const G = (s) => { const x = Math.max(-1, Math.min(1, s)); return x - x ** 3 + (3 * x ** 5) / 5 - x ** 7 / 7; };
const u1 = (d, t) => (G(d + t) - G(d - t)) / 2;
// 반지름 p 인 원 위에서 g 의 평균. a + b cos ψ 의 세제곱을 양수인 곳에서만 적분한다.
const ring = (d, p) => { const a = 1 - d * d - p * p; const b = 2 * d * p; if (b < 1e-9) return pos(a) ** 3; const w = Math.acos(Math.max(-1, Math.min(1, -a / b))); const s = Math.sin(w); return (a ** 3 * w + 3 * a * a * b * s + 3 * a * b * b * (w / 2 + Math.sin(2 * w) / 4) + b ** 3 * (s - s ** 3 / 3)) / Math.PI; };
// 평면의 푸아송 공식을 x 둘레의 극좌표 p = t sin θ 로 적은 것
const u2 = (d, t, M = 60) => { if (t <= 0 || t <= d - 1) return 0; const a = Math.asin(pos(d - 1) / t); const b = Math.asin(Math.min(1, (d + 1) / t)); let s = 0; for (let i = 0; i < M; i++) { const th = a + ((b - a) * (i + 0.5)) / M; s += ring(d, t * Math.sin(th)) * Math.sin(th); } return (s * t * (b - a)) / M; };
const TM = 9; const U = { 3: u3, 2: u2, 1: u1 }; const sig = (x) => (Math.abs(x) < 1e-12 ? '0' : x.toFixed(4).replace('-', '−'));
export default {
  height: 404,
  controls: [{ name: 'd', label: '거리 ‖x‖', min: 0, max: 5, step: 0.25, value: 2 }, { name: 't', label: '시각 t', min: 0, max: 9, step: 0.05, value: 5 }],
  check() {
    claim(near(5 * u2(0, 5), 0.1255, 6e-5) && near(u1(0, 3), 16 / 35) && u3(0, 1) === 0 && near(u3(5, 5), 1 / 80) && near(u3(10, 10), 1 / 160), '예시의 값');
    // 평면: 원천 쪽 직교좌표의 적분과 견준다
    for (const [d, t] of [[0, 3], [1.5, 4], [2, 9]]) { let s = 0; const M = 200; for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) { const x = (2 * i + 1) / M - 1; const y = (2 * j + 1) / M - 1; s += g(Math.hypot(x, y)) / Math.sqrt(t * t - (x - d) ** 2 - y * y); } claim(near((s * 4) / M / M / (2 * Math.PI), u2(d, t), 1e-5), `푸아송 공식 (${d}, ${t})`); }
    // 방정식 u_tt = u_dd + (n − 1)/d u_d 와 처음 속도
    const e = 0.01; for (const n of [1, 2, 3]) for (const [d, t] of [[1.2, 0.7], [2, 1.8], [2, 2.6], [0.6, 1]]) { const f = (x, s) => U[n](x, s, 2000); const c = f(d, t); claim(near((f(d, t + e) + f(d, t - e) - 2 * c) / e / e, (f(d + e, t) + f(d - e, t) - 2 * c) / e / e + (((n - 1) / d) * (f(d + e, t) - f(d - e, t))) / 2 / e, 5e-3), `파동방정식 n = ${n}`); }
    for (const n of [1, 2, 3]) for (const d of [0, 0.5, 0.9]) claim(near(U[n](d, 1e-4) / 1e-4, g(d), 1e-3), '처음 속도');
    for (let i = 0; i <= 20; i++) for (let j = 0; j <= 180; j++) { const d = i / 4; const t = j / 20; if (Math.abs(t - d) >= 1) claim(Math.abs(u3(d, t)) < 1e-15, '하위헌스 원리'); if (t >= d + 1) claim(u2(d, t) > 0 && near(u1(d, t), 16 / 35), '꼬리와 상수'); }
  },
  draw({ d, t }) {
    let s = ''; const o = { 'text-anchor': 'start' }; const e = { 'text-anchor': 'end' };
    [3, 2, 1].forEach((n, k) => {
      const lo = Math.max(0, d - 1); const ts = Array.from({ length: 91 }, (_, i) => i / 10).filter((x) => x < lo || x > d + 1).concat(Array.from({ length: 101 }, (_, i) => lo + ((d + 1 - lo) * i) / 100)).filter((x) => x <= TM).sort((a, b) => a - b); const ys = ts.map((x) => U[n](d, x)); const m = Math.max(...ys);
      const v = view({ x: [0, TM], y: [0, 1.12], left: 16, width: 326, top: 24 + k * 112, ky: 62 }); const P = v.P; const now = U[n](d, t);
      s += rect(v.X(Math.max(0, d - 1)), v.top, v.X(Math.min(TM, d + 1)) - v.X(Math.max(0, d - 1)), v.height, 'f2 none') + line(P([0, 0]), P([TM, 0]), 'sm') + line(P([t, 0]), P([t, 1.12]), 's0 dash thin')
        + path(ts.map((x, i) => P([x, ys[i] / m])), 's1 thick') + dot(P([t, now / m]), 'p1', 4.8) + text([16, v.top - 8], `n = ${n}`, o) + text([342, v.top - 8], `u(x, t) = ${sig(now)}   (가장 클 때 ${sig(m)})`, e)
        + [0, 2, 4, 6, 8].map((x) => text([v.X(x), v.Y(0) + 15], x)).join('') + math([v.X(TM) - 3, v.Y(0) + 15], 't');
    });
    const a = t <= d - 1; const b = t >= d + 1;
    return s + text([180, 372], a ? '아직 아무 차원에서도 소리가 닿지 않았다: t ≤ ‖x‖ − 1' : b ? `지나간 뒤(t ≥ ‖x‖ + 1): n = 3은 0, n = 1은 16/35` : '지나가는 동안: ‖x‖ − 1 < t < ‖x‖ + 1')
      + text([180, 393], b ? `n = 2는 꼬리: t·u(x, t) = ${(t * u2(d, t)).toFixed(4)}, 극한은 1/8` : a ? '유한한 전파 속도는 차원과 상관없다' : '주황 띠가 이 시간이고 길이는 2R/c = 2 이하이다');
  },
};
