---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "7.1절 Sums of Discrete Random Variables, 연습문제 7 (p.290)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "4.1절 Discrete Conditional Probability, 연습문제 36 (p.156)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1절 Important Distributions, 연습문제 6 (p.197)"
added: 2026-12-03
---

:::exercise[네 값의 균등 분포 두 개의 최댓값]
$T = \{1, 2, 3, 4\}$라 하자. $X$, $Y$가 한 이산 확률공간 위의 독립인 확률변수이고 $X(\Omega) \subseteq T$, $Y(\Omega) \subseteq T$이며 둘 다 $T$ 위의 균등 분포를 따른다고 하자. $\omega$에서의 값이 $\max\{X(\omega), Y(\omega)\}$인 확률변수를 $M$이라 할 때, $k \in T$마다 $P(M = k)$를 구하라.
:::

:::solution
$0 \le k \le 4$인 정수 $k$마다 $B_k = \{x \in \mathbb{R} : x \le k\}$라 하자. 두 실수의 최댓값이 $k$ 이하인 것은 정확히 둘 다 $k$ 이하일 때이므로 $\{M \in B_k\} = \{X \in B_k\} \cap \{Y \in B_k\}$이다. $B_k \cap T = \{1, \dots, k\}$는 원소를 $k$개 가지므로([[finite-set|유한집합과 원소의 개수]]의 (F2)), [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (4)의 (ii)에 의해 $P(X \in B_k) = P(Y \in B_k) = k/4$이다. [[independent-random-variables|독립인 확률변수]]의 (2)의 (i)에 의해
$$
P(M \in B_k) = \frac{k}{4} \cdot \frac{k}{4} = \frac{k^2}{16}
$$
이다.

$M$의 값은 $T$에 있으므로, $k \in T$이면 $\{M = k\} = \{M \in B_k\} - \{M \in B_{k-1}\}$이고 $\{M \in B_{k-1}\} \subseteq \{M \in B_k\}$이다. [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해
$$
\begin{aligned}
P(M = k) &= \frac{k^2 - (k - 1)^2}{16} \\
&= \frac{2k - 1}{16}
\end{aligned}
$$
이다. 곧 $P(M = 1) = 1/16$, $P(M = 2) = 3/16$, $P(M = 3) = 5/16$, $P(M = 4) = 7/16$이다.
:::

:::exercise[기하분포 두 개의 최솟값]
$0 < p \le 1$, $q = 1 - p$라 하자. $X$, $Y$가 한 이산 확률공간 위의 독립인 확률변수이고 $X(\Omega) \subseteq \mathbb{N}$, $Y(\Omega) \subseteq \mathbb{N}$이며 둘 다 기하분포 $g_p$를 따른다고 하자. $\omega$에서의 값이 $\min\{X(\omega), Y(\omega)\}$인 확률변수 $Z$가 기하분포 $g_{1 - q^2}$을 따름을 증명하라.
:::

:::solution
$0$ 이상인 정수 $k$마다 $C_k = \{x \in \mathbb{R} : x > k\}$라 하자. 두 실수의 최솟값이 $k$보다 큰 것은 정확히 둘 다 $k$보다 클 때이므로 $\{Z \in C_k\} = \{X \in C_k\} \cap \{Y \in C_k\}$이다. [[independent-random-variables|독립인 확률변수]]의 (2)의 (i)과 [[geometric-distribution|기하분포]]의 (3)의 (i), [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iii)에 의해
$$
P(Z > k) = q^k q^k = (q^2)^k
$$
이다.

$p' = 1 - q^2$이라 하자. $0 \le q < 1$이므로 실수의 거듭제곱의 (6)의 (i), (ii)에 의해 $0 \le q^2 < 1$이고, 따라서 $0 < p' \le 1$이며 $1 - p' = q^2$이다.

$Z$의 값은 자연수이므로, 자연수 $j$에서 $\{Z = j\} = \{Z > j - 1\} - \{Z > j\}$이고 $\{Z > j\} \subseteq \{Z > j - 1\}$이다. [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해
$$
\begin{aligned}
P(Z = j) &= (q^2)^{j-1} - (q^2)^j \\
&= (q^2)^{j-1}(1 - q^2) = g_{p'}(j)
\end{aligned}
$$
이다. 따라서 $Z$는 기하분포 $g_{p'}$를 따른다. 예를 들어 $p = 1/2$이면 $Z$는 $g_{3/4}$를 따른다.
:::

:::exercise[무기억성을 갖는 자연수값 확률변수]
$X$가 이산 확률공간 위의 확률변수이고 $X(\Omega) \subseteq \mathbb{N}$이며, $0$ 이상인 모든 정수 $k$에서 $P(X > k) > 0$이고
$$
P(X > k + 1 \mid X > k) = P(X > 1)
$$
이라 하자. $q = P(X > 1)$이라 할 때 $0 < q < 1$이고 $X$가 기하분포 $g_{1-q}$를 따름을 증명하라.
:::

:::solution
$0$ 이상인 정수 $k$마다 $a_k = P(X > k)$라 하자. $X$의 값은 자연수이므로 $\{X > 0\} = \Omega$이고 $a_0 = 1$이다([[discrete-probability-space|이산 확률공간]]의 (1)). $\{X > k + 1\} \subseteq \{X > k\}$이므로 $\{X > k + 1\} = \{X > k + 1\} \cap \{X > k\}$이고, $a_k > 0$이므로 [[law-of-total-probability|전확률 공식과 곱셈 규칙]]의 (1)에 의해
$$
\begin{aligned}
a_{k+1} &= a_k\,P(X > k + 1 \mid X > k) \\
&= a_k\,q
\end{aligned}
$$
이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $0$ 이상인 모든 정수 $k$에서 $a_k = q^k$이다.

가정에서 $q = a_1 > 0$이고, 이산 확률공간의 (1)에 의해 $q \le 1$이다. $q = 1$이라 하자. 그러면 모든 $k$에서 $a_k = 1$이다. 자연수 $n$마다 $D_n = \{X > n\}$이라 하면 $(D_n)$은 감소하는 집합열이고, $\omega \in \Omega$이면 $X(\omega)$는 자연수이고 $\omega \notin D_{X(\omega)}$이므로 [[sequence-of-sets|집합열과 그 합집합·교집합]]의 (1)에 의해 $\bigcap_{n=1}^{\infty} D_n = \emptyset$이다. [[properties-of-probability|확률의 기본 성질]]의 (8)의 (ii)에 의해 $n$번째 항이 $a_n$인 수열은 $P(\emptyset) = 0$으로 수렴한다. 그런데 이 수열은 모든 항이 $1$이므로 [[basic-limits|기본적인 극한]]의 (1)에 의해 $1$로 수렴하고, [[limit-is-unique|극한의 유일성]]에 의해 $1 = 0$이 되어 모순이다. 따라서 $0 < q < 1$이다.

$p = 1 - q$라 하면 $0 < p < 1$이다. $X$의 값은 자연수이므로 자연수 $j$에서 $\{X = j\} = \{X > j - 1\} - \{X > j\}$이고, 확률의 기본 성질의 (1)에 의해
$$
\begin{aligned}
P(X = j) &= q^{j-1} - q^j \\
&= q^{j-1}\,p = g_p(j)
\end{aligned}
$$
이다. 따라서 $X$는 기하분포 $g_p$를 따른다.
:::

:::exercise[포아송분포를 따르는 값이 짝수일 확률]
$\lambda \ge 0$이고 확률변수 $X$가 포아송분포 $\psi_\lambda$를 따른다고 하자. $V$를 짝수인 정수 전체의 집합이라 할 때
$$
P(X \in V) = \frac{1 + \bigl(\exp(-\lambda)\bigr)^2}{2}
$$
임을 증명하고, 이 확률이 $1/2$보다 큼을 보여라.
:::

:::solution
$\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$이라 하고, $n \in \mathbb{Z}_{\ge 0}$에서 $a(n) = \lambda^n/n!$, $b(n) = (-\lambda)^n/n!$이라 하자. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $n$에서의 값이 $a(n)$, $b(n)$인 0부터 번호가 붙은 수열의 급수는 수렴하고 합은 각각 $\exp(\lambda)$, $\exp(-\lambda)$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (4)에 의해 $|b(n)| = a(n) = |a(n)|$이므로, [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 (9)의 (iii)에 의해 $a$와 $b$는 $\mathbb{Z}_{\ge 0}$ 위에서 절대합가능하고
$$
\begin{gathered}
\sum_{x \in \mathbb{Z}_{\ge 0}} a(x) = \exp(\lambda), \\
\sum_{x \in \mathbb{Z}_{\ge 0}} b(x) = \exp(-\lambda)
\end{gathered}
$$
이다.

$u : \mathbb{Z}_{\ge 0} \to \mathbb{R}$를 $n$이 짝수이면 $u(n) = \psi_\lambda(n)$, 홀수이면 $u(n) = 0$으로 두자([[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 모든 정수는 둘 가운데 정확히 하나이다). 실수의 거듭제곱의 (5)와 (2)의 (iii)에 의해 $n$이 짝수이면 $b(n) = a(n)$, 홀수이면 $b(n) = -a(n)$이므로, 모든 $n$에서
$$
u(n) = \exp(-\lambda) \cdot \frac{a(n) + b(n)}{2}
$$
이다. 절대합가능한 함수와 그 합의 (3)과 [[exponential-function|지수함수]]의 (5)에 의해 $u$는 절대합가능하고
$$
\begin{aligned}
&\sum_{x \in \mathbb{Z}_{\ge 0}} u(x) \\
&\quad = \exp(-\lambda) \cdot \frac{\exp(\lambda) + \exp(-\lambda)}{2} \\
&\quad = \frac{1 + \bigl(\exp(-\lambda)\bigr)^2}{2}
\end{aligned}
$$
이다. $u$의 값은 $0$ 이상이므로 절대합가능한 함수와 그 합의 (1)의 (ii)에 의해 이 수는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 뜻의 합과 같다.

[[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)에 의해 $P(X \in V) = \sum_{x \in V \cap \mathbb{Z}_{\ge 0}} \psi_\lambda(x)$이다. $V \cap \mathbb{Z}_{\ge 0}$ 위에서 $u = \psi_\lambda$이고 그 밖에서 $u = 0$이므로, 집합 위의 0 이상인 항의 합의 (3)에 의해 이 합은 $\sum_{x \in \mathbb{Z}_{\ge 0}} u(x)$와 같다. 이것으로 등식이 증명되었다.

지수함수의 (1)에 의해 $\exp(-\lambda) > 0$이므로 $\bigl(\exp(-\lambda)\bigr)^2 > 0$이고, $P(X \in V) > 1/2$이다. $\lambda = 0$이면 이 확률은 $1$이다.
:::

:::exercise[이항분포 두 개의 합이 주어졌을 때]
$m$, $n$이 자연수이고 $0 < p < 1$, $q = 1 - p$라 하자. $X$, $Y$가 독립인 정수값 확률변수이고 $X$는 이항분포 $b_{m,p}$를, $Y$는 이항분포 $b_{n,p}$를 따른다고 하자. $0 \le s \le m + n$인 정수 $s$와 $0 \le k \le s$인 정수 $k$에서
$$
\begin{aligned}
&P(X = k \mid X + Y = s) \\
&\quad = h_{m+n,\,m,\,s}(k)
\end{aligned}
$$
임을 증명하라. 곧 합이 주어지면 $X$의 조건부 분포는 초기하분포이고 $p$에 기대지 않는다.
:::

:::solution
[[distribution-of-a-sum|독립인 정수값 확률변수의 합의 분포]]의 (6)에 의해 $X + Y$는 이항분포 $b_{m+n,p}$를 따르므로 $P(X + Y = s) = C(m + n, s)\,p^s q^{m+n-s}$이다. [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(m + n, s)$는 자연수이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (i)에 의해 $p^s$, $q^{m+n-s}$는 양수이므로 이 확률은 양수이다.

$X(\omega) = k$일 때 $X(\omega) + Y(\omega) = s$인 것은 정확히 $Y(\omega) = s - k$일 때이므로 $\{X = k\} \cap \{X + Y = s\} = \{X = k\} \cap \{Y = s - k\}$이다. [[independent-random-variables|독립인 확률변수]]의 정의에 의해
$$
\begin{aligned}
&P(X = k,\ X + Y = s) \\
&\quad = P(X = k)\,P(Y = s - k)
\end{aligned}
$$
이다.

$k \le m$이고 $s - k \le n$이면 [[binomial-distribution|베르누이 분포와 이항분포]]의 정의와 실수의 거듭제곱의 (2)의 (i)에 의해
$$
\begin{aligned}
&P(X = k)\,P(Y = s - k) \\
&\quad = C(m, k)\,p^k q^{m-k} \\
&\qquad \cdot C(n, s - k)\,p^{s-k} q^{n-s+k} \\
&\quad = C(m, k)\,C(n, s - k)\,p^s q^{m+n-s}
\end{aligned}
$$
이다. $k > m$이면 $k \notin \{0, \dots, m\}$이므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)에 의해 $P(X = k) = 0$이고 이항계수의 (2)에 의해 $C(m, k) = 0$이다. $s - k > n$이면 같은 까닭으로 $P(Y = s - k) = 0$이고 $C(n, s - k) = 0$이다. 따라서 어느 경우에도 위의 마지막 등식이 성립한다.

[[conditional-probability|조건부 확률]]의 정의에 의해
$$
\begin{aligned}
&P(X = k \mid X + Y = s) \\
&\quad = \frac{C(m, k)\,C(n, s - k)}{C(m + n, s)}
\end{aligned}
$$
이고, 이것은 [[hypergeometric-distribution|초기하분포]]의 정의에서 $N = m + n$, $K = m$, 고르는 개수 $s$로 둔 $h_{m+n,m,s}(k)$이다($0 \le m \le m + n$, $0 \le s \le m + n$이므로 이 초기하분포가 정해진다).
:::

:::exercise[함수를 합성하면 독립이지만 원래는 독립이 아닌 예]
$\Omega = \{1, 2, 3, 4\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y(\omega) = \omega^2$이라 하자. $f, g : \mathbb{R} \to \mathbb{R}$를 $x \le 2$이면 $f(x) = 1$, 아니면 $f(x) = 0$이고, $y \in \{1, 9\}$이면 $g(y) = 1$, 아니면 $g(y) = 0$인 함수로 두자. $f(X)$와 $g(Y)$는 독립이지만 $X$와 $Y$는 독립이 아님을 보여라. 곧 [[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)의 역은 성립하지 않는다.
:::

:::solution
$E = \{1, 2\}$, $F = \{1, 3\}$이라 하자. $\omega \in \Omega$에서 $f(X(\omega)) = 1$인 것은 정확히 $\omega \le 2$일 때이고, $g(Y(\omega)) = 1$인 것은 정확히 $\omega^2 \in \{1, 9\}$, 곧 $\omega \in \{1, 3\}$일 때이다. 두 함수의 값은 $0$이나 $1$이므로 $f(X)$는 $E$의 지시확률변수 $\chi_E$이고 $g(Y)$는 $\chi_F$이다.

[[uniform-distribution|균등 분포]]의 (2)에 의해 $P(E) = P(F) = 1/2$이고 $P(E \cap F) = P(\{1\}) = 1/4 = P(E)\,P(F)$이므로 $E$와 $F$는 독립이다. [[independent-random-variables|독립인 확률변수]]의 (7)에 의해 $\chi_E$와 $\chi_F$, 곧 $f(X)$와 $g(Y)$는 독립이다.

한편 $\{X = 1\} \cap \{Y = 1\} = \{1\}$이므로
$$
\begin{aligned}
P(X = 1,\ Y = 1) &= \tfrac{1}{4}, \\
P(X = 1)\,P(Y = 1) &= \tfrac{1}{16}
\end{aligned}
$$
이고 두 값은 다르다. 따라서 $X$와 $Y$는 독립이 아니다.
:::
