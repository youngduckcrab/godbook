// n 의 양의 약수에 "나눈다"로 순서를 준 부분순서집합의 하세 도형. 높이는 소인수의 개수(겹쳐 센 것)이다.
import { line, circle, text, claim } from '../lib/fig.mjs';
const divisors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
/** 사이에 다른 약수가 없는 쌍 (정의 그대로) */
const covers = (D) => D.flatMap((x) => D.filter((y) => y !== x && y % x === 0 && !D.some((z) => z !== x && z !== y && z % x === 0 && y % z === 0)).map((y) => [x, y]));
function place(n) {
  const ps = divisors(n).filter((p) => divisors(p).length === 2); const dir = { 0: [], 1: [0], 2: [-1, 1], 3: [-1, 0.25, 1] }[ps.length];
  const at = new Map(divisors(n).map((d) => { let [x, y] = [0, 0]; ps.forEach((p, i) => { for (let m = d; m % p === 0; m /= p) { x += dir[i]; y++; } }); return [d, [x, y]]; }));
  const xs = [...at.values()].map((p) => p[0]); const [a, b] = [Math.min(...xs), Math.max(...xs)]; const h = at.get(n)[1]; const kx = Math.min(64, 290 / Math.max(1, b - a)); const ky = Math.min(66, 232 / Math.max(1, h));
  return new Map([...at].map(([d, [x, y]]) => [d, [180 + kx * (x - (a + b) / 2), 146 + ky * (h / 2 - y)]]));
}
export default {
  height: 326,
  controls: [{ name: 'n', label: '자연수 n', min: 1, max: 60, step: 1, value: 12 }],
  check() {
    claim(covers(divisors(12)).map(String).sort().join(' ') === '1,2 1,3 2,4 2,6 3,6 4,12 6,12', '예시: 12 의 약수의 일곱 쌍');
    for (let n = 1; n <= 60; n++) {
      const D = divisors(n); const C = covers(D); const P = place(n);
      claim(C.every(([x, y]) => divisors(y / x).length === 2 && P.get(y)[1] < P.get(x)[1] - 20), '덮는 쌍의 몫은 소수이고 위에 있다'); claim(D.every((x) => D.every((y) => x === y || Math.hypot(P.get(x)[0] - P.get(y)[0], P.get(x)[1] - P.get(y)[1]) > 26)), '점이 겹치지 않는다');
      const up = (x) => new Set([x, ...C.filter((c) => c[0] === x).flatMap((c) => [...up(c[1])])]); for (const x of D) { const U = up(x); claim(D.every((y) => U.has(y) === (y % x === 0)), '위로 올라가 닿는 것은 정확히 배수인 약수이다'); }
      for (const [x, y] of C) for (const z of D) if (z !== x && z !== y) { const [a, b, c] = [x, y, z].map((t) => P.get(t)); const t = (c[1] - a[1]) / (b[1] - a[1]); claim(t <= 0.01 || t >= 0.99, '선이 다른 점을 지나지 않는다'); }
    }
    claim(covers(divisors(30)).length === 12, '예시: 원소가 셋인 집합의 부분집합과 같은 모양');
  },
  draw({ n }) {
    const D = divisors(n); const C = covers(D); const P = place(n); const all = D.reduce((s, y) => s + D.filter((x) => x !== y && y % x === 0).length, 0);
    return C.map(([x, y]) => line(P.get(x), P.get(y), 's1 thick')).join('') + D.map((d) => { const p = P.get(d); return circle(p, 13, 'hole s1') + text([p[0], p[1] + 4.5], d); }).join('')
      + text([180, 296], `${n}의 약수 ${D.length}개`) + text([180, 317], `x ≺ y인 쌍 ${all}개 가운데 선으로 이은 쌍 ${C.length}개`);
  },
};
