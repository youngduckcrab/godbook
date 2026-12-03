---
title: 에르고딕 연쇄의 예
title_en: Examples of Ergodic Chains
aliases: [정칙 연쇄가 아닌 에르고딕 연쇄, 짝홀 보조정리, 상세 균형 조건, 미로 속의 쥐, 원 위의 걸음, 양 끝에서 되돌아오는 걸음, ergodic chains that are not regular, detailed balance, maze, random walk on a circle, reflecting walk]
kind: proposition
field: probability
msc: ["60J10", "15B51"]
level: undergrad
summary: 상태 i, j 의 합 i + j 가 짝수이면 pᵢⱼ = 0 인 전이행렬은 정칙 연쇄가 아니고 그 거듭제곱이 수렴하지 않는다는 것과, 양수 d₁, …, dᵣ 에 대해 dᵢpᵢⱼ = dⱼpⱼᵢ 이면 (d₁, …, dᵣ) 가 고정 행벡터라는 것을 증명하고, 이것으로 에렌페스트 모형, 양 끝에서 되돌아오는 걸음, 미로 속의 쥐, 원 위의 걸음이 에르고딕 연쇄임과 그 고정 확률벡터를 구한다.
requires: [even-and-odd, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, limit-of-sequence, finite-sum-of-vectors, matrix, matrix-product, matrix-product-properties, power-of-linear-map, stochastic-matrix, limit-of-matrix-sequence, matrix-power-as-path-sum, accessible-states, ergodic-and-regular-chains, examples-of-transition-matrices, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, law-of-large-numbers-for-ergodic-chains]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.3절 Ergodic Markov Chains, Example 11.16 과 Example 11.17 (p.433), 소절 Fixed Vectors 의 Example 11.22 와 Figure 11.4 (p.440–441), Example 11.23 (p.441–442); 11.3절 연습문제 3 (p.442), 6, 9, 12 (p.443); 11.3절 연습문제 15 (p.444); 11.5절 Mean First Passage Time for Ergodic Chains, Example 11.28 (p.461), 소절 Reversibility (p.463), 연습문제 9 (p.467), 12 (p.468)
    checked: original
    note: "(1)의 (i), (ii)는 출처가 예마다 하는 짝홀 논법을 하나의 가정으로 모은 것이다. Example 11.16(p.433)은 맞바꾸는 두 상태 행렬에 대해 'if n is odd, then it is not possible to move from state 0 to state 0 in n steps, and if n is even, then it is not possible to move from state 0 to state 1 in n steps, so the chain is not regular' 라 하고(행렬에는 상태가 1, 2 로 적혀 있는데 문장은 0, 1 이라 한다), Example 11.17(p.433)은 에렌페스트 모형에서 짝수 단계에는 상태 0, 2, 4, 홀수 단계에는 1, 3 에만 있다고 해 에르고딕이지만 정칙이 아니라고 하며, Example 11.22(p.440)는 미로에서 'From an odd-numbered state the process can go only to an even-numbered state, and from an even-numbered state it can go only to an odd number' 이라 해 'odd powers of P will have 0’s for the odd-numbered entries in row 1' 이라 적는다. (1)의 (iii)은 연습문제 6(p.443)이 a = b = 1 인 두 상태 행렬에 대해 묻는 'Show that Pⁿ does not tend to a limit' 를 이 가정 아래의 모든 전이행렬로 넓힌 것이다. (2)는 Example 11.22(p.441)가 미로의 고정 벡터를 찾을 때 쓴 생각('proportional to the number of entries to each compartment', x = (2 3 2 3 4 3 2 3 2), 'It is easy to check that this vector is indeed a fixed vector')을 일반 조건으로 진술한 것이다. (3)의 E 는 출처 Example 11.8, 11.17, 11.23 의 공 네 개의 에렌페스트 모형(상태 0, …, 4 를 1, …, 5 로)이고, Example 11.23(p.441–442)은 프로그램 FixedVector 로 얻은 w = (.0625, .2500, .3750, .2500, .0625) 가 이항분포 1/16, 4/16, 6/16, 4/16, 1/16 이라 적는다. 같은 예의 다음 문장 'the proportion of times in state 0 is .0625 and the proportion of times in state 1 is .375' 의 .375 는 바로 위에 적힌 w 에서 상태 2 의 값이다(상태 1 의 값은 .2500). (4)의 B 는 연습문제 12(p.443)가 술 취한 사람의 걸음을 '0 에 닿으면 다음 단계에 1 로, 4 에 닿으면 3 으로 돌아오게' 바꾸고 'Is this new chain ergodic? Is it regular?' 라 묻는 사슬(상태 0, …, 4 를 1, …, 5 로)이다. (5)의 H 는 Example 11.22(p.440)의 전이행렬과 같은 행렬이고, 고정 확률벡터 (1/12, 1/8, 1/12, 1/8, 1/6, 1/8, 1/12, 1/8, 1/12) 는 출처 p.441 의 w 와 같다. (6)의 A 는 11.5절 연습문제 9(p.467)의 'random walk on a circle of circumference n'(시계 방향으로 p, 반대 방향으로 q = 1 − p)을 상태 1, …, r 로 쓴 것이고, 그 연습문제는 (a) 어떤 n 에서 정칙이고 에르고딕인지와 (b) 극한 벡터 w 를 묻는다. (6)의 이중확률행렬 논법은 11.3절 연습문제 9(p.443)의 '열의 합이 1 인 3 × 3 전이행렬은 (1/3, 1/3, 1/3) 을 고정 확률벡터로 갖는다'와 같은 발상이다. 11.3절 연습문제 3(p.442)의 (b)는 일반 2 × 2 전이행렬이 언제 에르고딕이지만 정칙이 아닌지를 묻는다. (2)의 조건은 11.5절 소절 Reversibility(p.463)가 'an ergodic chain is reversible if, and only if, for every pair of states si and sj, wi pij = wj pji' 라 적는 식과 같은 꼴이고(출처는 d 대신 w 로 쓴다), 같은 소절은 에렌페스트 모형에서 wᵢp_{i,i−1} = w_{i−1}p_{i−1,i} 를 적는다. 반례 '상세 균형 조건이 성립하지 않는 에르고딕 연쇄' 는 11.5절 연습문제 12(p.468)가 가역이 아닌 세 상태 에르고딕 연쇄를 찾게 하는 것과 같은 발상이다. (3)과 예시 '에렌페스트 모형의 고정 확률벡터를 곱으로 확인하기' 는 11.3절 연습문제 15(p.444)가 에렌페스트 모형이 에르고딕이지만 정칙이 아니고 고정 확률벡터가 이항분포임을 보이게 하는 것, Example 11.28(p.461)이 공 2n 개의 모형에서 이항분포가 고정 벡터라는 것을 'It is easy to check that this is correct' 라 적는 것과 같은 대상이다. 확인 질문 '미로 속의 쥐가 오래 돌아다니면 가운데 방(상태 5)에 머무는 시각의 비율은 얼마에 가까워지는가?' 는 Example 11.23(p.441)이 Theorem 11.12 로 wᵢ 를 오랜 동안 각 상태에 머무는 비율로 읽는 것과 같은 발상이고, 값 1/6 은 Example 11.22(p.441)의 w 의 다섯째 성분이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자의 확인(기록 대조, 에렌페스트·되돌아오는 걸음·미로의 고정 벡터와 |D_n| ≤ 2K 를 다시 계산). 짝홀과 r = 1 경계에서 거짓이던 문장 2건과 표기 1건을 자기 검토에서 고쳤다."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 확률벡터와 성분별 순서 $>$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱, 0부터 번호가 붙은 행렬열의 수렴은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이다. "갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이고, 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 고정 행벡터, 고정 확률벡터와 이중확률행렬은 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이고, 에르고딕 연쇄의 고정 확률벡터 $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 것이다. 아래에서 $r$은 자연수이고 $P$는 $r \times r$ 전이행렬이다.

