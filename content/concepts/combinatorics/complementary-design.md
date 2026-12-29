---
title: 여설계
title_en: Complementary Design
aliases: [여집합 설계, 블록 설계의 여설계, complementary design, complement of a block design]
kind: theorem
field: combinatorics
msc: ["05B05"]
level: undergrad
summary: 2-(v, k, λ) 설계의 블록을 모두 그 여집합으로 바꾸면, v − k가 2 이상일 때 2-(v, v − k, b − 2r + λ) 설계가 된다. r − λ는 바뀌지 않고, 두 번 바꾸면 처음 설계로 돌아온다.
proof: full
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, integers-modulo-n, matrix-over-a-ring, block-design, design-incidence-matrix]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, p.6. 1.3.2절, p.12"
    checked: original
    note: "p.6 은 블록을 모두 여집합으로 바꾼 것을 complementary design 이라 하고 매개변수는 적지 않는다. p.12 의 Example 1.8 은 점이 일곱 개인 평면의 여설계가 2-(7, 4, 2) 설계라고 적는데, 확인 질문의 식에서 n = 2 인 경우이다."
  - ref: afp-design-theory
    loc: "comp_params_index_pair, BIBD.thy:245; complement_bibd, BIBD.thy:282. complement_incomplete, Block_Designs.thy:134; complement_rep_number, Block_Designs.thy:370"
    checked: original
    note: "comp_params_index_pair 는 두 점을 모두 피하는 블록을 전체에서 빼서 세는 것으로 (1)이다. complement_bibd 는 k ≤ v − 2 를 가정하고 지표가 b + λ − 2r 인 설계라는 것으로, (3)에 해당한다. complement_rep_number 가 (3)의 한 점을 담은 블록의 개수이다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.5절 Problems, 152, p.200"
    checked: original
    note: "2-(n, k, λ) 설계에서 2-(n, n − k, λ′) 설계를 얻으라는 문제이고, λ′ 의 식의 첫 항이 b, 둘째 항이 2r 이므로 (3)의 b − 2r + λ 와 같다. n − k ≥ 2 라는 조건은 적혀 있지 않다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "Corollary 38 뒤의 문단, p.21"
    checked: original
    note: "(91, 81, 72) 설계를 위수 9 인 사영평면의 여설계라고 적는다. 사영평면의 여설계를 묻는 확인 질문에서 n = 9 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(X, (B_t)_{t \in T})$가 $2$-$(v, k, \lambda)$ 설계라 하자. 설계의 뜻과 블록의 개수 $b = |T|$, 한 점을 담은 블록의 개수 $r$는 [[block-design|블록 설계]]의 것이고, 차집합 $X - B_t$는 [[set-operations|집합 연산]]의 것이다. 다음이 성립한다.

1. (두 점을 모두 피하는 블록) 서로 다른 $x, y \in X$마다, $x \notin B_t$이고 $y \notin B_t$인 $t \in T$는 정확히 $b - 2r + \lambda$개이다.
2. (개수의 식) $k(k - 1)(b - 2r + \lambda) = \lambda(v - k)(v - k - 1)$이다.
3. (**여설계**, complementary design) $v - k \ge 2$이면 $(X, (X - B_t)_{t \in T})$는 $2$-$(v, v - k, b - 2r + \lambda)$ 설계이다. 이것을 처음 설계의 여설계라 한다. 여설계의 블록은 $b$개이고 한 점을 담은 블록은 $b - r$개이며, $(b - r) - (b - 2r + \lambda) = r - \lambda$이다.
4. (되돌리기) $v - k \ge 2$이면 여설계의 여설계가 있고, 그것은 처음 설계 $(X, (B_t)_{t \in T})$이다. 처음 설계의 블록이 서로 다른 것은 정확히 여설계의 블록이 서로 다를 때이다.
5. (결합행렬) 점과 첨수를 늘어놓은 같은 순서에 대하여, 처음 설계의 [[design-incidence-matrix|점과 블록의 결합행렬]]이 $N$이면 족 $(X - B_t)_{t \in T}$의 결합행렬은 $J_{v \times b} - N$이다. $J_{v \times b}$는 모든 성분이 $1$인 행렬이다.
6. ($v - k = 1$인 경우) $v - k = 1$이면 $b - 2r + \lambda = 0$이고 $X - B_t$는 모두 원소가 하나인 집합이다. 이때 $(X, (X - B_t)_{t \in T})$는 블록 설계가 아니다.
:::

:::english
Let $(X, (B_t)_{t \in T})$ be a $2$-$(v, k, \lambda)$ design with $b = |T|$ blocks and with $r$ blocks containing each point. The following hold.

