---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "1.2절 Discrete Probability Distributions, 연습문제 26 (p.39)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "1.2절 Discrete Probability Distributions, 연습문제 9 (p.36)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "1.2절 Discrete Probability Distributions, 연습문제 16 (p.36–37)"
  - ref: grinstead-snell-introduction-to-probability
    loc: "1.2절 Discrete Probability Distributions, 연습문제 20 (p.37)"
added: 2026-12-03
---

:::exercise[자연수 두 개의 순서쌍 위의 확률공간]
$\Omega = \mathbb{N} \times \mathbb{N}$이고 $(a, b) \in \Omega$에서 $m(a, b) = (1/2)^{a+b}$라 하자.

1. $(\Omega, m)$이 이산 확률공간임을 보여라.
2. 사건 $D = \{(a, b) \in \Omega : a = b\}$, $L = \{(a, b) \in \Omega : a < b\}$, $G = \{(a, b) \in \Omega : a > b\}$의 확률을 구하라.
:::

:::solution
**(1)** [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 $\mathbb{N}$은 가산이고, 같은 항목의 (3)에 의해 $\Omega$는 가산이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (i)에 의해 $m(a, b) = (1/2)^a (1/2)^b$이고, 같은 항목의 (6)의 (i)에 의해 $m$의 값은 $0$ 이상이다.

$u : \mathbb{N} \to [0, \infty)$를 $u(n) = (1/2)^n$으로 두자. 실수의 거듭제곱의 (1)에 의해 $u(n) = \frac{1}{2} \cdot (1/2)^{n-1}$이므로, [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (i)($a = r = 1/2$)에 의해 $n$번째 항이 $u(n)$인 수열의 급수는 수렴하고 그 합은 $\frac{1/2}{1 - 1/2} = 1$이다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (10)의 (ii)에 의해 $\sum_{n \in \mathbb{N}} u(n) = 1$이다. 같은 항목의 (9)의 마지막 문장에 의해
$$
\begin{aligned}
&\sum_{(a, b) \in \Omega} m(a, b) \\
&\quad = \Bigl(\sum_{a \in \mathbb{N}} u(a)\Bigr)\Bigl(\sum_{b \in \mathbb{N}} u(b)\Bigr) \\
&\quad = 1 \cdot 1 = 1
\end{aligned}
$$
이다. 따라서 [[discrete-probability-space|이산 확률공간]]의 정의에 의해 $(\Omega, m)$은 이산 확률공간이다.

**(2)** $\varphi : \mathbb{N} \to D$를 $\varphi(n) = (n, n)$으로 두면 $\varphi$는 전단사이다($(n, n) = (n', n')$이면 $n = n'$이고, $D$의 원소는 모두 $(n, n)$ 꼴이다). 실수의 거듭제곱의 (2)의 (i), (ii)에 의해 $m(n, n) = (1/2)^{2n} = (1/4)^n$이다. 집합 위의 0 이상인 항의 합의 (7)과 (10)의 (ii), 급수의 합의 기호의 (6)의 (iii)($m = 1$, $r = 1/4$)에 의해
$$
\begin{aligned}
P(D) &= \sum_{n \in \mathbb{N}} (1/4)^n \\
&= \frac{1/4}{1 - 1/4} = \frac{1}{3}
\end{aligned}
$$
이다.

$\tau : L \to G$를 $\tau(a, b) = (b, a)$로 두자. $a < b$이면 $b > a$이므로 $\tau(a, b) \in G$이고, 같은 식으로 $G$에서 $L$로 가는 함수가 $\tau$의 역함수이므로 $\tau$는 전단사이다. $m(\tau(a, b)) = (1/2)^{b+a} = m(a, b)$이므로 집합 위의 0 이상인 항의 합의 (7)에 의해
$$
\begin{aligned}
P(G) &= \sum_{y \in L} m(\tau(y)) \\
&= \sum_{y \in L} m(y) = P(L)
\end{aligned}
$$
이다. 정수 $a$, $b$에서 $a = b$, $a < b$, $a > b$ 가운데 정확히 하나가 성립하므로 $D$, $L$, $G$는 서로 만나지 않고 그 합집합은 $\Omega$이다. [[properties-of-probability|확률의 기본 성질]]의 (3)을 두 번 쓰고 이산 확률공간의 (1)의 $P(\Omega) = 1$을 쓰면
$$
\begin{aligned}
1 &= P(D) + P(L) + P(G) \\
&= \frac{1}{3} + 2\,P(L)
\end{aligned}
$$
이므로 $P(L) = P(G) = 1/3$이다.
:::

:::exercise[두 사건의 확률로 정해지는 질량]
$\Omega = \{1, 2, 3\}$이라 하자.

1. $P(\{1, 2\}) = 1/2$이고 $P(\{2, 3\}) = 2/3$인 이산 확률공간 $(\Omega, m)$을 모두 찾고, 그때 $P(\{1, 3\})$을 구하라.
2. $P(\{1, 2\}) = 1/2$이고 $P(\{2, 3\}) = 1/3$인 이산 확률공간 $(\Omega, m)$은 없음을 보여라.
:::

:::solution
$(\Omega, m)$이 이산 확률공간이고 $P(\{1, 2\}) = s$, $P(\{2, 3\}) = t$라 하자. [[properties-of-probability|확률의 기본 성질]]의 (2)와 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해
$$
\begin{aligned}
m(3) &= P(\{3\}) = 1 - s, \\
m(1) &= P(\{1\}) = 1 - t
\end{aligned}
$$
이고, 확률의 기본 성질의 (3)에 의해 $s = P(\{1\}) + P(\{2\})$이므로 $m(2) = s - (1 - t) = s + t - 1$이다.

**(1)** $s = 1/2$, $t = 2/3$이면 $m(1) = 1/3$, $m(2) = 1/6$, $m(3) = 1/2$이어야 한다. 거꾸로 이 $m$의 값은 모두 $0$ 이상이고 그 합은 $1/3 + 1/6 + 1/2 = 1$이므로, 이산 확률공간의 (3)에 의해 $(\Omega, m)$은 이산 확률공간이다. 이산 확률공간의 (3)에 의해 확률은 유한 합이므로 $P(\{1, 2\}) = 1/3 + 1/6 = 1/2$, $P(\{2, 3\}) = 1/6 + 1/2 = 2/3$이다. 따라서 그런 이산 확률공간은 이것 하나뿐이고, $P(\{1, 3\}) = 1/3 + 1/2 = 5/6$이다.

**(2)** 그런 $(\Omega, m)$이 있으면 위의 식에서 $m(2) = 1/2 + 1/3 - 1 = -1/6 < 0$이다. 이것은 이산 확률공간의 정의에서 $m$의 값이 $0$ 이상이라는 것과 어긋난다.
:::

:::exercise[확률이 1인 사건열의 교집합]
$(\Omega, m)$이 이산 확률공간이고 $(A_n)$이 $\Omega$의 집합열이며 모든 자연수 $n$에서 $P(A_n) = 1$이라 하자. $P\bigl(\bigcap_{n=1}^{\infty} A_n\bigr) = 1$임을 증명하라.
:::

:::solution
$B = \bigcap_{n=1}^{\infty} A_n$이라 하고 $\omega \in \Omega - B$라 하자. [[sequence-of-sets|집합열과 그 합집합·교집합]]의 (1)에 의해 $\omega$가 $B$에 속하는 것은 정확히 $\omega \in \Omega$이고 모든 자연수 $n$에서 $\omega \in A_n$일 때이다. $\omega \in \Omega$이고 $\omega \notin B$이므로 $\omega \notin A_k$인 자연수 $k$가 있다. 곧 $\omega \in \Omega - A_k$이다. $P(A_k) = 1$이므로 [[properties-of-probability|확률의 기본 성질]]의 (9)에 의해 $m(\omega) = 0$이다.

따라서 모든 $\omega \in \Omega - B$에서 $m(\omega) = 0$이고, 확률의 기본 성질의 (9)에 의해 $P(B) = 1$이다.
:::

:::exercise[한 값 이상의 질량을 갖는 결과의 개수]
$(\Omega, m)$이 이산 확률공간이고 $c$가 양의 실수이며 $E_c = \{\omega \in \Omega : m(\omega) \ge c\}$라 하자. $E_c$가 유한집합이고 $|E_c| \le 1/c$임을 증명하라.
:::

:::solution
[[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3)에 의해, $E_c$의 모든 원소에서 $c \le m(\omega)$이므로
$$
\sum_{\omega \in E_c} c \le \sum_{\omega \in E_c} m(\omega) = P(E_c)
$$
이고, [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $P(E_c) \le 1$이다.

$E_c$가 무한집합이라 하면, $0 < c$이므로 집합 위의 0 이상인 항의 합의 (11)에 의해 $\sum_{\omega \in E_c} c = \infty$이다. 이것은 위의 부등식 $\sum_{\omega \in E_c} c \le 1$과 어긋난다. 따라서 $E_c$는 유한집합이다.

$E_c$가 유한집합이므로 집합 위의 0 이상인 항의 합의 (4)와 (11)에 의해
$$
\sum_{\omega \in E_c} c = c \sum_{\omega \in E_c} 1 = c\,|E_c|
$$
이다. 따라서 $c\,|E_c| \le 1$이고, $0 < c$이므로 $|E_c| \le 1/c$이다.
:::

:::exercise[번호에 비례하는 기하 꼴의 질량]
1. $0 \le x < 1$이면 $\sum_{n \in \mathbb{N}} n x^n = \dfrac{x}{(1 - x)^2}$임을 증명하라. 왼쪽은 $n$에서의 값이 $n x^n$인 함수 $\mathbb{N} \to [0, \infty)$의 합이다.
2. 자연수 $n$에서 $m(n) = n\,(1/2)^{n+1}$이면 $(\mathbb{N}, m)$이 이산 확률공간임을 보여라.
3. (2)의 확률공간에서 $3$ 이상인 자연수 전체의 집합과 홀수인 자연수 전체의 집합의 확률을 구하라.
:::

:::solution
**(1)** 함수 $w : \mathbb{N} \times \mathbb{N} \to [0, \infty)$를 $k \le n$이면 $w(k, n) = x^n$, $k > n$이면 $w(k, n) = 0$으로 두자. [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (i)에 의해 $w$의 값은 $0$ 이상이다.

자연수 $n$을 정하자. $k$에서의 값이 $w(k, n)$인 함수는 $\{1, \dots, n\}$ 밖에서 $0$이므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3), (4), (11)에 의해
$$
\begin{aligned}
\sum_{k \in \mathbb{N}} w(k, n) &= \sum_{k \in \{1, \dots, n\}} x^n \\
&= x^n \sum_{k \in \{1, \dots, n\}} 1 = n x^n
\end{aligned}
$$
이다. 여기서 $\{1, \dots, n\}$이 원소를 $n$개 갖는다는 것은 [[finite-set|유한집합과 원소의 개수]]의 (F2)이다.

자연수 $k$를 정하자. $n$번째 항이 $w(k, n)$인 수열을 $(t_n)$이라 하면 $n \ge k$에서 $t_n = x^n$이다. [[sum-of-a-series|급수의 합의 기호]]의 (6)의 (iii)에 의해 $n \ge k$에서 정해진 항 $x^n$의 급수는 수렴하고 그 합은 $x^k/(1 - x)$이다. 급수의 합의 기호의 (2)($m = 1$, $K = k - 1$)에 의해 $(t_n)$의 급수는 수렴하고
$$
\sum_{n=1}^{\infty} t_n = \sum_{n=1}^{k-1} t_n + \frac{x^k}{1 - x} = \frac{x^k}{1 - x}
$$
이다($n < k$에서 $t_n = 0$이다). 집합 위의 0 이상인 항의 합의 (10)의 (ii)에 의해 $\sum_{n \in \mathbb{N}} w(k, n) = x^k/(1 - x)$이다.

$x^k/(1 - x) = \frac{x}{1 - x} \cdot x^{k-1}$이므로 급수의 합의 기호의 (6)의 (i)($a = x/(1 - x)$, $r = x$)과 집합 위의 0 이상인 항의 합의 (10)의 (ii)에 의해 $\sum_{k \in \mathbb{N}} x^k/(1 - x) = x/(1 - x)^2$이다. 집합 위의 0 이상인 항의 합의 (9)에 의해
$$
\begin{aligned}
\sum_{n \in \mathbb{N}} n x^n &= \sum_{n \in \mathbb{N}} \sum_{k \in \mathbb{N}} w(k, n) \\
&= \sum_{k \in \mathbb{N}} \sum_{n \in \mathbb{N}} w(k, n) \\
&= \sum_{k \in \mathbb{N}} \frac{x^k}{1 - x} = \frac{x}{(1 - x)^2}
\end{aligned}
$$
이다.

**(2)** 실수의 거듭제곱의 (1)에 의해 $m(n) = \frac{1}{2} \cdot n\,(1/2)^n \ge 0$이다. 집합 위의 0 이상인 항의 합의 (4)와 (1)($x = 1/2$)에 의해
$$
\sum_{n \in \mathbb{N}} m(n) = \frac{1}{2} \cdot \frac{1/2}{(1/2)^2} = 1
$$
이다. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 $\mathbb{N}$은 가산이므로 $(\mathbb{N}, m)$은 [[discrete-probability-space|이산 확률공간]]이다.

**(3)** $3$ 이상인 자연수 전체의 집합은 $\mathbb{N} - \{1, 2\}$이다. [[properties-of-probability|확률의 기본 성질]]의 (2), (3)과 이산 확률공간의 (1)에 의해 그 확률은
$$
1 - m(1) - m(2) = 1 - \frac{1}{4} - \frac{2}{8} = \frac{1}{2}
$$
이다.

짝수인 자연수 전체의 집합을 $V$라 하자. $\psi : \mathbb{N} \to V$, $\psi(j) = 2j$는 전단사이고, 실수의 거듭제곱의 (2)에 의해 $m(2j) = 2j\,(1/2)^{2j+1} = j\,(1/4)^j$이다. 집합 위의 0 이상인 항의 합의 (7)과 (1)($x = 1/4$)에 의해
$$
P(V) = \sum_{j \in \mathbb{N}} j\,(1/4)^j = \frac{1/4}{(3/4)^2} = \frac{4}{9}
$$
이다. [[even-and-odd|짝수와 홀수]]에서 받아들인 사실에 의해 홀수인 자연수 전체의 집합은 $\mathbb{N} - V$이므로, 확률의 기본 성질의 (2)에 의해 그 확률은 $1 - 4/9 = 5/9$이다.
:::

:::exercise[확률이 1로 가는 사건열의 빈 교집합]
$m(n) = (1/2)^n$으로 정한 이산 확률공간 $(\mathbb{N}, m)$에서 $A_n = \mathbb{N} - \{n\}$이라 하자. 모든 $n$에서 $P(A_n) \ge 1/2$이고 $n$번째 항이 $P(A_n)$인 수열이 $1$로 수렴하지만 $P\bigl(\bigcap_{n=1}^{\infty} A_n\bigr) = 0$임을 보여라. 곧 문제 3의 가정 "모든 $n$에서 $P(A_n) = 1$"을 "$P(A_n)$이 $1$로 수렴한다"로 바꾸면 결론이 성립하지 않는다.
:::

:::solution
[[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $m(n) = (1 - 1/2)(1/2)^{n-1}$이므로, $(\mathbb{N}, m)$은 [[discrete-probability-space-examples|이산 확률공간의 예]]의 (2)($r = 1/2$)의 이산 확률공간이다.

[[properties-of-probability|확률의 기본 성질]]의 (2)와 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $P(A_n) = 1 - m(n) = 1 - (1/2)^n$이다. 실수의 거듭제곱의 (6)의 (iv)에 의해 $(1/2)^n \le 1/2$이므로 $P(A_n) \ge 1/2$이다. [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $n$번째 항이 $(1/2)^n$인 수열은 $0$으로 수렴하고, [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 $n$번째 항이 $1 - (1/2)^n$인 수열은 $1$로 수렴한다.

자연수 $k$는 $A_k$에 속하지 않으므로 [[sequence-of-sets|집합열과 그 합집합·교집합]]의 (1)에 의해 $\bigcap_{n=1}^{\infty} A_n$에 속하지 않는다. 따라서 $\bigcap_{n=1}^{\infty} A_n = \emptyset$이고, 이산 확률공간의 (1)에 의해 그 확률은 $0$이다.
:::
