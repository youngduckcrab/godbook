// 상자 Λ₁₅ 안의 변마다 난수를 하나 정해 두고, 그 수가 p 보다 작으면 열린 변으로 본다.
import { raw, path, dot, text, claim, near } from '../lib/fig.mjs';
const N = 15; const W = 2 * N + 1;
function random(seed) { let a = seed * 0x9e3779b9; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const edges = (w) => { const es = []; for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) { if (x + 1 < w) es.push([y * w + x, y * w + x + 1]); if (y + 1 < w) es.push([y * w + x, y * w + x + w]); } return es; };
function clusters(w, es) { const f = Array.from({ length: w * w }, (_, i) => i); const root = (i) => { while (f[i] !== i) i = f[i] = f[f[i]]; return i; }; for (const [a, b] of es) f[root(a)] = root(b); const c = f.map((_, i) => root(i)); const size = Array(w * w).fill(0); for (const r of c) size[r]++; return { c, size }; }
const rim = (w, i) => i % w === 0 || i % w === w - 1 || i < w || i >= w * (w - 1);
const sample = (p, seed) => { const r = random(seed); return edges(W).filter(() => r() < p); };
export default {
  height: 400,
  controls: [{ name: 'p', label: '열릴 확률 p', min: 0, max: 1, step: 0.01, value: 0.5 }, { name: 'k', label: '난수 바꾸기', min: 1, max: 20, step: 1, value: 1 }],
  check() {
    // Λ₁ 의 배열 2¹² 개를 모두 세어 P_p(0 ↔ S₁) = 1 − (1 − p)⁴ 를 확인한다
    const E = edges(3); claim(E.length === 12, 'Λ₁ 의 변'); const cnt = Array(13).fill(0); for (let w = 0; w < 4096; w++) { const on = E.filter((_, i) => (w >> i) & 1); const { c } = clusters(3, on); if (c.some((r, i) => i !== 4 && r === c[4])) cnt[on.length]++; }
    for (const p of [0, 0.3, 0.5, 0.8, 1]) claim(near(cnt.reduce((s, c, k) => s + c * p ** k * (1 - p) ** (12 - k), 0), 1 - (1 - p) ** 4), '원점을 떠나는 확률'); claim(near(1 - 0.5 ** 4, 15 / 16), 'p = 1/2 에서 15/16');
    const mid = (W * W - 1) / 2; for (let k = 1; k <= 20; k++) { let last = new Set(); for (const p of [0, 0.25, 0.4, 0.5, 0.6, 0.75, 1]) { const { c } = clusters(W, sample(p, k)); const C = new Set(c.flatMap((r, i) => (r === c[mid] ? [i] : []))); claim([...last].every((i) => C.has(i)), 'p 를 올리면 이어진 점이 줄지 않는다'); last = C; } claim(last.size === W * W, 'p = 1 이면 모두 이어진다'); }
  },
  draw({ p, k }) {
    const es = sample(p, k); const { c, size } = clusters(W, es); const mid = (W * W - 1) / 2; const o = c[mid]; const big = size.reduce((m, s, i) => (s > size[m] ? i : m), o); // 크기가 같으면 원점 쪽
    const S = 10.4; const x0 = 180 - S * N; const P = (i) => [x0 + S * (i % W), 10 + S * Math.floor(i / W)]; const f = (x) => +x.toFixed(1); const d = ['', '', ''];
    for (const [a, b] of es) { const [x, y] = P(a); d[c[a] === o ? 1 : c[a] === big ? 2 : 0] += `M${f(x)} ${f(y)}${b === a + 1 ? 'h' : 'v'}${S}`; }
    const end = 10 + S * (W - 1); const out = c.some((r, i) => r === o && rim(W, i)); const q = P(mid);
    return path([[x0, 10], [x0 + S * (W - 1), 10], [x0 + S * (W - 1), end], [x0, end]], 'sm hair', true) + raw(d[0] || 'M0 0', 'sm') + raw(d[2] || 'M0 0', 's2') + raw(d[1] || 'M0 0', 's1 thick') + dot(q, 'p0', 5)
      + text([180, 344], `원점과 상자 안에서 이어진 점(굵은 파란 선): ${size[o]}개`) + text([180, 366], big === o ? '가장 많은 점이 이어진 무리이기도 하다' : `가장 많은 점이 이어진 무리(주황): ${size[big]}개`) + text([180, 388], `0 ↔ S₁₅가 ${out ? '일어난다' : '일어나지 않는다'}`);
  },
};
