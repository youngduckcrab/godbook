# 표기와 약속: 알고리즘 입문 (`algorithms-intro`)

## 강의 전체에서 지킨 것

- 7단원 55항목. 받아들이는 사실과 선택 공리를 쓰지 않는다. 여럿에서 고를 때는 번호가 가장 작은 것을 고른다.
- 기계, 메모리, 초를 말하지 않는다. 알고리즘은 (X, F, N, c)이고, **무엇을 세는지를 진술마다 정한다**. 상수까지 적은 부등식을 먼저, O 는 그다음에 적는다. 정당성과 비용은 다른 번호로 적는다. 그래프 알고리즘의 비용은 따로 적지 않으면 읽은 칸의 개수이다.
- 로그는 정수 로그 L_b(n)이다. 실수 로그와 실수 지수는 `integer-logarithm-and-real-logarithm`, `master-theorem-with-real-exponent` 둘에만 있다.
- 유향그래프·화살표·고리·걸음·도달·D_G 는 계산 복잡도 입문 `codes-of-graphs-and-reachability` 의 (1)과 그 정의만 빌린다. 그 강의는 강의 requires 에 없다. 관계의 폐포와 불 대수 강의와는 서로 인용하지 않는다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 점근 표기 | $O(g)$, $\Omega(g)$, $\Theta(g)$ | `asymptotic-notation`. 함수의 **집합**이고 ∈ 로 쓴다(= 를 쓰지 않는다). 결국 음이 아닌 함수에만 |
| 정수 로그 | $L_b(n)$, $L(n) = L_2(n)$, $c_b(n)$ | `integer-logarithm`. b^r ≤ n < b^{r+1} 인 r, n ≤ b^c 인 가장 작은 c. L(1) = 0 |
| 나눈 몫의 올림 | $\lceil n/b \rceil$ | 이런 분수에만 쓴다 |
| 실수 로그 | $\log_b x$ | ln x/ln b |
| 알고리즘 | $(X, F, N, c)$ | `algorithm-and-step-count`. 상태, 멈춘 상태 F, 다음 상태 N, 걸음의 비용 c. 불변식은 P |
| 분할 정복 | $M_i(n)$, $G(n)$, $q = a/b^d$ | 2단원. M_i 는 i번 나눈 크기, G(n) = n^d Σ_{i ≤ L_b(n)} q^i |
| 카라추바 | $\kappa_n(x, y)$, $K(n)$, $W(n)$ | 곱, 한 자리 곱의 횟수, 일의 횟수 |
| 배열과 차례 | $x$, $S_n$, $\prec_x$, $\sigma_x$, $\rho$ | `sorting-problem`. x : {1, …, n} → A. i ≺_x j 는 값이 작거나, 값이 같고 번호가 작다. σ_x 는 안정 정렬의 치환, ρ 는 순위 배열 |
| 유한한 열 | $\langle\dots\rangle$, $\frown$, $\varepsilon$ | 길이 0 인 열 ε. 순회 항목에서는 ε 이 뿌리라서 ⟨⟩ 로 적는다 |
| 정렬의 수 | $\operatorname{inv}(x)$, $\operatorname{lm}(x)$, $I$, $M$, $Q$, $H$ | **역전의 수**, **앞쪽 최소**의 수, 삽입·병합·퀵·힙 정렬의 비교 수. 병합 정렬의 최댓값은 W(n), 퀵 정렬의 평균은 A_n |
| 비교 절차 | $\mathcal{D}$, $U$, $e(x)$, $d(e)$ | `comparison-procedure`. 마디의 집합, 끝, x 가 이르는 끝, 끝의 깊이 |
| 이진 나무 | $T$, $uP$, $T_u$, $\lambda_u$, $\operatorname{ht}(T)$, $F_h$ | `binary-tree`. T 는 0과 1의 열의 집합. ht(∅) = −1, ht(한 마디) = 0. F_h 는 꽉 찬 나무 |
| 순회, 개수 | $\operatorname{Pre}$, $\operatorname{In}$, $\operatorname{Post}$, $B_n$ | B_n 은 마디가 n 개인 이진 나무의 수 |
| 탐색 나무, 힙 | $\operatorname{BST}(x)$, $C(x)$, $\nu(u)$, $H_n$ | ν(u) 는 자리 번호(뿌리가 1), H_n = {u : ν(u) ≤ n}. 힙은 **작은 것이 위** |
| 인접 목록 | $\mathsf{A}(u)$, $D^{r}$ | D^r 는 **거꾸로 한** 유향그래프 |
| 거리 | $d(s, v)$, $V_k(s)$, $\omega$ | 화살표의 수. 도달하지 못하면 정하지 않는다. V_k 는 층 |
| 깊이 우선 탐색 | $\operatorname{pre}$, $\operatorname{post}$, $I(v)$ | I(v) 는 pre(v) 부터 post(v) 까지의 정수 |
| 강한 연결 성분 | $\approx$, $[v]$, $\mathcal{C}$, $\overline{D}$ | D̄ 는 **압축 유향그래프** |
| 무게 | $w(u, v)$, $w(\gamma)$, $\delta(s, v)$ | δ 는 최단 걸음의 무게. 잠정 거리의 상태는 (B, t, p), 확정된 꼭짓점은 S |
| 흐름 | $c$, $f$, $\operatorname{net}_f(v)$, $\operatorname{val}(f)$ | **순유출** net_f(v) = 나감 − 들어옴, val(f) = net_f(s) |
| 절단 | $S$, $\operatorname{cap}(S)$ | s 쪽 집합 **하나**로 적는다 |
| 남은 용량, 잔여 그래프 | $r_f$, $D_f$, $\eta$, $S_f$ | η 는 늘리는 경로에서 가장 작은 남은 용량, S_f 는 s 에서 D_f 로 도달하는 집합 |

