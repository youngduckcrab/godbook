// 각이 π/k₁, π/k₂, π/k₃ 인 쌍곡 삼각형을 변에 대한 반사로 거듭 옮긴다. 계산은 쌍곡면 x² + y² − t² = −1 에서, 그리기는 원판 모형에서 한다.
import { n as num, raw, circle, dot, square, triangle, text, claim, near } from '../lib/fig.mjs';
const ok = (k) => k[0] * k[1] + k[1] * k[2] + k[2] * k[0] < k[0] * k[1] * k[2]; // 1/k₁ + 1/k₂ + 1/k₃ < 1
const B = (a, b) => a[0] * b[0] + a[1] * b[1] - a[2] * b[2];
const disc = (v) => [v[0] / (1 + v[2]), v[1] / (1 + v[2])];
// 꼭짓점 P₃ 을 원판의 중심에 두고, 변의 길이는 쌍곡 삼각형의 각에 대한 코사인 법칙으로 정한다.
function first(k) {
  const [a, b, c] = k.map((x) => Math.PI / x); const at = (ch, t) => { const s = Math.sqrt(ch * ch - 1); return [s * Math.cos(t), s * Math.sin(t), ch]; };
  const side = (p, q) => (Math.cos(q) + Math.cos(p) * Math.cos(c)) / (Math.sin(p) * Math.sin(c));
  return [at(side(a, b), Math.PI / 2 - c), at(side(b, a), Math.PI / 2), [0, 0, 1]];
}
function normal(p, q) { const m = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], -(p[0] * q[1] - p[1] * q[0])]; const l = Math.sqrt(B(m, m)); return m.map((x) => x / l); }
const reflect = (m, v) => { const k = 2 * B(m, v); return v.map((x, i) => x - k * m[i]); };
const key = (o) => `${Math.round(o[0] * 1e4)},${Math.round(o[1] * 1e4)}`;
// 낱말의 길이(변을 건너는 가장 적은 횟수)의 순서로 만든다. 원판의 반지름이 1 일 때 지름이 0.028 아래인 타일은 생략한다. at 을 주면 그 점이 꼭짓점인 타일만 만든다.
function tiles(v0, at) {
  const o0 = [0, 1, 2].map((i) => v0[0][i] + v0[1][i] + v0[2][i]); const l = Math.sqrt(-B(o0, o0)); const all = [{ v: v0, o: o0.map((x) => x / l), layer: 0 }]; const seen = new Set([key(disc(all[0].o))]);
  for (let i = 0; i < all.length; i++) for (let j = 0; j < 3; j++) {
    const { v, o, layer } = all[i]; const m = normal(v[j], v[(j + 1) % 3]); const p = reflect(m, o); const id = key(disc(p)); if (seen.has(id)) continue;
    const u = v.map((z) => reflect(m, z)); const e = u.map(disc);
    if (at ? !u.some((z) => near(B(z, at), -1, 1e-7)) : Math.max(...e.map((z, h) => Math.hypot(z[0] - e[(h + 1) % 3][0], z[1] - e[(h + 1) % 3][1]))) < 0.028) continue;
    seen.add(id); all.push({ v: u, o: p, layer: layer + 1 });
  }
  return all;
}
export default {
  height: 416,
  controls: [1, 2, 3].map((i) => ({ name: `k${i}`, label: `P${'₁₂₃'[i - 1]}의 각 π/k${'₁₂₃'[i - 1]}`, min: 2, max: 8, step: 1, value: [2, 3, 7][i - 1] })),
  check() {
    for (let a = 2; a <= 8; a++) for (let b = a; b <= 8; b++) for (let c = b; c <= 8; c++) {
      const k = [a, b, c]; claim(ok(k) === (1 / a + 1 / b + 1 / c < 1 - 1e-12), '각의 합이 π 보다 작다'); if (!ok(k)) continue; const v = first(k);
      for (let i = 0; i < 3; i++) {
        const p = normal(v[i], v[(i + 1) % 3]); const q = normal(v[(i + 2) % 3], v[i]); claim(near(B(p, q), -Math.cos(Math.PI / k[i]), 1e-9), `각이 π/${k[i]}`);
        const at = tiles(v, v[i]); claim(at.length === 2 * k[i], `꼭짓점에 타일이 ${2 * k[i]}개 (셈: ${at.length})`); claim(at.filter((t) => t.layer % 2).length === k[i], '둘레에서 두 색이 번갈아 나온다');
      }
    }
    for (const t of tiles(first([2, 3, 7])).slice(0, 300)) { const e = [0, 1, 2].map((j) => B(t.v[j], t.v[(j + 1) % 3])); first([2, 3, 7]).forEach((z, j, f) => claim(near(e[j], B(z, f[(j + 1) % 3]), 1e-5), '타일은 모두 합동이다')); }
  },
  draw({ k1, k2, k3 }) {
    const k = [k1, k2, k3]; const K = 168; const C = [180, 176]; const s = circle(C, K, 's0'); const frac = `1/${k1} + 1/${k2} + 1/${k3}`;
    if (!ok(k)) return s + text([180, 160], `${frac} ≥ 1`) + text([180, 184], '각이 이런 쌍곡 삼각형은 없다') + text([180, 384], '세 각의 합이 π보다 작아야 한다');
    const P = ([x, y]) => [C[0] + K * x, C[1] - K * y];
    // 두 점을 잇는 쌍곡 선분: 단위원에 수직인 원의 호. 휘어진 정도가 0.15 단위보다 작으면 곧은 선으로 그린다.
    const arc = (a, b) => {
      const [p, q] = [P(a), P(b)]; const r1 = (x) => Math.round(x * 10) / 10; const end = `${r1(r1(q[0]) - r1(p[0]))} ${r1(r1(q[1]) - r1(p[1]))}`;
      const D = 2 * (a[0] * b[1] - a[1] * b[0]); if (Math.abs(D) < 1e-9) return `l${end}`; const e = 1 + a[0] ** 2 + a[1] ** 2; const f = 1 + b[0] ** 2 + b[1] ** 2;
      const c = [(e * b[1] - f * a[1]) / D, (f * a[0] - e * b[0]) / D]; const r = K * Math.sqrt(c[0] ** 2 + c[1] ** 2 - 1); if (Math.hypot(p[0] - q[0], p[1] - q[1]) ** 2 / (8 * r) < 0.15) return `l${end}`;
      return `a${num(r)} ${num(r)} 0 0 ${(b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0 ? 0 : 1} ${end}`;
    };
    const body = (t) => { const e = t.v.map(disc); return `M${P(e[0]).map(num).join(' ')}${arc(e[0], e[1])}${arc(e[1], e[2])}z`.replace(/z$/, `${arc(e[2], e[0])}z`); };
    const all = tiles(first(k)); const mark = [dot, square, triangle]; const e = all[0].v.map(disc);
    return s + raw(all.filter((t) => t.layer % 2).map(body).join(''), 's0 hair f1') + raw(body(all[0]), 's2 f2')
      + mark.map((m, i) => m(P(e[i]), 'p0', [3.5, 3.5, 5.5][i])).join('')
      + text([180, 366], '꼭짓점마다 모이는 타일의 수') + mark.map((m, i) => m([40 + 110 * i, 388], 'p0', [4, 4, 6][i]) + text([50 + 110 * i, 392], `P${'₁₂₃'[i]}: 2k${'₁₂₃'[i]} = ${2 * k[i]}`, { 'text-anchor': 'start' })).join('');
  },
};
