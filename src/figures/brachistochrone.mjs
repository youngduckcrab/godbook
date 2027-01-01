// l = 2 인 두 점 사이의 사이클로이드 호, 선분, 원호(중심이 출발점과 같은 높이에 있는 원). 시각은 1/√g 를 단위로 잰다. 아래로 잰 깊이가 y.
import { view, line, path, dot, square, triangle, circle, math, text, claim, near } from '../lib/fig.mjs';
const l = 2; const PI = Math.PI;
function cyc(B) { if (B < 1e-9) return [l / (2 * PI), 2 * PI]; let a = 1e-6; let b = 2 * PI - 1e-9; for (let i = 0; i < 80; i++) { const c = (a + b) / 2; if ((c - Math.sin(c)) / (1 - Math.cos(c)) < l / B) a = c; else b = c; } const th = (a + b) / 2; return [B / (1 - Math.cos(th)), th]; }
// 원호: x = c(1 − cos φ), y = c sin φ. dt = √(c/(2 sin φ)) dφ, φ = s² 로 바꾸면 피적분함수가 매끄럽다.
const circ = (B) => { const c = (l * l + B * B) / (2 * l); return [c, Math.atan2(B, c - l)]; };
// 도착 시각. B = 0 이면 끝점도 깊이가 0 이라 가운데에서 나누어 두 배 한다.
const arcTime = (c, p) => { if (p < 1e-9) return 0; if (p > PI / 2) return 2 * arcTime(c, PI / 2) - arcTime(c, PI - p); const S = Math.sqrt(p); const M = 60; let I = 0; for (let i = 0; i < M; i++) { const s = (S * (i + 0.5)) / M; I += (2 * s * Math.sqrt(c / (2 * Math.sin(s * s))) * S) / M; } return I; };
const arcAt = (c, p1, t) => { let a = 0; let b = p1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (arcTime(c, m) < t) a = m; else b = m; } return (a + b) / 2; };
// 진술의 적분 ∫√((1 + y′²)/(2gy)) 을 그래프에서 직접 셈한다(양 끝에 점을 몰아 놓는다). 꺾은선의 각 선분에서는 속력의 평균으로 나누면 정확하다.
const timeOf = (pts) => { let T = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]]; T += (2 * Math.hypot(b[0] - a[0], b[1] - a[1])) / (Math.sqrt(2 * Math.max(0, a[1])) + Math.sqrt(2 * Math.max(0, b[1]))); } return T; };
export default {
  height: 394,
  controls: [{ name: 't', label: '시각 (단위 1/√g)', min: 0, max: 4, step: 0.05, value: 1.5 }, { name: 'B', label: '끝점의 깊이 B', min: 0, max: 2, step: 0.1, value: 1 }],
  check() {
    const [r, th] = cyc(1); claim(near(r, 0.517, 1e-3) && near(th, 3.508, 1e-3) && near(th * Math.sqrt(r), 2.523, 1e-3) && near(Math.sqrt(10), 3.162, 1e-3), '예시의 값'); claim(near(cyc(0)[1] * Math.sqrt(cyc(0)[0]), Math.sqrt(4 * PI), 1e-9), 'B = 0 의 시간');
    for (let i = 0; i <= 20; i++) {
      const B = i / 10; const [r, th] = cyc(B); const [c, p] = circ(B); const M = 3000; const q = (i) => (1 - Math.cos((PI * i) / M)) / 2; const T = th * Math.sqrt(r);
      claim(near(r * (th - Math.sin(th)), l, 1e-6) && near(r * (1 - Math.cos(th)), B, 1e-6) && near(c * (1 - Math.cos(p)), l) && near(c * Math.sin(p), B), '끝점');
      const Tc = timeOf(Array.from({ length: M + 1 }, (_, i) => [r * (th * q(i) - Math.sin(th * q(i))), r * (1 - Math.cos(th * q(i)))])); const Ta = timeOf(Array.from({ length: M + 1 }, (_, i) => [c * (1 - Math.cos(p * q(i))), c * Math.sin(p * q(i))]));
      claim(near(Tc, T, 2e-3) && near(Ta, arcTime(c, p), 4e-3), `시간 (B = ${B})`); claim(T < Ta && (B === 0 || (T < Math.sqrt((2 * (l * l + B * B)) / B) && near(timeOf([[0, 0], [l, B]]), Math.sqrt((2 * (l * l + B * B)) / B)))), '사이클로이드가 가장 빠르다');
    }
  },
  draw({ t, B }) {
    const v = view({ x: [0, 2], y: [-2.1, 0], left: 30, top: 24, width: 276 }); const P = ([x, y]) => v.P([x, -y]); const [r, th] = cyc(B); const [c, p] = circ(B); const G = Array.from({ length: 81 }, (_, i) => i / 80);
    const T = [th * Math.sqrt(r), B > 0 ? Math.sqrt((2 * (l * l + B * B)) / B) : Infinity, arcTime(c, p)];
    const tc = Math.min(1, t / T[0]) * th; const tl = B > 0 ? Math.min(1, (t / T[1]) ** 2) : 0; const pa = t >= T[2] ? p : t === 0 ? 0 : arcAt(c, p, t);
    let s = line(P([0, 0]), P([2, 0]), 'sm') + line(P([0, 0]), P([0, 2.1]), 'sm') + line(P([0, 0]), P([l, B]), 's2') + path(G.map((u) => P([c * (1 - Math.cos(p * u)), c * Math.sin(p * u)])), 's3 dash') + path(G.map((u) => P([r * (th * u - Math.sin(th * u)), r * (1 - Math.cos(th * u))])), 's1 thick');
    s += circle(P([0, 0]), 3, 's0 f0') + circle(P([l, B]), 3, 's0 f0') + square(P([l * tl, B * tl]), 'p2', 5) + triangle(P([c * (1 - Math.cos(pa)), c * Math.sin(pa)]), 'p3', 7) + dot(P([r * (tc - Math.sin(tc)), r * (1 - Math.cos(tc))]), 'p1', 6);
    const o = { 'text-anchor': 'start' }; const st = (i) => (T[i] === Infinity ? '움직이지 않는다' : `도착 시각 ${i === 1 && near(T[i] * 1000, Math.round(T[i] * 1000), 1e-6) ? '' : '약 '}${T[i].toFixed(3)}${t >= T[i] ? ', 도착함' : ''}`);
    const row = (i, y, mark, cls, name) => line([42, y - 4], [66, y - 4], cls) + mark([54, y - 4]) + text([78, y], name, o) + text([164, y], st(i), o);
    return s + text([20, 20], '0') + math([v.X(1), 18], 'x') + math([17, P([0, 2.1])[1] + 2], 'y') + text([P([2, 0])[0], 18], '2') + text([20, P([0, 1])[1] + 4], '1') + math([v.X(2) + 27, P([2, B])[1] + 5], '(2, B)')
      + row(0, 342, (q) => dot(q, 'p1', 5), 's1 thick', '사이클로이드') + row(1, 363, (q) => square(q, 'p2', 4.5), 's2', '선분') + row(2, 384, (q) => triangle(q, 'p3', 6), 's3 dash', '원호');
  },
};
