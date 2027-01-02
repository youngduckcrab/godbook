// 한 자리 곱셈의 횟수 K(n) 과 자리마다 곱할 때의 n². 막대로 정한 n 까지를 그린다.
import { view, line, path, circle, math, text, claim } from '../lib/fig.mjs';
const K = [0, 1]; for (let n = 2; n <= 1000; n++) K[n] = 2 * K[Math.ceil(n / 2)] + K[Math.floor(n / 2)];
const L = (n) => { let r = 0; while (2 ** (r + 1) <= n) r++; return r; };
const sup = (s) => `<tspan dy="-5" style="font-size:11px">${s}</tspan><tspan dy="5">&#8203;</tspan>`;
/** 방법을 그대로 돌려 한 자리 곱셈을 센다(check 에서 쓴다). */
function run(n, x, y, c) { if (n === 1) { claim(x < 10n && y < 10n && x >= 0n && y >= 0n, '한 자리'); c.k++; return x * y; } const m = Math.ceil(n / 2); const B = 10n ** BigInt(m); const [a, b, u, v] = [x / B, x % B, y / B, y % B]; const abs = (z) => (z < 0n ? -z : z); const p1 = run(n - m, a, u, c); const p2 = run(m, b, v, c); const p3 = run(m, abs(a - b), abs(u - v), c); return B * B * p1 + B * (p1 + p2 - ((a - b) * (u - v) >= 0n ? p3 : -p3)) + p2; }
const nice = (M) => { const e = 10 ** Math.floor(Math.log10(M / 3)); return [1, 2, 5, 10].map((f) => f * e).find((s) => M / s <= 5); };
export default {
  height: 352,
  controls: [{ name: 'n', label: '자릿수 n', min: 1, max: 128, step: 1, value: 16 }],
  check() {
    let z = 7n; for (let n = 1; n <= 40; n++) { const M = 10n ** BigInt(n); z = (z * 6364136223846793005n + 1442695040888963407n) % 10n ** 45n; const x = z % M; const y = (z * z + 3n) % M; const c = { k: 0 }; claim(run(n, x, y, c) === x * y && c.k === K[n], '(1)과 (2): 실제로 센 횟수'); }
    const c = { k: 0 }; claim(run(4, 1234n, 5678n, c) === 7006652n && c.k === 9, '1234 × 5678'); claim([3, 4, 5, 6, 7, 8, 16, 1000].map((n) => K[n]).join() === '7,9,17,21,25,27,81,58779', '횟수의 표');
    for (let n = 1; n <= 1000; n++) claim(K[n] >= K[n - 1] && 3 ** L(n) <= K[n] && K[n] <= 3 ** (L(n) + 1) && K[n] <= 3 * 0.75 ** L(n) * n * n + 1e-6 && (n === 1 ? K[n] === 1 : K[n] < n * n), '(2)와 (3)');
  },
  draw({ n }) {
    const N = Math.max(n, 4); const M = N * N; const v = view({ x: [0, N], y: [0, M], left: 48, top: 24, width: 206, ky: 220 / M }); let g = ''; let t = '';
    const dy = nice(M); for (let y = 0; y <= M; y += dy) { g += line([v.X(0), v.Y(y)], [v.X(N), v.Y(y)], 'sm hair'); t += text([42, v.Y(y) + 4], y, { 'text-anchor': 'end' }); }
    const dx = Math.max(1, nice(N)); for (let x = 0; x <= N; x += dx) { g += line([v.X(x), v.Y(0)], [v.X(x), v.Y(0) + 4], 'sm'); t += text([v.X(x), v.Y(0) + 18], x); }
    const I = Array.from({ length: n }, (_, i) => i + 1); const sq = I.map((x) => v.P([x, x * x])); const ka = I.map((x) => v.P([x, K[x]]));
    g += path(sq, 's1 dash') + path(ka, 's2'); if (n <= 40) g += sq.map((p) => circle(p, 2.4, 'p1 none')).join('') + ka.map((p) => circle(p, 2.4, 'p2 none')).join('');
    const [A, B] = [sq.at(-1), ka.at(-1)]; if (n > 1) g += line(A, B, 'sm'); g += circle(A, 4.5, 'p1 dot') + circle(B, 4.5, 'p2 dot');
    const two = `n${'²'} = ${n * n}`; if (n === 1) t += text([A[0] + 10, A[1] - 8], `n² = K(1) = 1`, { 'text-anchor': 'start' }); else t += text([A[0] + 8, A[1] + 4], two, { 'text-anchor': 'start' }) + text([B[0] + 8, Math.max(B[1], A[1] + 18) + 4], `K(${n}) = ${K[n]}`, { 'text-anchor': 'start' });
    t += math([v.X(N) + 20, v.Y(0) + 18], 'n'); const r = L(n); const h = [Math.ceil(n / 2), Math.floor(n / 2)];
    return g + t + text([180, 290], n === 1 ? 'K(1) = 1' : `K(${n}) = 2K(${h[0]}) + K(${h[1]}) = ${2 * K[h[0]]} + ${K[h[1]]} = ${K[n]}`) + text([180, 315], 2 ** r === n ? `n = 2${sup(r)}이므로 K(n) = 3${sup(r)}이다` : `L(n) = ${r}: 3${sup(r)} = ${3 ** r} ≤ K(n) ≤ 3${sup(r + 1)} = ${3 ** (r + 1)}`)
      + text([180, 340], n === 1 ? '한 자리에서는 두 방법이 같다' : `n²에 대한 비는 ${K[n]}/${n * n} ≈ ${(K[n] / (n * n)).toFixed(3)}`);
  },
};
