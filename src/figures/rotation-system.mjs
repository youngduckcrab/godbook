// K_4 의 회전계 ρ: 꼭짓점마다 시계 반대 방향으로 다음 다트. 다트는 꼬리 쪽의 짧은 화살표로 그린다.
import { line, circle, arrow, text, claim } from '../lib/fig.mjs';
const P = { 1: [42, 246], 2: [318, 246], 3: [180, 36], 4: [180, 166] };
const ORDER = { 1: [2, 4, 3], 2: [3, 4, 1], 3: [1, 4, 2], 4: [1, 2, 3] }; // ρ 의 차례: (1, 2) → (1, 4) → (1, 3) → (1, 2) 따위
const DARTS = [1, 2, 3, 4].flatMap((u) => [1, 2, 3, 4].filter((w) => w !== u).map((w) => [u, w]));
const ang = (u, w) => Math.atan2(P[u][1] - P[w][1], P[w][0] - P[u][0]); // 화면의 y 는 아래로 가므로 뒤집는다
/** 그린 그림에서 읽은 차례: 꼭짓점 u 둘레를 시계 반대 방향으로. */
const drawn = (u) => [1, 2, 3, 4].filter((w) => w !== u).sort((a, b) => ang(u, a) - ang(u, b));
const cyc = (a, b) => b.some((_, r) => a.every((x, i) => x === b[(i + r) % b.length]));
const rho = ([u, w]) => [u, ORDER[u][(ORDER[u].indexOf(w) + 1) % 3]];
const pow = (d, n) => { for (let i = 0; i < n; i++) d = rho(d); return d; };
const str = ([u, w]) => `(${u}, ${w})`;
export default {
  height: 352,
  controls: [{ name: 'd', label: '다트 d의 번호', min: 1, max: 12, step: 1, value: 10 }, { name: 'n', label: 'n', min: 0, max: 6, step: 1, value: 1 }],
  check() {
    for (const u of [1, 2, 3, 4]) claim(cyc(ORDER[u], drawn(u)), `꼭짓점 ${u} 의 차례가 그림에서 시계 반대 방향이다`);
    claim(DARTS.length === 12 && new Set(DARTS.map((d) => str(rho(d)))).size === 12, '다트는 2|E| = 12 개이고 ρ 는 치환이다');
    for (const d of DARTS) { const o = new Set([0, 1, 2].map((i) => str(pow(d, i)))); claim(o.size === 3 && [...o].every((x) => x[1] === String(d[0])) && str(pow(d, 3)) === str(d), '궤도는 꼬리가 같은 다트 전체'); }
  },
  draw({ d: i, n }) {
    const d = DARTS[i - 1]; const now = pow(d, n); let s = '';
    for (const [u, w] of DARTS) if (u < w) s += line(P[u], P[w], 'sm');
    const dart = ([u, w], c, big) => { const l = Math.hypot(P[w][0] - P[u][0], P[w][1] - P[u][1]); const v = [(P[w][0] - P[u][0]) / l, (P[w][1] - P[u][1]) / l]; const z = l * 0.4; const e = [P[u][0] + v[0] * z, P[u][1] + v[1] * z]; return line(P[u], e, `s${c} ${big ? 'strand' : ''}`) + arrow(e, v, `p${c}`, big ? 10 : 6); };
    for (const x of DARTS) s += dart(x, 0, false);
    for (const u of [1, 2, 3, 4]) { // 도는 방향: 이웃한 두 다트 사이마다 화살촉
      const r = 26; const c = u === d[0] ? '2' : 'm'; s += circle(P[u], r, c === 'm' ? 'sm' : 's2');
      const a = drawn(u).map((w) => ang(u, w)); a.forEach((x, k) => { let y = a[(k + 1) % 3]; if (y <= x) y += 2 * Math.PI; const m = (x + y) / 2; s += arrow([P[u][0] + r * Math.cos(m), P[u][1] - r * Math.sin(m)], [-Math.sin(m), -Math.cos(m)], c === 'm' ? 'p0' : 'p2', 4.5); });
    }
    s += dart(d, 1, true); if (n % 3) s += dart(now, 2, true);
    for (const u of [1, 2, 3, 4]) s += circle(P[u], 10.5, 'p0 dot') + `<text class="num" x="${P[u][0]}" y="${P[u][1] + 4.3}" text-anchor="middle">${u}</text>`;
    const orbit = [0, 1, 2].map((k) => str(pow(d, k))).join(' → ');
    return s + text([180, 300], `d = ${str(d)}, ρ${['⁰', '', ...'²³⁴⁵⁶'][n]}(d) = ${str(now)}${n && n % 3 === 0 ? ': 처음으로 돌아왔다' : ''}`) + text([180, 322], `꼬리가 ${d[0]}인 다트의 궤도`) + text([180, 343], `${orbit} → ${str(d)}`);
  },
};
