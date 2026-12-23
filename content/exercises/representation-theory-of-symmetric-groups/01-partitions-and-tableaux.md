---
written_by: Claude
status: reviewed
sources:
  - ref: prasad-introduction-to-schur-polynomials
    loc: "8. Triangularity of Kostka Numbers, Exercise 8.2 (p.11) — 문제 '두 분할의 항을 한데 모으기'의 3과 닿아 있는 대상(지배 순서가 전순서가 아닌 가장 작은 n 을 묻는다)"
added: 2026-12-23
---

:::exercise[분할 (6, 4, 4, 2, 1) 의 그림과 순환형]
$\lambda = (6, 4, 4, 2, 1)$이라 하자. $17$의 분할이다.

1. 켤레 분할 $\lambda'$을 구하고, 영 그림의 처음 세 행에 있는 칸의 개수를 열마다 세어 구하라.
2. $\lambda$에서 떼어 낼 수 있는 칸과 $\lambda$에 붙일 수 있는 칸을 모두 구하라.
3. 순환형의 분할이 $\lambda$인 $\sigma \in S_{17}$의 부호와, $\sigma$와 교환되는 $S_{17}$의 원소의 개수를 구하라.
4. 떼어 낼 수 있는 칸 $c$ 가운데, 순환형의 분할이 $\lambda - c$인 $S_{16}$의 치환이 짝치환인 것을 모두 구하라.
:::

:::solution
**1.** 값이 $1, 2, 3, 4, 5, 6$ 이상인 항은 차례로 $5, 4, 3, 3, 1, 1$개이므로 $\lambda' = (5, 4, 3, 3, 1, 1)$이다. [[young-diagram|영 그림과 켤레 분할]]의 (5)에서 $i = 3$으로 두면 처음 세 행의 칸은
$$
3 + 3 + 3 + 3 + 1 + 1 = 14
$$
개이다. 행으로 세어도 $6 + 4 + 4 = 14$이다.

**2.** 영 그림과 켤레 분할의 (4)에 의해 떼어 낼 수 있는 칸은 $\lambda_i > \lambda_{i+1}$인 $i$행의 끝 칸이다. $i = 1, 3, 4, 5$에서 그러하므로
$$
(1, 6),\quad (3, 4),\quad (4, 2),\quad (5, 1)
$$
의 넷이다. 같은 항목의 (6)에 의해 붙일 수 있는 칸은 $i = 1$이거나 $\lambda_{i-1} > \lambda_i$인 $i$행의 끝 다음 칸이고
$$
\begin{gathered}
(1, 7),\quad (2, 5),\quad (4, 3), \\
(5, 2),\quad (6, 1)
\end{gathered}
$$
의 다섯이다. 하나 더 많다는 (6)의 (iii)과 맞는다.

**3.** [[partitions-and-cycle-types|순환형의 분할]]의 (4)에 의해 $\operatorname{sgn} \sigma = (-1)^{17 - 5} = 1$이다. [[conjugacy-class-size-in-symmetric-group|대칭군의 켤레류의 크기와 중심화 부분군]]의 (1)에 의해 $\sigma$와 교환되는 원소는
$$
z_\lambda = (6 \cdot 4 \cdot 4 \cdot 2 \cdot 1) \cdot 2! = 384
$$
개이다. $2!$은 값이 $4$인 항이 둘이라는 데서 나온다.

**4.** 순환형의 분할의 (4)에 의해 짝치환인 것은 $16 - \ell(\lambda - c)$가 짝수일 때, 곧 $\ell(\lambda - c)$가 짝수일 때이다. $c = (5, 1)$이면 항이 하나 줄어 $\ell(\lambda - c) = 4$이고, 나머지 세 칸에서는 떼어 낸 뒤에도 그 행에 칸이 남으므로 $\ell(\lambda - c) = 5$이다. 따라서 $c = (5, 1)$ 하나이다.
:::

:::exercise[모양 (3, 2, 1) 의 코스트카 수를 두 차례로 계산하기]
마지막 글자의 가로 띠를 떼는 점화식으로 $K_{(3, 2, 1), (2, 2, 1, 1)}$과 $K_{(3, 2, 1), (1, 1, 2, 2)}$를 각각 계산하라. 앞의 것은 준표준 타블로도 모두 적어라.
:::

