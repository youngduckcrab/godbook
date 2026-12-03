---
title: 에렌페스트 모형
title_en: Ehrenfest Model
aliases: [에렌페스트 항아리 모형, Ehrenfest urn model, Ehrenfest model]
kind: definition
field: probability
msc: ["60J10", "82C41"]
level: undergrad
summary: 두 항아리에 나뉜 공 M 개 가운데 하나를 같은 확률로 골라 다른 항아리로 옮기는 연쇄의 전이행렬 E_M 을 정하고, E_M 이 에르고딕 연쇄이지만 정칙 연쇄가 아니며, 이항계수 C(M, k − 1) 이 상세 균형 조건을 만족해 고정 확률벡터가 w_k = C(M, k − 1)/2^M 인 가역 연쇄라는 것을 증명한다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, sum-over-a-finite-set, matrix, matrix-power-as-path-sum, stochastic-matrix, power-of-linear-map, limit-of-matrix-sequence, accessible-states, ergodic-and-regular-chains, fixed-vector-of-a-regular-chain, fixed-vector-of-an-ergodic-chain, examples-of-transition-matrices, examples-of-ergodic-chains, reversible-chain, binomial-coefficient, number-of-subsets-of-given-size, random-walk-on-a-graph]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 11.1절 Introduction 의 Example 11.8 (p.410); 11.3절 Ergodic Markov Chains 의 Example 11.17 (p.433)과 Example 11.23 (p.441–442); 11.5절 Mean First Passage Time 의 Example 11.28 (p.461)과 소절 Reversibility (p.463); 11.3절 연습문제 15 (p.444); 11.3절 Example 11.16 (p.433), 11.3절 연습문제 6, 12 (p.443)
    checked: original
    note: "출처의 Example 11.8(p.410)은 두 항아리에 공 네 개를 두고 'one of the four balls is chosen at random and moved from the urn that it is in into the other urn' 하는 연쇄를 세우고 첫째 항아리의 공의 수를 상태로 삼는다(상태 0–4). Example 11.17(p.433)은 상태 0 에서 시작하면 짝수 번 뒤에는 0, 2, 4 에, 홀수 번 뒤에는 1, 3 에 있으므로 'ergodic but not regular' 라 하고, Example 11.23(p.441–442)은 프로그램으로 w = (.0625 .2500 .3750 .2500 .0625) 를 얻은 뒤 이것이 이항분포 1/16, 4/16, 6/16, 4/16, 1/16 임을 공 하나하나가 두 항아리를 오간다는 직관으로 맞힌다. 같은 대목의 'the proportion of times in state 1 is .375' 에서 .375 는 상태 2 의 값이다. Example 11.28(p.461)은 공이 2n 개인 일반의 경우의 전이확률 p_{i,i−1} = i/2n, p_{i,i+1} = 1 − i/2n 을 적고 'an ergodic, non-regular Markov chain (see Exercise 15)' 이라 한 뒤 w_i = C(2n, i)/2^{2n} 이 맞다는 것을 'It is easy to check' 라고만 한다. 소절 Reversibility(p.463)는 역방향 전이확률 p*_{i,i−1} 을 계승으로 계산해 p_{i,i−1} 과 같음을 보이고 'Similar calculations for the other transition probabilities show that P* = P' 라 하며, 에렌페스트 모형에서 가역의 조건(출처는 이 조건에 이름을 붙이지 않는다)이 w_i p_{i,i−1} = w_{i−1} p_{i−1,i} 가 된다고 적는다. 11.3절 연습문제 15(p.444)는 Example 11.8 이 에르고딕이지만 정칙이 아니고 고정 확률벡터가 이항분포임을 보이라고 한다. 이 항목은 공의 수를 짝수로 제한하지 않고 아무 자연수 M 으로 두며, 상태 k 를 첫째 항아리에 공이 k − 1 개 있는 것으로 읽어 상태에 1 부터 번호를 붙인다. (3)의 증명은 출처의 계승 계산 대신 이항계수의 대칭과 흡수 등식으로 한다. 확인 질문 '공이 여섯 개일 때 공이 반씩 나뉘어 있을 확률은?' 의 값은 Example 11.28 의 w_i 에 2n = 6, i = 3 을 넣은 것이다. 반례 '0 인 자리가 같아도 고정 확률벡터는 다르다' 의 B 는 11.3절 연습문제 12(p.443)의 양 끝에서 되돌아오는 걸음과 같은 연쇄이다. (4)의 E_1 은 출처 Example 11.16(p.433)의 행렬이고, 11.3절 연습문제 6(p.443)은 그 행렬(연습문제 3 에서 a = b = 1)이 에르고딕이지만 정칙이 아니며 Pⁿ 이 극한을 갖지 않음을 보이라고 한다. (2)를 M = 1 에 쓴 결론과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 고정 확률벡터와 상세 균형 계산 넷(D, T, E_3, E_6)을 다시 하고 일반 그래프 진술의 출처 검색을 확인."
