// 오른손 세잎매듭: (sin t + 2 sin 2t, cos t − 2 cos 2t), 높이 ∓ sin 3t. 교차점과 부호를 계산해 코드와 맞춘다.
import { view, path, arrow, math, text, claim } from '../lib/fig.mjs';
const T = 2 * Math.PI;
const P = (t) => [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t)];
const V = (t) => [Math.cos(t) + 4 * Math.cos(2 * t), -Math.sin(t) + 4 * Math.sin(2 * t)];
function knot() {
  const N = 720; const hits = [];
  const p = Array.from({ length: N + 1 }, (_, i) => P((T * i) / N));
  for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) {
    if (i === 0 && j === N - 1) continue;
    const a = p[i]; const b = p[i + 1]; const c = p[j]; const d = p[j + 1];
    const u = [b[0] - a[0], b[1] - a[1]]; const w = [d[0] - c[0], d[1] - c[1]]; const D = u[0] * w[1] - u[1] * w[0]; if (Math.abs(D) < 1e-14) continue;
    const s = ((c[0] - a[0]) * w[1] - (c[1] - a[1]) * w[0]) / D; const t = ((c[0] - a[0]) * u[1] - (c[1] - a[1]) * u[0]) / D;
    if (s >= 0 && s < 1 && t >= 0 && t < 1) hits.push([(T * (i + s)) / N, (T * (j + t)) / N]);
  }
  for (const h of [1, -1]) {
    const passes = hits.flatMap(([s, t], k) => { const up = h * Math.sin(3 * s) > h * Math.sin(3 * t); const [o, u] = up ? [s, t] : [t, s]; const a = V(o); const b = V(u); const e = Math.sign(a[0] * b[1] - a[1] * b[0]); return [{ k, t: o, o: true, e }, { k, t: u, o: false, e }]; }).sort((x, y) => x.t - y.t);
    if (passes.every((x) => x.e === 1)) return { hits, passes };
  }
  return { hits, passes: [] };
}
// O1+ 에서 시작하도록 돌리고 나오는 차례로 이름을 붙인다.
function named() {
  const { hits, passes } = knot(); const s = passes.findIndex((x) => x.o); const seq = [...passes.slice(s), ...passes.slice(0, s)].map((x, i, l) => ({ ...x, t: x.t < l[0].t ? x.t + T : x.t }));
  const name = new Map(); for (const x of seq) if (!name.has(x.k)) name.set(x.k, name.size + 1);
  return { hits, seq: seq.map((x) => ({ ...x, c: name.get(x.k) })) };
}
export default {
  height: 352,
  controls: [{ name: 'q', label: 'n (값은 ℤₙ의 원소)', min: 2, max: 9, step: 1, value: 3 }, { name: 'x', label: 'x', min: 0, max: 8, step: 1, value: 0 }, { name: 'd', label: 'd', min: 0, max: 8, step: 1, value: 1 }],
  check() {
    const { hits, seq } = named();
    claim(hits.length === 3 && seq.map((x) => `${x.o ? 'O' : 'U'}${x.c}${x.e > 0 ? '+' : '-'}`).join(' ') === 'O1+ U2+ O3+ U1+ O2+ U3+', '그림에서 읽은 코드가 오른손 세잎매듭의 코드이다');
    // 교차점마다 아래로 드나드는 두 값의 합이 위 값의 두 배인 것은 정확히 3d ≡ 0 일 때이다
    for (let q = 2; q <= 9; q++) for (let x = 0; x < 9; x++) for (let d = 0; d < 9; d++) { const [a, b, c] = [x, x + d, x - d]; claim([b + c - 2 * a, a + c - 2 * b, a + b - 2 * c].every((y) => y % q === 0) === ((3 * d) % q === 0), 'n-색칠인 조건'); }
  },
  draw({ q: N, x: x0, d: d0 }) {
    const mod = (y) => ((y % N) + N) % N; const value = { 1: mod(x0), 3: mod(x0 + d0), 2: mod(x0 - d0) };
    const v = view({ x: [-3.15, 3.15], y: [-3.3, 2.65], left: 22, width: 316, top: 8 });
    const { seq } = named();
    // 아래 통과에서 다음 아래 통과까지가 한 가닥. 색은 항목의 표: 1o 를 지나는 가닥 x, 3o 는 x + d, 2o 는 x − d.
    const under = seq.filter((x) => !x.o); const gap = 0.05; let s = '';
    // 같은 값은 같은 색으로 칠한다.
    const shade = {}; for (const c of [1, 3, 2]) shade[value[c]] ??= `s${Object.keys(shade).length + 1}`;
    const style = { 1: 'x', 3: 'x + d', 2: 'x − d' };
    under.forEach((u, i) => {
      const a = u.t; let b = under[(i + 1) % 3].t; if (b < a) b += T;
      const o = seq.find((x) => x.o && [x.t, x.t + T].some((t) => t > a && t < b)); const c = shade[value[o.c]];
      const at = (k) => v.P(P(a + gap + ((b - a - 2 * gap) * k) / 60));
      s += path(Array.from({ length: 61 }, (_, k) => at(k)), `${c} strand`);
      const m = 22; const t = a + gap + ((b - a - 2 * gap) * m) / 60; const [dx, dy] = V(t); s += arrow(at(m), [dx, -dy], `p${c[1]}`, 7.5);
      const q = at(30); const mid = [180, v.Y(0)]; const l = Math.hypot(q[0] - mid[0], q[1] - mid[1]);
      s += math([q[0] + ((q[0] - mid[0]) / l) * -30 + (o.c === 3 ? 16 : 0), q[1] + ((q[1] - mid[1]) / l) * -22 + 4], `${style[o.c]} = ${value[o.c]}`);
    });
    const ctr = v.P([0, 0]);
    for (const x of seq.filter((y) => y.o)) { const p = v.P(P(x.t)); const l = Math.hypot(p[0] - ctr[0], p[1] - ctr[1]); s += text([p[0] + ((p[0] - ctr[0]) / l) * 20, p[1] + ((p[1] - ctr[1]) / l) * 20 + 4], x.c); }
    const good = (3 * d0) % N === 0; const same = new Set(Object.values(value)).size === 1;
    return s + text([180, 320], `3d = ${3 * d0}은 ${N}의 배수${good ? '이다' : '가 아니다'}`.replace(/= (\d*[249])은/, '= $1는').replace(/= (\d*5)은/, '= $1는'))
      + text([180, 342], !good ? `${N}-색칠이 아니다 (교차점 2, 3에서 어긋난다)` : same ? `자명한 ${N}-색칠이다` : `자명하지 않은 ${N}-색칠이다`);
  },
};