:::solution
[[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (5)를 쓴다.

**$\alpha = (2, 2, 1, 1)$일 때.** 마지막 항이 $1$이므로 칸 하나를 뗀다. $(3, 2, 1)$에서 떼면 $(2, 2, 1)$, $(3, 1, 1)$, $(3, 2)$가 남는다. 남은 내용은 $(2, 2, 1)$이다. 모양과 내용이 같은 $K_{(2, 2, 1), (2, 2, 1)}$은 (4)에 의해 $1$이다. 나머지 둘에서 다시 칸 하나를 떼면 내용은 $(2, 2)$이고, (3)에 의해 항이 셋인 모양에서는 $0$이므로
$$
\begin{aligned}
K_{(3, 1, 1), (2, 2, 1)} &= K_{(3, 1), (2, 2)} = 1, \\
K_{(3, 2), (2, 2, 1)} &= K_{(2, 2), (2, 2)} \\
&\quad + K_{(3, 1), (2, 2)} = 2
\end{aligned}
$$
이다. 값 $1$은 (9)의 표에서 읽었다. 합은 $1 + 1 + 2 = 4$이다. 네 타블로는
$$
\begin{gathered}
\begin{array}{ccc} 1 & 1 & 4 \\ 2 & 2 \\ 3 \end{array}
\qquad
\begin{array}{ccc} 1 & 1 & 2 \\ 2 & 4 \\ 3 \end{array} \\[1ex]
\begin{array}{ccc} 1 & 1 & 3 \\ 2 & 2 \\ 4 \end{array}
\qquad
\begin{array}{ccc} 1 & 1 & 2 \\ 2 & 3 \\ 4 \end{array}
\end{gathered}
$$
이다.

**$\alpha = (1, 1, 2, 2)$일 때.** 마지막 글자가 둘이므로 크기가 $2$인 가로 띠를 뗀다. 조건은 $2 \le \nu_1 \le 3$, $1 \le \nu_2 \le 2$, $0 \le \nu_3 \le 1$이고 합이 $4$인 것이므로 $\nu$는 $(3, 1)$, $(2, 2)$, $(2, 1, 1)$이다. 남은 내용은 $(1, 1, 2)$이다. 여기서 다시 크기가 $2$인 가로 띠를 떼면 내용 $(1, 1)$이 남고, $K_{(2), (1, 1)} = K_{(1, 1), (1, 1)} = 1$이다.

- $(3, 1)$에서는 $1 \le \nu_1 \le 3$, $0 \le \nu_2 \le 1$이므로 $(2)$와 $(1, 1)$이 남아 $2$이다.
- $(2, 2)$에서는 $\nu_1 = 2$이므로 $(2)$만 남아 $1$이다.
- $(2, 1, 1)$에서는 $1 \le \nu_1 \le 2$, $\nu_2 = 1$이므로 $(1, 1)$만 남아 $1$이다.

합은 $2 + 1 + 1 = 4$로 앞과 같다.
:::

:::exercise[표준 타블로가 하나뿐인 모양]
$n$이 자연수이고 $\lambda$가 $n$의 분할이라 하자. $f^\lambda = 1$인 것은 정확히 $\lambda = (n)$이거나 $\lambda = (1^n)$일 때임을 보여라.
:::

:::solution
$\lambda = (n)$이나 $\lambda = (1^n)$이면 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 (5)에 의해 $f^\lambda = 1$이다.

거꾸로 $\lambda$가 둘 가운데 어느 것도 아니라 하고 $f^\lambda \ge 2$임을 보인다. 표준 영 타블로와 그 개수의 (2)의 (iii)과 (3)에 의해 $f^\lambda$는 떼어 낼 수 있는 칸 $c$마다의 $f^{\lambda - c} \ge 1$을 더한 수이다. 따라서 떼어 낼 수 있는 칸이 둘 이상이면 $f^\lambda \ge 2$이다.

떼어 낼 수 있는 칸이 하나뿐이라 하자. [[young-diagram|영 그림과 켤레 분할]]의 (4)에 의해 $\lambda_i > \lambda_{i+1}$인 $i$는 하나뿐이고, $i = \ell(\lambda)$가 그런 $i$이므로 $\lambda$의 항은 모두 같다. $\lambda = (b^a)$라 쓰자. $a = 1$이면 $\lambda = (n)$, $b = 1$이면 $\lambda = (1^n)$이므로 $a, b \ge 2$이다. 떼어 낼 수 있는 칸은 $c = (a, b)$이고, $\lambda - c$는 처음 $a - 1$개의 항이 $b$, 마지막 항이 $b - 1 \ge 1$인 분할이다. $\lambda - c$에서는 $(a - 1, b)$와 $(a, b - 1)$이 모두 떼어 낼 수 있는 칸이다. 따라서 앞 문단에 의해 $f^\lambda = f^{\lambda - c} \ge 2$이다.
:::

:::exercise[그림의 포함과 지배, 그리고 표준 타블로의 개수]
$\lambda$, $\nu$는 수의 분할이다.

1. $[\nu] \subseteq [\lambda]$이면 $f^\nu \le f^\lambda$임을 보여라.
2. 크기가 같은 분할에서 $\lambda \trianglerighteq \mu$라는 것만으로는 $f^\lambda$와 $f^\mu$의 대소가 정해지지 않는다. $5$의 분할에서 $\lambda \ne \mu$이고 $\lambda \trianglerighteq \mu$인 쌍을 두 개 찾아, 하나에서는 $f^\lambda < f^\mu$이고 다른 하나에서는 $f^\lambda > f^\mu$임을 보여라. 네 분할은 모두 $(5)$나 $(1^5)$이 아니게 하라.
:::

:::solution
**1.** $|\lambda| - |\nu|$에 대한 귀납법으로 보인다. [[young-diagram|영 그림과 켤레 분할]]의 (7)에 의해 이 수는 $[\lambda] - [\nu]$의 칸의 개수이다. $0$이면 $[\lambda] = [\nu]$이므로 (2)에 의해 $\lambda = \nu$이고 두 수는 같다.

$1$ 이상이라 하자. $[\lambda] - [\nu]$의 칸 $(i, j)$ 가운데 $i + j$가 가장 큰 것 하나를 $c$라 하자. $(i, j + 1) \in [\lambda]$이면, $i + j$가 가장 크다는 데서 이 칸은 $[\nu]$에 있어야 한다. 그러면 영 그림과 켤레 분할의 (2)에 의해 $(i, j) \in [\nu]$가 되어 어긋난다. $(i + 1, j)$도 마찬가지이다. 따라서 (4)에 의해 $c$는 $\lambda$에서 떼어 낼 수 있는 칸이고, $c \notin [\nu]$이므로 $[\nu] \subseteq [\lambda - c]$이다. 귀납 가정에서 $f^\nu \le f^{\lambda - c}$이다. [[standard-young-tableau|표준 영 타블로와 그 개수]]의 (2)의 (iii)에서 $f^{\lambda - c}$는 $f^\lambda$를 이루는 $0$ 이상인 항의 하나이므로 $f^{\lambda - c} \le f^\lambda$이다.

**2.** [[dominance-order|지배 순서]]의 (4)에 의해 $5$의 분할은 큰 것부터 $(5)$, $(4, 1)$, $(3, 2)$, $(3, 1^2)$, $(2^2, 1)$, $(2, 1^3)$, $(1^5)$의 차례이다. 표준 영 타블로와 그 개수의 (6)에 의해

- $(4, 1) \trianglerighteq (3, 2)$이고 $f^{(4, 1)} = 4 < 5 = f^{(3, 2)}$이다.
- $(3, 1^2) \trianglerighteq (2^2, 1)$이고 $f^{(3, 1^2)} = 6 > 5 = f^{(2^2, 1)}$이다.
:::

:::exercise[제곱으로 나타나는 순환형]
$n$이 자연수이고 $\tau \in S_n$이라 하자. $\tau\tau$를 $\tau^2$으로 쓴다.

1. $\tau$의 궤도 $O$의 원소가 $k$개라 하자. $k$가 홀수이면 $O$는 $\tau^2$의 궤도이고, $k$가 짝수이면 $O$는 원소가 $k/2$개인 $\tau^2$의 궤도 둘로 나뉨을 보여라.
2. $n$의 분할 $\mu$에 대하여, 순환형의 분할이 $\mu$인 $\sigma \in S_n$ 가운데 $\sigma = \tau^2$인 $\tau \in S_n$이 있는 것이 있을 필요충분조건은 모든 짝수 $k$에서 $m_k(\mu)$가 짝수인 것임을 보여라.
3. $S_6$의 원소 가운데 어떤 치환의 제곱인 것은 몇 개인가?
:::

:::solution
**1.** $x \in O$라 하자. [[orbits-of-a-permutation|치환의 궤도]]의 (6)에 의해 $O$의 원소는 $x, \tau(x), \dots, \tau^{k-1}(x)$이고, $\tau^a(x) = \tau^b(x)$인 것은 정확히 $a \equiv b \pmod k$일 때이다. $\tau^2$에 의한 $x$의 궤도는 짝수 $a$에서의 $\tau^a(x)$ 전체이다.

$k$가 홀수이면, $a$가 홀수일 때 $a + k$는 짝수이고 $\tau^a(x) = \tau^{a + k}(x)$이므로 $O$의 모든 원소가 이 궤도에 있다. $k$가 짝수이면 법 $k$로 합동인 두 수는 홀짝이 같다. 따라서 $a$가 짝수인 $\tau^a(x)$ 전체와 홀수인 것 전체는 서로소이고 원소가 $k/2$개씩이며, 앞의 것은 $x$의, 뒤의 것은 $\tau(x)$의 $\tau^2$에 의한 궤도이다.

**2.** $\sigma = \tau^2$이라 하자. 1번에 의해 $\sigma$의 궤도 가운데 크기가 짝수 $k$인 것은 $\tau$의 크기가 $2k$인 궤도에서만 나온다. 크기가 홀수인 궤도에서는 크기가 홀수인 궤도가 나오기 때문이다. 그런 궤도 하나에서 둘씩 나오므로 $m_k(\mu)$는 짝수이다.

거꾸로 모든 짝수 $k$에서 $m_k(\mu)$가 짝수라 하자. [[partitions-and-cycle-types|순환형의 분할]]의 (3)으로 순환형의 분할이 $\mu$인 $\sigma$를 하나 잡고, 크기가 짝수인 궤도를 크기가 같은 것끼리 둘씩 짝짓는다. $\tau$를 궤도마다 정한다.

- 크기가 홀수 $k = 2q + 1$인 궤도 $O$의 원소 $y$에서 $\tau(y) = \sigma^{q+1}(y)$로 둔다. $\tau$는 $O$에서 $O$로의 전단사이고, $\tau^2(y) = \sigma^{2q + 2}(y) = \sigma(\sigma^k(y)) = \sigma(y)$이다.
- 짝지은 두 궤도 $O$, $O'$의 크기가 $k$이면 $x \in O$, $x' \in O'$을 하나씩 잡고 $0 \le j \le k - 1$에서
  $$
  \begin{aligned}
  \tau(\sigma^j(x)) &= \sigma^j(x'), \\
  \tau(\sigma^j(x')) &= \sigma^{j+1}(x)
  \end{aligned}
  $$
  로 둔다. $\sigma^k(x) = x$이므로 $\tau$는 $O \cup O'$에서 자신으로의 전단사이고, 두 식은 모든 정수 $j \ge 0$에서 성립한다. 따라서 $\tau^2$은 $\sigma^j(x)$를 $\sigma^{j+1}(x)$로, $\sigma^j(x')$을 $\sigma^{j+1}(x')$으로 보낸다.

이렇게 정한 $\tau$는 $S_n$의 원소이고 $\tau^2 = \sigma$이다.

**3.** $\sigma = \tau^2$이면 $\pi\sigma\pi^{-1} = (\pi\tau\pi^{-1})^2$이므로, 순환형의 분할의 (2)에 의해 2번의 조건을 만족하는 $\mu$에서는 순환형의 분할이 $\mu$인 치환이 모두 제곱이다. $6$의 분할 가운데 짝수마다 그 항의 개수가 짝수인 것은
$$
\begin{gathered}
(5, 1),\quad (3^2),\quad (3, 1^3), \\
(2^2, 1^2),\quad (1^6)
\end{gathered}
$$
이다. [[conjugacy-class-size-in-symmetric-group|대칭군의 켤레류의 크기와 중심화 부분군]]의 (5)의 표에서 더하면 $144 + 40 + 40 + 45 + 1 = 270$개이다.
:::

:::exercise[두 분할의 항을 한데 모으기]
$\lambda$, $\nu$가 수의 분할이라 하자. 모든 자연수 $i$에서 $i$번째 항이 $\lambda_i + \nu_i$인 분할을 $\lambda + \nu$로, $\lambda$의 항과 $\nu$의 항을 이어 적은 합성열을 크기순으로 놓은 분할을 $\lambda \cup \nu$로 쓰자(이 문제에서만 쓰는 기호이다).

1. $(\lambda \cup \nu)' = \lambda' + \nu'$임을 보여라.
2. $\lambda$, $\mu$가 $n$의 분할이고 $\nu$가 수의 분할이면 다음 세 조건은 서로 같음을 보여라: $\lambda \trianglerighteq \mu$, $\lambda + \nu \trianglerighteq \mu + \nu$, $\lambda \cup \nu \trianglerighteq \mu \cup \nu$.
3. $n \ge 6$이면 $n$의 분할 위의 지배 순서는 전순서가 아님을 보여라.
:::

:::solution
**1.** 자연수 $j$에 대하여 $\lambda \cup \nu$의 항 가운데 $j$ 이상인 것의 개수는 $\lambda$의 항 가운데 그런 것의 개수와 $\nu$의 항 가운데 그런 것의 개수의 합이다. [[young-diagram|영 그림과 켤레 분할]]의 (3)의 정의에 의해 이것은 $(\lambda \cup \nu)'_j = \lambda'_j + \nu'_j$라는 말이다. [[integer-partition|수의 분할과 합성열]]의 (2)에 의해 두 분할은 같다.

**2.** 모든 $i$에서 $\lambda + \nu$의 처음 $i$개의 항의 합은 $\lambda$의 것에 $\nu_1 + \cdots + \nu_i$를 더한 것이고, $\mu + \nu$도 그렇다. 같은 수를 더한 두 부등식은 서로 같으므로 $\lambda \trianglerighteq \mu$인 것은 정확히 $\lambda + \nu \trianglerighteq \mu + \nu$일 때이다.

[[dominance-order|지배 순서]]의 (3)과 1번, 그리고 방금 보인 것을 $\mu'$, $\lambda'$, $\nu'$에 쓴 것을 차례로 이으면, 다음 조건은 앞뒤끼리 서로 같다.

- $\lambda \cup \nu \trianglerighteq \mu \cup \nu$
- $\mu' + \nu' \trianglerighteq \lambda' + \nu'$
- $\mu' \trianglerighteq \lambda'$
- $\lambda \trianglerighteq \mu$

**3.** $\lambda = (4, 1, 1)$, $\mu = (3, 3)$이라 하자. 지배 순서의 (4)에 의해 둘은 비교 가능하지 않다. $\nu = (1^{n-6})$으로 두면($n = 6$이면 $\nu = \emptyset$) $\lambda \cup \nu$와 $\mu \cup \nu$는 $n$의 분할이고, 2번을 두 방향으로 쓰면 이 둘도 비교 가능하지 않다.
:::

:::exercise[원소가 가장 많은 켤레류와 교환되는 순서쌍]
1. $a_1, \dots, a_k$($k \ge 1$)가 모두 $2$ 이상인 정수이면 $a_1 a_2 \cdots a_k \ge a_1 + a_2 + \cdots + a_k$임을 보여라. 등호는 정확히 $k = 1$이거나, $k = 2$이고 $a_1 = a_2 = 2$일 때 성립함을 보여라.
2. $n \ge 3$이고 $\lambda$가 $n$의 분할이면 $z_\lambda \ge n - 1$이고, 등호는 정확히 $\lambda = (n - 1, 1)$일 때 성립함을 보여라. 따라서 $S_n$에서 원소가 가장 많은 켤레류는 하나뿐이다. 그 원소의 개수를 구하고, $n = 2$일 때는 어떻게 되는지 말하라.
3. $n \ge 1$이고 $n$의 분할이 $q$개라 하자. $\sigma\tau = \tau\sigma$인 순서쌍 $(\sigma, \tau) \in S_n \times S_n$은 $n!\, q$개임을 보여라. $S_6$에서는 몇 개인가?
:::

:::solution
**1.** $a, b \ge 2$이면 $ab - (a + b) = (a - 1)(b - 1) - 1 \ge 0$이고, 등호는 정확히 $a = b = 2$일 때 성립한다. 이것으로 $k$에 대한 귀납법을 쓴다. $k = 1$이면 양쪽이 같고, $k = 2$이면 방금 보인 것이다. $k \ge 3$이라 하고 $a = a_1 \cdots a_{k-1}$로 두면 $a \ge 4$이므로 $a a_k > a + a_k$이고, 귀납 가정에서 $a \ge a_1 + \cdots + a_{k-1}$이다. 따라서 $k \ge 3$이면 부등식이 성립하고 등호는 성립하지 않는다.

**2.** $m = m_1(\lambda)$라 하고, $\lambda$의 항 가운데 $2$ 이상인 것을 $a_1, \dots, a_k$라 하자. 그 합은 $n - m$이고, $z_\lambda$의 정의에 의해
$$
\begin{aligned}
z_\lambda = {}&(a_1 a_2 \cdots a_k) \cdot m! \\
&\cdot \bigl(m_2(\lambda)! \cdots m_n(\lambda)!\bigr)
\end{aligned}
$$
이다.

$k = 0$이면 $\lambda = (1^n)$이고 $z_\lambda = n! \ge n > n - 1$이다. $k \ge 1$이라 하자. 그러면 $n - m \ge 2$이고, 1번에 의해 $z_\lambda \ge (n - m) \cdot m!$이다. $m = 0$이면 $z_\lambda \ge n > n - 1$이다. $m \ge 1$이면 $m! \ge m$이므로
$$
\begin{aligned}
&z_\lambda - (n - 1) \\
&\quad \ge (n - m)m - (n - 1) \\
&\quad = (m - 1)(n - m - 1) \ge 0
\end{aligned}
$$
이다.

등호가 성립한다고 하자. 위에 의해 $k \ge 1$, $m \ge 1$이고 $(m - 1)(n - m - 1) = 0$이다. $n - m - 1 \ge 1$이므로 $m = 1$이다. 그러면 $z_\lambda = n - 1 = a_1 + \cdots + a_k$이고, $z_\lambda \ge a_1 \cdots a_k$이므로 1번에서도 등호가 성립한다. $k = 2$이고 $a_1 = a_2 = 2$이면 $\lambda = (2, 2, 1)$이고 $z_\lambda = 2 \cdot 2 \cdot 2! = 8$이어서 $n - 1 = 4$와 다르다. 따라서 $k = 1$이고 $\lambda = (n - 1, 1)$이다. 거꾸로 $n \ge 3$이면 $n - 1 \ne 1$이므로 $z_{(n-1, 1)} = n - 1$이다.

[[conjugacy-class-size-in-symmetric-group|대칭군의 켤레류의 크기와 중심화 부분군]]의 (2)에 의해 순환형의 분할이 $\lambda$인 켤레류의 원소는 $n!/z_\lambda$개이므로, 가장 많은 것은 $(n - 1, 1)$의 것 하나이고 그 개수는
$$
\frac{n!}{n - 1} = n \cdot (n - 2)!
$$
이다. $n = 2$이면 $z_{(2)} = z_{(1, 1)} = 2$이므로 두 켤레류의 원소가 하나씩이고, 가장 많은 켤레류가 하나뿐이라는 결론은 성립하지 않는다.

**3.** $\sigma$를 정하면 $\sigma\tau = \tau\sigma$인 $\tau$는 대칭군의 켤레류의 크기와 중심화 부분군의 (1)에 의해 $z_{\lambda(\sigma)}$개이다. [[partitions-and-cycle-types|순환형의 분할]]의 (3)에 의해 $S_n$의 켤레류는 $n$의 분할과 일대일로 대응한다. 분할 $\lambda$에 대응하는 켤레류에는 $\sigma$가 $n!/z_\lambda$개 있으므로, 그 $\sigma$에서 나오는 순서쌍은
$$
\frac{n!}{z_\lambda} \cdot z_\lambda = n!
$$
개로 $\lambda$와 상관없이 같다. 분할이 $q$개이므로 모두 $n!\, q$개이다.

[[integer-partition|수의 분할과 합성열]]의 (6)에 의해 $6$의 분할은 $11$개이므로 $S_6$에서는 $720 \cdot 11 = 7920$개이다.
:::