1. (Blocks avoiding two points) For any distinct $x, y \in X$ there are exactly $b - 2r + \lambda$ indices $t \in T$ with $x \notin B_t$ and $y \notin B_t$.
2. (Formula for the number) $k(k - 1)(b - 2r + \lambda) = \lambda(v - k)(v - k - 1)$.
3. (**Complementary design**) If $v - k \ge 2$, then $(X, (X - B_t)_{t \in T})$ is a $2$-$(v, v - k, b - 2r + \lambda)$ design. It is called the complementary design of the original design. It has $b$ blocks, each point is contained in $b - r$ blocks, and $(b - r) - (b - 2r + \lambda) = r - \lambda$.
4. (Going back) If $v - k \ge 2$, then the complementary design has a complementary design, and it is the original design $(X, (B_t)_{t \in T})$. The blocks of the original design are distinct if and only if the blocks of the complementary design are distinct.
5. (Incidence matrix) If $N$ is the incidence matrix of points and blocks of the original design, then the incidence matrix of the family $(X - B_t)_{t \in T}$ with respect to the same orderings of points and indices is $J_{v \times b} - N$, where $J_{v \times b}$ is the matrix all of whose entries are $1$.
6. (The case $v - k = 1$) If $v - k = 1$, then $b - 2r + \lambda = 0$ and every $X - B_t$ is a set with one element. In this case $(X, (X - B_t)_{t \in T})$ is not a block design.
:::

## 직관

당번표를 생각해 봅시다. 날마다 당번을 서는 사람의 모임을 적은 표가 있으면, 쉬는 사람의 모임을 적은 표도 저절로 정해집니다. 어느 두 사람이든 함께 당번인 날의 수가 같다면, 함께 쉬는 날의 수도 어느 두 사람이든 같을까요? 사람이 점이고 날마다의 당번이 블록입니다. (1)이 그렇다고 답합니다. 전체 날 $b$일에서 첫째 사람이 당번인 $r$일과 둘째 사람이 당번인 $r$일을 빼면, 둘이 함께 당번인 $\lambda$일을 두 번 뺀 셈이므로 한 번 되돌려 더합니다.

그래서 블록을 모두 여집합으로 바꾸어도 다시 설계가 됩니다. 조건 $v - k \ge 2$는 쉬는 사람이 날마다 둘은 있어야 한다는 뜻입니다. 쉬는 사람이 늘 한 명이면 두 사람이 함께 쉬는 날이 없습니다.

$r - \lambda$가 그대로라는 것은 결합행렬로도 볼 수 있습니다. $NN^T = (r - \lambda)I_v + \lambda J_v$에서 $I_v$의 계수가 $r - \lambda$이고, $N$을 $J_{v \times b} - N$으로 바꾸어도 이 계수는 그대로입니다. 달라질 수 있는 것은 $J_v$의 계수뿐입니다.

## 증명

:::idea
두 점 가운데 하나라도 담은 블록을 세어 전체에서 뺀다. 이 개수가 $1$ 이상이라는 것은 (2)의 식의 오른쪽이 양수라는 데서 얻는다.
:::

:::hint
$x$를 담은 블록의 첨수의 집합과 $y$를 담은 블록의 첨수의 집합은 원소가 $r$개씩이고 교집합의 원소는 $\lambda$개입니다. 합집합의 원소는 몇 개입니까?
:::

:::hint
(3)에서 $b - 2r + \lambda \ge 1$인 까닭을 물어야 합니다. (2)의 양쪽의 부호를 보세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다. $T_x = \{t \in T : x \in B_t\}$이다.

**(1)의 증명.** $|T_x| = |T_y| = r$이고 $|T_x \cap T_y| = \lambda$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 $|T_x \cup T_y| = 2r - \lambda$이다. $x$와 $y$를 모두 피하는 블록의 첨수의 집합은 $T - (T_x \cup T_y)$이고, 같은 항목의 2에 의해 원소가 $b - (2r - \lambda)$개이다.

**(2)의 증명.** 블록 설계의 (1), (2)에 의해 $k(k - 1)b = \lambda v(v - 1)$이고 $k(k - 1)r = \lambda k(v - 1)$이다. 따라서
$$
\begin{aligned}
&k(k - 1)(b - 2r + \lambda) \\
&\quad = \lambda\bigl(v(v - 1) - 2k(v - 1) \\
&\qquad\quad + k(k - 1)\bigr)
\end{aligned}
$$
이다. 괄호 안은 $v^2 - 2kv + k^2 - v + k = (v - k)^2 - (v - k)$이므로 $(v - k)(v - k - 1)$이다.

