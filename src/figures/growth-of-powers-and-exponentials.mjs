// 세로축이 로그 눈금인 그림. C·n² 은 n² 을 위로 옮긴 것일 뿐이어서, C 가 얼마이든 2ⁿ 이 앞지른다.
import { view, line, path, circle, math, text, clip, claim } from '../lib/fig.mjs';
const DEC = 7; // 1 부터 10^7 까지 보인다
const L = (n) => { let r = 0; while (2 ** (r + 1) <= n) r++; return r; };
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
/** n ≥ m 이면 늘 2ⁿ > C·n² 인 가장 작은 m. n ≥ 3 이면 (n + 1)² ≤ 2n² 이므로 그 뒤로는 뒤집히지 않는다. */
const from = (C) => { let m = 3; while (2 ** m <= C * m * m) m++; while (m > 1 && 2 ** (m - 1) > C * (m - 1) ** 2) m--; return m; };
const sup = (s) => `<tspan class="sub up" dy="-5">${s}</tspan><tspan dy="5">&#8203;</tspan>`;
const name = (p, body, o) => math(p, '', o).replace('></text>', `>${body}</text>`);
export default {
  height: 372,
  controls: [{ name: 'N', label: 'n의 범위 (1부터)', min: 10, max: 30, step: 1, value: 20 }, { name: 'C', label: '상수 C', min: 1, max: 100, step: 1, value: 10 }],
  check() {
    for (let C = 1; C <= 100; C++) { const m = from(C); for (let n = m; n <= 300; n++) claim(2n ** BigInt(n) > BigInt(C * n * n), `n ≥ ${m} 에서 2ⁿ > ${C}n²`); claim(m === 1 || 2 ** (m - 1) <= C * (m - 1) ** 2, '가장 작은 m'); claim(m <= 27 * C + 1, '증명의 n³ ≤ 27·2ⁿ 에서 나오는 n ≤ 27C 안에서 앞지른다'); }
    claim(from(1) === 5, 'n² 은 n = 4 에서 마지막으로 2ⁿ 이상이다');
    for (const [n, a, b, c] of [[5, 10, 25, 32], [10, 30, 100, 1024], [20, 80, 400, 1048576], [30, 120, 900, 1073741824]]) claim(n * L(n) === a && n * n === b && 2 ** n === c, '직관의 표');
    for (let n = 10; n <= 30; n++) { const v = [1, L(n), n, n * L(n), n * n, 2 ** n, fact(n), n ** n]; claim(v.every((x, i) => !i || v[i - 1] < x), '(6)의 차례대로 놓인다'); }
  },
  draw({ N, C }) {
    const v = view({ x: [1, N], y: [0, DEC], left: 42, top: 30, width: 268, ky: 38 }); const right = v.X(N); const at = (f) => Array.from({ length: N }, (_, i) => [i + 1, f(i + 1)]).filter((p) => p[1] > 0).map(([n, y]) => v.P([n, Math.log10(y)]));
    let g = ''; let t = '';
    for (let e = 0; e <= DEC; e++) { g += line([v.X(1), v.Y(e)], [right, v.Y(e)], 'sm hair'); t += text([36, v.Y(e) + 4], e < 2 ? 10 ** e : `10${sup(e)}`, { 'text-anchor': 'end' }); }
    for (const n of [1, 5, 10, 15, 20, 25, 30]) if (n <= N) { g += line([v.X(n), v.Y(0)], [v.X(n), v.Y(0) + 4], 'sm'); t += text([v.X(n), v.Y(0) + 18], n); }
    const F = [[L, 'L(n)', 'sm'], [(n) => n, 'n', 'sm'], [(n) => n * L(n), 'nL(n)', 'sm'], [(n) => n * n, `n${sup(2)}`, 's1 thin'], [(n) => 2 ** n, `2${sup('<tspan style="font-family:KaTeX_Math,serif;font-style:italic">n</tspan>')}`, 's2 thick'], [fact, 'n!', 'sm'], [(n) => n ** n, `n${sup('<tspan style="font-family:KaTeX_Math,serif;font-style:italic">n</tspan>')}`, 'sm']];
    if (C > 1) F.push([(n) => C * n * n, `${C}n${sup(2)}`, 's1 thick dash']);
    let curves = ''; const side = [];
    for (const [f, label, c] of F) {
      const p = at(f); curves += path(p, c); if (/s2|dash/.test(c)) curves += p.map((q) => circle(q, 2.4, c.includes('s2') ? 'p2 none' : 'p1 none')).join('');
      const i = p.findIndex((q) => q[1] < v.Y(DEC));
      if (i < 0) side.push([p.at(-1)[1], label]); else { const [a, b] = [p[i - 1], p[i]]; t += name([a[0] + ((b[0] - a[0]) * (a[1] - v.Y(DEC))) / (a[1] - b[1]) + 2, 23], label); }
    }
    side.sort((a, b) => b[0] - a[0]); let low = v.Y(0) + 15; // 아래에서 위로, 겹치지 않게 15 씩 띄운다
    for (const [y, label] of side) { low = Math.min(y, low - 15); t += name([right + 6, low + 4], label.replace(/\(n\)/g, '<tspan class="up">(</tspan>n<tspan class="up">)</tspan>').replace(/^(\d+)/, '<tspan class="up">$1</tspan>'), { 'text-anchor': 'start' }); }
    const m = from(C); const P = C === 1 ? '' : C; const inside = m <= N;
    if (inside) g += line([v.X(m), v.Y(0)], [v.X(m), v.Y(DEC)], 's3 dash');
    return g + clip(v.X(1) - 4, v.Y(DEC), 276, DEC * 38 + 4, curves) + t
      + text([180, 338], `n ≥ ${m}이면 늘 2${sup('n')} > ${P}n${sup(2)}이다`) + text([180, 360], inside ? `초록 점선이 n = ${m}이다` : `n = ${m}${[2, 4, 5, 9].includes(m % 10) ? '는' : '은'} 그림의 오른쪽 밖에 있다`);
  },
};
