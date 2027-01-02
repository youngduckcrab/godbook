// 카르노 맵에서 고른 주항의 직사각형을 두른다. 가장자리를 넘어 이어지는 직사각형은 넘는 쪽을 열어 둔다.
import { line, path, raw, math, text, n as r1, claim } from '../lib/fig.mjs';
const G = ['00', '01', '11', '10']; const BLOCKS = [[0], [1], [2], [3], [0, 1], [1, 2], [2, 3], [3, 0], [0, 1, 2, 3]];
const MAPS = [ // 값이 1 인 점
  { n: 3, on: '000 010 100 101 110' }, { n: 4, on: '0000 0010 1000 1010 0101 0111 1101 1111' }, { n: 3, on: '000 001 011' },
  { n: 4, on: '0000 0001 0011 0010 1000 1001 1011 1010 0101 0111 1110' }, { n: 3, on: '001 010 011 100 101 110' },
].map((m) => ({ n: m.n, on: m.on.split(' ') }));
const rowsOf = (n) => (n === 3 ? ['0', '1'] : G); const rowBlocks = (n) => (n === 3 ? [[0], [1], [0, 1]] : BLOCKS);
const rects = (n) => rowBlocks(n).flatMap((R) => BLOCKS.map((C) => ({ R, C, cells: R.flatMap((i) => C.map((j) => rowsOf(n)[i] + G[j])) })));
/** 칸들에 공통인 자리는 그 값, 아니면 ∗ */
const term = (cells) => [...cells[0]].map((c, i) => (cells.every((a) => a[i] === c) ? c : '∗')).join('');
/** 지도에서 찾은 주항: 1 만 든 직사각형 가운데 더 큰 것에 들어가지 않는 것. 칸이 많은 것부터 */
const primes = ({ n, on }) => { const A = rects(n).filter((q) => q.cells.every((a) => on.includes(a))); return A.filter((q) => !A.some((p) => p !== q && p.cells.length > q.cells.length && q.cells.every((a) => p.cells.includes(a)))).map((q) => ({ ...q, s: term(q.cells) })).sort((p, q) => q.cells.length - p.cells.length || (p.s.replace(/∗/g, ' ') < q.s.replace(/∗/g, ' ') ? -1 : 1)); };
const lit = (s) => [...s].map((c, i) => (c === '∗' ? '' : `x_${i + 1}${c === '1' ? '' : '′'}`)).filter(Boolean).join(' ∧ ') || '1';
/** 줄의 묶음을 이어진 조각으로: [첫 줄, 끝 줄, 앞이 열림, 뒤가 열림] */
const runs = (B) => (B[0] === 3 && B[1] === 0 ? [[3, 3, false, true], [0, 0, true, false]] : [[B[0], B.at(-1), false, false]]);
const terms = (n) => (n ? terms(n - 1).flatMap((s) => ['0', '1', '∗'].map((c) => s + c)) : ['']);
export default {
  height: 352,
  controls: [{ name: 'e', label: '함수 고르기', min: 1, max: MAPS.length, step: 1, value: 2 }, { name: 'j', label: '몇 번째 주항', min: 1, max: 6, step: 1, value: 1 }],
  check() {
    const Q = (s) => (s ? Q(s.slice(1)).flatMap((w) => (s[0] === '∗' ? ['0', '1'] : [s[0]]).map((c) => c + w)) : ['']); const key = (A) => [...A].sort().join();
    for (const n of [3, 4]) { const A = new Set(rects(n).map((q) => key(q.cells))); const B = new Set(terms(n).map((s) => key(Q(s)))); claim(A.size === 3 ** n && B.size === 3 ** n && [...A].every((x) => B.has(x)), '(3)'); claim(rects(n).every((q) => 2 ** (n - term(q.cells).replace(/∗/g, '').length) === q.cells.length), '칸의 수와 글자 수'); }
    for (const m of MAPS) { // 항으로 찾은 주항과 같다((4))
      const imp = (s) => Q(s).every((a) => m.on.includes(a)); const P = terms(m.n).filter((s) => imp(s) && [...s].every((c, i) => c === '∗' || !imp(`${s.slice(0, i)}∗${s.slice(i + 1)}`))); claim(key(P) === key(primes(m).map((p) => p.s)), '(4)'); claim(P.length <= 6, '막대의 범위');
    }
    const show = (i) => primes(MAPS[i]).map((p) => p.s).join(' '); claim(show(0) === '∗∗0 10∗' && show(1) === '∗0∗0 ∗1∗1' && key(show(2).split(' ')) === key(['00∗', '0∗1']), `예시와 반례 ${show(0)} / ${show(1)} / ${show(2)}`);
    for (let k = 0; k < 16; k++) { const a = k.toString(2).padStart(4, '0'); claim(MAPS[1].on.includes(a) === (a[1] === a[3]), 'x2 와 x4 가 같은지'); }
  },
  draw({ e, j }) {
    const m = MAPS[e - 1]; const { n } = m; const R = rowsOf(n); const L = primes(m); const p = L[j - 1]; const W = 50; const H = n === 3 ? 50 : 42; const x0 = 100; const y0 = n === 3 ? 92 : 58; const b = y0 + H * R.length; let g = ''; let t = '';
    for (let i = 0; i <= R.length; i++) g += line([x0, y0 + H * i], [x0 + 4 * W, y0 + H * i], 'sm'); for (let i = 0; i <= 4; i++) g += line([x0 + W * i, y0], [x0 + W * i, b], 'sm');
    if (p) for (const [r0, r1_, up, down] of runs(p.R)) for (const [c0, c1, left, right] of runs(p.C)) { // 열린 쪽은 표 밖으로 12 만큼 나간다
      const X0 = x0 + W * c0 + (left ? -12 : 5); const X1 = x0 + W * (c1 + 1) + (right ? 12 : -5); const Y0 = y0 + H * r0 + (up ? -12 : 5); const Y1 = y0 + H * (r1_ + 1) + (down ? 12 : -5);
      g += path([[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], 'f2 none', true);
      const sides = [[up, X0, Y0, X1, Y0], [right, X1, Y0, X1, Y1], [down, X1, Y1, X0, Y1], [left, X0, Y1, X0, Y0]]; g += raw(sides.filter((q) => !q[0]).map(([, a, c, d, f]) => `M${r1(a)} ${r1(c)}L${r1(d)} ${r1(f)}`).join(''), 's2 thick');
    }
    R.forEach((u, i) => { t += text([x0 - 24, y0 + H * (i + 0.5) + 4.5], u); G.forEach((v, k) => { const one = m.on.includes(u + v); t += text([x0 + W * (k + 0.5), y0 + H * (i + 0.5) + 5], +one, one ? { 'font-weight': 700, style: 'font-size:16px' } : { style: 'fill:var(--muted)' }); }); });
    G.forEach((v, k) => { t += text([x0 + W * (k + 0.5), y0 - 17], v); }); t += math([x0 + 2 * W, y0 - 38], n === 3 ? 'x_2x_3' : 'x_3x_4') + math([x0 - 62, (y0 + b) / 2 + 5], n === 3 ? 'x_1' : 'x_1x_2');
    const names = `주항 ${L.length}개: ${L.map((q) => q.s).join(', ')}`; t += text([180, 268], names);
    if (!p) return g + t + text([180, 294], `${j}번째 주항은 없다`);
    const k = Math.log2(p.cells.length); const wrap = [p.C[0] === 3 && p.C[1] === 0 ? '오른쪽 끝과 왼쪽 끝' : '', p.R[0] === 3 && p.R[1] === 0 ? '아래쪽 끝과 위쪽 끝' : ''].filter(Boolean);
    return g + t + math([180, 293], `${p.s}:   ${lit(p.s)}`) + text([180, 317], `칸 ${p.cells.length}개 = 2${'⁰¹²³⁴'[k]}, 글자 수 ${n} − ${k} = ${n - k}`) + text([180, 340], wrap.length ? `${wrap.join(', ')}이 이어진다` : '표의 가장자리를 넘지 않는다');
  },
};
