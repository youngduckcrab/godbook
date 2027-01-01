// K_4 의 회전계와 면. 꼭짓점 하나의 차례를 뒤집으면 면의 개수가 4 에서 2 로 준다. 다트는 변의 오른쪽으로 조금 밀어 그린다.
import { line, circle, arrow, text, claim } from '../lib/fig.mjs';
const P = { 1: [42, 246], 2: [318, 246], 3: [180, 36], 4: [180, 166] };
const ORDER = { 1: [2, 4, 3], 2: [3, 4, 1], 3: [1, 4, 2], 4: [1, 2, 3] }; // ρ 의 차례: (1, 2) → (1, 4) → (1, 3) → (1, 2) 따위
const DARTS = [1, 2, 3, 4].flatMap((u) => [1, 2, 3, 4].filter((w) => w !== u).map((w) => [u, w]));
const ang = (u, w) => Math.atan2(P[u][1] - P[w][1], P[w][0] - P[u][0]); // 화면의 y 는 아래로 가므로 뒤집는다
/** 그린 그림에서 읽은 차례: 꼭짓점 u 둘레를 시계 반대 방향으로. */
const drawn = (u) => [1, 2, 3, 4].filter((w) => w !== u).sort((a, b) => ang(u, a) - ang(u, b));
const cyc = (a, b) => b.some((_, r) => a.every((x, i) => x === b[(i + r) % b.length]));
const str = ([u, w]) => `${u}${w}`;
/** mask 의 꼭짓점에서 차례를 거꾸로 한 회전계의 면 전체. φ(u, w) = ρ(w, u). */
function faces(flip) {
  const rho = (u, w) => { const o = ORDER[u]; return o[(o.indexOf(w) + (flip.includes(u) ? 2 : 1)) % 3]; }; const left = new Set(DARTS.map(str)); const out = [];
  for (const d of DARTS) { if (!left.has(str(d))) continue; const f = []; let e = d; do { f.push(e); left.delete(str(e)); e = [e[1], rho(e[1], e[0])]; } while (str(e) !== str(d)); out.push(f); }
  return out;
}
export default {
  height: 376,
  controls: [{ name: 'v', label: '차례를 뒤집을 꼭짓점 (0은 없음)', min: 0, max: 4, step: 1, value: 0 }, { name: 'd', label: '출발하는 다트의 번호', min: 1, max: 12, step: 1, value: 3 }],
  check() {
    for (const u of [1, 2, 3, 4]) claim(cyc(ORDER[u], drawn(u)), `꼭짓점 ${u} 의 차례가 그림에서 시계 반대 방향이다`);
    const canon = (f) => { const l = f.map(str); return l.map((_, i) => [...l.slice(i), ...l.slice(0, i)].join(' ')).sort()[0]; };
    claim(faces([]).map(canon).sort().join() === ['12 23 31', '14 42 21', '13 34 41', '24 43 32'].map((x) => canon(x.split(' ').map((y) => [...y]).map(([a, b]) => [a, b]))).sort().join(), '면 넷이 회전계의 오일러 부등식의 예시의 것이다');
    // 그림의 영역: 걸음의 오른쪽이 영역이면 안쪽 셋은 시계 방향, 바깥은 시계 반대 방향
    const area = (f) => f.reduce((s, [u, w]) => s + P[u][0] * -P[w][1] + P[w][0] * P[u][1], 0); claim(faces([]).every((f) => (area(f) > 0) === (canon(f) === '12 23 31')), '다트의 오른쪽에 면이 있다');
    let four = 0; for (let m = 0; m < 16; m++) { const k = faces([1, 2, 3, 4].filter((i) => (m >> (i - 1)) & 1)).length; claim(k === 4 || k === 2, '면은 4 개나 2 개'); if (k === 4) four++; } claim(four === 2, '면이 넷인 회전계는 둘');
    for (const u of [1, 2, 3, 4]) claim(faces([u]).length === 2, '하나를 뒤집으면 면이 둘');
  },
  draw({ v, d: i }) {
    const F = faces(v ? [v] : []); const d = DARTS[i - 1]; const all = F.find((f) => f.some((e) => str(e) === str(d))); const k = all.findIndex((e) => str(e) === str(d)); const walk = [...all.slice(k), ...all.slice(0, k)]; let s = '';
    for (const [u, w] of DARTS) if (u < w) s += line(P[u], P[w], 'sm');
    const dart = ([u, w], no) => { const l = Math.hypot(P[w][0] - P[u][0], P[w][1] - P[u][1]); const c = [(P[w][0] - P[u][0]) / l, (P[w][1] - P[u][1]) / l]; const r = [-c[1], c[0]]; const at = (z, o) => [P[u][0] + c[0] * z + r[0] * o, P[u][1] + c[1] * z + r[1] * o]; const a = at(31, 6); const b = at(l - 34, 6); return no ? line(a, b, 's2 thick') + arrow(b, c, 'p2', 7) + text([at(l * 0.5, 17)[0], at(l * 0.5, 17)[1] + 4.5], no) : line(a, b, 'sm') + arrow(b, c, 'p0', 4); };
    for (const e of DARTS) { const no = walk.findIndex((x) => str(x) === str(e)) + 1; s += dart(e, no); }
    for (const u of [1, 2, 3, 4]) {
      const r = 20; const back = u === v; s += circle(P[u], r, back ? 's1 thick dash' : 'sm'); const a = drawn(u).map((w) => ang(u, w));
      a.forEach((x, j) => { let y = a[(j + 1) % 3]; if (y <= x) y += 2 * Math.PI; const m = (x + y) / 2; const g = back ? -1 : 1; s += arrow([P[u][0] + r * Math.cos(m), P[u][1] - r * Math.sin(m)], [-g * Math.sin(m), -g * Math.cos(m)], back ? 'p1' : 'p0', back ? 5.5 : 4); });
      s += circle(P[u], 10.5, 'p0 dot') + `<text class="num" x="${P[u][0]}" y="${P[u][1] + 4.3}" text-anchor="middle">${u}</text>`;
    }
    const f = F.length;
    return s + text([180, 302], `(${d[0]}, ${d[1]})의 면: ${[...walk.map((e) => e[0]), d[0]].join(' → ')}`) + text([180, 324], `면 ${f}개, 길이는 ${F.map((x) => x.length).sort((a, b) => a - b).join(', ')}`)
      + text([180, 346], `|V| − |E| + F = 4 − 6 + ${f} = ${f - 2}`) + text([180, 367], f === 4 ? '결손이 0이므로 평면 회전계이다' : '결손이 2이므로 평면 회전계가 아니다');
  },
};
