// d = 1 일 때 깊이 i 의 비용 a^i·(n/b^i) = n q^i 을 막대로 그린다. 합이 G(n) 이다.
import { line, rect, math, text, claim } from '../lib/fig.mjs';
const Lb = (b, n) => { let r = 0; while (b ** (r + 1) <= n) r++; return r; }; const gcd = (x, y) => (y ? gcd(y, x % y) : x);
const costs = (a, b, n) => Array.from({ length: Lb(b, n) + 1 }, (_, i) => (a ** i * n) / b ** i);
const whole = (x) => Math.abs(x - Math.round(x)) < 1e-9; const num = (x) => (whole(x) ? String(Math.round(x)) : x.toFixed(x < 10 ? 2 : 1));
export default {
  height: 318,
  controls: [{ name: 'a', label: '문제의 수 a', min: 1, max: 5, step: 1, value: 3 }, { name: 'b', label: '나누는 수 b', min: 2, max: 4, step: 1, value: 2 }, { name: 'n', label: '크기 n', min: 1, max: 64, step: 1, value: 16 }],
  check() {
    claim(costs(2, 2, 16).join() === '16,16,16,16,16' && costs(3, 2, 16).join() === '16,24,36,54,81', '예시의 표');
    for (let a = 1; a <= 5; a++) for (let b = 2; b <= 4; b++) {
      const T = [0]; for (let n = 1; n <= 64; n++) T[n] = n < b ? 1 : a * T[Math.floor(n / b)] + n; // 바닥만 쓰는 점화식. 처음 값은 1
      const q = a / b; const P = Math.max(...T.slice(1, b + 1)); const C2 = Math.max(P, 2); const C1 = 1 / (2 * (1 + q));
      for (let n = 1; n <= 64; n++) { const c = costs(a, b, n); const G = c.reduce((x, y) => x + y, 0); claim(T[n] <= C2 * G + 1e-6, '(1)'); if (n >= b) claim(T[n] >= C1 * G - 1e-6, '(2)'); if (b ** Lb(b, n) === n) claim(Math.abs(T[n] - G) < 1e-6, '거듭제곱에서는 합이 T(n)'); claim(c.every((x, i) => !i || Math.sign(Math.round((x - c[i - 1]) * 1e6)) === Math.sign(a - b)), '커지는지 작아지는지'); }
    }
  },
  draw({ a, b, n }) {
    const c = costs(a, b, n); const r = c.length - 1; const top = Math.max(...c); const x0 = 140; const full = 156; const H = 27; const y0 = 30; let g = ''; let t = '';
    t += text([17, 18], '깊이') + text([65, 18], '문제의 수') + text([116, 18], '크기') + text([x0 + 2, 18], '깊이마다의 비용', { 'text-anchor': 'start' });
    c.forEach((x, i) => {
      const y = y0 + H * i; const w = (full * x) / top; const k = a ** i; const best = x > top - 1e-9 && a !== b && r > 0;
      g += rect(x0, y + 3, w, H - 7, best ? 's2 f2' : 's1 f1'); if (w / k >= 3) for (let m = 1; m < k; m++) g += line([x0 + (w * m) / k, y + 3], [x0 + (w * m) / k, y + H - 4], best ? 's2 hair' : 's1 hair'); // 문제 하나의 몫
      t += text([17, y + 17.5], i) + text([65, y + 17.5], k) + text([116, y + 17.5], num(n / b ** i)) + text([x0 + w + 6, y + 17.5], num(x), { 'text-anchor': 'start' });
    });
    g += line([x0, y0 - 2], [x0, y0 + H * (r + 1)], 's0 thin'); const G = c.reduce((x, y) => x + y, 0); const k = gcd(a, b); const q = b / k === 1 ? `${a / k}` : `${a / k}/${b / k}`;
    return g + t + math([180, 246], `q = a/b = ${q}`) + text([180, 270], r === 0 ? 'n &lt; b이면 깊이는 0뿐이다' : a > b ? `깊이마다 ${q}배로 커진다: 깊이 ${r}의 비용이 가장 크다` : a < b ? `깊이마다 ${q}배로 작아진다: 깊이 0의 비용이 가장 크다` : '모든 깊이의 비용이 같다')
      + text([180, 296], `합 G(${n}) ${c.every(whole) ? '=' : '≈'} ${num(G)}`);
  },
};
