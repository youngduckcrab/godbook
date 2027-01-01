// 장수가 3 인 피복: 섬유의 점 1, 2, 3 에서 a 를 따라 σ(i) 로, b 를 따라 τ(i) 로. 치환 쌍 (σ, τ) 를 S_3 에서 고른다.
import { path, arrow, circle, line, math, text, claim } from '../lib/fig.mjs';
const S3 = [[1, 2, 3], [2, 1, 3], [1, 3, 2], [3, 2, 1], [2, 3, 1], [3, 1, 2]]; const NAME = ['i_3', '(1 2)', '(2 3)', '(1 3)', '(1 2 3)', '(1 3 2)'];
const mul = (r, s) => s.map((x) => r[x - 1]); const inv = (r) => [1, 2, 3].map((x) => r.indexOf(x) + 1); const eq = (r, s) => r.every((x, i) => x === s[i]);
const transitive = (s, t) => { const seen = new Set([1]); for (let k = 0; k < 3; k++) for (const x of [...seen]) { seen.add(s[x - 1]); seen.add(t[x - 1]); } return seen.size === 3; };
const deck = (s, t) => S3.filter((r) => eq(mul(r, s), mul(s, r)) && eq(mul(r, t), mul(t, r))).length;
const iso = ([s, t], [u, w]) => S3.some((r) => eq(mul(mul(r, s), inv(r)), u) && eq(mul(mul(r, t), inv(r)), w));
const c = S3[4]; const ci = S3[5]; const t1 = S3[1]; const t2 = S3[2]; const i3 = S3[0];
const SEVEN = [[c, i3, '(c, i_3)', 3], [i3, c, '(i_3, c)', 3], [c, c, '(c, c)', 3], [c, ci, '(c, c⁻¹)', 3], [t1, t2, '(t, t′)', 1], [t1, c, '(t, c)', 1], [c, t1, '(c, t)', 1]]; // (3) 의 (ii) 와 예시의 표
const O = [126, 126]; const R = 84; const at = (i) => { const a = ((90 + 120 * (i - 1)) * Math.PI) / 180; return [O[0] + R * Math.cos(a), O[1] - R * Math.sin(a)]; };
const bez = (p, m, q, k) => [(1 - k) ** 2 * p[0] + 2 * k * (1 - k) * m[0] + k * k * q[0], (1 - k) ** 2 * p[1] + 2 * k * (1 - k) * m[1] + k * k * q[1]];
/** 점 i 에서 j 로 가는 화살표. 가는 방향의 왼쪽으로 bend 만큼 부풀린다. i = j 이면 바깥쪽의 고리. */
function edge(i, j, kind) {
  const col = kind === 'a' ? 's1 thick' : 's2 thick dash'; const p = at(i); const q = at(j); let pts;
  if (i === j) { const a = Math.atan2(O[1] - p[1], p[0] - O[0]) + (kind === 'a' ? 0.8 : -0.8); const r = 14; const m = [p[0] + r * Math.cos(a), p[1] - r * Math.sin(a)]; const b = Math.atan2(m[1] - p[1], p[0] - m[0]); pts = Array.from({ length: 41 }, (_, k) => { const x = b + (2 * Math.PI * k) / 40; return [m[0] + r * Math.cos(x), m[1] - r * Math.sin(x)]; }); } else {
    const d = [q[0] - p[0], q[1] - p[1]]; const bend = kind === 'a' ? 0.1 : 0.27; const m = [(p[0] + q[0]) / 2 + d[1] * bend, (p[1] + q[1]) / 2 - d[0] * bend]; pts = Array.from({ length: 41 }, (_, k) => bez(p, m, q, k / 40));
  }
  const m = 21; return path(pts, col) + arrow(pts[m], [pts[m + 1][0] - pts[m - 1][0], pts[m + 1][1] - pts[m - 1][1]], kind === 'a' ? 'p1' : 'p2', 6.5);
}
export default {
  height: 294,
  controls: [{ name: 's', label: 'σ (a를 따라가기)', min: 1, max: 6, step: 1, value: 2 }, { name: 't', label: 'τ (b를 따라가기)', min: 1, max: 6, step: 1, value: 3 }],
  check() {
    const count = SEVEN.map(() => 0); let n = 0;
    for (const s of S3) for (const t of S3) {
      const hit = SEVEN.map((x, i) => (iso([s, t], x) ? i : -1)).filter((i) => i >= 0);
      if (transitive(s, t)) { n++; claim(hit.length === 1, '추이적인 쌍은 일곱 가운데 정확히 하나와 켤레'); count[hit[0]]++; claim(deck(s, t) === SEVEN[hit[0]][3], '덮개 변환의 개수'); } else claim(hit.length === 0, '추이적이 아닌 쌍은 일곱에 들지 않는다');
    }
    claim(n === 26 && count.join() === '2,2,2,2,6,6,6', '추이적인 쌍 26 = 4·2 + 3·6');
    claim(eq(mul(c, c), ci) && NAME.every((x, k) => k === 0 || x.slice(1, -1).split(' ').map(Number).every((y, i, l) => S3[k][y - 1] === l[(i + 1) % l.length])), '순환치환의 표기');
  },
  draw({ s: si, t: ti }) {
    const s = S3[si - 1]; const t = S3[ti - 1]; let out = '';
    for (const i of [1, 2, 3]) out += edge(i, t[i - 1], 'b'); for (const i of [1, 2, 3]) out += edge(i, s[i - 1], 'a');
    for (const i of [1, 2, 3]) out += circle(at(i), 9.5, 'p0 dot') + `<text class="num" x="${at(i)[0].toFixed(1)}" y="${(at(i)[1] + 4.3).toFixed(1)}" text-anchor="middle">${i}</text>`;
    // 아래 공간 W_2
    const b = [317, 126]; const loop = (d, k) => { const r = 17; const pts = Array.from({ length: 41 }, (_, j) => { const x = (Math.PI * (1 - d)) / 2 + Math.PI + (2 * Math.PI * j) / 40; return [b[0] + d * r + r * Math.cos(x), b[1] - r * Math.sin(x)]; }); return path(pts, k === 'a' ? 's1 thick' : 's2 thick dash') + arrow(pts[20], [pts[21][0] - pts[19][0], pts[21][1] - pts[19][1]], k === 'a' ? 'p1' : 'p2', 6.5); };
    out += loop(-1, 'a') + loop(1, 'b') + circle(b, 5, 'p0 dot') + math([300, 98], 'a') + math([334, 98], 'b') + math([317, 164], 'W_2') + line([240, 126], [268, 126], 'sm') + arrow([268, 126], [1, 0], 'p0') + math([254, 118], 'p');
    const ok = transitive(s, t); const k = SEVEN.find((x) => iso([s, t], x)); const d = deck(s, t);
    return out + math([180, 232], `σ = ${NAME[si - 1]},   τ = ${NAME[ti - 1]}`)
      + text([180, 256], ok ? `${d === 3 ? '정규 피복이다' : '정규 피복이 아니다'} · 덮개 변환 ${d}개` : '추이적이 아니다: 화살표로 이어지지 않는 점이 있다')
      + (ok ? text([180, 278], `일곱 가운데 ${k[2].replace('i_3', 'i₃')}의 피복과 위상동형이다`) : text([180, 278], '경로연결 피복의 치환 쌍이 아니다'));
  },
};