**(3)의 증명.** $k \ge 2$이므로 $v > v - k \ge 2$이다. (2)의 오른쪽은 양수이고 $k(k - 1) > 0$이므로 $b - 2r + \lambda \ge 1$이다. 따라서 매개변수가 설계의 조건을 만족한다. 모든 $t$에서 $|X - B_t| = v - k$이다. 서로 다른 $x$, $y$가 모두 $X - B_t$에 드는 것은 $x \notin B_t$이고 $y \notin B_t$라는 것이고, (1)에 의해 그런 $t$는 $b - 2r + \lambda$개이다. 첨수의 집합이 그대로이므로 블록은 $b$개이다. $x \in X - B_t$인 $t$의 집합은 $T - T_x$이고 원소가 $b - r$개이다. 마지막 등식은 계산이다.

**(4)의 증명.** 여설계의 블록의 크기를 $k' = v - k$로 쓰면 $v - k' = k \ge 2$이므로 (3)을 여설계에 쓸 수 있다. $B_t \subseteq X$이므로 $X - (X - B_t) = B_t$이고, 여설계의 여설계는 처음 설계이다. $B_t = B_{t'}$이면 $X - B_t = X - B_{t'}$이고, 같은 등식에 의해 거꾸로도 성립하므로 둘째 문장을 얻는다.

**(5)의 증명.** $(i, j)$ 성분은 $x_i \in X - B_{t_j}$이면 $1$이고 아니면 $0$이다. $N_{i,j}$가 $0$이면 $1$, $1$이면 $0$이므로 $1 - N_{i,j}$와 같다.

**(6)의 증명.** (2)의 오른쪽이 $0$이고 $k(k - 1) \ne 0$이므로 $b - 2r + \lambda = 0$이다. $|X - B_t| = v - k = 1$이고, 설계의 블록의 크기는 $2$ 이상이어야 하며 [[block-design|블록 설계]]의 (3)에 의해 $T \ne \emptyset$이므로 블록 설계가 아니다.
:::

## 예시와 반례

:::example[매개변수가 바뀌지 않는 경우]
$X = \mathbb{Z}_5 \cup \{\infty\}$이고 $\infty$는 $\mathbb{Z}_5$([[integers-modulo-n|법 5의 정수]])에 들지 않는 점이라 합시다. $i \in \mathbb{Z}_5$마다 $\{\infty, i, i + 1\}$과 $\{i, i + 1, i + 3\}$을 블록으로 하면 $2$-$(6, 3, 2)$ 설계입니다. $\infty$와 $i$, $i$와 $i + 1$, $i$와 $i + 2$가 각각 블록 두 개에 함께 드는 것을 보면 됩니다. $r = 5$, $b = 10$이므로 $b - 2r + \lambda = 2$이고 $v - k = 3$입니다. 여설계도 $2$-$(6, 3, 2)$ 설계입니다. $i$마다 $\{\infty, i, i + 1\}$과 $\{i, i + 1, i + 3\}$의 여집합은 차례로 다음과 같습니다.

$$
\begin{aligned}
&\{i + 2, i + 3, i + 4\}, \\
&\{\infty, i + 2, i + 4\}
\end{aligned}
$$

매개변수는 같지만 블록은 다릅니다. $\infty$가 든 블록에서 나머지 두 점의 차가 처음에는 $1$이나 $-1$이고, 여설계에서는 $2$나 $-2$입니다.
:::

:::counterexample[블록에서 점이 하나만 빠지는 경우]
$X = \{1, 2, 3, 4\}$이고 블록이 세 점짜리 부분집합 네 개이면 $2$-$(4, 3, 2)$ 설계입니다. $b = 4$, $r = 3$이므로 $b - 2r + \lambda = 0$입니다. 여집합은 $\{1\}$, $\{2\}$, $\{3\}$, $\{4\}$이고 두 점을 함께 담은 것이 없습니다. (6)의 경우이고 여설계가 없습니다.
:::

## 확인 질문

:::check[위수가 $n$인 유한 사영평면을 설계로 볼 때 여설계의 매개변수는 무엇입니까?]
[[block-design|블록 설계]]의 (8)에 의해 $v = b = n^2 + n + 1$, $k = r = n + 1$, $\lambda = 1$입니다. $v - k = n^2 \ge 4$이므로 여설계가 있습니다. $b - 2r + \lambda = n^2 + n + 1 - 2(n + 1) + 1 = n^2 - n$이므로 $2$-$(n^2 + n + 1, n^2, n^2 - n)$ 설계입니다. $r - \lambda = n$이 그대로인지 보면 $(b - r) - (n^2 - n) = n^2 - n^2 + n = n$입니다.
:::

:::check[$k = 2$인 설계에서 두 점을 모두 피하는 블록의 개수를 (2)로 구하면 얼마입니까?]
$2(b - 2r + \lambda) = \lambda(v - 2)(v - 3)$이므로 $\lambda(v - 2)(v - 3)/2$입니다. $\lambda = 1$이면 블록은 두 점짜리 부분집합 전부이고, 이 수는 나머지 $v - 2$개의 점에서 두 점을 고르는 방법의 수입니다. $v = 3$이면 $0$입니다.
:::
