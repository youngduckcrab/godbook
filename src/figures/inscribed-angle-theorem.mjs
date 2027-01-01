// 반지름 5 인 원과 A = 3 + 4i, B = −3 + 4i (항목의 예시). C 는 원 위를 움직인다.
import { view, line, path, circle, dot, math, text, claim, near } from '../lib/fig.mjs';
const A = [3, 4]; const B = [-3, 4]; const M = [0, 0];
const on = (deg) => [5 * Math.cos((deg * Math.PI) / 180), 5 * Math.sin((deg * Math.PI) / 180)];
const angle = (P) => { const a = [A[0] - P[0], A[1] - P[1]]; const b = [B[0] - P[0], B[1] - P[1]]; return (Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180) / Math.PI; };
export default {
  height: 352,
  controls: [{ name: 'c', label: '점 C 옮기기', min: 0, max: 360, step: 3, value: 249, unit: '°' }],
  check() {
    claim(near(Math.cos((angle(M) * Math.PI) / 180), 7 / 25) && near(Math.cos((angle([0, -5]) * Math.PI) / 180), 4 / 5), '예시의 코사인');
    for (let c = 0; c <= 360; c += 3) { const C = on(c); claim(near(angle(M), C[1] < 4 ? 2 * angle(C) : 360 - 2 * angle(C), 1e-6), `원주각과 중심각 (c = ${c})`); }
  },
  draw({ c }) {
    const v = view({ x: [-6.6, 6.6], y: [-6, 6], left: 40, width: 280, top: 2 });
    const C = on(c);
    const wedge = (P, r, cls) => {
      const a = Math.atan2(A[1] - P[1], A[0] - P[0]); let w = Math.atan2(B[1] - P[1], B[0] - P[0]) - a;
      w = Math.atan2(Math.sin(w), Math.cos(w));
      const arc = Array.from({ length: 25 }, (_, i) => [P[0] + r * Math.cos(a + (w * i) / 24), P[1] + r * Math.sin(a + (w * i) / 24)]);
      return path([P, ...arc].map(v.P), cls, true);
    };
    const same = C[1] < 4;
    const far = [A, B].some((p) => Math.hypot(p[0] - C[0], p[1] - C[1]) < 1.2) ? 1.3 : 1.13; // A, B 의 이름과 겹치지 않게
    return circle(v.P(M), 5 * v.k, 's0') + wedge(M, 1.5, 's1 f1 thin') + wedge(C, 1.25, 's2 f2 thin')
      + line(v.P(A), v.P(B), 's0') + path([A, M, B].map(v.P), 's1') + path([A, C, B].map(v.P), 's2')
      + [A, B, M].map((p) => dot(v.P(p))).join('') + dot(v.P(C), 'p2', 5)
      + math([v.X(3) + 12, v.Y(4) - 4], 'A') + math([v.X(-3) - 12, v.Y(4) - 4], 'B') + math([v.X(0) - 14, v.Y(0) + 12], 'M') + math([v.X(C[0] * far), v.Y(C[1] * far) + 5], 'C')
      + text([180, 292], `중심각 ${angle(M).toFixed(2)}° · 원주각 ${angle(C).toFixed(2)}°`)
      + text([180, 314], same ? 'C와 M이 현의 같은 쪽에 있다' : 'C와 M이 현의 다른 쪽에 있다')
      + text([180, 336], same ? '중심각 = 2 × 원주각' : '중심각 = 360° − 2 × 원주각');
  },
};