1. (짝홀 보조정리) $r \ge 2$이고, $i + j$가 짝수인 모든 상태 $i$, $j$에서 $p_{i,j} = 0$이라 하자.
   - (i) $0$ 이상인 정수 $n$과 상태 $i$, $j$에서 $n + i + j$가 홀수이면 $(P^n)_{i,j} = 0$이다.
   - (ii) $P$는 정칙 연쇄가 아니다.
   - (iii) 0부터 번호가 붙은 행렬열 $(P^n)_{n \ge 0}$은 수렴하지 않는다.
2. (상세 균형 조건) $d_1, \dots, d_r$가 양의 실수이고 모든 상태 $i$, $j$에서 $d_i\, p_{i,j} = d_j\, p_{j,i}$라 하자. $d$를 $j$번째 성분이 $d_j$인 $1 \times r$ 행렬로 둔다.
   - (i) $d$는 $P$의 고정 행벡터이다.
   - (ii) $P$가 에르고딕 연쇄이고 $s = d_1 + \cdots + d_r$이면 $s \ne 0$이고 $w = \tfrac{1}{s}\, d$이다.
3. (에렌페스트 모형) $E$를 [[examples-of-transition-matrices|전이행렬의 예]]의 (4)의 $5 \times 5$ 전이행렬이라 하자. $E$는 에르고딕 연쇄이고 정칙 연쇄가 아니며, $(E^n)_{n \ge 0}$은 수렴하지 않는다. $E$의 고정 확률벡터는
   $$
   w = \begin{pmatrix} \tfrac{1}{16} & \tfrac{4}{16} & \tfrac{6}{16} & \tfrac{4}{16} & \tfrac{1}{16} \end{pmatrix}
   $$
   이다.
4. (양 끝에서 되돌아오는 걸음) $5 \times 5$ 행렬 $B$를 $b_{1,2} = b_{5,4} = 1$, $k \in \{2, 3, 4\}$에서 $b_{k,k-1} = b_{k,k+1} = \tfrac{1}{2}$, 나머지 성분은 $0$으로 정한다. $B$는 전이행렬이고 에르고딕 연쇄이며 정칙 연쇄가 아니고, $(B^n)_{n \ge 0}$은 수렴하지 않는다. $B$의 고정 확률벡터는
   $$
   w = \begin{pmatrix} \tfrac{1}{8} & \tfrac{2}{8} & \tfrac{2}{8} & \tfrac{2}{8} & \tfrac{1}{8} \end{pmatrix}
   $$
   이다.
