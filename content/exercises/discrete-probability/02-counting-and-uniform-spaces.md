---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "1.2절 Discrete Probability Distributions, 연습문제 18, 19 (p.37)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "3.1절 Permutations, 연습문제 21 (p.91)"
added: 2026-12-03
---

:::exercise[열 개 가운데 셋을 고를 때 가장 작은 원소]
$A = \{1, \dots, 10\}$이라 하고 $\mathscr{P}_3(A)$ 위의 균등 확률공간을 생각하자.

1. $S$의 원소가 모두 $4$ 이상일 확률을 구하라.
2. $4 \in S$이고 $S$의 원소가 모두 $4$ 이상일 확률, 곧 $S$의 가장 작은 원소가 $4$일 확률을 구하라.
:::

:::solution
[[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $|\mathscr{P}_3(A)| = C(10, 3)$이다. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (2)와 [[number-of-injections|단사의 개수와 순열의 수]]의 (2)에 의해 $3! \cdot C(10, 3) = P(10, 3) = 10 \cdot 9 \cdot 8 = 720$이므로 $C(10, 3) = 120$이다. 같은 방법으로 $3! \cdot C(7, 3) = 7 \cdot 6 \cdot 5$에서 $C(7, 3) = 35$이고, $2! \cdot C(6, 2) = 6 \cdot 5$에서 $C(6, 2) = 15$이다.

**(1)** 원소가 모두 $4$ 이상인 $S \in \mathscr{P}_3(A)$ 전체의 집합은 $\mathscr{P}_3(\{4, \dots, 10\})$이다. 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 $\{4, \dots, 10\}$은 원소를 $7$개 갖고, 같은 항목의 (1)에 의해 이 집합은 원소를 $C(7, 3) = 35$개 갖는다. [[uniform-distribution|균등 분포]]의 (2)에 의해 확률은 $35/120 = 7/24$이다.

**(2)** 구하는 사건을 $H$라 하자. $T \in \mathscr{P}_2(\{5, \dots, 10\})$에 $T \cup \{4\}$를 대응시키는 함수를 $\beta$라 하자. $4 \notin T$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $|T \cup \{4\}| = 3$이고, $T \cup \{4\}$의 원소는 모두 $4$ 이상이며 $4$를 품으므로 $\beta(T) \in H$이다. 거꾸로 $S \in H$이면 서로소인 합집합의 원소의 개수의 (2)에 의해 $|S - \{4\}| = 2$이고 $S - \{4\} \subseteq \{5, \dots, 10\}$이며 $(S - \{4\}) \cup \{4\} = S$이다. 또 $T \in \mathscr{P}_2(\{5, \dots, 10\})$이면 $(T \cup \{4\}) - \{4\} = T$이다. 따라서 $S$에 $S - \{4\}$를 대응시키는 함수가 $\beta$의 역함수이고 $\beta$는 전단사이다. $\{5, \dots, 10\}$은 원소를 $6$개 가지므로 $|H| = C(6, 2) = 15$이고([[finite-set|유한집합과 원소의 개수]]의 (F4)), 균등 분포의 (2)에 의해 확률은 $15/120 = 1/8$이다.
:::

:::exercise[정한 두 점을 모두 움직이는 치환]
$n \ge 2$이고 $Y$가 원소를 $n$개 갖는 집합이며 $y$, $y'$이 $Y$의 서로 다른 원소라 하자. $S_Y$ 위의 균등 확률공간에서 $\sigma(y) \ne y$이고 $\sigma(y') \ne y'$일 확률이
$$
\frac{n^2 - 3n + 3}{n(n - 1)}
$$
임을 보이고, $n = 2$일 때 이 값을 직접 확인하라.
:::

:::solution
$A = \{\sigma \in S_Y : \sigma(y) = y\}$, $A' = \{\sigma \in S_Y : \sigma(y') = y'\}$라 하자. [[derangement-probability|고정점이 없는 치환의 확률]]의 (1)에 의해 $P(A) = P(A') = 1/n$이고 $P(A \cap A') = \frac{1}{n(n - 1)}$이다. [[properties-of-probability|확률의 기본 성질]]의 (4)에 의해
$$
\begin{aligned}
P(A \cup A') &= \frac{2}{n} - \frac{1}{n(n - 1)} \\
&= \frac{2n - 3}{n(n - 1)}
\end{aligned}
$$
이다. 구하는 사건은 $S_Y - (A \cup A')$이므로 확률의 기본 성질의 (2)에 의해 그 확률은
$$
1 - \frac{2n - 3}{n(n - 1)} = \frac{n^2 - 3n + 3}{n(n - 1)}
$$
이다.

$n = 2$이면 이 값은 $1/2$이다. 이때 $Y = \{y, y'\}$이고 $S_Y$는 항등함수와 $y$, $y'$을 맞바꾸는 함수, 이렇게 원소가 둘인데([[symmetric-group|대칭군]]의 (3)), 두 점을 모두 움직이는 것은 맞바꾸는 함수 하나이므로 확률은 $1/2$이다.
:::

:::exercise[정한 점이 정한 자리로 갈 확률]
$n \ge 1$이고 $Y$가 원소를 $n$개 갖는 집합이며 $y$, $y'$이 $Y$의 원소라 하자($y = y'$이어도 된다). $S_Y$ 위의 균등 확률공간에서
$$
P(\{\sigma \in S_Y : \sigma(y) = y'\}) = \frac{1}{n}
$$
임을 증명하라.
:::

:::solution
$y = y'$이면 이것은 [[derangement-probability|고정점이 없는 치환의 확률]]의 (1)이다. $y \ne y'$이라 하자.

$\tau : Y \to Y$를 $\tau(y) = y'$, $\tau(y') = y$이고 $Y$의 다른 원소 $z$에서 $\tau(z) = z$인 함수로 두자. 모든 $z \in Y$에서 $\tau(\tau(z)) = z$이므로, $\tau(a) = \tau(b)$이면 $a = \tau(\tau(a)) = \tau(\tau(b)) = b$이고 모든 $z$는 $\tau(\tau(z))$로서 $\tau$의 값이다. 따라서 $\tau$는 전단사, 곧 $\tau \in S_Y$이고 $\tau \circ \tau = i_Y$이다.

[[symmetric-group|대칭군]]의 (1)에 의해 $S_Y$는 합성에 대해 닫혀 있는 군이므로, $\Phi(\sigma) = \tau \circ \sigma$로 정한 $\Phi : S_Y \to S_Y$가 있고, 결합법칙과 $\tau \circ \tau = i_Y$에 의해
$$
\Phi(\Phi(\sigma)) = (\tau \circ \tau) \circ \sigma = \sigma
$$
이다.

$A = \{\sigma \in S_Y : \sigma(y) = y\}$, $B = \{\sigma \in S_Y : \sigma(y) = y'\}$이라 하자. $\sigma \in A$이면 $\Phi(\sigma)(y) = \tau(y) = y'$이므로 $\Phi(\sigma) \in B$이고, $\sigma \in B$이면 $\Phi(\sigma)(y) = \tau(y') = y$이므로 $\Phi(\sigma) \in A$이다. 따라서 $\Phi$를 $A$로 제한한 함수 $A \to B$와 $B$로 제한한 함수 $B \to A$는 위의 식에 의해 서로의 역함수이고, $A$에서 $B$로의 전단사가 있다. [[finite-set|유한집합과 원소의 개수]]의 (F4)에 의해 $|A| = |B|$이고, [[uniform-distribution|균등 분포]]의 (2)와 고정점이 없는 치환의 확률의 (1)에 의해 $P(B) = P(A) = 1/n$이다.
:::

:::exercise[세 사건의 합집합의 위아래 어림]
$B_1$, $B_2$, $B_3$이 이산 확률공간의 사건이고
$$
\begin{aligned}
S_1 &= P(B_1) + P(B_2) + P(B_3), \\
S_2 &= P(B_1 \cap B_2) + P(B_1 \cap B_3) \\
&\quad + P(B_2 \cap B_3)
\end{aligned}
$$
이라 하자. $U = B_1 \cup B_2 \cup B_3$에 대하여
$$
\begin{aligned}
S_1 - S_2 &\le P(U) \\
&\le S_1 - P(B_1 \cap B_2) \\
&\quad - P(B_2 \cap B_3)
\end{aligned}
$$
임을 증명하라.
:::

:::solution
[[inclusion-exclusion-for-probability|확률의 포함배제 원리]]의 (4)에 의해
$$
P(U) = S_1 - S_2 + P(B_1 \cap B_2 \cap B_3)
$$
이다. [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $P(B_1 \cap B_2 \cap B_3) \ge 0$이므로 $S_1 - S_2 \le P(U)$이다.

$B_1 \cap B_2 \cap B_3 \subseteq B_1 \cap B_3$이므로 [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해 $P(B_1 \cap B_2 \cap B_3) \le P(B_1 \cap B_3)$이다. 따라서
$$
\begin{aligned}
P(U) &\le S_1 - S_2 + P(B_1 \cap B_3) \\
&= S_1 - P(B_1 \cap B_2) \\
&\quad - P(B_2 \cap B_3)
\end{aligned}
$$
이다.
:::

:::exercise[세 사람의 생일 문제를 포함배제로 풀기]
$N$이 자연수이고 $B$가 원소를 $N$개 갖는 집합이며, $\Omega_3 = B^{\{1, 2, 3\}}$ 위의 균등 확률공간의 확률을 $P_3$, 단사가 아닌 $g \in \Omega_3$ 전체의 집합을 $E_3$이라 하자([[birthday-problem|생일 문제]]의 기호).

1. $1 \le i < j \le 3$마다 $A_{ij} = \{g \in \Omega_3 : g(i) = g(j)\}$로 두고 [[inclusion-exclusion-for-probability|확률의 포함배제 원리]]를 써서 $P_3(E_3) = \dfrac{3}{N} - \dfrac{2}{N^2}$임을 보여라.
2. 이 값이 생일 문제의 (2)의 (i)로 계산한 $1 - p_3$과 같음을 확인하라.
:::

:::solution
**(1)** $g \in E_3$인 것은 정확히 $g(i) = g(j)$인 서로 다른 $i, j \in \{1, 2, 3\}$이 있을 때이고, 그런 두 번호는 작은 것을 앞에 두면 $(1, 2)$, $(1, 3)$, $(2, 3)$ 가운데 하나이므로 $E_3 = A_{12} \cup A_{13} \cup A_{23}$이다. [[birthday-problem|생일 문제]]의 (3)에 의해 $P_3(A_{12}) = P_3(A_{13}) = P_3(A_{23}) = 1/N$이다.

$C$를 값이 하나뿐인 $g \in \Omega_3$, 곧 $g(1) = g(2) = g(3)$인 $g$ 전체의 집합이라 하자. $g \in A_{12} \cap A_{13}$이면 $g(1) = g(2)$이고 $g(1) = g(3)$이므로 $g \in C$이고, 거꾸로 $C \subseteq A_{12} \cap A_{13}$이다. 같은 방법으로
$$
\begin{aligned}
&A_{12} \cap A_{13} = A_{12} \cap A_{23} \\
&\quad = A_{13} \cap A_{23} \\
&\quad = A_{12} \cap A_{13} \cap A_{23} = C
\end{aligned}
$$
이다. $b \in B$에 값이 모두 $b$인 함수를 대응시키는 함수 $B \to C$는 전단사이므로 [[finite-set|유한집합과 원소의 개수]]의 (F4)에 의해 $|C| = N$이다. 생일 문제의 (1)에 의해 $|\Omega_3| = N^3$이므로 [[uniform-distribution|균등 분포]]의 (2)에 의해 $P_3(C) = N/N^3 = 1/N^2$이다. 확률의 포함배제 원리의 (4)에 의해
$$
\begin{aligned}
P_3(E_3) &= \frac{3}{N} - \frac{3}{N^2} + \frac{1}{N^2} \\
&= \frac{3}{N} - \frac{2}{N^2}
\end{aligned}
$$
이다.

**(2)** 생일 문제의 (2)의 (i)과 [[number-of-injections|단사의 개수와 순열의 수]]의 (2)에 의해 $p_3 = N(N - 1)(N - 2)/N^3$이고
$$
\begin{aligned}
1 - p_3 &= \frac{N^3 - (N^3 - 3N^2 + 2N)}{N^3} \\
&= \frac{3}{N} - \frac{2}{N^2}
\end{aligned}
$$
이다. 두 값은 같다. $N = 1$, $N = 2$이면 둘 다 $1$이다.
:::

:::exercise[고정점이 둘 이상인 치환]
$n \ge 1$이고 $Y$가 원소를 $n$개 갖는 집합이라 하자. $S_Y$ 위의 균등 확률공간에서 고정점이 둘 이상인 치환 전체의 확률을 $r_n$이라 하자. [[derangement-probability|고정점이 없는 치환의 확률]]에서처럼 $0$ 이상인 정수 $k$마다 $q_k = \sum_{j=0}^{k} (-1)^j\,(j!)^{-1}$로 두고, $\sigma \in S_Y$의 고정점 전체의 집합을 $\operatorname{Fix}(\sigma)$로 쓴다.

1. $r_n = 1 - q_n - q_{n-1}$임을 보이고 $r_4$를 구하라.
2. $n$번째 항이 $r_n$인 수열이 $1 - 2\exp(-1)$로 수렴함을 보여라.
:::

:::solution
**(1)** $k = 0, 1$마다 $H_k = \{\sigma \in S_Y : |\operatorname{Fix}(\sigma)| = k\}$로 두자. $H_0$과 $H_1$은 서로 만나지 않고, 고정점의 개수는 $0$ 이상인 정수이므로 고정점이 둘 이상인 치환 전체는 $S_Y - (H_0 \cup H_1)$이다. 고정점이 없는 치환의 확률의 (5)와 [[factorial-from-zero|0부터의 계승]]의 (1)의 $0! = 1! = 1$에 의해 $P(H_0) = q_n$, $P(H_1) = q_{n-1}$이다($n \ge 1$이므로 $k = 1 \le n$이다). [[properties-of-probability|확률의 기본 성질]]의 (3), (2)에 의해
$$
\begin{aligned}
r_n &= 1 - P(H_0) - P(H_1) \\
&= 1 - q_n - q_{n-1}
\end{aligned}
$$
이다.

$q_3 = 1 - 1 + \frac{1}{2} - \frac{1}{6} = \frac{1}{3}$, $q_4 = q_3 + \frac{1}{24} = \frac{3}{8}$이므로 $r_4 = 1 - \frac{3}{8} - \frac{1}{3} = \frac{7}{24}$이다.

**(2)** 고정점이 없는 치환의 확률의 (3)에 의해 $n$번째 항이 $q_n$인 수열은 $\exp(-1)$로 수렴한다. $n$번째 항이 $q_{n-1}$인 수열의 $1$-꼬리는 $n$번째 항이 $q_n$인 수열이므로, [[tail-of-a-sequence|수열의 꼬리]]의 (1)에 의해 이 수열도 $\exp(-1)$로 수렴한다. [[limit-of-sum-and-product|극한의 사칙연산]]의 (1)에 의해 $n$번째 항이 $q_n + q_{n-1}$인 수열은 $2\exp(-1)$로 수렴하고, 같은 항목의 (5)($c = -1$로 곱한 뒤 $1$을 더한다)에 의해 $(r_n)$은 $1 - 2\exp(-1)$로 수렴한다.
:::

:::exercise[생일이 고르지 않을 때 두 사람의 생일이 다를 확률]
$N$이 자연수이고 $B$가 원소를 $N$개 갖는 집합이며, $w : B \to \mathbb{R}$의 값이 모두 $0$ 이상이고 $\sum_{b \in B} w(b) = 1$이라 하자. $\Omega = B \times B$ 위에서 $m(a, b) = w(a)\,w(b)$로 두자.

1. $(\Omega, m)$이 이산 확률공간이고 $D = \{(a, b) \in \Omega : a \ne b\}$의 확률이 $1 - \sum_{b \in B} w(b)^2$임을 보여라.
2. $B = \{1, 2\}$, $w(1) = 3/4$, $w(2) = 1/4$이면 $P(D)$가 [[birthday-problem|생일 문제]]의 $p_2$와 다름을 보여라. 곧 생일 문제의 (2)의 식은 균등 확률공간이라는 가정 없이는 맞지 않는다.
3. 언제나 $P(D) \le (N - 1)/N$이고, 등호는 정확히 모든 $b$에서 $w(b) = 1/N$일 때 성립함을 보여라.
:::

:::solution
**(1)** [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6), (3)에 의해 $\Omega$는 가산이고, $m$의 값은 $0$ 이상이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 $\Omega$는 유한집합이고 같은 항목의 (8)에 의해 $\sum_{(a, b) \in \Omega} m(a, b) = 1 \cdot 1 = 1$이므로, [[discrete-probability-space|이산 확률공간]]의 (3)에 의해 $(\Omega, m)$은 이산 확률공간이다.

$\Delta = \{(b, b) : b \in B\}$라 하면 $\Delta = \Omega - D$이다. 이산 확률공간의 (3)에 의해 $P(\Delta)$는 유한 합 $\sum_{z \in \Delta} m(z)$이고, $b$에 $(b, b)$를 대응시키는 함수 $B \to \Delta$는 전단사이므로 유한집합 위의 합의 (3)에 의해 $P(\Delta) = \sum_{b \in B} w(b)^2$이다. [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(D) = 1 - \sum_{b \in B} w(b)^2$이다.

**(2)** $P(D) = 1 - \frac{9}{16} - \frac{1}{16} = \frac{3}{8}$이다. 생일 문제의 (2)의 (ii)에 의해 $N = 2$이면 $p_2 = p_1 \cdot \frac{2 - 1}{2} = \frac{1}{2}$이므로 $P(D) \ne p_2$이다.

**(3)** 유한집합 위의 합의 (4)의 (i), (iv)에 의해
$$
\begin{aligned}
&\sum_{b \in B} \Bigl(w(b) - \frac{1}{N}\Bigr)^2 \\
&\quad = \sum_{b \in B} w(b)^2 - \frac{2}{N} \sum_{b \in B} w(b) \\
&\qquad + N \cdot \frac{1}{N^2} \\
&\quad = \sum_{b \in B} w(b)^2 - \frac{1}{N}
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상인 항의 합이므로 같은 항목의 (4)의 (ii)에 의해 $0$ 이상이다. 따라서 $\sum_{b \in B} w(b)^2 \ge 1/N$이고 $P(D) \le 1 - 1/N = (N - 1)/N$이다.

등호는 정확히 왼쪽이 $0$일 때 성립한다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (1)의 (i)에 의해 이것은 정확히 모든 $b$에서 $(w(b) - 1/N)^2 = 0$, 곧 $w(b) = 1/N$일 때이다.
:::