## 용어

- **걸음**은 둘이다: 알고리즘의 걸음(N 을 한 번 적용)과 유향그래프의 걸음(꼭짓점의 열). **최단 걸음**은 무게가, **가장 짧은 걸음**은 길이가 가장 작다. "최단 경로"는 단원 제목과 별칭에만 쓴다.
- **순환**은 길이 k ≥ 1 인 닫힌 걸음 c 로서 c(0), …, c(k − 1)이 서로 다른 것이고, 고리는 길이 1 인 순환이다. 그래프의 **사이클**은 길이 3 이상이다.
- **비교**는 "x(j) < x(i) 인가?" 한 번이다. 이진 탐색은 들여다본 자리를, 탐색 나무는 살펴본 마디를 센다.
- "유량"이 아니라 **흐름**. **원천**·**도착점**·**늘리는 경로**·**막히는 화살표**. **줄일 수 있다**·**완화한다**·**잠정 거리**, **가장 가벼운 생성나무**, **쌓아 둔 열**(스택), **나무/앞으로 가는/뒤로 가는/가로 화살표**, **위상 차례**, **빈자리**(external node).
- 데이크스트라, 벨만–포드, 프림, 코사라주–샤리르, 포드–풀커슨, 에드먼즈–카프, 카라추바, 마스터 정리, 병합·퀵·힙 정렬.

## 다른 강의와 겹치는 이름과 기호