5. (미로 속의 쥐) 상태 $1, \dots, 9$마다 이웃의 집합 $N_i$를 $N_1 = \{2, 6\}$, $N_2 = \{1, 3, 5\}$, $N_3 = \{2, 4\}$, $N_4 = \{3, 5, 9\}$, $N_5 = \{2, 4, 6, 8\}$, $N_6 = \{1, 5, 7\}$, $N_7 = \{6, 8\}$, $N_8 = \{5, 7, 9\}$, $N_9 = \{4, 8\}$로 정하고, $(g_1, \dots, g_9) = (2, 3, 2, 3, 4, 3, 2, 3, 2)$로 둔다($g_i$는 $N_i$의 원소의 개수이다). $9 \times 9$ 행렬 $H$를 $j \in N_i$이면 $h_{i,j} = \tfrac{1}{g_i}$, 그렇지 않으면 $h_{i,j} = 0$으로 정한다. $H$는 전이행렬이고 에르고딕 연쇄이며 정칙 연쇄가 아니고, $(H^n)_{n \ge 0}$은 수렴하지 않는다. $H$의 고정 확률벡터는 $w = \tfrac{1}{24}(g_1, \dots, g_9)$, 곧
   $$
   \begin{aligned}
   &w_1 = w_3 = w_7 = w_9 = \tfrac{1}{12}, \\
   &w_2 = w_4 = w_6 = w_8 = \tfrac{1}{8}, \\
   &w_5 = \tfrac{1}{6}
   \end{aligned}
   $$
   이다.
6. (원 위의 걸음) $r \ge 3$이고 $p$가 $0 < p < 1$인 실수라 하자. $r \times r$ 행렬 $A$를 $k \in \{1, \dots, r - 1\}$에서 $a_{k,k+1} = p$, $a_{k+1,k} = 1 - p$, 그리고 $a_{r,1} = p$, $a_{1,r} = 1 - p$, 나머지 성분은 $0$으로 정한다.
   - (i) $A$는 이중확률행렬이고 에르고딕 연쇄이며, 그 고정 확률벡터 $w$는 모든 $j$에서 $w_j = \tfrac{1}{r}$이다.
   - (ii) $r$이 짝수이면 $A$는 정칙 연쇄가 아니고, $(A^n)_{n \ge 0}$은 수렴하지 않는다.
:::

:::english
Transition matrices, states, probability vectors and the entrywise order $>$ are as in the entry on probability vectors and transition matrices; the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices, and convergence of sequences of matrices indexed from $0$ is as in the entry on limits of sequences of matrices. "It is possible to go" is as in the entry on accessible states, and ergodic and regular chains are as in the entry on ergodic and regular chains. Fixed row vectors, fixed probability vectors and doubly stochastic matrices are as in the entry on fixed vectors of a regular chain, and the fixed probability vector $w$ of an ergodic chain is that of (1) of the entry on fixed vectors of an ergodic chain. Below, $r$ is a natural number and $P$ is an $r \times r$ transition matrix.

1. (Parity lemma) Let $r \ge 2$, and suppose $p_{i,j} = 0$ for all states $i$, $j$ with $i + j$ even.
   - (i) If $n$ is a nonnegative integer, $i$, $j$ are states and $n + i + j$ is odd, then $(P^n)_{i,j} = 0$.
   - (ii) $P$ is not a regular chain.
   - (iii) The sequence of matrices $(P^n)_{n \ge 0}$ indexed from $0$ does not converge.
2. (Detailed balance) Let $d_1, \dots, d_r$ be positive real numbers with $d_i\, p_{i,j} = d_j\, p_{j,i}$ for all states $i$, $j$, and let $d$ be the $1 \times r$ matrix whose $j$th entry is $d_j$.
   - (i) $d$ is a fixed row vector of $P$.
   - (ii) If $P$ is an ergodic chain and $s = d_1 + \cdots + d_r$, then $s \ne 0$ and $w = \tfrac{1}{s}\, d$.
3. (Ehrenfest model) Let $E$ be the $5 \times 5$ transition matrix of (4) of the entry on examples of transition matrices. Then $E$ is an ergodic chain and not a regular chain, $(E^n)_{n \ge 0}$ does not converge, and the fixed probability vector of $E$ is $w = (\tfrac{1}{16}, \tfrac{4}{16}, \tfrac{6}{16}, \tfrac{4}{16}, \tfrac{1}{16})$.
4. (Walk turning back at both ends) Define the $5 \times 5$ matrix $B$ by $b_{1,2} = b_{5,4} = 1$, $b_{k,k-1} = b_{k,k+1} = \tfrac{1}{2}$ for $k \in \{2, 3, 4\}$, and all other entries $0$. Then $B$ is a transition matrix, an ergodic chain and not a regular chain, $(B^n)_{n \ge 0}$ does not converge, and the fixed probability vector of $B$ is $w = (\tfrac{1}{8}, \tfrac{2}{8}, \tfrac{2}{8}, \tfrac{2}{8}, \tfrac{1}{8})$.
5. (Rat in a maze) For the states $1, \dots, 9$ define the sets of neighbours $N_1 = \{2, 6\}$, $N_2 = \{1, 3, 5\}$, $N_3 = \{2, 4\}$, $N_4 = \{3, 5, 9\}$, $N_5 = \{2, 4, 6, 8\}$, $N_6 = \{1, 5, 7\}$, $N_7 = \{6, 8\}$, $N_8 = \{5, 7, 9\}$, $N_9 = \{4, 8\}$, and put $(g_1, \dots, g_9) = (2, 3, 2, 3, 4, 3, 2, 3, 2)$ ($g_i$ is the number of elements of $N_i$). Define the $9 \times 9$ matrix $H$ by $h_{i,j} = \tfrac{1}{g_i}$ if $j \in N_i$ and $h_{i,j} = 0$ otherwise. Then $H$ is a transition matrix, an ergodic chain and not a regular chain, $(H^n)_{n \ge 0}$ does not converge, and the fixed probability vector of $H$ is $w = \tfrac{1}{24}(g_1, \dots, g_9)$, that is, $w_1 = w_3 = w_7 = w_9 = \tfrac{1}{12}$, $w_2 = w_4 = w_6 = w_8 = \tfrac{1}{8}$ and $w_5 = \tfrac{1}{6}$.
6. (Walk on a circle) Let $r \ge 3$ and let $p$ be a real number with $0 < p < 1$. Define the $r \times r$ matrix $A$ by $a_{k,k+1} = p$ and $a_{k+1,k} = 1 - p$ for $k \in \{1, \dots, r - 1\}$, $a_{r,1} = p$, $a_{1,r} = 1 - p$, and all other entries $0$.
   - (i) $A$ is doubly stochastic and an ergodic chain, and its fixed probability vector $w$ has $w_j = \tfrac{1}{r}$ for all $j$.
   - (ii) If $r$ is even, then $A$ is not a regular chain and $(A^n)_{n \ge 0}$ does not converge.
