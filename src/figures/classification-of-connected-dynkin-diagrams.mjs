// 꼭짓점이 ℓ개인 표의 도형 전부. 변은 [i, j, 겹수] 이고 겹수가 2 이상이면 화살표는 i 에서 j 로(긴 쪽에서 짧은 쪽으로) 간다.
import { line, path, circle, text, claim, near } from '../lib/fig.mjs';
const chain = (a, b) => Array.from({ length: Math.max(0, b - a) }, (_, i) => [a + i, a + i + 1, 1]);
const TYPES = {
  A: [(l) => l >= 1, (l) => chain(1, l)],
  B: [(l) => l >= 2, (l) => [...chain(1, l - 1), [l - 1, l, 2]]],
  C: [(l) => l >= 3, (l) => [...chain(1, l - 1), [l, l - 1, 2]]],
  D: [(l) => l >= 4, (l) => [...chain(1, l - 1), [l - 2, l, 1]]],
  E: [(l) => l >= 6 && l <= 8, (l) => [[1, 3, 1], [2, 4, 1], ...chain(3, l)]],
  F: [(l) => l === 4, () => [[1, 2, 1], [2, 3, 2], [3, 4, 1]]],
  G: [(l) => l === 2, () => [[1, 2, 3]]],
};
const list = (l) => Object.entries(TYPES).filter(([, [ok]]) => ok(l)).map(([name, [, es]]) => ({ name, es: es(l) }));
/** 짧은 단순근: 겹친 변을 끊었을 때 화살표가 가리키는 쪽 */
function short(l, es) { const m = es.find((e) => e[2] > 1); if (!m) return new Set(); const s = new Set([m[1]]); for (let k = 0; k < l; k++) for (const [i, j, w] of es) if (w === 1 && (s.has(i) || s.has(j))) { s.add(i); s.add(j); } return s; }
const sub = (x) => String(x).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[c]);
function det(A) { const M = A.map((r) => [...r]); let d = 1; for (let i = 0; i < M.length; i++) { d *= M[i][i]; for (let j = i + 1; j < M.length; j++) { const f = M[j][i] / M[i][i]; for (let k = i; k < M.length; k++) M[j][k] -= f * M[i][k]; } } return d; }
export default {
  height: 342,
  controls: [{ name: 'l', label: '꼭짓점의 개수 ℓ', min: 1, max: 9, step: 1, value: 4 }],
  check() {
    claim([1, 2, 3, 4, 5, 6, 9].map((l) => list(l).length).join() === '1,3,3,5,4,5,4', '꼭짓점의 개수마다 도형의 개수');
    for (let l = 1; l <= 9; l++) for (const { name, es } of list(l)) {
      // 카르탕 행렬: 화살표가 i → j 이고 겹수가 m 이면 (긴 쪽 i, 짧은 쪽 j) c_ij = −1, c_ji = −m 이다. 앞머리 소행렬식이 모두 양수이면 길이로 맞춘 대칭행렬이 양의 정부호이다
      const C = Array.from({ length: l }, (_, i) => Array.from({ length: l }, (_, j) => (i === j ? 2 : 0))); for (const [i, j, m] of es) { C[i - 1][j - 1] = -1; C[j - 1][i - 1] = -m; }
      for (let k = 1; k <= l; k++) claim(det(C.slice(0, k).map((r) => r.slice(0, k))) > 1e-9, `${name}${l} 의 양의 정부호`);
      claim(near(det(C), { A: l + 1, B: 2, C: 2, D: 4, E: 9 - l, F: 1, G: 1 }[name], 1e-9) && es.length === l - 1, `${name}${l} 의 행렬식`);
      if (name === 'C' && l === 3) claim(String(C) === '2,-1,0,-1,2,-2,0,-1,2', '예시: C₃ 의 카르탕 행렬');
      const s = short(l, es); const long = Array.from({ length: l }, (_, i) => i + 1).filter((i) => !s.has(i)).join(); claim(long === { B: chain(1, l).map((e) => e[0]).join(), C: String(l), F: '1,2', G: '1' }[name] || (s.size === 0 && 'ADE'.includes(name)), `${name}${l} 의 긴 단순근`);
    }
  },
  draw({ l }) {
    const ts = list(l); const X = (i) => 62 + Math.min(56, 264 / Math.max(1, l - 1)) * i;
    let s = text([180, 20], `꼭짓점이 ${l}개인 도형은 ${ts.length}가지이다`);
    ts.forEach(({ name, es }, r) => {
      const y = 62 + r * 60; const dy = name === 'D' ? 15 : 0;
      const pos = (i) => name === 'D' && i >= l - 1 ? [X(l - 2), y + (i === l ? dy : -dy)] : name === 'E' ? (i === 2 ? [X(2), y + 27] : [X(i === 1 ? 0 : i - 2), y]) : [X(i - 1), y];
      s += text([26, y + 5], `${name}${sub(l)}`, { style: 'font-size:15px' });
      for (const [i, j, m] of es) {
        const a = pos(i); const b = pos(j);
        for (const o of { 1: [0], 2: [-2.5, 2.5], 3: [-4, 0, 4] }[m]) s += line([a[0], a[1] + o], [b[0], b[1] + o], 's0');
        if (m > 1) { const c = (a[0] + b[0]) / 2; const g = Math.sign(b[0] - a[0]); s += path([[c - 4 * g, y - 8], [c + 4 * g, y], [c - 4 * g, y + 8]], 's0 thick'); }
      }
      const sh = short(l, es);
      for (let i = 1; i <= l; i++) { const p = pos(i); s += circle(p, 5, sh.has(i) ? 'hole s1 thick' : 'p1 s1') + text(name === 'E' && i === 2 ? [p[0] + 13, p[1] + 5] : name === 'D' && i >= l - 1 ? [p[0] + 13, p[1] + 5] : [p[0], p[1] - 11], i); }
    });
    return s;
  },
};
