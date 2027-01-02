// 이진 탐색의 상태 (l, h) 를 걸음마다 한 줄로 그린다. 배열은 예시의 열한 값에 다섯을 이은 것의 앞 n 개.
import { line, rect, text, math, claim } from '../lib/fig.mjs';
const X = [3, 8, 12, 15, 21, 26, 34, 40, 47, 55, 61, 66, 73, 79, 84, 92];
const L = (n) => { let r = 0; while (2 ** (r + 1) <= n) r++; return r; };
function search(n, v) { const rows = []; let l = 1; let h = n; while (l <= h) { const m = Math.floor((l + h) / 2); rows.push({ l, h, m }); if (X[m - 1] === v) return { rows, found: m }; if (X[m - 1] < v) l = m + 1; else h = m - 1; } rows.push({ l, h }); return { rows, found: 0 }; }
export default {
  height: 334,
  controls: [{ name: 'n', label: '배열의 길이 n', min: 0, max: 16, step: 1, value: 11 }, { name: 'v', label: '찾는 값 v', min: 0, max: 95, step: 1, value: 50 }],
  check() {
    for (let n = 0; n <= 16; n++) for (let v = 0; v <= 95; v++) { const { rows, found } = search(n, v); const seen = rows.filter((r) => r.m).length; claim(found === X.slice(0, n).indexOf(v) + 1, `답이 맞다 (${n}, ${v})`); claim(n ? seen <= L(n) + 1 : seen === 0, '본 자리의 수'); if (n && X[n - 1] < v) claim(seen === L(n) + 1, '모든 값이 v 보다 작으면 꼭 L(n) + 1 개'); for (const { l, h } of rows) claim(X.slice(0, n).every((x, i) => x !== v || (l <= i + 1 && i + 1 <= h)), '불변식'); }
    const show = (v) => search(11, v).rows.map((r) => `${r.l},${r.h},${r.m ?? ''}`).join(' '); claim(show(61) === '1,11,6 7,11,9 10,11,10 11,11,11' && show(50) === '1,11,6 7,11,9 10,11,10 10,9,', '예시의 표');
  },
  draw({ n, v }) {
    const { rows, found } = search(n, v); const W = 18; const x0 = 64; const cx = (i) => x0 + W * (i - 0.5); const H = 22; let s = ''; let t = math([30, 20], '(l, h)');
    for (let i = 1; i <= n; i++) t += text([cx(i), 20], i, { style: 'font-size:12px;fill:var(--muted)' });
    rows.forEach(({ l, h, m }, k) => {
      const y = 32 + 39 * k; t += text([30, y + 15.5], `(${l}, ${h})`);
      for (let i = 1; i <= n; i++) if (i < l || i > h) s += rect(x0 + W * (i - 1), y, W, H, 'sm hair');
      for (let i = l; i <= h; i++) { s += rect(x0 + W * (i - 1), y, W, H, 's1 f1 thin'); t += text([cx(i), y + 15.5], X[i - 1]); }
      if (m) { const hit = found && k === rows.length - 1; s += rect(x0 + W * (m - 1), y, W, H, hit ? 's3 f3 thick' : 's2 f2 thick'); t += text([cx(m), y + H + 12], hit ? '= v' : X[m - 1] < v ? '&lt; v' : '&gt; v'); } else { const x = x0 + W * h; s += line([x, y - 4], [x, y + H + 4], 's2 thick'); t += text([n > 12 && h > 9 ? x - 6 : x + 6, y + H + 15], '빈 구간', { 'text-anchor': n > 12 && h > 9 ? 'end' : 'start' }); }
    });
    const seen = rows.filter((r) => r.m).length; const all = n > 0 && X[n - 1] < v;
    return s + t + text([180, 300], `v = ${v}: ${found ? `${found}번 자리에서 찾음` : '없음'}, 본 자리는 ${seen}개`)
      + text([180, 323], n ? (all ? `모든 값이 v보다 작으므로 꼭 L(${n}) + 1 = ${L(n) + 1}개이다` : `L(${n}) + 1 = ${L(n) + 1}개를 넘지 않는다`) : 'n = 0이면 아무 자리도 보지 않는다');
  },
};
