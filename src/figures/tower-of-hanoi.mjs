// hanoi_n(1, 3) 을 t 번 이동한 뒤의 상태. 아래의 막대는 이동마다 움직이는 원판의 크기이다.
import { line, rect, text, claim } from '../lib/fig.mjs';
const hanoi = (n, g, h) => (n ? [...hanoi(n - 1, g, 6 - g - h), [n, g, h], ...hanoi(n - 1, 6 - g - h, h)] : []);
const after = (n, t) => { const p = Array(n + 1).fill(1); for (const [k, , h] of hanoi(n, 1, 3).slice(0, t)) p[k] = h; return p; };
const can = (p, [k, g, h]) => p[k] === g && g !== h && p.every((q, i) => i < 1 || i >= k || (q !== g && q !== h));
const X = (g) => 64 + 116 * (g - 1); const sup = (s) => `<tspan dy="-5" style="font-size:11px">${s}</tspan><tspan dy="5">&#8203;</tspan>`;
export default {
  height: 336,
  controls: [{ name: 'n', label: '원판의 수 n', min: 0, max: 6, step: 1, value: 3 }, { name: 't', label: '이동한 횟수', min: 0, max: 63, step: 1, value: 4 }],
  check() {
    for (let n = 0; n <= 6; n++) {
      const M = hanoi(n, 1, 3); claim(M.length === 2 ** n - 1, '(2)'); M.forEach((m, i) => { claim(can(after(n, i), m), '(1) 할 수 있는 이동'); let v = 1; while ((i + 1) % 2 ** v === 0) v++; claim(m[0] === v, '막대의 높이'); }); claim(after(n, M.length).every((q, k) => !k || q === 3), '(1) 끝의 상태');
    }
    for (let n = 1; n <= 5; n++) { // 너비 우선으로 가장 짧은 열의 길이와 개수
      let layer = new Map([['1'.repeat(n), 1]]); const seen = new Set(layer.keys()); let d = 0; const goal = '3'.repeat(n);
      while (!layer.has(goal)) { const next = new Map(); for (const [w, c] of layer) { const p = [0, ...[...w].map(Number)]; for (let k = 1; k <= n; k++) for (const h of [1, 2, 3]) if (can(p, [k, p[k], h])) { const u = w.slice(0, k - 1) + h + w.slice(k); if (!seen.has(u)) next.set(u, (next.get(u) ?? 0) + c); } } for (const u of next.keys()) seen.add(u); layer = next; d++; }
      claim(d === 2 ** n - 1 && layer.get(goal) === 1, '(3), (4)');
    }
    const pegs = (t) => [1, 2, 3].map((g) => after(3, t).map((q, k) => (k && q === g ? k : '')).join('')).join('|'); claim([0, 1, 2, 3, 4, 5, 6, 7].map(pegs).join(' ') === '123|| 23||1 3|2|1 3|12| |12|3 1|2|3 1||23 ||123', '예시의 표');
  },
  draw({ n, t }) {
    const M = hanoi(n, 1, 3); const T = Math.min(t, M.length); const p = after(n, T); const last = T ? M[T - 1] : null; const H = 20; const base = 170; const w = (k) => 26 + 13 * k; let g = ''; let s = '';
    for (const q of [1, 2, 3]) { g += line([X(q), 36], [X(q), base], 'sm thick') + line([X(q) - 54, base], [X(q) + 54, base], 's0'); s += text([X(q), base + 18], `기둥 ${q}`); }
    const place = (k, q, y, c) => rect(X(q) - w(k) / 2, y, w(k), H - 2, c);
    for (const q of [1, 2, 3]) { let y = base - 1; for (let k = n; k >= 1; k--) if (p[k] === q) { y -= H; g += place(k, q, y, 'hole none') + place(k, q, y, last && last[0] === k ? 's2 f2 thick' : 's1 f1'); s += text([X(q), y + 13.5], k); } }
    if (last) { const [k, from] = last; const under = p.filter((q, i) => i > k && q === from).length; g += place(k, from, base - 1 - H * (under + 1), 's2 dash'); }
    const N = M.length; const step = N ? Math.min(320 / N, 24) : 0; const left = 180 - (step * N) / 2; const y1 = 252; // 이동마다 막대 하나
    M.forEach(([k], i) => { const c = i + 1 === T ? 'p2 none' : i < T ? 'p1 none' : 'sm'; g += rect(left + step * i + step * 0.14, y1 - 8 * k, step * 0.72, 8 * k, c); });
    if (N) g += line([left - 4, y1], [left + step * N + 4, y1], 'sm');
    const big = 2 ** (n - 1);
    return g + s + text([180, 277], !n ? '원판이 없으므로 이동도 없다' : last ? `${T}번째 이동 (${last.join(', ')}): 원판 ${last[0]}, 기둥 ${last[1]}에서 기둥 ${last[2]}${last[2] === 3 ? '으로' : '로'}` : '처음 상태: 모두 기둥 1에 있다')
      + text([180, 300], !n ? '모두 0번이다' : `모두 2${sup(n)} − 1 = ${N}번 가운데 ${T}번 했고 ${N - T}번 남았다`) + text([180, 323], n ? (T === N ? `끝났다. 원판 ${n}${'은는'[+[2, 4, 5].includes(n)]} ${big}번째 이동에서만 움직였다` : `가장 큰 원판 ${n}${'은는'[+[2, 4, 5].includes(n)]} ${big}번째 이동에서만 움직인다`) : '');
  },
};
