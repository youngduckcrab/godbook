// n ↦ L_b(n) 의 계단. n 이 놓인 계단은 b^r 부터 b^(r+1) 의 바로 앞까지이다.
import { view, line, rect, dot, text, math, claim } from '../lib/fig.mjs';
const MAX = 128; const END = 134;
const L = (b, n) => { let r = 0; let p = b; while (p <= n) { p *= b; r++; } return r; };
const down = (b, n) => { const s = [n]; while (s.at(-1) >= b) s.push(Math.floor(s.at(-1) / b)); return s; };
const sup = (s) => `<tspan class="sub" dy="-5">${s}</tspan><tspan dy="5">&#8203;</tspan>`;
export default {
  height: 358,
  controls: [{ name: 'b', label: '밑 b', min: 2, max: 10, step: 1, value: 2 }, { name: 'n', label: '수 n', min: 1, max: MAX, step: 1, value: 100 }],
  check() {
    for (let b = 2; b <= 10; b++) for (let n = 1; n <= MAX; n++) { const r = L(b, n); claim(b ** r <= n && n < b ** (r + 1), `b^r ≤ n < b^(r+1) (${b}, ${n})`); claim(down(b, n).length - 1 === r && n.toString(b).length === r + 1, '나눈 횟수와 b 진법의 자릿수'); }
    claim(L(2, 100) === 6 && L(3, 100) === 4 && down(2, 100).join() === '100,50,25,12,6,3,1' && down(3, 100).join() === '100,33,11,3,1', '본문의 n = 100');
  },
  draw({ b, n }) {
    const v = view({ x: [0, END], y: [0, 7], left: 32, top: 30, width: 316, ky: 30 }); const r = L(b, n); const lo = b ** r; const hi = lo * b; const top = v.Y(7) - 8; const base = v.Y(0) + 14; const wall = v.X(END);
    let s = rect(v.X(lo), top, Math.min(v.X(hi), wall) - v.X(lo), base - top, 'f1 none') + line([v.X(lo), top], [v.X(lo), base], 's1') + (hi <= END ? line([v.X(hi), top], [v.X(hi), base], 's1 dash') : '');
    s += line([v.X(0), base], [wall, base], 'sm') + line([v.X(0), base], [v.X(0), top], 'sm'); let t = math([wall - 4, base + 33], 'n') + math([v.X(0) + 1, top - 5], `L_{${b}}(n)`, { 'text-anchor': 'start' });
    for (let i = 20; i <= 120; i += 20) { s += line([v.X(i), base], [v.X(i), base + 4], 'sm'); t += text([v.X(i), base + 18], i); }
    for (let i = 0; i <= 7; i++) { s += line([v.X(0) - 4, v.Y(i)], [v.X(0), v.Y(i)], 'sm'); t += text([v.X(0) - 12, v.Y(i) + 4], i); }
    for (let k = 0; b ** k <= END; k++) { const a = b ** k; const z = a * b - 1; const c = k === r ? 's1 thick' : 's0'; const p = k === r ? 'p1' : 'p0'; if (z > a) s += line(v.P([a, k]), [Math.min(v.X(z), wall), v.Y(k)], c); s += dot(v.P([a, k]), p, 3) + (z <= END && z > a ? dot(v.P([z, k]), p, 3) : ''); }
    s += line([v.X(n), base], v.P([n, r]), 's2 thick') + dot(v.P([n, r]), 'p2', 5.5);
    return s + t + text([180, 306], `${b}${sup(r)} = ${lo} ≤ ${n} &lt; ${hi} = ${b}${sup(r + 1)}이므로 L<tspan class="sub" dy="3.5">${b}</tspan><tspan dy="-3.5">(${n}) = ${r}</tspan>`)
      + text([180, 329], r ? down(b, n).join(' → ') : `${n} &lt; ${b}이므로 한 번도 나누지 않는다`) + text([180, 351], r ? `${b}${[3, 6, 10].includes(b) ? '으로' : '로'} 나누어 바닥을 취하면 ${r}번 만에 ${b}보다 작아진다` : '');
  },
};
