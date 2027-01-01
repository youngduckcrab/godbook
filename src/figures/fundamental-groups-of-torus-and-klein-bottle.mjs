// 닫힌 사각형 Q 둘과 테두리를 도는 ρ. 점 ρ(u) 와 같은 점으로 가는 테두리의 점, 지나는 변의 글자. 붙이는 규칙은 E(s, t) = (e(s), e(t)) 와 κ 에서 계산해 확인한다.
import { line, path, circle, dot, rect, arrow, text, claim, near } from '../lib/fig.mjs';
const e = (t) => [Math.cos(2 * Math.PI * t), Math.sin(2 * Math.PI * t)];
const E = ([s, t]) => [...e(s), ...e(t)];
const kappa = ([s, t]) => { const r = 2 + Math.cos(2 * Math.PI * t); const h = Math.sin(2 * Math.PI * t); return [r * e(s)[0], r * e(s)[1], h * e(s / 2)[0], h * e(s / 2)[1]]; };
const same = (x, y) => x.every((v, i) => near(v, y[i], 1e-9));
const side = [(t) => [t, 0], (t) => [1, t], (t) => [1 - t, 1], (t) => [0, 1 - t]];
const rho = (u) => { const k = Math.min(3, Math.floor(4 * u + 1e-9)); return side[k](4 * u - k); };
/** 테두리에서 같은 점으로 가는 점들 (자기 자신은 뺀다). */
const mates = (p, twist) => { const out = []; const [s, t] = p; const corner = near(s % 1, 0) && near(t % 1, 0); if (corner) { for (const q of [[0, 0], [1, 0], [1, 1], [0, 1]]) if (!near(q[0], s) || !near(q[1], t)) out.push(q); } else if (near(t, 0) || near(t, 1)) out.push([s, 1 - t]); else out.push([1 - s, twist ? 1 - t : t]); return out; };
const TORUS = { name: '원환면', f: E, twist: false, word: ['a', 'b', 'a⁻', 'b⁻'], gen: { a: (t) => [...e(t), 1, 0], b: (t) => [1, 0, ...e(t)] } };
const KLEIN = { name: '클라인 병', f: kappa, twist: true, word: ['a', 'b⁻', 'a⁻', 'b⁻'], gen: { a: (t) => [3 * e(t)[0], 3 * e(t)[1], 0, 0], b: (t) => [2 + e(t)[0], 0, e(t)[1], 0] } }; // α, β
const sup = (w) => (w[1] ? `${w[0]}<tspan class="sub up" dy="-5">−1</tspan><tspan dy="5">&#8203;</tspan>` : w[0]);
const letter = ([x, y], inner) => `<text class="m" x="${x}" y="${y}" text-anchor="middle">${inner}</text>`;
const W = 112; const TOP = 50;
export default {
  height: 292,
  controls: [{ name: 'u', label: '테두리를 도는 점 ρ(t)의 t', min: 0, max: 1, step: 0.01, value: 0.35 }],
  check() {
    for (const X of [TORUS, KLEIN]) {
      X.word.forEach((w, k) => { for (let t = 0; t <= 1.0001; t += 0.05) claim(same(X.f(side[k](t)), X.gen[w[0]](w[1] ? 1 - t : t)), `${X.name}: ${k + 1} 번째 변은 ${w}`); });
      for (let i = 0; i <= 100; i++) {
        const p = rho(i / 100); const m = mates(p, X.twist); claim(m.length && m.every((q) => same(X.f(p), X.f(q))), `${X.name}: 붙는 점`);
        for (let j = 0; j < 400; j++) { const q = rho(j / 400); if (same(X.f(p), X.f(q))) claim([p, ...m].some((r) => near(r[0], q[0], 1e-9) && near(r[1], q[1], 1e-9)), `${X.name}: 붙는 점은 이것뿐`); }
      }
    }
  },
  draw({ u }) {
    const k = Math.min(3, Math.floor(4 * u + 1e-9)); const p = rho(u);
    const draw = (X, x0) => {
      const P = ([s, t]) => [x0 + W * s, TOP + W * (1 - t)]; let s = rect(x0, TOP, W, W, 'f0 none');
      const mark = { a: 's1', b: 's2' };
      X.word.forEach((w, i) => { // 변의 화살표는 a, b 의 방향. b 는 겹화살촉.
        const g = w[1] ? [side[i](1), side[i](0)] : [side[i](0), side[i](1)]; const [A, B] = g.map(P); const d = [B[0] - A[0], B[1] - A[1]]; const mid = (r) => [A[0] + d[0] * r, A[1] + d[1] * r]; const c = mark[w[0]];
        s += line(A, B, `${c} thick`) + (w[0] === 'a' ? arrow(mid(0.5), d, 'p1', 7) : arrow(mid(0.45), d, 'p2', 7) + arrow(mid(0.56), d, 'p2', 7));
        s += letter([[x0 + W / 2, TOP + W + 20], [x0 + W + 14, TOP + W / 2 + 5], [x0 + W / 2, TOP - 10], [x0 - 14, TOP + W / 2 + 5]][i], w[0]);
      });
      // 지나온 길: 안쪽으로 조금 들여 그린다
      const In = ([a, b]) => { const q = P([a, b]); const m = P([0.5, 0.5]); const r = 1 - 20 / W; return [m[0] + (q[0] - m[0]) * r, m[1] + (q[1] - m[1]) * r]; };
      if (u > 0) { const pts = [0, 0.25, 0.5, 0.75].filter((x) => x < u).map((x) => In(rho(x))).concat([In(p)]); const [a, b] = pts.slice(-2); s += path(pts, 's0'); if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 8) s += arrow(b, [b[0] - a[0], b[1] - a[1]], 'p0', 5); }
      for (const q of mates(p, X.twist)) s += circle(P(q), 6, 's0 hole');
      s += dot(P(p), 'p0', 6);
      const word = X.word.map((w, i) => (i === k ? `<tspan text-decoration="underline">${w[0]}</tspan>${sup(w).slice(1)}` : sup(w))).join(' ');
      return s + text([x0 + W / 2, 16], X.name) + letter([x0 + W / 2, 214], word);
    };
    return draw(TORUS, 38) + draw(KLEIN, 212) + text([180, 242], '테두리를 따라 읽은 낱말 (밑줄은 지금 지나는 변)')
      + text([180, 264], `점 ρ(${+u.toFixed(2)}) = (${+p[0].toFixed(2)}, ${+p[1].toFixed(2)}) · 동그라미는 붙어서 같은 점이 되는 곳`) + text([180, 285], near(p[0] % 1, 0) && near(p[1] % 1, 0) ? '네 꼭짓점은 모두 한 점이 된다' : k % 2 ? '왼쪽과 오른쪽: 원환면은 그대로, 클라인 병은 뒤집어 붙는다' : '위와 아래: 두 경우 모두 그대로 붙는다');
  },
};