- 덧셈 조합론(`additive-combinatorics-intro.md`)의 L(n)은 이진 자릿수라서 이 강의의 L(n)보다 **1 크다**.
- 조합론(`combinatorics-and-graphs.md`)의 **잎**은 차수 1 인 꼭짓점, 이진 나무의 잎은 자식이 없는 마디, 비교 절차에서 답을 내는 자리는 **끝**이다. 올바른 괄호열의 수와 B_n 은 같은 수열이다.
- 그래프 이론 2(`graph-theory-2.md`): **절단**은 꼭짓점·변 절단 집합이 아니다. 매칭의 **증가 경로**는 흐름의 늘리는 경로와 `bipartite-matching-by-max-flow` (4)에서 대응한다.
- **완화**는 볼록 최적화(`convex-optimization-intro.md`)의 완화가 아니다. cap 은 채널 용량 Cap(W)·섀넌 용량·퍼텐셜의 용량이 아니고, val 은 다른 강의의 val(w)·값매김이 아니며, δ 는 오토마타의 전이 함수가 아니다.
- **정렬**은 배열을 차례대로 놓는 일이고 정렬집합(집합론)과 관계없다. ht 는 소 아이디얼의 높이가 아니다. **앞쪽 최소**는 `inversion-code-of-permutation` 의 기록(앞쪽 최대)의 반대쪽이다.
- 순환과 닫힌 걸음은 열대기하 `tropical-matrix-powers-and-walks` 와 같은 뜻이다.
- 강의 안: W(n)은 카라추바와 병합 정렬에서, M 은 병합 정렬·에드먼즈–카프(화살표의 수)·매칭에서 다르다. 카라추바의 a, b, c, d 는 점화식의 a, b, d 가 아니다.
- Erickson 의 ∂f(v)는 "net flow out"이라 부르지만 식은 들어옴 − 나감이라 net_f 와 부호가 반대다.

## 증명되어 번호로 인용하는 것

알고리즘 입문 1단원(함수의 크기와 걸음 수): `asymptotic-notation` ((1) 반사·추이 (2) 합·곱·max (3) 모든 n ≥ 1 의 부등식 (5) 다항식), `integer-logarithm`의 (1)–(7) ((1) b^k ≤ n ⇔ k ≤ L_b(n) (2) L_b(bn) = L_b(n) + 1 (4) c_b(n) = L_b(n − 1) + 1(n ≥ 2) (5) 밑 바꾸기 (6) **Σ L(k) = (n + 1)L(n) − 2^{L(n)+1} + 2** (7) 올림·내림), `growth-of-powers-and-exponentials` ((2) n^d 와 c^n (3) L^k 와 n (5) **L(n!) ≥ nL(n) − 2n**), `integer-logarithm-and-real-logarithm` ((1) L_b(n) = ⌊log_b n⌋ (2) n^{log_b a} = a^{log_b n}), `algorithm-and-step-count` ((1) 줄어드는 양이면 멈춘다 (2) **불변식** (3) 비용의 상한 (4) 크기에 대한 재귀), `step-count-examples` ((1) 최댓값 n − 1 (3) 호너 (4) 유클리드 ≤ 2L(b) + 1).

2단원(분할 정복과 마스터 정리): `tower-of-hanoi` ((2) 2ⁿ − 1 (3) 최소 (4) 유일), `divide-and-conquer-recurrence` ((1) 해가 하나 (2) 견주기 (3) 단조 (5) M_i(n)), `unrolling-divide-and-conquer` ((1) 위 (2) 아래 (3) 늦게 시작), `master-theorem` ((1) a < b^d (2) a = b^d: n^d L(n) (3) a > b^d: a^{L_b(n)} (4) 상수 (5) 한쪽만), `master-theorem-with-real-exponent` (2), `karatsuba-multiplication` ((2) 3^{L(n)} ≤ K(n) ≤ 3^{L(n)+1} (3) n² ∉ O(K) (4) W(n) ≤ 108·3^{L(n)}), `divide-and-conquer-examples` ((3) nL(n) 항 (4) 고르지 않은 크기).

3단원(탐색과 정렬): `sorting-problem` ((1) σ_x 와 정렬한 결과는 하나 (2) 순위 배열), `binary-search` ((2) L(n) + 1 (3) 경계 찾기), `insertion-sort` ((2) I = inv + n − lm), `merge-sort` ((3) 최악 **nc − 2^c + 1**, ≤ nL(n) + n), `quicksort` ((2) ≤ n(n − 1)/2 (3) 아래), `quicksort-average` ((2) 2(n + 1)h_n − 4n (3) Θ(nL(n))), `comparison-procedure` ((1) 끝의 수 (2) 답의 가짓수와 최악·평균), `comparison-sorting-lower-bound` ((1) **최악 ≥ L(n!)** (2) 평균 (3) 최댓값 n − 1), `sorting-examples` (3) (세어 놓기 2n + k − 1).

