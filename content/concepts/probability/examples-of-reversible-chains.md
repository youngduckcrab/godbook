---
title: 가역 연쇄의 예
title_en: Examples of Reversible Chains
aliases: [상태가 한 칸씩만 움직이는 연쇄, 삼중대각 전이행렬, birth-death chain, reversible chain examples]
kind: proposition
field: probability
msc: ["60J10"]
level: undergrad
summary: 오즈의 날씨가 가역 연쇄이고, 원 위의 걸음은 p = 1/2 일 때만 가역 연쇄이며, 상태가 한 칸씩만 움직이는 에르고딕 연쇄(삼중대각 전이행렬)는 언제나 가역 연쇄라는 것을 증명한다. 미로 속의 쥐와 양 끝에서 되돌아오는 걸음도 가역 연쇄이다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-product, transpose, stochastic-matrix, mathematical-induction, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, examples-of-transition-matrices, examples-of-regular-chains, examples-of-ergodic-chains, reversed-chain, reversible-chain, random-walk-on-a-graph, ehrenfest-model]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.5절 Mean First Passage Time 의 소절 Reversibility (p.463); 11.5절 연습문제 9, 10 (p.467), 11, 12, 14, 15 (p.468); 11.3절 Example 11.22 (p.440–441), 11.3절 연습문제 9, 12 (p.443)
    checked: original
    note: "출처의 소절 Reversibility(p.463)는 에렌페스트 모형이 가역 연쇄임을 계산하고 'While many of the Markov chains that occur in applications are reversible, this is a very strong condition' 이라 한 뒤 가역이 아닌 연쇄의 예를 연습문제 12(p.468, 'Give an example of a three-state ergodic Markov chain that is not reversible')로 넘긴다. (1)은 11.5절 연습문제 11(p.468, 'Calculate the reverse transition matrix for the Land of Oz example (Example 11.1). Is this chain reversible?')의 답이다. 11.5절 연습문제 14(p.468)는 가역 연쇄에서 i 에서 j 로 가는 평균 시간과 j 에서 i 로 가는 평균 시간이 같은지 묻고 'Hint: Try the Land of Oz example (Example 11.1)' 이라 한다. (2)의 원 위의 걸음은 11.5절 연습문제 9(p.467)의 'random walk on a circle of circumference n' 이고, 그 연습문제는 정칙인 n, 에르고딕인 n, 극한 벡터를 묻는다. 반례 '성분이 모두 양수인 이중확률행렬도 가역 연쇄가 아닐 수 있다' 의 행렬과 (2)의 p ≠ 1/2 인 경우는 연습문제 12 가 묻는 종류의 예이다. 11.5절 연습문제 15(p.468)는 대칭인 에르고딕 연쇄가 가역이라는 것을 보이라고 한다(이 강의의 가역 연쇄의 (3)). 11.5절 연습문제 10(p.467)의 동전 맞추기 놀이(동전 5 개, 한쪽이 모두 가지면 하나를 돌려준다)는 상태가 한 칸씩만 움직이는 연쇄이므로 (3)에 해당한다. (3)의 진술, 곧 0 이 아닌 성분이 대각과 그 바로 옆에만 있는 에르고딕 연쇄가 가역이라는 것은 출처에서 찾지 못했다('reversib', 'reverse transition', 'time reversed', 'tridiagonal', 'only to state', 'i − 1 and i + 1' 로 책 전체를 찾았고 11.3절과 11.5절의 연습문제를 처음부터 읽었다). 출처는 에렌페스트 모형에서 'from state i we can pass only to state i − 1 and i + 1'(p.461)이라 하고 그 모형의 가역성을 계승의 계산으로 보인다. (4)의 B 는 11.3절 연습문제 12(p.443)가 술 취한 사람의 걸음을 양 끝에서 되돌아오게 고친 연쇄이고, H 는 Example 11.22(p.440–441)의 미로 속의 쥐이다. 반례 '성분이 모두 양수인 이중확률행렬도 가역 연쇄가 아닐 수 있다' 에서 C 의 고정 확률벡터가 (1/3, 1/3, 1/3) 인 것은 11.3절 연습문제 9(p.443)의 열의 합이 1 인 3 × 3 전이행렬에 대한 결론과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 고정 확률벡터와 상세 균형 계산 넷(D, T, E_3, E_6)을 다시 하고 일반 그래프 진술의 출처 검색을 확인."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 확률벡터는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 이중확률행렬은 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이고, 에르고딕 연쇄의 고정 확률벡터 $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 것이다. 상세 균형 조건은 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2)의 것이고, 시간을 뒤집은 연쇄 $\widetilde{P}$는 [[reversed-chain|시간을 뒤집은 연쇄]]의 것이며, 가역 연쇄는 [[reversible-chain|가역 연쇄]]의 것이다. 그래프 위의 무작위 걷기 $P_G$는 [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 것이다.

1. (오즈의 날씨) [[examples-of-transition-matrices|전이행렬의 예]]의 (1)의 오즈의 날씨 행렬 $P$는 가역 연쇄이다. $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$이고, $i \ne j$인 모든 상태 $i$, $j$에서 $w_i p_{i,j} = \tfrac{1}{10}$이다.
2. (원 위의 걸음) $r \ge 3$, $0 < p < 1$이고 $A$가 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (6)의 원 위의 걸음이라 하자. $\widetilde{A} = A^T$이다. $A$가 가역 연쇄인 것은 정확히 $p = \tfrac{1}{2}$일 때이다. $p = \tfrac{1}{2}$이면 $A$는 $V = \{1, \dots, r\}$이고 변이 $\{k, k + 1\}$($1 \le k \le r - 1$)과 $\{r, 1\}$인 그래프 $G$ 위의 무작위 걷기 $P_G$이다.
3. (한 칸씩만 움직이는 연쇄) $r \ge 2$이고 $P$가 에르고딕 연쇄인 $r \times r$ 전이행렬이며, $|i - j| \ge 2$인 모든 상태 $i$, $j$에서 $p_{i,j} = 0$이라 하자. 그러면 $1 \le k \le r - 1$인 모든 정수 $k$에서
   $$
   w_k\, p_{k,k+1} = w_{k+1}\, p_{k+1,k}
   $$
   이고, $P$는 가역 연쇄이다.
4. (앞에서 본 연쇄) [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (4)의 양 끝에서 되돌아오는 걸음 $B$와 (5)의 미로 속의 쥐 $H$, [[ehrenfest-model|에렌페스트 모형]]의 $E_M$은 가역 연쇄이다.
:::

:::english
Transition matrices, states and probability vectors are as in the entry on probability vectors and transition matrices, and ergodic and regular chains are as in the entry on ergodic chains and regular chains. Doubly stochastic matrices are as in the entry on fixed vectors of a regular chain, and the fixed probability vector $w$ of an ergodic chain is as in (1) of the entry on fixed vectors of an ergodic chain. Detailed balance is as in (2) of the entry on examples of ergodic chains, the reversed chain $\widetilde{P}$ is as in the entry on reversed chains, and reversible chains are as in the entry on reversible chains. The random walk $P_G$ on a graph is as in the entry on random walks on graphs.

1. (Land of Oz) The Land of Oz weather matrix $P$ of (1) of the entry on examples of transition matrices is a reversible chain. $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$, and $w_i p_{i,j} = \tfrac{1}{10}$ for all states $i \ne j$.
2. (Walk on a circle) Let $r \ge 3$, $0 < p < 1$, and let $A$ be the walk on a circle of (6) of the entry on examples of ergodic chains. Then $\widetilde{A} = A^T$. $A$ is a reversible chain exactly when $p = \tfrac{1}{2}$. If $p = \tfrac{1}{2}$, then $A$ is the random walk $P_G$ on the graph $G$ with $V = \{1, \dots, r\}$ and edges $\{k, k + 1\}$ ($1 \le k \le r - 1$) and $\{r, 1\}$.
3. (Chains that move one step at a time) Let $r \ge 2$, let $P$ be an $r \times r$ transition matrix that is an ergodic chain, and suppose $p_{i,j} = 0$ for all states $i$, $j$ with $|i - j| \ge 2$. Then for every integer $1 \le k \le r - 1$
   $$
   w_k\, p_{k,k+1} = w_{k+1}\, p_{k+1,k},
   $$
   and $P$ is a reversible chain.
4. (Chains seen earlier) The walk $B$ turned around at the ends of (4) and the mouse in the maze $H$ of (5) of the entry on examples of ergodic chains, and $E_M$ of the entry on the Ehrenfest model, are reversible chains.
:::

## 직관

가역 연쇄는 평형에서 모든 변을 두 방향으로 같은 양만큼 건너는 연쇄입니다. 상태가 한 칸씩만 움직이면 $k$와 $k + 1$ 사이의 경계를 넘는 길은 그 변 하나뿐이므로, 평형에서 경계를 오른쪽으로 넘는 흐름과 왼쪽으로 넘는 흐름이 같을 수밖에 없습니다((3)). 원 위의 걸음에서는 한 바퀴 도는 길이 있어서, 모든 상태가 같은 확률을 가져도 시계 방향의 흐름 $\tfrac{p}{r}$과 반대 방향의 흐름 $\tfrac{1 - p}{r}$이 다를 수 있습니다((2)).

## 증명

:::idea
(1)은 흐름 여섯 개의 계산, (2)는 이중확률행렬의 시간을 뒤집은 연쇄가 전치행렬이라는 것이다. (3)은 $f_k = w_k p_{k,k+1} - w_{k+1} p_{k+1,k}$로 두고 $wP = w$의 $k$번째 성분과 $P$의 $k$번째 행의 합에서 $f_k = f_{k-1}$, $f_1 = 0$을 얻는 귀납이다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로, 실수의 열의 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 번호로, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호로, 곱의 성분은 [[matrix-product|행렬의 곱]]의 (2)로 인용한다.

**(1)의 증명.** [[examples-of-regular-chains|정칙 연쇄의 예]]의 (1)에 의해 $P$는 정칙 연쇄이고 $w = \left(\tfrac{2}{5}, \tfrac{1}{5}, \tfrac{2}{5}\right)$이다. [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (1)에 의해 $P$는 에르고딕 연쇄이다. 계산하면
$$
\begin{aligned}
w_1 p_{1,2} &= \tfrac{2}{5} \cdot \tfrac{1}{4}, & w_2 p_{2,1} &= \tfrac{1}{5} \cdot \tfrac{1}{2}, \\
w_1 p_{1,3} &= \tfrac{2}{5} \cdot \tfrac{1}{4}, & w_3 p_{3,1} &= \tfrac{2}{5} \cdot \tfrac{1}{4}, \\
w_2 p_{2,3} &= \tfrac{1}{5} \cdot \tfrac{1}{2}, & w_3 p_{3,2} &= \tfrac{2}{5} \cdot \tfrac{1}{4}
\end{aligned}
$$
이고 여섯 값은 모두 $\tfrac{1}{10}$이다. $i = j$이면 $w_i p_{i,j} = w_j p_{j,i}$는 양변이 같다. 따라서 $w$는 상세 균형 조건을 만족하고, [[reversible-chain|가역 연쇄]]의 (1)에 의해 $P$는 가역 연쇄이다.

**(2)의 증명.** 에르고딕 연쇄의 예의 (6)의 (i)에 의해 $A$는 이중확률행렬이고 에르고딕 연쇄이므로, [[reversed-chain|시간을 뒤집은 연쇄]]의 (6)에 의해 $\widetilde{A} = A^T$이다. 가역 연쇄의 정의에 의해 $A$가 가역 연쇄인 것은 $\widetilde{A} = A$, 곧 [[transpose|전치행렬]]의 정의와 [[matrix|행렬]]의 (2)에 의해 모든 $i$, $j$에서 $a_{j,i} = a_{i,j}$일 때이다.

$A$가 가역 연쇄라 하자. $r \ge 3$이므로 $A$의 정의에서 $(1, 2)$ 성분과 $(2, 1)$ 성분은 각각 $k = 1$에서 정한 $a_{1,2} = p$, $a_{2,1} = 1 - p$뿐이다($(r, 1)$과 $(1, r)$은 $r \ge 3$이므로 이 두 자리가 아니다). 따라서 $p = 1 - p$이고, 양변에 $p$를 더하면 $2p = 1$이므로 (K) 계산 법칙으로 $p = \tfrac{1}{2}$이다.

거꾸로 $p = \tfrac{1}{2}$이라 하자. 그러면 $A$의 성분은 $\{i, j\}$가 $G$의 변일 때 $\tfrac{1}{2}$이고 아닐 때 $0$이다. $r \ge 3$이므로 $\{k, k + 1\}$($1 \le k \le r - 1$)과 $\{r, 1\}$은 원소가 둘인 집합이고 $G$는 그래프이다. 각 꼭짓점 $v$는 정확히 두 변에 속하므로($1$은 $\{1, 2\}$와 $\{r, 1\}$에, $r$은 $\{r - 1, r\}$과 $\{r, 1\}$에, $2 \le v \le r - 1$은 $\{v - 1, v\}$와 $\{v, v + 1\}$에) $\deg_G(v) = 2$이고, 그래프 위의 무작위 걷기의 정의에 의해 $P_G = A$이다. $\{i, j\} = \{j, i\}$이므로 $a_{i,j} = a_{j,i}$이고, $A$는 가역 연쇄이다.

**(3)의 증명.** $1 \le k \le r - 1$에서 $f_k = w_k p_{k,k+1} - w_{k+1} p_{k+1,k}$로 둔다. 상태 $k$에서 $|k - j| \ge 2$인 $j$의 $p_{k,j}$와 $p_{j,k}$는 $0$이므로, 유한집합 위의 합의 (2)의 (ii), (5)의 (iii), (5)의 (i)과 (1)의 (iii)에 의해 $P$의 $k$번째 행의 합과 $wP$의 $k$번째 성분은 $|j - k| \le 1$인 상태 $j$의 항만의 합이다. [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 $wP = w$이다.

*$f_1 = 0$.* $P$의 첫째 행의 합이 $1$이므로 $p_{1,1} + p_{1,2} = 1$이고, $wP = w$의 첫째 성분은 $w_1 p_{1,1} + w_2 p_{2,1} = w_1$이다. 앞의 식에 $w_1$을 곱한 $w_1 p_{1,1} + w_1 p_{1,2} = w_1$과 비교하면 $w_1 p_{1,2} = w_2 p_{2,1}$, 곧 $f_1 = 0$이다.

*$2 \le k \le r - 1$이면 $f_k = f_{k-1}$.* $k$번째 행의 합에서 $p_{k,k-1} + p_{k,k} + p_{k,k+1} = 1$이고, $wP = w$의 $k$번째 성분에서
$$
\begin{aligned}
w_k &= w_{k-1} p_{k-1,k} + w_k p_{k,k} \\
&\quad + w_{k+1} p_{k+1,k}
\end{aligned}
$$
이다. 앞의 식에 $w_k$를 곱한 것과 비교해 $w_k p_{k,k}$를 지우면
$$
\begin{aligned}
w_k p_{k,k-1} + w_k p_{k,k+1} &= w_{k-1} p_{k-1,k} \\
&\quad + w_{k+1} p_{k+1,k}
\end{aligned}
$$
이고, 옮기면 $w_k p_{k,k+1} - w_{k+1} p_{k+1,k} = w_{k-1} p_{k-1,k} - w_k p_{k,k-1}$, 곧 $f_k = f_{k-1}$이다.

$k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $1 \le k \le r - 1$인 모든 $k$에서 $f_k = 0$이고, 이것이 진술의 등식이다. 이제 상태 $i$, $j$에서 $w_i p_{i,j} = w_j p_{j,i}$를 본다. $i = j$이면 양변이 같다. $j = i + 1$이면 $k = i$인 등식이고, $j = i - 1$이면 $k = j$인 등식의 양변을 바꾼 것이다. $|i - j| \ge 2$이면 가정에 의해 $p_{i,j} = p_{j,i} = 0$이므로 (K9)에 의해 양변이 $0$이다. 따라서 $w$는 상세 균형 조건을 만족하고, 가역 연쇄의 (1)에 의해 $P$는 가역 연쇄이다.

**(4)의 증명.** $B$는 에르고딕 연쇄의 예의 (4)에 의해 에르고딕 연쇄이고 $|i - j| \ge 2$이면 $b_{i,j} = 0$이므로 (3)에 의해 가역 연쇄이다. 에르고딕 연쇄의 예의 (5)에 의해 $H$는 에르고딕 연쇄이고 $h_{i,j}$는 $j \in N_i$일 때 $\tfrac{1}{g_i}$, 아닐 때 $0$이므로 $g_i h_{i,j}$는 $j \in N_i$일 때 $1$, 아닐 때 $0$이다. $j \in N_i$인 것은 $i \in N_j$인 것과 같으므로(아홉 집합을 차례로 보면 된다) $g_i h_{i,j} = g_j h_{j,i}$이고, 양수 $g_1, \dots, g_9$가 상세 균형 조건을 만족하므로 가역 연쇄의 (2)에 의해 $H$는 가역 연쇄이다. $E_M$은 [[ehrenfest-model|에렌페스트 모형]]의 (3)에 의해 가역 연쇄이다.
:::

## 예시와 반례

:::example[상태가 한 칸씩만 움직이는 연쇄에서 w 를 비율로 구하기]
$$
D = \begin{pmatrix} \tfrac{1}{2} & \tfrac{1}{2} & 0 \\ \tfrac{1}{4} & \tfrac{1}{4} & \tfrac{1}{2} \\ 0 & \tfrac{1}{3} & \tfrac{2}{3} \end{pmatrix}
$$
는 행의 합이 모두 $1$인 전이행렬이고, $d_{1,2}$, $d_{2,1}$, $d_{2,3}$, $d_{3,2}$가 양수이므로 에르고딕 연쇄이며, $d_{1,3} = d_{3,1} = 0$입니다. (3)에 의해 $w_1 \cdot \tfrac{1}{2} = w_2 \cdot \tfrac{1}{4}$, $w_2 \cdot \tfrac{1}{2} = w_3 \cdot \tfrac{1}{3}$이므로 $w_2 = 2w_1$, $w_3 = \tfrac{3}{2}w_2 = 3w_1$이고, 합이 $1$이 되게 하면
$$
w = \left( \tfrac{1}{6}, \tfrac{1}{3}, \tfrac{1}{2} \right)
$$
입니다. 곱의 공식으로 $wD$의 첫째 성분은 $\tfrac{1}{6} \cdot \tfrac{1}{2} + \tfrac{1}{3} \cdot \tfrac{1}{4} = \tfrac{1}{6}$, 셋째 성분은 $\tfrac{1}{3} \cdot \tfrac{1}{2} + \tfrac{1}{2} \cdot \tfrac{2}{3} = \tfrac{1}{2}$로 맞습니다. 방정식 $wD = w$를 풀지 않고 이웃한 두 성분의 비만으로 $w$를 얻었습니다.
:::

:::counterexample[성분이 모두 양수인 이중확률행렬도 가역 연쇄가 아닐 수 있다]
$$
C = \begin{pmatrix} \tfrac{1}{3} & \tfrac{1}{2} & \tfrac{1}{6} \\ \tfrac{1}{6} & \tfrac{1}{3} & \tfrac{1}{2} \\ \tfrac{1}{2} & \tfrac{1}{6} & \tfrac{1}{3} \end{pmatrix}
$$
은 행의 합과 열의 합이 모두 $1$인 이중확률행렬이고, 성분이 모두 양수이므로 정칙 연쇄, 따라서 에르고딕 연쇄입니다. [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (6)에 의해 $w = \left(\tfrac{1}{3}, \tfrac{1}{3}, \tfrac{1}{3}\right)$이고, $w_1 c_{1,2} = \tfrac{1}{6}$이지만 $w_2 c_{2,1} = \tfrac{1}{18}$이므로 [[reversible-chain|가역 연쇄]]의 (1)에 의해 가역 연쇄가 아닙니다. [[reversed-chain|시간을 뒤집은 연쇄]]의 (6)에 의해 $\widetilde{C} = C^T$이고, 시간을 뒤집으면 $1 \to 2 \to 3 \to 1$로 돌기 쉬운 연쇄가 $1 \to 3 \to 2 \to 1$로 돌기 쉬운 연쇄가 됩니다. 모든 상태에서 모든 상태로 한 단계에 갈 수 있고 고정 확률벡터가 균등해도 가역 연쇄가 아닐 수 있습니다.
:::

## 확인 질문

:::check[r = 3, p = 1/2 인 원 위의 걸음은 어떤 그래프 위의 무작위 걷기인가?]
(2)의 그래프는 $r = 3$이면 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 1\}$로, 세 꼭짓점의 모든 짝을 잇는 완전그래프 $K_3$입니다. 따라서 이 연쇄는 [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 확인 질문 '완전그래프 Kₙ 위의 무작위 걷기는 언제 정칙 연쇄인가?' 에서 $n = 3$인 것이고, 정칙 연쇄입니다. $r = 3$인 원 위의 걸음은 $p$가 무엇이든 같은 자리에 양수가 있지만, 가역 연쇄인 것은 $p = \tfrac{1}{2}$일 때뿐입니다.
:::

:::check[한 칸씩만 움직이는 연쇄 T 의 고정 확률벡터는?]
$$
T = \begin{pmatrix} \tfrac{1}{3} & \tfrac{2}{3} & 0 \\ \tfrac{1}{3} & \tfrac{1}{3} & \tfrac{1}{3} \\ 0 & \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
는 에르고딕 연쇄이고 $t_{1,3} = t_{3,1} = 0$입니다. (3)에 의해 $w_2 = \dfrac{t_{1,2}}{t_{2,1}} w_1 = 2w_1$, $w_3 = \dfrac{t_{2,3}}{t_{3,2}} w_2 = \tfrac{2}{3}w_2 = \tfrac{4}{3}w_1$이므로 $w = \tfrac{1}{13}(3, 6, 4)$입니다. $wT$의 둘째 성분은 $\tfrac{1}{13}\left(3 \cdot \tfrac{2}{3} + 6 \cdot \tfrac{1}{3} + 4 \cdot \tfrac{1}{2}\right) = \tfrac{6}{13}$으로 맞습니다.
:::
