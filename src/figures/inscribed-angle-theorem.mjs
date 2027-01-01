// 반지름 5 인 원. 현 AB 의 중심각 w 와 점 C 를 바꾼다. 항목의 예시는 A = 3 + 4i, B = −3 + 4i, 곧 cos w = 7/25 인 경우이다.
import { view, line, path, circle, dot, math, text, claim, near } from '../lib/fig.mjs';
const M = [0, 0];
const on = (deg) => [5 * Math.cos((deg * Math.PI) / 180), 5 * Math.sin((deg * Math.PI) / 180)];
const ends = (w) => [on(90 - w / 2), on(90 + w / 2)];
const angle = (P, A, B) => { const a = [A[0] - P[0], A[1] - P[1]]; const b = [B[0] - P[0], B[1] - P[1]]; return (Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) * 180) / Math.PI; };
export default {
  height: 352,
  controls: [{ name: 'w', label: '현 AB의 중심각', min: 30, max: 180, step: 2, value: 74, unit: '°' }, { name: 'c', label: '점 C 옮기기', min: 0, max: 360, step: 1, value: 249, unit: '°' }],
  check() {
    claim(near(Math.cos((angle(M, [3, 4], [-3, 4]) * Math.PI) / 180), 7 / 25) && near(Math.cos((angle([0, -5], [3, 4], [-3, 4]) * Math.PI) / 180), 4 / 5), '예시의 코사인');
    for (let w = 30; w <= 180; w += 2) for (let c = 0; c < 360; c += 1) {
      const [A, B] = ends(w); const C = on(c); if (c === 90 - w / 2 || c === 90 + w / 2) continue;
      claim(near(w, w === 180 ? 2 * angle(C, A, B) : C[1] < A[1] ? 2 * angle(C, A, B) : 360 - 2 * angle(C, A, B), 1e-5), `원주각과 중심각 (w = ${w}, c = ${c})`);
    }
  },
  draw({ w, c }) {
    const [A, B] = ends(w); const gone = c === 90 - w / 2 || c === 90 + w / 2; // C 가 A 나 B 와 같다
    const v = view({ x: [-6.6, 6.6], y: [-6, 6], left: 40, width: 280, top: 2 });
    const C = on(c);
    const wedge = (P, r, cls) => {
      const a = Math.atan2(A[1] - P[1], A[0] - P[0]); let t = Math.atan2(B[1] - P[1], B[0] - P[0]) - a;
      t = Math.atan2(Math.sin(t), Math.cos(t));
      const arc = Array.from({ length: 25 }, (_, i) => [P[0] + r * Math.cos(a + (t * i) / 24), P[1] + r * Math.sin(a + (t * i) / 24)]);
      return path([P, ...arc].map(v.P), cls, true);
    };
    const half = w === 180; const same = C[1] < A[1];
    const note = gone ? ['C가 현의 끝점이면 원주각이 없다', ''] : half ? ['AB가 지름이다', '원주각 = 90°'] : same ? ['C와 M이 현의 같은 쪽에 있다', '중심각 = 2 × 원주각'] : ['C와 M이 현의 다른 쪽에 있다', '중심각 = 360° − 2 × 원주각'];
    const far = [A, B].some((p) => Math.hypot(p[0] - C[0], p[1] - C[1]) < 1.2) ? 1.3 : 1.13; // A, B 의 이름과 겹치지 않게
    return circle(v.P(M), 5 * v.k, 's0') + wedge(M, 1.5, 's1 f1 thin') + (gone ? '' : wedge(C, 1.25, 's2 f2 thin'))
      + line(v.P(A), v.P(B), 's0') + path([A, M, B].map(v.P), 's1') + (gone ? '' : path([A, C, B].map(v.P), 's2'))
      + [A, B, M].map((p) => dot(v.P(p))).join('') + dot(v.P(C), 'p2', 5)
      + math([v.X(A[0]) + 12, v.Y(A[1]) - 4], 'A') + math([v.X(B[0]) - 12, v.Y(B[1]) - 4], 'B') + math([v.X(0) - 14, v.Y(0) + 12], 'M') + math([v.X(C[0] * far), v.Y(C[1] * far) + 5], 'C')
      + text([180, 292], `중심각 ${w}°` + (gone ? '' : ` · 원주각 ${angle(C, A, B).toFixed(1).replace('.0', '')}°`))
      + text([180, 314], note[0]) + text([180, 336], note[1]);
  },
};