added: 2026-12-03
---

:::statement
전이행렬, 상태, 확률벡터는 [[stochastic-matrix|확률벡터와 전이행렬]]의 것이고, 거듭제곱 $P^n$($n$은 $0$ 이상인 정수)은 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 행렬의 거듭제곱, 0부터 번호가 붙은 행렬열의 수렴은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이다. "갈 수 있다"는 [[accessible-states|갈 수 있는 상태]]의 것이고, 에르고딕 연쇄와 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 것이다. 고정 행벡터와 고정 확률벡터는 [[fixed-vector-of-a-regular-chain|정칙 연쇄의 고정 벡터]]의 것이고, 에르고딕 연쇄의 고정 확률벡터 $w$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)의 것이다. 상세 균형 조건은 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (2)의 것이고, 가역 연쇄는 [[reversible-chain|가역 연쇄]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 아래에서 $M$은 자연수이다.

**에렌페스트 모형.** $(M + 1) \times (M + 1)$ 행렬 $E_M$을

- $1 \le k \le M$인 정수 $k$에서 $e_{k,k+1} = (M - k + 1)/M$,
- $2 \le k \le M + 1$인 정수 $k$에서 $e_{k,k-1} = (k - 1)/M$,
- 나머지 성분은 $0$

으로 정하고, $E_M$을 공이 $M$개인 **에렌페스트 모형**(Ehrenfest model)의 전이행렬이라 한다. 상태 $k$는 두 항아리 가운데 첫째 항아리에 공이 $k - 1$개 있는 것으로 읽는다. 한 단계마다 공 $M$개 가운데 하나를 같은 확률로 골라 다른 항아리로 옮긴다.

다음이 성립한다. 아래에서 $i$, $j$, $k$는 상태, 곧 $\{1, \dots, M + 1\}$의 원소이다.

1. (전이행렬) $E_M$은 전이행렬이다. $e_{i,j} > 0$인 것은 정확히 $j = i + 1$이거나 $j = i - 1$일 때이다. [[examples-of-transition-matrices|전이행렬의 예]]의 (4)의 $5 \times 5$ 행렬 $E$는 $E_4$이다.
2. (에르고딕 연쇄이지만 정칙 연쇄가 아니다) $E_M$은 에르고딕 연쇄이다. $E_M$은 정칙 연쇄가 아니고, 0부터 번호가 붙은 행렬열 $(E_M^n)_{n \ge 0}$은 수렴하지 않는다. $n + i + j$가 홀수이면 $(E_M^n)_{i,j} = 0$이다.
3. (이항계수와 상세 균형 조건) $1 \le k \le M$인 정수 $k$에서
   $$
   \begin{aligned}
   &C(M, k - 1)\, e_{k,k+1} \\
   &\quad = C(M - 1, k - 1) \\
   &\quad = C(M, k)\, e_{k+1,k}
   \end{aligned}
   $$
   이다. 따라서 양수 $C(M, 0), C(M, 1), \dots, C(M, M)$은 $E_M$의 상세 균형 조건을 만족하고, $E_M$은 가역 연쇄이며 모든 상태 $k$에서
   $$
   w_k = \frac{C(M, k - 1)}{2^M}
   $$
   이다.
4. (공이 하나 또는 둘) $E_1 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이다. $E_1$과 $E_2$는 각각 꼭짓점이 둘인 그래프와 꼭짓점 셋을 한 줄로 이은 그래프 위의 [[random-walk-on-a-graph|무작위 걷기]]의 전이행렬이다.
:::

:::english
Transition matrices, states and probability vectors are as in the entry on probability vectors and transition matrices; the power $P^n$ ($n$ a nonnegative integer) is the matrix power of the entry on powers of linear maps and matrices, and convergence of matrix sequences indexed from 0 is as in the entry on limits of matrix sequences. "It is possible to go" is as in the entry on accessible states, and ergodic and regular chains are as in the entry on ergodic chains and regular chains. Fixed row vectors and fixed probability vectors are as in the entry on fixed vectors of a regular chain, and the fixed probability vector $w$ of an ergodic chain is as in (1) of the entry on fixed vectors of an ergodic chain. Detailed balance is as in (2) of the entry on examples of ergodic chains, reversible chains are as in the entry on reversible chains, and the binomial coefficient $C(n, k)$ is as in the entry on binomial coefficients. Below, $M$ is a natural number.

**Ehrenfest model.** Define the $(M + 1) \times (M + 1)$ matrix $E_M$ by

- $e_{k,k+1} = (M - k + 1)/M$ for integers $1 \le k \le M$,
- $e_{k,k-1} = (k - 1)/M$ for integers $2 \le k \le M + 1$,
- all other entries $0$,

and call $E_M$ the transition matrix of the **Ehrenfest model** with $M$ balls. State $k$ is read as "the first of two urns holds $k - 1$ balls". At each step one of the $M$ balls is chosen with equal probability and moved to the other urn.

The following hold. Below, $i$, $j$, $k$ are states, that is, elements of $\{1, \dots, M + 1\}$.

1. (Transition matrix) $E_M$ is a transition matrix. $e_{i,j} > 0$ exactly when $j = i + 1$ or $j = i - 1$. The $5 \times 5$ matrix $E$ of (4) of the entry on examples of transition matrices is $E_4$.
2. (Ergodic but not regular) $E_M$ is an ergodic chain. $E_M$ is not a regular chain, and the matrix sequence $(E_M^n)_{n \ge 0}$ indexed from 0 does not converge. If $n + i + j$ is odd, then $(E_M^n)_{i,j} = 0$.
3. (Binomial coefficients and detailed balance) For integers $1 \le k \le M$,
   $$
   \begin{aligned}
   &C(M, k - 1)\, e_{k,k+1} \\
   &\quad = C(M - 1, k - 1) \\
   &\quad = C(M, k)\, e_{k+1,k}.
   \end{aligned}
   $$
   Hence the positive numbers $C(M, 0), C(M, 1), \dots, C(M, M)$ satisfy detailed balance for $E_M$, $E_M$ is a reversible chain, and for every state $k$
   $$
   w_k = \frac{C(M, k - 1)}{2^M}.
   $$
4. (One or two balls) $E_1 = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. $E_1$ and $E_2$ are the transition matrices of the random walks on the graph with two vertices and on the graph that joins three vertices in a row, respectively.
:::

## 직관

공 하나만 따라가 보면, 매 단계 $\tfrac{1}{M}$의 확률로 골라져 반대쪽 항아리로 건너갑니다. 오래 지나면 공마다 어느 항아리에 있는지가 반반이 되리라 짐작할 수 있고, 그러면 첫째 항아리의 공의 수는 동전 $M$개를 던져 앞면의 수를 센 것과 같은 분포, 곧 $C(M, k - 1)/2^M$이 됩니다. (3)은 이 짐작을 상세 균형 조건으로 확인합니다. 첫째 항아리에 공이 $k - 1$개인 상태에서 하나 늘어나는 흐름과 $k$개인 상태에서 하나 줄어드는 흐름이 같은 수 $C(M - 1, k - 1)/2^M$입니다.

공이 늘거나 줄거나 둘 중 하나이므로 첫째 항아리의 공의 수는 매 단계 짝홀이 바뀝니다. 그래서 정칙 연쇄가 될 수 없고, $E_M^n$은 짝수 단계와 홀수 단계에서 다른 모양을 오가며 수렴하지 않습니다.

## 증명

:::idea
(1)은 행마다 두 성분의 합이 $1$이라는 것, (2)는 한 칸씩 움직이는 경로와 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 짝홀 보조정리이다. (3)의 등식은 이항계수의 대칭과 흡수 등식 $k \cdot C(M, k) = M \cdot C(M - 1, k - 1)$이고, 합 $2^M$은 이항계수의 행의 합이다.
:::

:::proof
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 [[order-properties-of-reals|실수의 순서의 성질]]의 번호로, 실수의 열의 합은 [[finite-sum-of-vectors|벡터의 유한 합]]의 번호로, 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호로 인용한다. 정수의 곱과 합은 (K7)에 의해 실수로 계산해도 같다. $r = M + 1 \ge 2$로 둔다.

**(1)의 증명.** $1 \le k \le M$이면 $M - k + 1 \ge 1$이고 $2 \le k \le M + 1$이면 $k - 1 \ge 1$이므로, $M > 0$과 순서의 성질 (6)의 (i), (4)의 (i)에 의해 정의에 적힌 성분은 모두 양수이고 나머지는 $0$이다. 따라서 성분은 모두 $0$ 이상이고, $e_{i,j} > 0$인 것은 정확히 $j = i \pm 1$일 때이다. $k$번째 행의 합은 유한집합 위의 합의 (2)의 (ii)에 의해 $\sum_{j \in \{1, \dots, M+1\}} e_{k,j}$이고, (5)의 (iii)에 의해 양수인 성분이 놓인 열의 집합 위의 합과 같으며, 그 집합의 원소가 하나나 둘이므로 (1)의 (iii)과 (5)의 (i)로 계산한다. 첫째 행에는 양수인 성분이 $e_{1,2} = \tfrac{M}{M} = 1$ 하나뿐이고, $(M + 1)$번째 행에는 $e_{M+1,M} = \tfrac{M}{M} = 1$ 하나뿐이다. $2 \le k \le M$이면 $k$번째 행의 양수인 성분은 둘이고
$$
\begin{aligned}
&e_{k,k-1} + e_{k,k+1} \\
&\quad = \frac{(k - 1) + (M - k + 1)}{M} \\
&\quad = \frac{M}{M} = 1
\end{aligned}
$$
이다. 따라서 $E_M$은 전이행렬이다. $M = 4$이면 $e_{k,k+1} = \tfrac{5 - k}{4}$, $e_{k,k-1} = \tfrac{k - 1}{4}$이고 나머지는 $0$이므로 [[matrix|행렬]]의 (2)에 의해 $E_4 = E$이다.

**(2)의 증명.** 상태 $i$, $j$를 잡는다. $i \le j$이면 $n = j - i$와 $\omega(t) = i + t$($0 \le t \le n$)로, $i > j$이면 $n = i - j$와 $\omega(t) = i - t$로 둔다. 어느 쪽이든 $\omega(0) = i$, $\omega(n) = j$이고 $\omega$의 값은 $i$와 $j$ 사이에 있으므로 상태이며, $1 \le t \le n$에서 $\omega(t) = \omega(t - 1) \pm 1$이므로 (1)에 의해 $e_{\omega(t-1), \omega(t)} > 0$이다. [[accessible-states|갈 수 있는 상태]]의 (3)의 (i)에 의해 $i$에서 $j$로 갈 수 있다. 따라서 $E_M$은 에르고딕 연쇄이다.

$i + j$가 짝수이면 $j \ne i \pm 1$이므로(그렇다면 $i + j = 2i \pm 1$은 홀수이다) (1)에 의해 $e_{i,j} = 0$이다. $r \ge 2$이므로 [[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (1)의 짝홀 보조정리에 의해 $n + i + j$가 홀수이면 $(E_M^n)_{i,j} = 0$이고, $E_M$은 정칙 연쇄가 아니며, $(E_M^n)_{n \ge 0}$은 수렴하지 않는다.

**(3)의 증명.** $1 \le k \le M$이라 하자. [[binomial-coefficient|이항계수]]의 (4)의 흡수 등식을 $n = M \ge 1$에 쓰면 $k \cdot C(M, k) = M \cdot C(M - 1, k - 1)$이다. 또 (3)의 대칭에 의해 $C(M, k - 1) = C(M, M - k + 1)$이고, 흡수 등식을 $M - k + 1$에 쓰면
$$
\begin{aligned}
&(M - k + 1)\, C(M, M - k + 1) \\
&\quad = M \cdot C(M - 1, M - k) \\
&\quad = M \cdot C(M - 1, k - 1)
\end{aligned}
$$
이다. 마지막 등호는 $(M - 1) - (M - k) = k - 1$이므로 대칭 (3)을 $n = M - 1$에 쓴 것이다. 따라서 두 정수의 등식
$$
\begin{aligned}
&C(M, k - 1)(M - k + 1) \\
&\quad = M \cdot C(M - 1, k - 1) \\
&\quad = C(M, k) \cdot k
\end{aligned}
$$
를 얻고, 세 변에 $M^{-1}$을 곱하면 곱의 결합법칙과 (K8)의 (iii)의 $MM^{-1} = 1$에 의해 진술의 등식이 된다.

$d_k = C(M, k - 1)$($1 \le k \le M + 1$)로 두면 이항계수의 (2)에 의해 $0 \le k - 1 \le M$이므로 $d_k$는 자연수이고 양수이다. 상태 $i$, $j$에서 $d_i e_{i,j} = d_j e_{j,i}$를 보인다. $i = j$이면 양변이 같다. $j = i + 1$이면 위의 등식에서 $k = i$로 둔 것이고, $j = i - 1$이면 $k = j$로 둔 것의 양변을 바꾼 것이다. 그 밖이면 (1)에 의해 $e_{i,j} = e_{j,i} = 0$이므로 (K9)에 의해 양변이 $0$이다. 따라서 $d_1, \dots, d_{M+1}$은 상세 균형 조건을 만족한다. (2)에 의해 $E_M$은 에르고딕 연쇄이므로 [[reversible-chain|가역 연쇄]]의 (2)에 의해 $E_M$은 가역 연쇄이고 $w = \tfrac{1}{s}\, d$이다. 여기서 $s = d_1 + \cdots + d_{M+1}$이다.

$s$를 계산한다. 유한집합 위의 합의 (2)의 (ii)에 의해 $s = \sum_{x \in \{1, \dots, M+1\}} C(M, x - 1)$이다. $\varphi(y) = y + 1$로 정한 $\varphi : \{0, \dots, M\} \to \{1, \dots, M + 1\}$은 전단사이므로 (3)에 의해 $s = \sum_{y \in \{0, \dots, M\}} C(M, y)$이다. [[number-of-subsets-of-given-size|원소가 k개인 부분집합의 개수]]의 (4)에 의해 이것은 $(\mathbb{Z}, +)$에서의 합 $\sum_{k=0}^{M} C(M, k)$와 같은 수이고, 그 항목의 (3)에 의해 $2^M$이다. 따라서 $w_k = \dfrac{C(M, k - 1)}{2^M}$이다.

**(4)의 증명.** $M = 1$이면 $e_{1,2} = \tfrac{1}{1} = 1$, $e_{2,1} = \tfrac{1}{1} = 1$이고 대각 성분은 $0$이다. 꼭짓점이 둘인 그래프 $(\{1, 2\}, \{\{1, 2\}\})$에서 두 꼭짓점의 차수는 $1$이므로 [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 정의에 의해 그 전이행렬은 $E_1$이다. $M = 2$이면 $e_{1,2} = 1$, $e_{2,1} = e_{2,3} = \tfrac{1}{2}$, $e_{3,2} = 1$이고 나머지는 $0$이다. 그래프 $(\{1, 2, 3\}, \{\{1, 2\}, \{2, 3\}\})$에서 차수는 $1, 2, 1$이고 이웃은 $\Gamma(1) = \{2\}$, $\Gamma(2) = \{1, 3\}$, $\Gamma(3) = \{2\}$이므로 그 전이행렬은 $E_2$이다.
:::

## 예시와 반례

:::example[공이 세 개인 에렌페스트 모형]
$M = 3$이면
$$
E_3 = \begin{pmatrix} 0 & 1 & 0 & 0 \\ \tfrac{1}{3} & 0 & \tfrac{2}{3} & 0 \\ 0 & \tfrac{2}{3} & 0 & \tfrac{1}{3} \\ 0 & 0 & 1 & 0 \end{pmatrix}
$$
이고, (3)에 의해 $w = \tfrac{1}{8}(1, 3, 3, 1)$입니다. 상세 균형 조건을 직접 보면 $w_1 e_{1,2} = \tfrac{1}{8} = w_2 e_{2,1}$, $w_2 e_{2,3} = \tfrac{3}{8} \cdot \tfrac{2}{3} = \tfrac{1}{4} = w_3 e_{3,2}$, $w_3 e_{3,4} = \tfrac{1}{8} = w_4 e_{4,3}$입니다. 이 흐름 $\tfrac{1}{8}$, $\tfrac{1}{4}$, $\tfrac{1}{8}$은 (3)의 $C(2, k - 1)/2^3$, 곧 $\tfrac{1}{8}, \tfrac{2}{8}, \tfrac{1}{8}$입니다. 공의 수가 홀수여도 가운데 두 상태가 같은 확률을 갖습니다.
:::

:::counterexample[0 인 자리가 같아도 고정 확률벡터는 다르다]
[[examples-of-ergodic-chains|에르고딕 연쇄의 예]]의 (4)의 $B$와 $E_4$는 $0$인 성분의 자리가 같습니다. 둘 다 정확히 $|i - j| = 1$인 자리만 양수입니다. 그래서 갈 수 있는 상태, 에르고딕 연쇄인지, 정칙 연쇄인지는 같습니다. 그러나 $B$의 고정 확률벡터는 $\tfrac{1}{8}(1, 2, 2, 2, 1)$이고 $E_4$의 것은 $\tfrac{1}{16}(1, 4, 6, 4, 1)$입니다. 고정 확률벡터는 $0$인 자리만으로 정해지지 않고, 양수인 성분의 크기에 달려 있습니다. $E_4$는 $e_{2,1} = \tfrac{1}{4} \ne \tfrac{3}{4} = e_{2,3}$이므로 이웃으로 같은 확률로 옮겨 가는 그래프 위의 무작위 걷기가 아닙니다.
:::

## 확인 질문

:::check[공이 여섯 개일 때 공이 반씩 나뉘어 있을 확률은?]
첫째 항아리에 공이 $3$개인 상태는 $k = 4$이므로 (3)에 의해 $w_4 = \dfrac{C(6, 3)}{2^6} = \dfrac{20}{64} = \dfrac{5}{16}$입니다. 가장 큰 성분이지만 $\tfrac{1}{2}$보다 작습니다. 모든 공이 한쪽에 있는 두 상태는 각각 $\tfrac{1}{64}$입니다.
:::

:::check[에렌페스트 모형에서 대각 성분이 모두 0 인 것이 정칙 연쇄가 아닌 까닭인가?]
아닙니다. [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 $K_3$ 위의 무작위 걷기도 대각 성분이 모두 $0$이지만 정칙 연쇄입니다. $E_M$이 정칙 연쇄가 아닌 까닭은 $i + j$가 짝수인 모든 자리가 $0$이라는 것, 곧 매 단계 상태 번호의 짝홀이 바뀐다는 것입니다((2)).
:::
