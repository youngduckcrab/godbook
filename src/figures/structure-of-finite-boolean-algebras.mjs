// 30 의 약수의 불 대수, 원자의 집합 {2, 3, 5} 의 멱집합, {0,1}^3 을 하세 그림 하나에 겹쳐 적는다.
import { line, rect, text, claim } from '../lib/fig.mjs';
const B = [1, 2, 3, 5, 6, 10, 15, 30]; const PR = [2, 3, 5]; const le = (a, b) => b % a === 0;
const atoms = B.filter((p) => p !== 1 && B.every((c) => !le(c, p) || c === 1 || c === p)); // 0 이 아니고 아래에 0 과 자신만 있는 것
const phi = (b) => atoms.filter((p) => le(p, b));
const covers = B.flatMap((a) => B.filter((b) => a !== b && le(a, b) && !B.some((c) => c !== a && c !== b && le(a, c) && le(c, b))).map((b) => [a, b]));
const set = (T) => (T.length ? `{${T.join(', ')}}` : '∅'); const bits = (b) => PR.map((p) => +phi(b).includes(p)).join('');
const at = { 30: [0, 0], 6: [-1, 1], 10: [0, 1], 15: [1, 1], 2: [-1, 2], 3: [0, 2], 5: [1, 2], 1: [0, 3] };
const W = 74; const H = 52; const P = (b) => [200 + 106 * at[b][0], 36 + 84 * at[b][1]];
const gcd = (a, b) => (b ? gcd(b, a % b) : a); const lcm = (a, b) => (a * b) / gcd(a, b);
export default {
  height: 382,
  controls: [{ name: 'i', label: 'b 고르기', min: 1, max: 8, step: 1, value: 5 }],
  check() {
    claim(atoms.join() === '2,3,5', '원자'); claim(B.length === 2 ** atoms.length, '(3)');
    claim(B.map((b) => phi(b).join('')).join(' ') === ' 2 3 5 23 25 35 235', '예시의 표');
    const eq = (S, T) => set([...S].sort()) === set([...T].sort());
    for (const a of B) { claim(eq(phi(30 / a), atoms.filter((p) => !phi(a).includes(p))), '여원'); for (const b of B) claim(eq(phi(lcm(a, b)), atoms.filter((p) => phi(a).includes(p) || phi(b).includes(p))) && eq(phi(gcd(a, b)), phi(a).filter((p) => phi(b).includes(p))), '상한과 하한'); }
    for (const b of B) { let c = 0; for (let m = 0; m < 8; m++) { const T = atoms.filter((_, i) => (m >> i) & 1); if (T.reduce(lcm, 1) === b) { c++; claim(eq(T, phi(b)), '(2) 상한으로 쓰는 집합'); } } claim(c === 1, '(2) 하나뿐'); }
    claim(covers.length === 12 && covers.every(([a, b]) => [...bits(a)].filter((x, i) => x !== bits(b)[i]).length === 1 && P(b)[1] < P(a)[1]), '선은 한 자리만 다른 쌍이고 위로 간다'); claim(bits(6) === '110' && bits(10) === '101', '자리의 차례 2, 3, 5');
  },
  draw({ i }) {
    const b = B[i - 1]; const F = phi(b); const inside = ([x, y]) => x !== 1 && le(y, b);
    let s = covers.map((c) => { const [p, q] = c.map(P); return line([p[0], p[1] - H / 2], [q[0], q[1] + H / 2], inside(c) ? 's2 thick' : 'sm'); }).join('');
    for (const x of B) {
      const [cx, cy] = P(x); const box = (g, c) => rect(cx - W / 2 - g, cy - H / 2 - g, W + 2 * g, H + 2 * g, c);
      s += box(0, 'hole none') + box(0, F.includes(x) ? 'f2 s2 thick' : 's0 thin') + (x === b ? box(4, 's1 thick') : '');
      s += text([cx, cy - 11], x, { 'font-weight': 700 }) + text([cx, cy + 5], set(phi(x))) + text([cx, cy + 20], bits(x));
    }
    s += text([26, P(2)[1] - 14], '원자') + text([P(b)[0] + (at[b][0] < 0 ? -1 : 1) * (W / 2 + 11), P(b)[1] + 4.5], 'b');
    return s + text([180, 346], `b = ${b} 아래의 원자: ${F.join(', ') || '없음'} · φ(${b}) = ${set(F)}`) + text([180, 369], F.length > 1 ? `${b} = ${F.join(' ∨ ')}` : F.length ? `${b} = ⋁{${b}}: 원자는 자기 자신 하나의 상한이다` : '1 = ⋁∅: 이 불 대수의 가장 작은 원소이다');
  },
};
