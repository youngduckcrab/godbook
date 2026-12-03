---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 Discrete Conditional Probability, 연습문제 16 (p.152)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 Discrete Conditional Probability, 연습문제 60 (p.161)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 Discrete Conditional Probability, 연습문제 24 (p.153)"
added: 2026-12-03
---

:::exercise[기하 꼴 질량에서 짝수가 주어졌을 때]
$m(n) = (1/2)^n$으로 정한 이산 확률공간 $(\mathbb{N}, m)$에서 $F$를 짝수인 자연수 전체의 집합, $E = \{n \in \mathbb{N} : 4 \le n\}$이라 하자.

1. $P(F)$와 조건부 확률 질량 함수 $m(\cdot \mid F)$의 값을 구하라.
2. $P(E)$와 $P(E \mid F)$를 구하라.
:::

:::solution
[[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $m(n) = (1 - 1/2)(1/2)^{n-1}$이므로, $(\mathbb{N}, m)$은 [[discrete-probability-space-examples|이산 확률공간의 예]]의 (2)($r = 1/2$)의 이산 확률공간이다.

**(1)** 이산 확률공간의 예의 (2)의 (ii)에 의해 $P(F) = \frac{1/2}{1 + 1/2} = \frac{1}{3}$이다. [[conditional-probability|조건부 확률]]의 정의에 의해, 홀수 $n$에서 $m(n \mid F) = 0$이고 자연수 $j$에서
$$
m(2j \mid F) = \frac{(1/2)^{2j}}{1/3} = 3\,(1/4)^j
$$
이다(실수의 거듭제곱의 (2)의 (ii)). 특히 $m(2 \mid F) = 3/4$이다.

**(2)** 이산 확률공간의 예의 (2)의 (i)($k = 4$)에 의해 $P(E) = (1/2)^3 = 1/8$이다. 짝수 $n$이 $4$ 이상인 것은 정확히 $n \ne 2$일 때이므로 $E \cap F = F - \{2\}$이다. [[properties-of-probability|확률의 기본 성질]]의 (1)과 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $P(E \cap F) = \frac{1}{3} - \frac{1}{4} = \frac{1}{12}$이고
$$
P(E \mid F) = \frac{1/12}{1/3} = \frac{1}{4}
$$
이다. 짝수라는 조건을 붙이자 확률이 $1/8$에서 $1/4$로 커졌다.
:::

:::exercise[두 조건을 함께 붙인 곱셈 규칙]
$E$, $F$, $G$가 이산 확률공간의 사건이라 하자.

1. $P(F \cap G) > 0$이면 $P(G) > 0$이고 $P(E \cap F \mid G) = P(E \mid F \cap G)\,P(F \mid G)$임을 증명하라.
2. $P(G) > 0$이고 $P(F \cap G) = 0$이면 $P(E \cap F \mid G) = 0$임을 증명하라.
:::

:::solution
**(1)** $F \cap G \subseteq G$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해 $P(G) \ge P(F \cap G) > 0$이다. $(E \cap F) \cap G = E \cap (F \cap G)$이므로 [[conditional-probability|조건부 확률]]의 정의에 의해
$$
\begin{aligned}
&P(E \mid F \cap G)\,P(F \mid G) \\
&\quad = \frac{P(E \cap F \cap G)}{P(F \cap G)} \\
&\qquad \cdot \frac{P(F \cap G)}{P(G)} \\
&\quad = \frac{P(E \cap F \cap G)}{P(G)} \\
&\quad = P(E \cap F \mid G)
\end{aligned}
$$
이다.

**(2)** $E \cap F \cap G \subseteq F \cap G$이므로 확률의 기본 성질의 (1)과 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $0 \le P(E \cap F \cap G) \le P(F \cap G) = 0$이다. 따라서 $P(E \cap F \mid G) = 0/P(G) = 0$이다.
:::

:::exercise[서로소인 두 사건과 각각 독립인 사건]
$E$, $F$, $G$가 이산 확률공간의 사건이고 $F \cap G = \emptyset$이며, $E$가 $F$와 독립이고 $G$와도 독립이라 하자. $E$가 $F \cup G$와 독립이고 $\Omega - (F \cup G)$와도 독립임을 증명하라.
:::

:::solution
$E \cap (F \cup G) = (E \cap F) \cup (E \cap G)$이고, $(E \cap F) \cap (E \cap G) \subseteq F \cap G = \emptyset$이다. [[properties-of-probability|확률의 기본 성질]]의 (3)과 [[independent-events|두 사건의 독립]]의 정의에 의해
$$
\begin{aligned}
&P(E \cap (F \cup G)) \\
&\quad = P(E \cap F) + P(E \cap G) \\
&\quad = P(E)\,P(F) + P(E)\,P(G) \\
&\quad = P(E)\bigl(P(F) + P(G)\bigr)
\end{aligned}
$$
이고, 확률의 기본 성질의 (3)에 의해 $P(F) + P(G) = P(F \cup G)$이다. 따라서 $E$와 $F \cup G$는 독립이다. 두 사건의 독립의 (4)에 의해 $E$와 $\Omega - (F \cup G)$도 독립이다.
:::

:::exercise[자연수를 먼저 고르는 두 단계 실험의 역추론]
자연수 $n$을 확률 $(1/2)^n$으로 고른 뒤, 성공 확률이 $(1/2)^n$인 시행을 한 번 하는 실험을 $\Omega = \mathbb{N} \times \{0, 1\}$ 위의
$$
\begin{aligned}
m(n, 1) &= (1/4)^n, \\
m(n, 0) &= (1/2)^n - (1/4)^n
\end{aligned}
$$
으로 나타내자. 둘째 성분 $1$이 성공이다. $A_n = \{n\} \times \{0, 1\}$, $H = \mathbb{N} \times \{1\}$이라 하자.

1. $(\Omega, m)$이 이산 확률공간이고 $P(A_n) = (1/2)^n$, $P(H \mid A_n) = (1/2)^n$임을 보여라.
2. 전확률 공식으로 $P(H)$를 구하라.
3. 성공했다는 것이 주어졌을 때 처음에 $k$를 골랐을 조건부 확률 $P(A_k \mid H)$를 구하라.
:::

:::solution
**(1)** [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6), (3)에 의해 $\Omega$는 가산이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)에 의해 $(1/4)^n = (1/2)^n (1/2)^n$이고, 같은 항목의 (6)의 (i), (iv)에 의해 $0 < (1/2)^n \le 1$이므로 $0 \le (1/4)^n \le (1/2)^n$이다. 따라서 $m$의 값은 $0$ 이상이다.

$(n, b) \in \Omega$에 $n$을 대응시키는 함수 $\Omega \to \mathbb{N}$의 $n$ 위의 조각은 $A_n = \{(n, 0), (n, 1)\}$이다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (1)의 (i), (ii)에 의해 $\sum_{x \in A_n} m(x) = (1/2)^n - (1/4)^n + (1/4)^n = (1/2)^n$이다. 같은 항목의 (8)과 (10)의 (ii), [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (iii)($m = 1$, $r = 1/2$)에 의해
$$
\begin{aligned}
\sum_{x \in \Omega} m(x) &= \sum_{n \in \mathbb{N}} (1/2)^n \\
&= \frac{1/2}{1 - 1/2} = 1
\end{aligned}
$$
이므로 $(\Omega, m)$은 [[discrete-probability-space|이산 확률공간]]이고 $P(A_n) = (1/2)^n > 0$이다. $H \cap A_n = \{(n, 1)\}$이므로 이산 확률공간의 (1)과 [[conditional-probability|조건부 확률]]의 정의에 의해 $P(H \mid A_n) = (1/4)^n/(1/2)^n = (1/2)^n$이다.

**(2)** $(A_n)$은 서로소인 집합열이고 그 합집합은 $\Omega$이다. 모든 $n$에서 $P(A_n) > 0$이므로 [[law-of-total-probability|전확률 공식과 곱셈 규칙]]의 (5)의 $c_n$은 $P(A_n)\,P(H \mid A_n) = (1/4)^n$이고, 급수의 합의 기호의 (6)의 (iii)($m = 1$, $r = 1/4$)에 의해
$$
P(H) = \sum_{n=1}^{\infty} (1/4)^n = \frac{1/4}{1 - 1/4} = \frac{1}{3}
$$
이다.

**(3)** $P(H) = 1/3 > 0$이므로 [[bayes-theorem|베이즈 정리]]의 (4)에 의해 모든 자연수 $k$에서
$$
P(A_k \mid H) = \frac{(1/4)^k}{1/3} = 3\,(1/4)^k
$$
이다. 특히 $P(A_1 \mid H) = 3/4$이고, 이것은 조건을 붙이기 전의 $P(A_1) = 1/2$보다 크다. 작은 $n$일수록 성공 확률이 크기 때문이다.
:::

:::exercise[네 번의 시행에서 성공이 두 번일 때]
$0 < p < 1$이고 $(\Omega, m)$이 성공 확률이 $p$인 $4$번의 베르누이 시행의 확률공간이라 하자. $K = \{\omega \in \Omega : k(\omega) = 2\}$(성공이 정확히 두 번)이고, $S_i = \{\omega \in \Omega : \omega(i) = 1\}$이라 하자.

1. 모든 $\omega \in K$에서 $m(\omega \mid K) = 1/6$임을 보여라. 이 값은 $p$에 기대지 않는다.
2. $P(S_1 \mid K)$와 $P(S_1 \cap S_2 \mid K)$를 구하라.
:::

:::solution
$q = 1 - p$라 하자. [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (ii)에 의해 모든 $\omega \in K$에서 $m(\omega) = p^2 q^2$이다. $K$는 길이 $4$인 $0$·$1$ 열 가운데 값이 $1$인 자리가 정확히 두 개인 것 전체이므로, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (2)에 의해 원소를 $C(4, 2)$개 갖는다. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (2)에 의해 $2! \cdot C(4, 2) = P(4, 2) = 12$이므로 $|K| = 6$이다. 실제로 $K$의 원소는 $1100$, $1010$, $1001$, $0110$, $0101$, $0011$(왼쪽부터 $\omega(1), \dots, \omega(4)$)이다.

$\Omega$는 유한집합이므로([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (4)) [[discrete-probability-space|이산 확률공간]]의 (3)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 $P(K) = 6\,p^2 q^2$이고, $0 < p < 1$이므로 이것은 양수이다.

**(1)** [[conditional-probability|조건부 확률]]의 정의에 의해 $\omega \in K$이면 $m(\omega \mid K) = p^2 q^2/(6\,p^2 q^2) = 1/6$이고, $\omega \notin K$이면 $m(\omega \mid K) = 0$이다.

**(2)** 조건부 확률의 (1)에 의해 사건 $E$에서 $P(E \mid K) = \sum_{\omega \in E} m(\omega \mid K)$이다. $m(\cdot \mid K)$는 $K$ 밖에서 $0$이고 $K$ 위에서 $1/6$이므로, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3), (4), (11)에 의해 $P(E \mid K) = |E \cap K|/6$이다. 위의 목록에서 $S_1 \cap K = \{1100, 1010, 1001\}$, $S_1 \cap S_2 \cap K = \{1100\}$이므로
$$
\begin{gathered}
P(S_1 \mid K) = \frac{3}{6} = \frac{1}{2}, \\
P(S_1 \cap S_2 \mid K) = \frac{1}{6}
\end{gathered}
$$
이다. 곱 확률공간과 베르누이 시행의 (5)의 (iii)과 [[mutually-independent-events|여러 사건의 독립]]의 (2)에 의해 $P(S_1) = p$, $P(S_1 \cap S_2) = p^2$이므로, 성공 횟수가 주어지면 이 확률들은 $p$와 상관없는 값이 된다.
:::

:::exercise[두 사건과 각각 독립이지만 합집합과는 독립이 아닌 예]
$\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간에서 $E = \{1, 2\}$, $F = \{1, 3\}$, $G = \{2, 3\}$이라 하자. $E$가 $F$와 독립이고 $G$와도 독립이지만 $F \cup G$와는 독립이 아님을 보여라. 곧 문제 3에서 $F \cap G = \emptyset$이라는 가정을 빼면 결론이 성립하지 않을 수 있다.
:::

:::solution
[[uniform-distribution|균등 분포]]의 (2)에 의해 사건의 확률은 원소의 개수를 $4$로 나눈 것이다. $P(E) = P(F) = P(G) = 1/2$이고 $E \cap F = \{1\}$, $E \cap G = \{2\}$이므로
$$
\begin{aligned}
P(E \cap F) &= \tfrac{1}{4} = P(E)\,P(F), \\
P(E \cap G) &= \tfrac{1}{4} = P(E)\,P(G)
\end{aligned}
$$
이다. 따라서 [[independent-events|두 사건의 독립]]의 정의에 의해 $E$는 $F$와 독립이고 $G$와도 독립이다.

$F \cup G = \{1, 2, 3\}$이고 $E \cap (F \cup G) = \{1, 2\}$이므로
$$
\begin{aligned}
P(E \cap (F \cup G)) &= \tfrac{1}{2}, \\
P(E)\,P(F \cup G) &= \tfrac{3}{8}
\end{aligned}
$$
이고 두 값은 다르다. 따라서 $E$와 $F \cup G$는 독립이 아니다. 이 예에서 $F \cap G = \{3\}$이고, 문제 3의 풀이에서 $P(E \cap (F \cup G))$를 두 확률의 합으로 쪼갠 단계가 성립하지 않는다.
:::
