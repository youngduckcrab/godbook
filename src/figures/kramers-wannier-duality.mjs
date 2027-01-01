// 상자 G_{4,3}: 면마다 놓은 스핀 배열 σ 와 그 둘레 M(σ). 오른쪽은 β 를 β* 로 보내는 함수.
import { view, line, path, rect, dot, math, text, claim, near } from '../lib/fig.mjs';
const A = 4; const B = 3; const star = (b) => -0.5 * Math.log(Math.tanh(b)); const SD = 0.5 * Math.log(1 + Math.SQRT2);
function random(seed) { let a = seed * 0x9e3779b9; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** 면 (i, j) 의 스핀이 −1 이면 참. 0번 배열은 모두 + 이다. */
const spins = (k) => { const r = random(k); const m = Array.from({ length: A }, () => Array.from({ length: B }, () => r() < 0.4)); return (i, j) => k > 0 && i >= 1 && i <= A && j >= 1 && j <= B && m[i - 1][j - 1]; };
/** 변마다 [한 끝, 다른 끝, 양쪽 면] */
const edges = (a, b) => [...Array.from({ length: a * (b + 1) }, (_, t) => { const i = (t % a) + 1; const j = Math.floor(t / a); return [[i - 1, j], [i, j], [i, j], [i, j + 1]]; }), ...Array.from({ length: (a + 1) * b }, (_, t) => { const i = t % (a + 1); const j = Math.floor(t / (a + 1)) + 1; return [[i, j - 1], [i, j], [i, j], [i + 1, j]]; })];
const boundary = (neg, a, b) => edges(a, b).filter(([, , f, g]) => neg(...f) !== neg(...g));
const sup = (x) => `<tspan dy="-5" style="font-size:11px">${String(x).replace('-', '−')}</tspan><tspan dy="5">&#8203;</tspan>`;
const val = (x) => { if (x >= 0.001) return x.toPrecision(3).replace(/^1\.00$/, '1'); const [m, e] = x.toExponential(2).split('e'); return `${m} × 10${sup(+e)}`; };
export default {
  height: 276,
  controls: [{ name: 'b', label: '역온도 β', min: 0.1, max: 1.2, step: 0.01, value: 0.35 }, { name: 'k', label: '면의 스핀 배열', min: 0, max: 20, step: 1, value: 4 }],
  check() {
    for (let k = 0; k <= 20; k++) { const deg = {}; for (const [p, q] of boundary(spins(k), A, B)) for (const z of [p, q]) deg[z] = (deg[z] ?? 0) + 1; claim(Object.values(deg).every((d) => d % 2 === 0), '둘레는 짝수 변 집합이다'); }
    for (let b = 0.1; b <= 1.2; b += 0.05) claim(near(star(star(b)), b) && near(Math.sinh(2 * b) * Math.sinh(2 * star(b)), 1), '쌍대 역온도'); claim(near(star(SD), SD) && near(star(0.5 * Math.log(2)), 0.5 * Math.log(3)), '자기쌍대 역온도와 예시');
    // (2): 꼭짓점의 스핀 전부에 걸친 합과 면의 스핀 전부에 걸친 합을 견준다
    const Z = (sites, es, beta) => { let s = 0; for (let w = 0; w < 1 << sites; w++) { const S = (i) => (i < 0 || (w >> i) & 1 ? 1 : -1); s += Math.exp(beta * es.reduce((t, [x, y]) => t + S(x) * S(y), 0)); } return s; };
    for (const [a, b] of [[1, 1], [2, 1], [2, 2]]) for (const beta of [0.35, SD, 0.9]) { const es = edges(a, b); const V = ([i, j]) => i + (a + 1) * j; const F = ([i, j]) => (i < 1 || i > a || j < 1 || j > b ? -1 : i - 1 + a * (j - 1)); const nv = (a + 1) * (b + 1);
      claim(near(Z(nv, es.map((e) => [V(e[0]), V(e[1])]), beta) / (2 ** nv * Math.cosh(beta) ** es.length * Math.exp(-star(beta) * es.length) * Z(a * b, es.map((e) => [F(e[2]), F(e[3])]), star(beta))), 1), `상자의 쌍대성 (${a}, ${b})`); }
  },
  draw({ b, k }) {
    const neg = spins(k); const M = boundary(neg, A, B); const c = 42; const P = ([i, j]) => [18 + c * i, 190 - c * j]; let s = '';
    for (let i = 1; i <= A; i++) for (let j = 1; j <= B; j++) { const [x, y] = P([i - 1, j]); if (neg(i, j)) s += rect(x, y, c, c, 'f2 none'); s += text([x + c / 2, y + c / 2 + 6], neg(i, j) ? '−' : '+', { style: 'font-size:18px' }); }
    for (const e of edges(A, B)) s += line(P(e[0]), P(e[1]), 'sm hair'); for (const e of M) s += line(P(e[0]), P(e[1]), 's2 strand'); for (let i = 0; i <= A; i++) for (let j = 0; j <= B; j++) s += dot(P([i, j]), 'p0', 3.5);
    const top = 1.3; const v = view({ x: [0, top], y: [0, top], left: 222, top: 62, width: 128 }); const bs = star(b); const O = v.P([0, 0]);
    const f = Array.from({ length: 90 }, (_, i) => star(top) + ((top - star(top)) * i) / 89).map((x) => v.P([x, star(x)]));
    s += line(O, v.P([top, 0]), 'sm') + line(O, v.P([0, top]), 'sm') + line(O, v.P([top, top]), 'sm dash') + path(f, 's1') + path([v.P([b, 0]), v.P([b, bs]), v.P([0, bs])], 's1 thin dash') + dot(v.P([SD, SD]), 'hole s0', 4).replace(' dot', '') + dot(v.P([b, bs]), 'p1', 5)
      + math([v.X(top) - 2, O[1] + 16], 'β') + text([v.X(0), 52], 'β*') + math([v.X(SD) + 26, v.Y(SD) + 5], 'β_{sd}');
    return `<g transform="translate(0 -32)">` + s + text([102, 52], '상자 밖의 스핀은 모두 +') + text([102, 212], `굵은 변의 개수 |M| = ${M.length}`)
      + text([180, 242], `β = ${b.toFixed(2)},  β* = ${bs.toFixed(3)}`) + text([180, 266], `tanh β = exp(−2β*) = ${Math.tanh(b).toFixed(3)}`) + text([180, 292], `(tanh β)${sup('|M|')} = exp(−2β*|M|) = ${val(Math.tanh(b) ** M.length)}`) + '</g>';
  },
};
