// 타원 위의 여섯 점 P_1, …, P_6. 점의 자리는 타원의 매개변수(°)이고 P_1 과 P_5 를 옮긴다.
import { view, line, path, rect, circle, dot, square, triangle, math, text, clip, claim, near } from '../lib/fig.mjs';
const [EA, EB] = [3, 1.9];
const at = (s) => { const k = (s * Math.PI) / 180; return [EA * Math.cos(k), EB * Math.sin(k)]; };
const place = (p, q) => [p, 265, 35, 215, q, 325];
/** 타원 위의 두 점(매개변수 a, b)을 지나는 직선: x cos((a+b)/2)/EA + y sin((a+b)/2)/EB = cos((a−b)/2) */
const chord = (a, b) => { const r = Math.PI / 360; return [Math.cos((a + b) * r) / EA, Math.sin((a + b) * r) / EB, Math.cos((a - b) * r)]; };
/** 마주 보는 두 변의 교점. 평행하면 null 이다(두 매개변수의 합이 360 을 법으로 같다). */
function meet(a, b, c, e) { if ((a + b - c - e) % 360 === 0) return null; const [l, m] = [chord(a, b), chord(c, e)]; const D = l[0] * m[1] - l[1] * m[0]; return [(l[2] * m[1] - l[1] * m[2]) / D, (l[0] * m[2] - l[2] * m[0]) / D]; }
const cross = (T) => [0, 1, 2].map((j) => meet(T[j], T[j + 1], T[j + 3], T[(j + 4) % 6]));
const clash = (T) => { for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if ((T[i] - T[j]) % 360 === 0) return [i + 1, j + 1]; return null; };
const MARK = [dot, square, triangle]; const SUB = ['₁', '₂', '₃'];
export default {
  height: 334,
  controls: [{ name: 'p', label: '점 P₁ 옮기기', min: 0, max: 355, step: 5, value: 150 }, { name: 'q', label: '점 P₅ 옮기기', min: 0, max: 355, step: 5, value: 90 }],
  check() {
    const h3 = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]]; const one = (w) => { const l = Math.hypot(...w); return w.map((z) => z / l); };
    const det = (a, b, c) => { const w = h3(a, b); return w[0] * c[0] + w[1] * c[1] + w[2] * c[2]; };
    const Q3 = (P) => [0, 1, 2].map((j) => one(h3(h3(P[j], P[j + 1]), h3(P[j + 3], P[(j + 4) % 6])))); // 점의 좌표만으로 구한 교점
    for (let p = 0; p < 360; p += 5) for (let q = 0; q < 360; q += 5) {
      const T = place(p, q); if (clash(T)) continue; const Q = Q3(T.map((s) => [at(s)[0] / EA, at(s)[1] / EB, 1])); const C = cross(T);
      claim(near(det(...Q), 0), `세 교점은 한 직선 위에 있다 (${p}, ${q})`);
      Q.forEach((w, j) => { claim(Math.abs(w[0] ** 2 + w[1] ** 2 - w[2] ** 2) > 1e-9, 'Q_j 는 곡선 위에 있지 않다'); claim(C[j] ? near(C[j][0] * w[2], w[0] * EA, 1e-7) && near(C[j][1] * w[2], w[1] * EB, 1e-7) : near(w[2], 0), '그림의 교점'); });
    }
    const e = Q3([0, -1, -2, 1, 2, 3].map((y) => [y * y, y, 1])).map((w) => [w[0] / w[2], w[1] / w[2]]); claim([-1 / 2, -7 / 2, 3 / 2].every((x, j) => near(e[j][0], x) && near(e[j][1], 1 / 2)), '포물선 예시의 세 교점');
  },
  draw({ p, q }) {
    const v = view({ x: [-4.8, 4.8], y: [-3.5, 3.5], top: 2 }); const h = v.height; const T = place(p, q); const P = T.map(at); const bad = clash(T);
    let g = path(Array.from({ length: 121 }, (_, i) => v.P(at(3 * i))), 'sm f0', true); const rows = [];
    if (bad) rows.push(`${T.map((s, j) => j).filter((j) => (T[j] - T[bad[0] - 1]) % 360 === 0).map((j) => `P${'₁₂₃₄₅₆'[j]}`).join(' = ')}: 서로 다른 여섯 점이 아니다`, '정리의 가정에서 벗어난다');
    else {
      const Q = cross(T); const inside = (z) => z && Math.abs(z[0]) < 4.8 && Math.abs(z[1]) < 3.5; const cls = (j) => `s${j + 1}`;
      const far = (a, b, c) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); const k = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return line(v.P([a[0] - 14 * k[0], a[1] - 14 * k[1]]), v.P([a[0] + 14 * k[0], a[1] + 14 * k[1]]), c); };
      for (let i = 0; i < 6; i++) g += far(P[i], P[(i + 1) % 6], `${cls(i % 3)} hair dash`); for (let i = 0; i < 6; i++) g += line(v.P(P[i]), v.P(P[(i + 1) % 6]), cls(i % 3));
      const fin = Q.filter(Boolean); // 셋이 한 직선 위에 있으므로 무한원점은 없거나 하나이거나 셋이다
      if (fin.length > 1) { const [a, b] = fin.length === 3 && Math.hypot(fin[0][0] - fin[1][0], fin[0][1] - fin[1][1]) < Math.hypot(fin[0][0] - fin[2][0], fin[0][1] - fin[2][1]) ? [fin[0], fin[2]] : fin; g += far(a, b, 's0 thick'); }
      g += Q.map((z, j) => (inside(z) ? MARK[j](v.P(z), `p${j + 1}`, 6) : '')).join('');
      g += Q.map((z, j) => (inside(z) ? math([v.X(z[0]) + (z[0] > 4.3 ? -14 : 0), v.Y(z[1]) + (z[1] < -2.9 ? -12 : 22)], `Q_${j + 1}`) : '')).join('');
      const out = Q.map((z, j) => (z ? (inside(z) ? '' : `Q${SUB[j]}은 그림 밖`) : `Q${SUB[j]}은 무한원점`)).filter(Boolean).map((s) => s.replace('Q₂은', 'Q₂는'));
      rows.push(fin.length ? 'Q₁, Q₂, Q₃이 한 직선 위에 있다' : '세 교점이 모두 무한원직선 위에 있다', out.join(', '));
    }
    const twin = (i) => [0, 1, 2, 3, 4, 5].filter((j) => (T[j] - T[i]) % 360 === 0); // 겹친 점은 이름을 묶는다
    const slide = (i) => { const e = T.map((s) => ((s - T[i] + 540) % 360) - 180).find((z) => z && Math.abs(z) <= 15); if (!e) return [0, 0]; const k = (T[i] * Math.PI) / 180; const u = [-EA * Math.sin(k), EB * Math.cos(k)]; const l = (-Math.sign(e) * 7) / Math.hypot(...u); return [u[0] * l, -u[1] * l]; }; // 이웃한 점과 가까우면 이름을 벌린다
    g += P.map((z, i) => (i === 0 || i === 4 ? dot(v.P(z), 'p0', 5) : circle(v.P(z), 3.5, 'hole s0'))).join('') + P.map((z, i) => (twin(i)[0] !== i ? '' : math([v.X(z[0] * 1.09) + 5 * Math.cos((T[i] * Math.PI) / 180) + slide(i)[0], v.Y(z[1] * 1.23) + 5 + slide(i)[1]], twin(i).map((j) => `P_${j + 1}`).join(' = ')))).join('');
    return rect(v.left, v.top, v.width, h, 'sm') + clip(v.left, v.top, v.width, h, g)
      + dot([44, h + 20], 'p1', 5) + text([53, h + 24], 'P₁P₂와 P₄P₅', { 'text-anchor': 'start' }) + square([148, h + 20], 'p2', 4.5) + text([157, h + 24], 'P₂P₃과 P₅P₆', { 'text-anchor': 'start' }) + triangle([252, h + 20], 'p3', 6) + text([261, h + 24], 'P₃P₄와 P₆P₁', { 'text-anchor': 'start' })
      + text([180, h + 48], rows[0]) + text([180, h + 68], rows[1]);
  },
};