:::

## 직관

[[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (1)에 의해 정칙 연쇄는 에르고딕 연쇄이지만, 거꾸로는 성립하지 않습니다. (1)은 그 까닭 가운데 흔한 하나를 가정으로 적은 것입니다. 상태에 번호를 붙여 "홀수 번호"와 "짝수 번호"로 나누었을 때 한 단계마다 반드시 다른 쪽으로 건너간다면, 출발한 뒤 홀수 단계에는 출발한 쪽에 있을 수 없고 짝수 단계에는 건너편에 있을 수 없습니다. 그래서 어떤 거듭제곱에도 $0$인 성분이 남고, 거듭제곱은 홀수 단계와 짝수 단계에서 서로 다른 성분이 $0$이 되므로 한 행렬로 다가가지 못합니다. 이것은 홀짝으로 나뉘는 연쇄 하나의 이야기이고, 정칙 연쇄가 아닌 에르고딕 연쇄가 모두 이렇게 나뉘지는 않습니다(아래 반례 '세 상태를 차례로 도는 연쇄').

그래도 [[cesaro-limit-of-powers|거듭제곱의 평균의 극한]]의 (4)는 이런 연쇄에서도 거듭제곱의 평균이 $W$로 간다고 말하고, [[law-of-large-numbers-for-ergodic-chains|에르고딕 연쇄의 큰 수의 법칙]]은 머문 시각의 비율이 확률로 $w_j$에 가까워진다고 말합니다. 그래서 $w$를 구하는 일은 정칙 연쇄에서와 똑같이 뜻이 있습니다.

(2)는 $w$를 방정식을 풀지 않고 맞혀 보는 방법입니다. 오래 지켜보았을 때 "$i$에서 $j$로 건너가는 흐름" $d_i p_{i,j}$와 "$j$에서 $i$로 건너오는 흐름" $d_j p_{j,i}$가 짝마다 같다면, 각 상태로 들어오는 흐름의 합과 나가는 흐름의 합이 같아 $d$가 그대로 유지됩니다. 미로에서는 $d_i$를 방의 문의 수로 두면 이웃한 두 방 사이의 흐름이 양쪽 모두 $1$이 됩니다. 이 조건은 고정 벡터를 찾는 충분조건일 뿐이고, 이 조건이 성립하지 않는 에르고딕 연쇄도 있습니다(아래 반례 '상세 균형 조건이 성립하지 않는 에르고딕 연쇄').

## 증명

:::idea
(1)의 (i)은 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (4)의 (ii)로 양수인 곱을 주는 경로를 잡고, 한 걸음마다 번호의 홀짝이 바뀐다는 것을 귀납법으로 모은다. (iii)은 극한 행렬의 성분이 모두 $0$이어야 함을 보여 전이행렬이라는 것과 어긋나게 한다. (2)는 곱의 공식에 조건을 넣어 항마다 바꾸면 끝난다. (3)–(6)은 성분이 양수인 곳을 따라 갈 수 있음을 보이고 (1), (2)와 이중확률행렬의 결과를 쓴다.
:::

:::proof
곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 계산한다. 전이행렬은 [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)로, 곧 성분이 $0$ 이상이고 각 행의 합이 $1$인지로 판정한다. 실수의 길이 $r$인 열의 합에 대해서는 [[finite-sum-of-vectors|벡터의 유한 합]]의 (H4)(스칼라배)와 (H7)(한 항을 뺀 나머지가 $0$이면 합은 그 항)을 쓴다. 정수의 홀짝은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실("모든 정수는 짝수이거나 홀수이고 둘 다인 정수는 없다")로 다룬다.

**(1)의 증명.** (i) $n + i + j$가 홀수인데 $(P^n)_{i,j} \ne 0$이라 하자. 확률벡터와 전이행렬의 (4)의 (ii)에 의해 $P^n \ge O$이므로 $(P^n)_{i,j} > 0$이다. 경로의 합의 (4)의 (ii)에 의해 $1 \le t \le n$인 모든 정수 $t$에서 $p_{\omega(t-1), \omega(t)} > 0$인 $\omega \in \Omega_n(i, j)$가 있다. 가정에 의해 $\omega(t-1) + \omega(t)$는 짝수가 아니므로 홀수이고, $\omega(t-1) + \omega(t) = 2c + 1$이면
$$
\begin{aligned}
&\omega(t) - \omega(t-1) - 1 \\
&\quad = 2\bigl(c - \omega(t-1)\bigr)
\end{aligned}
$$
은 짝수이다. $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $0 \le t \le n$에서 $\omega(t) - \omega(0) - t$가 짝수임을 보인다. $t = 0$이면 $0 = 2 \cdot 0$이다. $\omega(t-1) - \omega(0) - (t - 1) = 2c'$이고 $\omega(t) - \omega(t-1) - 1 = 2c''$이면 $\omega(t) - \omega(0) - t = 2(c' + c'')$이다. $t = n$에서 $j - i - n$이 짝수이므로 $n + i + j = (j - i - n) + 2(i + n)$도 짝수이다. 이것은 $n + i + j$가 홀수라는 것과 어긋난다. 따라서 $(P^n)_{i,j} = 0$이다.

(ii) $q$가 자연수라 하자. $q$가 홀수이면 $q + 1 + 1$이 홀수이므로 (i)에 의해 $(P^q)_{1,1} = 0$이다. $q$가 짝수이면 $q + 1 + 2$가 홀수이고 $r \ge 2$이므로 $2$는 상태이며, (i)에 의해 $(P^q)_{1,2} = 0$이다. 어느 경우에도 $P^q > O$가 아니므로 $P$는 정칙 연쇄가 아니다.

(iii) $(P^n)_{n \ge 0}$이 $r \times r$ 행렬 $L$로 수렴한다고 하자. 확률벡터와 전이행렬의 (2)에 의해 모든 $P^n$은 전이행렬이므로, [[limit-of-matrix-sequence|행렬열의 극한]]의 (5)의 (iii)에 의해 $L$은 전이행렬이다. 상태 $k$를 하나 정하고 $l = l_{1,k}$로 둔다. 수렴의 정의에 의해 $n$번째 항이 $(P^n)_{1,k}$인 수열은 $l$로 수렴한다. $\varepsilon$이 양의 실수이면 [[limit-of-sequence|수열의 극한]]의 정의에 의해 자연수 $N$이 있어 $n \ge N$인 모든 자연수 $n$에서 $|(P^n)_{1,k} - l| < \varepsilon$이다. $N + 1 + k$가 홀수이면 $n = N$으로 두고, 짝수이면 $N + 2 + k = (N + 1 + k) + 1$이 홀수이므로 $n = N + 1$로 둔다. 어느 쪽이든 $n \ge N$이고 $n + 1 + k$가 홀수이므로 (i)에 의해 $(P^n)_{1,k} = 0$이고, 따라서 $|l| = |0 - l| < \varepsilon$이다. 모든 양수 $\varepsilon$에서 $|l| \le \varepsilon$이고 [[absolute-value|절댓값]]에 의해 $|l| \ge 0$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (9)에 의해 $|l| = 0$, 곧 $l = 0$이다. 따라서 $L$의 첫째 행의 성분은 모두 $0$이고 그 합은 $0$이다. 이것은 $L$이 전이행렬이어서 첫째 행의 합이 $1$이라는 것과 어긋난다. 따라서 $(P^n)_{n \ge 0}$은 수렴하지 않는다.

**(2)의 증명.** (i) 상태 $j$에서 곱의 공식과 가정에 의해
$$
\begin{aligned}
(dP)_j &= d_1 p_{1,j} + \cdots + d_r p_{r,j} \\
&= d_j p_{j,1} + \cdots + d_j p_{j,r} \\
&= d_j (p_{j,1} + \cdots + p_{j,r}) = d_j
\end{aligned}
$$
이다. 둘째 줄은 항마다 $d_i p_{i,j} = d_j p_{j,i}$를 쓴 것이고, 셋째 줄은 (H4)와 $P$의 $j$번째 행의 합이 $1$이라는 것이다. 따라서 [[matrix|행렬]]의 (2)에 의해 $dP = d$이다.

(ii) (i)과 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (2)에 의해 $d = s\, w$이다. $s = 0$이면 $d = O$가 되어 $d_1 > 0$과 어긋나므로 $s \ne 0$이다. 양변에 $\tfrac{1}{s}$을 곱하면 $w = \tfrac{1}{s}\, d$이다.

**(3)의 증명.** [[examples-of-transition-matrices|전이행렬의 예]]의 (4)의 (ii)에 의해 모든 상태에서 모든 상태로 갈 수 있으므로 $E$는 에르고딕 연쇄이다. $E$의 성분 가운데 $0$이 아닐 수 있는 것은 $e_{k,k+1}$과 $e_{k,k-1}$뿐이고, 그 번호의 합 $2k + 1$, $2k - 1$은 홀수이다. 따라서 $i + j$가 짝수이면 $e_{i,j} = 0$이고, (1)의 (ii), (iii)에 의해 $E$는 정칙 연쇄가 아니며 $(E^n)_{n \ge 0}$은 수렴하지 않는다.

$(d_1, \dots, d_5) = (1, 4, 6, 4, 1)$로 두고 (2)의 조건을 확인한다. $i = j$이면 양변이 같다. $|i - j| \ge 2$이면 양변이 모두 $0$이다. 남은 것은 $j = i + 1$인 경우와 그 둘을 바꾼 경우이고, 바꾼 경우는 같은 등식이다. $j = i + 1$이면
$$
\begin{aligned}
d_1 e_{1,2} &= 1 \cdot 1 = 4 \cdot \tfrac{1}{4} = d_2 e_{2,1}, \\
d_2 e_{2,3} &= 4 \cdot \tfrac{3}{4} = 6 \cdot \tfrac{2}{4} = d_3 e_{3,2}, \\
d_3 e_{3,4} &= 6 \cdot \tfrac{2}{4} = 4 \cdot \tfrac{3}{4} = d_4 e_{4,3}, \\
d_4 e_{4,5} &= 4 \cdot \tfrac{1}{4} = 1 \cdot 1 = d_5 e_{5,4}
\end{aligned}
$$
이다. $s = 16$이므로 (2)의 (ii)에 의해 $w = \tfrac{1}{16}(1, 4, 6, 4, 1)$이다.

**(4)의 증명.** 성분은 모두 $0$ 이상이고, $1$번째와 $5$번째 행의 합은 $1$, $k \in \{2, 3, 4\}$이면 $k$번째 행의 합은 $\tfrac{1}{2} + \tfrac{1}{2} = 1$이므로 $B$는 전이행렬이다. $k \le 4$이면 $b_{k,k+1} > 0$이고 $k \ge 2$이면 $b_{k,k-1} > 0$이므로, [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)에 의해 $k$에서 $k + 1$로, $k$에서 $k - 1$로 갈 수 있다. $i < j$이면 $j - i$에 대한 귀납법과 갈 수 있는 상태의 (2)로 $i$에서 $j$로 갈 수 있고, $i > j$이면 같은 방법으로, $i = j$이면 그 (1)로 갈 수 있다. 따라서 $B$는 에르고딕 연쇄이다. $0$이 아닐 수 있는 성분은 $b_{k,k \pm 1}$꼴뿐이므로 (3)의 증명과 같이 (1)의 가정이 성립하고, $B$는 정칙 연쇄가 아니며 $(B^n)_{n \ge 0}$은 수렴하지 않는다.

$(d_1, \dots, d_5) = (1, 2, 2, 2, 1)$로 두면 (3)의 증명과 같은 까닭으로 $j = i + 1$인 경우만 보면 되고
$$
\begin{aligned}
d_1 b_{1,2} &= 1 = d_2 b_{2,1}, \\
d_2 b_{2,3} &= 1 = d_3 b_{3,2}, \\
d_3 b_{3,4} &= 1 = d_4 b_{4,3}, \\
d_4 b_{4,5} &= 1 = d_5 b_{5,4}
\end{aligned}
$$
이다. 각 값은 $1 \cdot 1$이거나 $2 \cdot \tfrac{1}{2}$이다. $s = 8$이므로 (2)의 (ii)에 의해 $w = \tfrac{1}{8}(1, 2, 2, 2, 1)$이다.

**(5)의 증명.** 위의 목록에서 $g_i$는 $N_i$의 원소의 개수와 같고, 각 $N_i$를 하나씩 보면 $j \in N_i$인 것은 정확히 $i \in N_j$일 때이다. 성분은 모두 $0$ 이상이고, $i$번째 행에는 $\tfrac{1}{g_i}$이 $g_i$개 있고 나머지는 $0$이므로 행의 합은 $g_i \cdot \tfrac{1}{g_i} = 1$이다. 따라서 $H$는 전이행렬이다.

$j \in N_i$이면 $h_{i,j} > 0$이므로 $i$에서 $j$로 갈 수 있다. 차례 $1, 2, 3, 4, 9, 8, 7, 6$에서 이웃한 두 상태, 그리고 $6$과 $1$은 서로의 $N$에 들므로 이 차례를 따라 앞으로 한 칸씩 갈 수 있고, 갈 수 있는 상태의 (2)로 이 여덟 상태 가운데 어느 것에서 어느 것으로나 갈 수 있다. $5 \in N_2$, $2 \in N_5$이므로 $2$와 $5$ 사이도 서로 갈 수 있고, 다시 (2)로 $5$에서 모든 상태로, 모든 상태에서 $5$로 갈 수 있다. 같은 상태로는 갈 수 있는 상태의 (1)로 갈 수 있다. 따라서 $H$는 에르고딕 연쇄이다.

목록에서 $j \in N_i$이면 $i + j$는 홀수이다($1 + 2$, $1 + 6$, $2 + 3$, $2 + 5$, $3 + 4$, $4 + 5$, $4 + 9$, $5 + 6$, $5 + 8$, $6 + 7$, $7 + 8$, $8 + 9$가 이웃의 짝 전부이다). 따라서 $i + j$가 짝수이면 $h_{i,j} = 0$이고, (1)의 (ii), (iii)에 의해 $H$는 정칙 연쇄가 아니며 $(H^n)_{n \ge 0}$은 수렴하지 않는다.

$d_i = g_i$로 두고 (2)의 조건을 확인한다. $j \in N_i$이면 $i \in N_j$이므로 $g_i h_{i,j} = 1 = g_j h_{j,i}$이고, $j \notin N_i$이면 $i \notin N_j$이므로 양변이 모두 $0$이다. $s = 2 + 3 + 2 + 3 + 4 + 3 + 2 + 3 + 2 = 24$이므로 (2)의 (ii)에 의해 $w = \tfrac{1}{24}(g_1, \dots, g_9)$이다.

**(6)의 증명.** $r \ge 3$이므로 아래의 번호들은 겹치지 않는다. $1$번째 행에서 $0$이 아닌 성분은 $a_{1,2} = p$와 $a_{1,r} = 1 - p$이고 $2 \ne r$이며, $r$번째 행에서는 $a_{r,1} = p$와 $a_{r,r-1} = 1 - p$이고 $1 \ne r - 1$이다. $2 \le k \le r - 1$이면 $k$번째 행에서 $0$이 아닌 성분은 $a_{k,k+1} = p$와 $a_{k,k-1} = 1 - p$이다. 순서의 성질 (3)의 (i)에 의해 $1 - p > 0$이므로 성분은 모두 $0$ 이상이고, 각 행에서 $0$이 아닐 수 있는 성분은 두 자리뿐이므로, (H6)으로 그 가운데 한 항을 떼어 내고 나머지 열에 (H7)을 쓰면 행의 합은 $p + (1 - p) = 1$이다. 열도 같다. $1$번째 열에서 $0$이 아닌 성분은 $a_{2,1} = 1 - p$와 $a_{r,1} = p$, $r$번째 열에서는 $a_{r-1,r} = p$와 $a_{1,r} = 1 - p$, $2 \le j \le r - 1$이면 $j$번째 열에서는 $a_{j-1,j} = p$와 $a_{j+1,j} = 1 - p$이고, 행과 같은 방법으로 각 열의 합은 $1$이다. 따라서 $A$는 이중확률행렬이다.

(i) $k \le r - 1$이면 $a_{k,k+1} = p > 0$이고 $a_{r,1} = p > 0$이므로 각 상태에서 다음 번호로, $r$에서 $1$로 갈 수 있다. $i \le j$이면 $j - i$에 대한 귀납법과 갈 수 있는 상태의 (1), (2)로 $i$에서 $j$로 갈 수 있다. $i > j$이면 $i$에서 $r$로, $r$에서 $1$로, $1$에서 $j$로 갈 수 있으므로 다시 (2)로 $i$에서 $j$로 갈 수 있다. 따라서 $A$는 에르고딕 연쇄이고, 에르고딕 연쇄의 고정 벡터의 (6)에 의해 모든 $j$에서 $w_j = \tfrac{1}{r}$이다.

(ii) $r$이 짝수라 하자. $0$이 아닐 수 있는 성분은 $a_{k,k+1}$, $a_{k+1,k}$($1 \le k \le r - 1$)와 $a_{r,1}$, $a_{1,r}$이고, 그 번호의 합 $2k + 1$과 $r + 1$은 모두 홀수이다. 따라서 $i + j$가 짝수이면 $a_{i,j} = 0$이고, (1)의 (ii), (iii)에 의해 $A$는 정칙 연쇄가 아니며 $(A^n)_{n \ge 0}$은 수렴하지 않는다.
:::

## 예시와 반례

:::example[에렌페스트 모형의 고정 확률벡터를 곱으로 확인하기]
(3)의 $w$에 $E$를 곱해 보면 각 성분은 들어오는 두 흐름의 합입니다. 상태 $1$로 들어오는 것은 상태 $2$에서뿐이므로 $(wE)_1 = \tfrac{4}{16} \cdot \tfrac{1}{4} = \tfrac{1}{16}$이고, 상태 $2$에는 $1$과 $3$에서 들어오므로
$$
\begin{aligned}
(wE)_2 &= \tfrac{1}{16} \cdot 1 + \tfrac{6}{16} \cdot \tfrac{2}{4} \\
&= \tfrac{1}{16} + \tfrac{3}{16} = \tfrac{4}{16}
\end{aligned}
$$
이며, 상태 $3$에는 $2$와 $4$에서 들어오므로 $(wE)_3 = \tfrac{4}{16} \cdot \tfrac{3}{4} + \tfrac{4}{16} \cdot \tfrac{3}{4} = \tfrac{6}{16}$입니다. 같은 계산으로 $(wE)_4 = \tfrac{6}{16} \cdot \tfrac{2}{4} + \tfrac{1}{16} \cdot 1 = \tfrac{4}{16}$, $(wE)_5 = \tfrac{4}{16} \cdot \tfrac{1}{4} = \tfrac{1}{16}$이고 $wE = w$입니다. 이 값은 공 네 개를 두 항아리에 하나씩 동전을 던져 넣을 때 첫째 항아리에 공이 $0, 1, 2, 3, 4$개일 확률 $\tfrac{1}{16}, \tfrac{4}{16}, \tfrac{6}{16}, \tfrac{4}{16}, \tfrac{1}{16}$과 같습니다.
:::

:::example[상태가 셋인 원 위의 걸음의 제곱]
(6)에서 $r = 3$이면 $r$은 홀수이므로 (6)의 (ii)는 아무것도 말하지 않습니다. 이때는 직접 계산할 수 있습니다. $A^2$의 $(1, 1)$ 성분은 $1 \to 2 \to 1$과 $1 \to 3 \to 1$에서 $p(1 - p) + (1 - p)p = 2p(1 - p)$, $(1, 2)$ 성분은 $1 \to 3 \to 2$에서 $(1 - p)^2$, $(1, 3)$ 성분은 $1 \to 2 \to 3$에서 $p^2$이고, 다른 행도 번호를 돌려 같은 값이 나옵니다. $0 < p < 1$이므로 이 값들은 모두 양수이고 $A^2 > O$입니다. 따라서 상태가 셋인 원 위의 걸음은 정칙 연쇄입니다. 예를 들어 $p = \tfrac{1}{3}$이면 첫째 행은 $\begin{pmatrix} \tfrac{4}{9} & \tfrac{4}{9} & \tfrac{1}{9} \end{pmatrix}$이고 그 합은 $1$입니다.
:::

:::counterexample[상세 균형 조건이 성립하지 않는 에르고딕 연쇄]
(2)는 고정 벡터를 찾는 충분조건이고, 에르고딕 연쇄라고 해서 이 조건을 만족하는 $d$가 있는 것은 아닙니다. (6)에서 $r = 3$, $p \ne \tfrac{1}{2}$로 두고 양수 $d_1, d_2, d_3$가 (2)의 조건을 만족한다고 해 봅시다. 짝 $(1, 2)$, $(2, 3)$, $(3, 1)$에서
$$
\begin{aligned}
d_1 p &= d_2 (1 - p), \\
d_2 p &= d_3 (1 - p), \\
d_3 p &= d_1 (1 - p)
\end{aligned}
$$
이고, 세 등식을 곱해 $d_1 d_2 d_3 > 0$으로 나누면 $p^3 = (1 - p)^3$입니다. $p$와 $1 - p$는 양수이고, $p < 1 - p$이면 $p^3 < (1 - p)^3$, $p > 1 - p$이면 $p^3 > (1 - p)^3$이므로 $p = 1 - p$, 곧 $p = \tfrac{1}{2}$이 되어 가정과 어긋납니다. 그런데도 이 연쇄는 (6)의 (i)에 의해 에르고딕 연쇄이고 $w = \begin{pmatrix} \tfrac{1}{3} & \tfrac{1}{3} & \tfrac{1}{3} \end{pmatrix}$입니다. 한 방향으로 도는 흐름 $\tfrac{1}{3}p$와 거꾸로 도는 흐름 $\tfrac{1}{3}(1 - p)$가 다르지만, 상태마다 들어오는 흐름의 합 $\tfrac{1}{3}p + \tfrac{1}{3}(1 - p)$와 나가는 흐름의 합이 같습니다.
:::

:::counterexample[세 상태를 차례로 도는 연쇄]
(1)의 가정은 정칙 연쇄가 아님을 보이는 충분조건이고, 정칙 연쇄가 아닌 에르고딕 연쇄가 모두 이 가정을 만족하지는 않습니다. $3 \times 3$ 행렬 $Y$를 $y_{1,2} = y_{2,3} = y_{3,1} = 1$, 나머지 성분은 $0$으로 정하면 $Y$는 전이행렬이고, $1 \to 2 \to 3 \to 1$을 따라 모든 상태에서 모든 상태로 갈 수 있으므로 에르고딕 연쇄입니다. $y_{3,1} = 1$이고 $3 + 1$은 짝수이므로 (1)의 가정은 성립하지 않습니다. 곱의 공식으로 $Y^2$는 $(1, 3)$, $(2, 1)$, $(3, 2)$ 성분이 $1$이고 나머지가 $0$인 행렬, $Y^3 = I_3$입니다. 자연수 $q$를 $q = 3m + c$($c \in \{0, 1, 2\}$)로 쓰면 $Y^q = (Y^3)^m Y^c = Y^c$이고, $I_3$, $Y$, $Y^2$는 모두 $0$인 성분을 가지므로 $Y$는 정칙 연쇄가 아닙니다.
:::

## 확인 질문

:::check[원 위의 걸음에서 r = 4 이면 상태 1 에서 상태 3 으로 홀수 단계에 갈 수 있는가?]
없습니다. $r = 4$이면 $0$이 아닐 수 있는 성분은 $a_{1,2}$, $a_{2,1}$, $a_{2,3}$, $a_{3,2}$, $a_{3,4}$, $a_{4,3}$, $a_{4,1}$, $a_{1,4}$이고 번호의 합은 $3$, $5$, $7$, $5$로 모두 홀수이므로 (1)의 가정이 성립합니다. 그러면 $n$이 홀수이면 $n + 1 + 3$이 홀수이므로 (1)의 (i)에 의해 $(A^n)_{1,3} = 0$입니다. 두 단계에는 갈 수 있습니다. $1 \to 2 \to 3$의 곱 $p \cdot p$와 $1 \to 4 \to 3$의 곱 $(1 - p)(1 - p)$를 더해 $(A^2)_{1,3} = p^2 + (1 - p)^2 > 0$입니다.
:::

:::check[미로 속의 쥐가 오래 돌아다니면 가운데 방(상태 5)에 머무는 시각의 비율은 얼마에 가까워지는가?]
$\tfrac{1}{6}$입니다. (5)에 의해 $H$는 에르고딕 연쇄이고 $w_5 = \tfrac{4}{24} = \tfrac{1}{6}$이므로, [[law-of-large-numbers-for-ergodic-chains|에르고딕 연쇄의 큰 수의 법칙]]의 (4)에 의해 처음 방이 어디이든 시각 $0, \dots, n - 1$ 가운데 상태 $5$에 머문 횟수를 $n$으로 나눈 값이 $\tfrac{1}{6}$에서 $\varepsilon$ 이상 떨어질 확률은 $0$으로 갑니다. 문이 네 개인 가운데 방이 문이 둘인 모퉁이 방($\tfrac{1}{12}$)의 두 배입니다. $H^n$ 자체는 (5)에 의해 수렴하지 않으므로, 이것은 "$n$단계 뒤에 상태 $5$에 있을 확률이 $\tfrac{1}{6}$에 가까워진다"는 말이 아닙니다. 예를 들어 상태 $1$에서 출발하면 $n$이 홀수일 때 $n + 1 + 5$가 홀수이므로 (1)의 (i)에 의해 $(H^n)_{1,5} = 0$입니다($H$의 $0$이 아닌 성분은 번호의 합이 모두 홀수이므로 $H$는 (1)의 가정을 만족합니다).
:::
