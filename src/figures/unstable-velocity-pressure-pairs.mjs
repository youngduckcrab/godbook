// 왼쪽: (3)의 바둑판 압력. 오른쪽: (4)의 압력, 꼭짓점의 값은 i + j 를 3 으로 나눈 나머지 r 의 g_r. 굵은 테두리는 안쪽 꼭짓점 하나의 모자 함수가 0 이 아닌 곳이다.
import { line, path, rect, dot, square, triangle, text, claim } from '../lib/fig.mjs';
const rank = (M) => { const A = M.map((r) => r.slice()); let k = 0; for (let c = 0; c < A[0].length && k < A.length; c++) { let p = k; for (let i = k; i < A.length; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i; if (Math.abs(A[p][c]) < 1e-9) continue; [A[k], A[p]] = [A[p], A[k]]; for (let i = k + 1; i < A.length; i++) { const f = A[i][c] / A[k][c]; if (f) for (let j = c; j < A[0].length; j++) A[i][j] -= f * A[k][j]; } k++; } return k; };
const tris = (N) => { const T = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) T.push([[i, j], [i + 1, j], [i + 1, j + 1]], [[i, j], [i + 1, j + 1], [i, j + 1]]); return T; };
// 삼각형 K(간격 1)에서 모자 함수의 기울기
const grads = (K) => { const [a, b, c] = K; const D = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); return [[(b[1] - c[1]) / D, (c[0] - b[0]) / D], [(c[1] - a[1]) / D, (a[0] - c[0]) / D], [(a[1] - b[1]) / D, (b[0] - a[0]) / D]]; };
const system = (N) => { const int = (p) => p[0] > 0 && p[1] > 0 && p[0] < N && p[1] < N; const V = (p) => 2 * ((p[1] - 1) * (N - 1) + p[0] - 1); const zero = (m) => Array.from({ length: 2 * (N - 1) ** 2 }, () => new Array(m).fill(0)); const A = zero(2 * N * N); const B = zero((N + 1) ** 2); const Q = zero(N * N);
  tris(N).forEach((K, t) => { const g = grads(K); K.forEach((p, a) => { if (!int(p)) return; for (let d = 0; d < 2; d++) { A[V(p) + d][t] += g[a][d] / 2; for (const q of K) B[V(p) + d][q[1] * (N + 1) + q[0]] += g[a][d] / 6; } }); });
  for (let i = 1; i < N; i++) for (let j = 1; j < N; j++) for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const c = (j - 1 + y) * N + i - 1 + x; Q[V([i, j])][c] += x ? -0.5 : 0.5; Q[V([i, j]) + 1][c] += y ? -0.5 : 0.5; } return { A, B, Q }; };
const sub = '₀₁₂';
export default {
  height: 318,
  controls: [{ name: 'N', label: '나눈 수 N', min: 2, max: 6, step: 1, value: 4 }, { name: 'm', label: '안쪽 꼭짓점 고르기', min: 1, max: 25, step: 1, value: 5 }],
  check() {
    // ⟨q, div v⟩ 의 행렬을 적분으로 만들어, 그려진 압력이 핵에 드는 것과 핵의 차원(상수를 뺀 것)을 확인한다
    const want = { 2: [5, 1, 6], 3: [9, 1, 7], 4: [13, 1, 7], 6: [21, 1, 7] };
    for (let N = 2; N <= 6; N++) { const { A, B, Q } = system(N); const zero = (M, q) => M.every((r) => Math.abs(r.reduce((s, x, i) => s + x * q[i], 0)) < 1e-12); const ck = Array.from({ length: N * N }, (_, c) => (((c % N) + Math.floor(c / N)) % 2 ? -1 : 1)); claim(zero(Q, ck), `바둑판 압력 (N = ${N})`); for (const g of [[1, 0, 0], [0, 1, 0], [2, -3, 0.7]]) claim(zero(B, Array.from({ length: (N + 1) ** 2 }, (_, c) => g[((c % (N + 1)) + Math.floor(c / (N + 1))) % 3])), `세 값을 되풀이하는 압력 (N = ${N})`);
      if (want[N]) { const dim = [A, Q, B].map((M) => M[0].length - 1 - rank(M)); claim(dim.every((d, i) => d === want[N][i]) && dim[0] === 4 * N - 3, `보이지 않는 압력의 차원 (N = ${N})`); } }
    for (const K of tris(6)) claim(new Set(K.map((p) => (p[0] + p[1]) % 3)).size === 3, '삼각형마다 나머지가 하나씩');
  },
  draw({ N, m }) {
    const W = 148; const h = W / N; const n = N - 1; const i = ((m - 1) % n) + 1; const j = (Math.floor((m - 1) / n) % n) + 1; const top = 34; const P = (x0) => ([x, y]) => [x0 + h * x, top + W - h * y]; const A = P(20); const B = P(194); let s = '';
    for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const q = A([a, b + 1]); const even = (a + b) % 2 === 0; s += rect(q[0], q[1], h, h, even ? 'f1 none' : 'f2 none') + text([q[0] + h / 2, q[1] + h / 2 + 5], even ? '+' : '−'); }
    for (const Q of [A, B]) for (let a = 0; a <= N; a++) s += line(Q([a, 0]), Q([a, N]), 'sm thin') + line(Q([0, a]), Q([N, a]), 'sm thin'); for (let a = -N + 1; a < N; a++) s += line(B([Math.max(0, a), Math.max(0, -a)]), B([Math.min(N, N + a), Math.min(N, N - a)]), 'sm thin');
    s += path([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => A([i + x, j + y])), 's0 thick', true) + path([[-1, -1], [0, -1], [1, 0], [1, 1], [0, 1], [-1, 0]].map(([x, y]) => B([i + x, j + y])), 'f0 s0 thick', true) + dot(A([i, j]), 'p0', 4.5);
    const mark = [(p) => dot(p, 'p1', 4.2), (p) => square(p, 'p2', 3.8), (p) => triangle(p, 'p3', 5)]; for (let a = 0; a <= N; a++) for (let b = 0; b <= N; b++) s += mark[(a + b) % 3](B([a, b]));
    const o = { 'text-anchor': 'start' }; const r = (i + j) % 3; const x = `g${sub[(r + 1) % 3]}`; const y = `g${sub[(r + 2) % 3]}`;
    return s + text([94, 20], '네모 칸: 바둑판 압력') + text([268, 20], '같은 일차 요소') + mark[0]([212, 199]) + text([219, 203], 'g₀', o) + mark[1]([254, 199]) + text([261, 203], 'g₁', o) + mark[2]([296, 199]) + text([303, 203], 'g₂', o) + text([94, 203], `꼭짓점 (${i}, ${j})`)
      + text([180, 232], '왼쪽: 왼쪽 두 칸의 합 = 오른쪽 두 칸의 합, 아래 둘 = 위 둘') + text([180, 256], `오른쪽: 가로 차의 합 2(${x} − ${y}) + (${y} − ${x}) + (${y} − ${x}) = 0`)
      + text([180, 284], '보이지 않는 압력의 차원') + text([180, 306], `(2)의 쌍 4N − 3 = ${4 * N - 3},  (3)의 쌍 1,  (4)의 쌍 2 이상`);
  },
};