4단원(이진 나무와 힙): `binary-tree` ((2) 뿌리에서 나누기 (3) 귀납·재귀 (4) 그래프로도 나무), `size-and-height-of-a-binary-tree` ((2) **L(n) ≤ ht ≤ n − 1** (3) 빈자리 |T| + 1), `binary-tree-traversal` ((3) 자리), `binary-tree-from-traversals` ((1) 전위+중위 (2) 후위+중위 (4) 전위+후위이면 2^m 개), `number-of-binary-trees` (1), `binary-search-tree` ((1) 중위가 커진다 (2) 찾기 (3) 넣기 (4) 지우기), `random-insertion-and-path-length` ((2) C = Q (3) 평균), `binary-heap` ((2) 내리기 (3) 만들기 ≤ 2(n − 1) (4) 꺼내기 (5) 넣기), `heap-sort` ((2) ≤ 2nL(n) (4) 안정하지 않다).

5단원(너비 우선 탐색과 깊이 우선 탐색): `adjacency-list` ((1) 길이의 합 |E| (2) 거꾸로 한 목록), `distance-in-a-digraph`의 (1)–(5) ((2) 삼각부등식 (3) 층), `breadth-first-search` ((1) 비용 (2) t = d (3) 나무 (5) 생성나무와 이분 판정), `depth-first-search` ((2) pre, post (4) 조상 (5) 화살표의 순서), `nesting-of-dfs-intervals` ((1) 괄호 구조 (3) **흰 경로** (4) 네 가지 화살표), `cycle-detection-by-dfs` ((1) 걸음과 순환 (2) 판정), `topological-sort` ((1) **비순환 ⇔ 위상 차례가 있다** (2) post 가 줄어드는 차례 (3) 떼어 내기), `strongly-connected-components` ((1) 동치류 (3) 압축은 비순환), `kosaraju-sharir-algorithm` ((3) 두 번 탐색 (4) 3|E|).

6단원(최단 경로와 가장 가벼운 생성나무): `weighted-digraph-and-shortest-walks` ((2) **있을 조건** (4) 토막 (5) 마지막 화살표 (6) 무게 1 이면 d), `tentative-distance` ((1) 걸음의 무게 (2) 끝의 판정 (4) 거슬러 가기), `dijkstra-algorithm` ((1) 정당성 (4) 비교 ≤ 2n² (5) 음수인 무게), `bellman-ford-algorithm` ((1) 층의 뜻 (3) 음수 순환 판정 (5) n|E|), `shortest-walks-in-an-acyclic-digraph` ((3) 가장 무거운 걸음 (4) 작업 일정), `prim-algorithm` ((2) **자르기** (3) 정당성 (4) ≤ n²), `shortest-path-examples` ((2)(3) 꼭짓점마다 정한 수 π 로 음수인 무게 없애기).

7단원(최대 흐름): `flow-network`의 (1)–(3), `cut-in-a-flow-network` ((1) 어느 절단에서 재어도 같다 (2) val ≤ cap (3) 등호이면 최적), `residual-network` ((2) 늘린 흐름 (3) 두 흐름의 차), `max-flow-min-cut-theorem` ((1) **같은 조건 셋** (3) 최대 흐름이 있으면 값 = 용량. 존재는 여기서 말하지 않는다), `ford-fulkerson-algorithm` ((1) 멈추면 최대 (2) 정수·유리수 용량 (3) 나쁜 고르기), `edmonds-karp-algorithm` ((2) 거리는 줄지 않는다 (4) ≤ nM 번 (5) **실수 용량에서 최대 흐름이 있다**), `bipartite-matching-by-max-flow` ((1) 매칭과 정숫값 흐름 (2) 크기 = 값 = 용량 (4) 증가 경로).
