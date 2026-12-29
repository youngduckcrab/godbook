---
title: "형식적 무한곱의 값"
title_en: "Values of Formal Infinite Products"
aliases: ["형식적 멱급수의 값", "형식적 무한곱과 수렴하는 무한곱", "evaluation of formal infinite products"]
kind: theorem
field: complex-analysis
msc: ["30B10", "40A20", "13F25"]
level: undergrad
summary: "복소수 계수의 형식적 멱급수에 수를 넣은 값을 정하고, 절댓값의 합이 유한하면 무한합과 무한곱의 등식이 수의 등식으로 옮겨진다는 것을 보인다."
requires: [set, subset, cartesian-product, function, finite-set, subset-of-finite-set, maximum-of-finite-set, order-properties-of-reals, limit-of-sequence, limit-is-unique, geometric-series, exponential-function, ring, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, product-of-finite-sums, formal-power-series, invertible-formal-power-series, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series, q-shifted-factorial, partition-generating-function, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, complex-field, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, convergence-of-complex-sequences, complex-series, absolute-convergence-of-complex-series, complex-power-series, absolutely-summable-complex-function, infinite-product]
proof: full
sources:
  - ref: afp-partitions-and-q-series
    loc: "fps_Partition'_eq, Pentagonal_Number_Theorem/Pentagonal_Number_Theorem.thy:242; sums_inverse_euler_phi_complex, 321행; sums_inverse_euler_phi_real, 338행; sums_euler_phi_complex, 202행"
    checked: original
    note: "(5)의 등식 Σp(k)zᵏ = 1/φ(z)(|z| < 1)가 출처의 sums_inverse_euler_phi_complex 이다. 출처는 정칙함수의 멱급수 전개와 고른 극한으로 형식적 멱급수와 수렴하는 급수를 잇는다. 이 항목은 절댓값의 합의 순서를 바꾸는 것으로 잇고 정칙함수를 쓰지 않는다. 202행의 정리는 |q| < 1 에서 φ(q) 의 값을 오각수가 지수인 급수의 합으로 적는다."
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "3.2절, p. 48; 3.5.1 Defining substitution, pp. 73–74"
    checked: original
    note: "출처는 형식적 멱급수에 수를 넣는 일이 언제나 되지는 않는다는 것을 1 + x + x² + ⋯ 에 1 을 넣는 것과 Σ n! xⁿ 으로 보인다. 이 항목은 절댓값의 합이 유한할 때만 값을 정한다. '값이 있는 원소의 역원에 값이 없을 수 있다'는 같은 급수 1 + q + q² + ⋯ 에 2 를 넣는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{C}[[{q}]]$는 부정원을 $q$로 쓴 $\mathbb{C}$ 위의 [[formal-power-series|형식적 멱급수환]]이다. $[0, \infty]$와 그 계산은 [[extended-nonnegative-reals]], $0$ 이상인 항의 합과 $\mathbb{Z}_{\ge 0}$은 [[sum-of-nonnegative-terms-over-a-set]], 절대합가능한 함수의 합은 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 것이다. $x^0 = 1$이고 $0^0 = 1$이다. 정수나 실수를 계수로 갖는 형식적 멱급수는 계수를 복소수로 읽어 $\mathbb{C}[[{q}]]$의 원소로 본다.

**값.** $f \in \mathbb{C}[[{q}]]$이고 $r$이 $0$ 이상인 실수일 때
$$
M_r(f) = \sum_{n \in \mathbb{Z}_{\ge 0}} |\operatorname{coef}_n(f)|\,r^n
$$
으로 둔다. 이것은 $[0, \infty]$의 원소이다. $x$가 복소수이고 $r = |x|$라 하자. $M_r(f) < \infty$인 것은 정확히 중심이 $0$이고 계수가 $\bigl(\operatorname{coef}_n(f)\bigr)_{n \ge 0}$인 [[complex-power-series|복소 멱급수]]가 $x$에서 절대수렴할 때이다. 이때 그 합
$$
\operatorname{val}_x(f) = \sum_{n=0}^{\infty} \operatorname{coef}_n(f)\,x^n
$$
을 $x$에서의 $f$의 **값**(value)이라 한다. $M_r(f) = \infty$이면 이 기호를 쓰지 않는다. 아래에서 $x$는 복소수이고 $r = |x|$이다.

1. (환의 연산) $f, g \in \mathbb{C}[[{q}]]$이고 $M_r(f)$, $M_r(g)$가 유한하며 $c \in \mathbb{C}$이면, $cf$, $f + g$, $fg$에서도 $M_r$은 유한하고
   $$
   \begin{aligned}
   \operatorname{val}_x(cf) &= c \operatorname{val}_x(f), \\
   \operatorname{val}_x(f + g) &= \operatorname{val}_x(f) \\
   &\qquad + \operatorname{val}_x(g), \\
   \operatorname{val}_x(fg) &= \operatorname{val}_x(f) \operatorname{val}_x(g), \\
   M_r(fg) &\le M_r(f)\,M_r(g)
   \end{aligned}
   $$
   이다. $m \ge 0$인 정수이면 $M_r(q^m) = r^m$이고 $\operatorname{val}_x(q^m) = x^m$이다. $f$가 가역이고 $M_r(f)$와 $M_r(f^{-1})$이 유한하면 $\operatorname{val}_x(f) \ne 0$이고 $\operatorname{val}_x(f^{-1}) = 1/\operatorname{val}_x(f)$이다.
2. (합) $(f_i)_{i \in I}$가 [[summable-family-of-power-series|합산 가능한 족]]이고 $f = \sum_{i \in I} f_i$이면 $M_r(f) \le \sum_{i \in I} M_r(f_i)$이다. 오른쪽이 유한하면 $i$에서의 값이 $\operatorname{val}_x(f_i)$인 함수는 $I$ 위에서 절대합가능하고 다음이 성립한다.
   $$
   \operatorname{val}_x(f) = \sum_{i \in I} \operatorname{val}_x(f_i)
   $$
3. (무한곱) $(u_n)_{n \ge 1}$이 $\mathbb{C}[[{q}]]$의 원소의 합산 가능한 족이고 $T = \sum_{n \in \mathbb{N}} M_r(u_n)$이 유한하다고 하자. $f = \prod_{n \ge 1} (1 + u_n)$이 [[formal-infinite-product|형식적 무한곱]]이면 $M_r(f) \le \exp(T)$이고, $1 + \operatorname{val}_x(u_n)$을 $n$번째 인수로 하는 [[infinite-product|무한곱은 절대수렴]]하며 다음이 성립한다.
   $$
   \operatorname{val}_x(f) = \prod_{n=1}^{\infty} \bigl(1 + \operatorname{val}_x(u_n)\bigr)
   $$
4. ([[q-shifted-factorial|q-포흐하머 기호]]의 값) $|x| < 1$이고 $c \in \mathbb{C}$, $j \ge 0$과 $k \ge 1$이 정수이면 $f = (cq^j; q^k)_{\infty}$에서 $M_r(f)$는 유한하고 다음이 성립한다.
   $$
   \operatorname{val}_x(f) = \prod_{n=0}^{\infty} (1 - c\,x^{j + kn})
   $$
5. (분할의 생성함수의 값) $|x| < 1$이면 $n$에서의 값이 $\operatorname{pt}(n)\,x^n$인 급수는 절대수렴하고 다음이 성립한다. $\operatorname{pt}(n)$은 [[partition-generating-function|분할의 개수]]이고 무한곱은 모두 절대수렴한다.
   $$
   \begin{aligned}
   \sum_{n=0}^{\infty} \operatorname{pt}(n)\,x^n &= \prod_{k=1}^{\infty} \frac{1}{1 - x^k} \\
   &= \frac{1}{\prod_{k=1}^{\infty} (1 - x^k)}
   \end{aligned}
   $$
:::

:::english
$\mathbb{C}[[{q}]]$ is the ring of formal power series over $\mathbb{C}$ with the indeterminate written $q$. The set $[0, \infty]$ with its arithmetic, sums of nonnegative terms over a set, $\mathbb{Z}_{\ge 0}$ and sums of absolutely summable functions are as in the entries on those topics. We have $x^0 = 1$ and $0^0 = 1$. A formal power series with integer or real coefficients is regarded as an element of $\mathbb{C}[[{q}]]$ by reading its coefficients as complex numbers.

**Value.** For $f \in \mathbb{C}[[{q}]]$ and a real number $r \ge 0$ put
$$
M_r(f) = \sum_{n \in \mathbb{Z}_{\ge 0}} |\operatorname{coef}_n(f)|\,r^n .
$$
This is an element of $[0, \infty]$. Let $x$ be a complex number and $r = |x|$. Then $M_r(f) < \infty$ exactly when the complex power series with center $0$ and coefficients $\bigl(\operatorname{coef}_n(f)\bigr)_{n \ge 0}$ converges absolutely at $x$. In that case its sum
$$
\operatorname{val}_x(f) = \sum_{n=0}^{\infty} \operatorname{coef}_n(f)\,x^n
$$
is called the **value** of $f$ at $x$. If $M_r(f) = \infty$ the symbol is not used. Below, $x$ is a complex number and $r = |x|$.

1. (Ring operations) If $f, g \in \mathbb{C}[[{q}]]$ have finite $M_r(f)$ and $M_r(g)$ and $c \in \mathbb{C}$, then $M_r$ is finite for $cf$, $f + g$ and $fg$, and
   $$
   \begin{aligned}
   \operatorname{val}_x(cf) &= c \operatorname{val}_x(f), \\
   \operatorname{val}_x(f + g) &= \operatorname{val}_x(f) \\
   &\qquad + \operatorname{val}_x(g), \\
   \operatorname{val}_x(fg) &= \operatorname{val}_x(f) \operatorname{val}_x(g), \\
   M_r(fg) &\le M_r(f)\,M_r(g) .
   \end{aligned}
   $$
   For an integer $m \ge 0$, $M_r(q^m) = r^m$ and $\operatorname{val}_x(q^m) = x^m$. If $f$ is a unit and both $M_r(f)$ and $M_r(f^{-1})$ are finite, then $\operatorname{val}_x(f) \ne 0$ and $\operatorname{val}_x(f^{-1}) = 1/\operatorname{val}_x(f)$.
2. (Sums) If $(f_i)_{i \in I}$ is a summable family and $f = \sum_{i \in I} f_i$, then $M_r(f) \le \sum_{i \in I} M_r(f_i)$. If the right-hand side is finite, the function with value $\operatorname{val}_x(f_i)$ at $i$ is absolutely summable on $I$, and the following holds.
   $$
   \operatorname{val}_x(f) = \sum_{i \in I} \operatorname{val}_x(f_i)
   $$
3. (Infinite products) Let $(u_n)_{n \ge 1}$ be a summable family of elements of $\mathbb{C}[[{q}]]$ such that $T = \sum_{n \in \mathbb{N}} M_r(u_n)$ is finite. If $f = \prod_{n \ge 1} (1 + u_n)$ is the formal infinite product, then $M_r(f) \le \exp(T)$, the infinite product with $n$-th factor $1 + \operatorname{val}_x(u_n)$ converges absolutely, and the following holds.
   $$
   \operatorname{val}_x(f) = \prod_{n=1}^{\infty} \bigl(1 + \operatorname{val}_x(u_n)\bigr)
   $$
4. (Values of $q$-Pochhammer symbols) If $|x| < 1$, $c \in \mathbb{C}$, and $j \ge 0$, $k \ge 1$ are integers, then for $f = (cq^j; q^k)_{\infty}$ the quantity $M_r(f)$ is finite and the following holds.
   $$
   \operatorname{val}_x(f) = \prod_{n=0}^{\infty} (1 - c\,x^{j + kn})
   $$
5. (Value of the partition generating function) If $|x| < 1$, the series with terms $\operatorname{pt}(n)\,x^n$ converges absolutely and the following holds. Here $\operatorname{pt}(n)$ is the number of partitions of $n$, and all infinite products converge absolutely.
   $$
   \begin{aligned}
   \sum_{n=0}^{\infty} \operatorname{pt}(n)\,x^n &= \prod_{k=1}^{\infty} \frac{1}{1 - x^k} \\
   &= \frac{1}{\prod_{k=1}^{\infty} (1 - x^k)}
   \end{aligned}
   $$
:::

## 직관

지금까지 이 강의의 무한합과 무한곱은 계수마다 유한한 계산이었습니다. $q$는 수가 아니었고 수렴을 따질 일도 없었습니다. 이 항목은 $q$ 자리에 수 $x$를 넣어도 되는 때를 정합니다. 넣어도 된다면 형식적인 등식 하나가 곧바로 수의 등식이 됩니다.

걱정거리는 순서입니다. 형식적 무한합의 $n$차 계수는 여러 $f_i$의 $n$차 계수를 더한 것입니다. 그래서 $f$의 값을 구하면 먼저 $i$에 대해, 다음에 $n$에 대해 더하게 됩니다. 각 $f_i$의 값을 더하면 순서가 반대입니다. 두 결과가 같다는 것은 절댓값을 모두 더한 것이 유한할 때 보장됩니다. $M_r$은 바로 그 절댓값의 합을 재는 양입니다.

무한곱은 전개해서 무한합으로 바꿉니다. $\prod(1 + u_n)$을 펼치면 유한집합 $J$마다 항 $\prod_{n \in J} u_n$이 하나씩 나옵니다. 이 항들의 절댓값의 합은 $\prod(1 + M_r(u_n))$을 넘지 않고, 그것은 $\exp\bigl(\sum M_r(u_n)\bigr)$ 이하입니다. 그러니 $M_r(u_n)$의 합이 유한하기만 하면 됩니다.

## 증명

:::idea
모두 절대합가능한 함수의 합의 순서를 바꾸는 일이다. (2)는 $(i, n)$에 걸친 합의 순서를 바꾼다. (3)은 곱을 유한집합 $J$에 걸친 합으로 펼쳐 (2)를 쓰고, 부분곱이 그 합의 일부임을 본다.
:::

:::hint
(1)의 곱에서는 $(i, j)$에 걸친 $\operatorname{coef}_i(f)\operatorname{coef}_j(g)\,x^{i+j}$의 합을 $i + j$의 값으로 묶는다.
:::

:::hint
(3)에서 $\{1, \dots, N\}$의 부분집합만 모은 합은 $N$째 부분곱이다. $\mathbb{N}$의 유한 부분집합을 유한 개 모으면 모두 한 $\{1, \dots, N\}$ 안에 든다.
:::

:::proof
**정의에 대하여.** $|\operatorname{coef}_n(f)\,x^n| = |\operatorname{coef}_n(f)|\,r^n$이다. 그러므로 [[absolutely-summable-complex-function|복소수값 함수의 합]]의 (7)의 (iii)에 의해 $M_r(f) < \infty$인 것은 정확히 복소 멱급수가 $x$에서 절대수렴할 때이고, 이때 그 합은 $n$에서의 값이 $\operatorname{coef}_n(f)\,x^n$인 함수의 $\mathbb{Z}_{\ge 0}$ 위의 합이다.

**1의 증명.** $cf$와 $f + g$의 $n$차 계수는 $c\operatorname{coef}_n(f)$와 $\operatorname{coef}_n(f) + \operatorname{coef}_n(g)$이므로 복소수값 함수의 합의 (2)를 쓰면 된다.

곱을 보자. $a_i = \operatorname{coef}_i(f)$, $b_j = \operatorname{coef}_j(g)$라 하자. $(i, j)$에서의 값이 $a_i x^i \cdot b_j x^j$인 함수 $h$는 $\mathbb{Z}_{\ge 0} \times \mathbb{Z}_{\ge 0}$ 위에서 절대합가능하고, 그 합은 $\operatorname{val}_x(f)\operatorname{val}_x(g)$이며, 절댓값의 합은 $M_r(f)\,M_r(g)$이다(복소수값 함수의 합의 (6)의 (ii), [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)). $(i, j)$를 $i + j$로 보내는 함수로 나누면(복소수값 함수의 합의 (5)의 (ii)) $n$에 해당하는 조각은 $i + j = n$인 쌍 전체이고 유한집합이다. 그 위의 $h$의 합은 $\operatorname{coef}_n(fg)\,x^n$이므로 $n$에서의 값이 이것인 함수는 절대합가능하고 합은 $\operatorname{val}_x(f)\operatorname{val}_x(g)$이다. 조각마다 [[complex-triangle-inequality|삼각부등식]]을 쓰면 $|\operatorname{coef}_n(fg)|\,r^n$은 그 조각 위의 $|h|$의 합 이하이므로, $n$에 걸쳐 더하면 $M_r(fg) \le M_r(f)\,M_r(g)$이다.

$q^m$은 $m$차 계수만 $1$이고 나머지가 $0$이므로 $M_r(q^m) = r^m$이고 $\operatorname{val}_x(q^m) = x^m$이다. 특히 $\operatorname{val}_x(1) = 1$이다. $M_r(f)$와 $M_r(f^{-1})$이 유한하면 $\operatorname{val}_x(f)\operatorname{val}_x(f^{-1}) = \operatorname{val}_x(1) = 1$이므로 마지막 문장이 나온다.

**2의 증명.** $(i, n) \in I \times \mathbb{Z}_{\ge 0}$에서 $h(i, n) = \operatorname{coef}_n(f_i)\,x^n$이라 하자. $n$을 고정하고 $I_n = \{i \in I : \operatorname{coef}_n(f_i) \ne 0\}$이라 하면 $I_n$은 유한집합이고 $\operatorname{coef}_n(f)$는 $I_n$ 위의 $\operatorname{coef}_n(f_i)$의 합이다. 따라서
$$
\begin{aligned}
|\operatorname{coef}_n(f)| &\le \sum_{i \in I_n} |\operatorname{coef}_n(f_i)| \\
&= \sum_{i \in I} |\operatorname{coef}_n(f_i)|
\end{aligned}
$$
이다. 등호는 $I - I_n$에서 항이 $0$이기 때문이다($0$ 이상인 항의 합의 (3)). $r^n$을 곱하고 $n$에 걸쳐 더한 뒤 합의 순서를 바꾸면($0$ 이상인 항의 합의 (3), (4), (9)) $M_r(f) \le \sum_{i \in I} M_r(f_i)$이다.

오른쪽이 유한하면 $h$는 절대합가능하다. 복소수값 함수의 합의 (6)의 (i)에 의해 $i$에서의 값이 $\operatorname{val}_x(f_i)$인 함수는 절대합가능하고 그 합은 $n$에서의 값이 $\sum_{i \in I} h(i, n)$인 함수의 합과 같다. $i \in I - I_n$에서 $h(i, n) = 0$이므로 $\sum_{i \in I} h(i, n) = \operatorname{coef}_n(f)\,x^n$이다(복소수값 함수의 합의 (5)의 (i)과 (1)의 (iii)). 이것을 $n$에 걸쳐 더한 것이 $\operatorname{val}_x(f)$이다.

**3의 증명.** $m_n = M_r(u_n)$, $w_n = \operatorname{val}_x(u_n)$으로 두자. $T$가 유한하므로 모든 $m_n$은 실수이고, $|w_n| \le m_n$이다(복소수값 함수의 합의 (3)의 (i)). $n$번째 항이 $|w_n|$인 급수는 수렴하므로 $\prod_{n=1}^{\infty} (1 + w_n)$은 절대수렴한다.

$\mathscr{F}$를 $\mathbb{N}$의 유한 부분집합 전체의 집합이라 하고 $J \in \mathscr{F}$에 대하여
$$
\begin{aligned}
u_J &= \prod_{n \in J} u_n, \\
m_J &= \prod_{n \in J} m_n, \\
w_J &= \prod_{n \in J} w_n
\end{aligned}
$$
으로 두자. 형식적 무한곱의 (7)의 (ii)에 의해 $(u_J)_{J \in \mathscr{F}}$는 합산 가능하고 $f = \sum_{J \in \mathscr{F}} u_J$이다. (1)을 되풀이해 쓰면 $M_r(u_J) \le m_J$이고 $\operatorname{val}_x(u_J) = w_J$이다($J = \emptyset$이면 셋 모두 $1$이다). 또 $|w_J| \le m_J$이다.

자연수 $N$에 대하여 $\mathscr{P}_N$을 $\{1, \dots, N\}$의 부분집합 전체의 집합이라 하자. [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (4)와 [[infinite-product|절대수렴하는 무한곱]]의 (1)에 의해
$$
\begin{aligned}
\sum_{J \in \mathscr{P}_N} m_J &= \prod_{n=1}^{N} (1 + m_n) \\
&\le \exp\Bigl( \sum_{n=1}^{N} m_n \Bigr) \\
&\le \exp(T)
\end{aligned}
$$
이다. $\mathscr{G}$가 $\mathscr{F}$의 유한 부분집합이면 $\mathscr{G}$에 속하는 집합들의 합집합은 $\mathbb{N}$의 유한 부분집합이므로 어떤 $\{1, \dots, N\}$에 포함되고, 그러면 $\mathscr{G} \subseteq \mathscr{P}_N$이다. 따라서 $\sum_{J \in \mathscr{G}} m_J \le \exp(T)$이고, $0$ 이상인 항의 합의 (2)의 (iii)에 의해 $U = \sum_{J \in \mathscr{F}} m_J$는 $\exp(T)$ 이하이다. 이제 (2)를 족 $(u_J)_{J \in \mathscr{F}}$에 쓰면 $M_r(f) \le U \le \exp(T)$이고
$$
\operatorname{val}_x(f) = \sum_{J \in \mathscr{F}} w_J
$$
이다.

남은 것은 오른쪽이 무한곱의 값이라는 것이다. $N$째 부분곱은 유한 합들의 곱의 전개의 (4)에 의해 $\sum_{J \in \mathscr{P}_N} w_J$이다. 그러므로 복소수값 함수의 합의 (5)의 (i)과 (3)의 (i), $0$ 이상인 항의 합의 (6)에 의해
$$
\begin{aligned}
&\Bigl| \operatorname{val}_x(f) - \prod_{n=1}^{N} (1 + w_n) \Bigr| \\
&\quad \le \sum_{J \in \mathscr{F} - \mathscr{P}_N} m_J \\
&\quad = U - \sum_{J \in \mathscr{P}_N} m_J
\end{aligned}
$$
이다. $0 < \varepsilon < 1$인 실수 $\varepsilon$을 잡자. $m_{\emptyset} = 1$이므로 $U \ge 1$이고 $0 < U - \varepsilon < U$이다. $0$ 이상인 항의 합의 (2)의 (iv)에 의해 $\sum_{J \in \mathscr{G}} m_J > U - \varepsilon$인 $\mathscr{F}$의 유한 부분집합 $\mathscr{G}$가 있고, 위에서처럼 $\mathscr{G} \subseteq \mathscr{P}_K$인 자연수 $K$가 있다. $N \ge K$이면 $\mathscr{G} \subseteq \mathscr{P}_N$이므로 위의 차는 $\varepsilon$보다 작다. 따라서 부분곱의 열은 $\operatorname{val}_x(f)$로 수렴하고, 극한은 하나이므로 등식이 성립한다.

**4의 증명.** $n \ge 1$에 대하여 $u_n = -c\,q^{j + k(n-1)}$로 두면 $(cq^j; q^k)_{\infty} = \prod_{n \ge 1} (1 + u_n)$이고 $(u_n)_{n \ge 1}$은 합산 가능하다. (1)에 의해 $M_r(u_n) = |c|\,r^{j + k(n-1)}$이다. $0 \le r^k < 1$이므로 [[geometric-series|기하급수]]에서 이들의 합은 $|c|\,r^j / (1 - r^k)$로 유한하다. $\operatorname{val}_x(u_n) = -c\,x^{j + k(n-1)}$이므로 (3)에서 등식이 나온다.

**5의 증명.** $k \ge 1$에 대하여 $u_k = \sum_{i \ge 1} q^{ki}$로 두자. [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)에 의해 $(1 - q^k)^{-1} = 1 + u_k$이고, 분할의 생성함수의 (2)에 의해
$$
\sum_{n \ge 0} \operatorname{pt}(n)\,q^n = \prod_{k \ge 1} (1 + u_k)
$$
이다. $k > n$이고 $n \ge 0$이면 $\operatorname{coef}_n(u_k) = 0$이므로 $(u_k)_{k \ge 1}$은 합산 가능하다. $r < 1$이므로 $M_r(u_k) = r^k / (1 - r^k) \le r^k / (1 - r)$이고, 이들의 합은 $r / (1 - r)^2$ 이하이다. 따라서 (3)을 쓸 수 있다. $M_r(1 - q^k) = 1 + r^k$도 유한하므로 (1)에 의해 $1 + \operatorname{val}_x(u_k) = \operatorname{val}_x\bigl((1 - q^k)^{-1}\bigr) = 1/(1 - x^k)$이다. 이것으로 절대수렴과 첫째 등식이 나온다. 둘째 등식은 절대수렴하는 무한곱의 (5)의 (ii)이다. (4)에서 $c = j = k = 1$로 두면 $\prod_{k=1}^{\infty} (1 - x^k)$은 절대수렴하고, $|x^k| < 1$이므로 인수는 모두 $0$이 아니기 때문이다.
:::

## 예시와 반례

:::example[$x = 0$]
$r = 0$이면 $M_0(f) = |\operatorname{coef}_0(f)|$이고 언제나 유한합니다. $\operatorname{val}_0(f)$는 상수항입니다. (5)의 양쪽은 $\operatorname{pt}(0) = 1$과 모든 인수가 $1$인 곱이므로 $1$입니다.
:::

:::example[$x = \frac{1}{2}$에서 분할의 생성함수]
$\prod_{k=1}^{\infty} (1 - 2^{-k})$은 $0.28878\ldots$이고 그 역수는 $3.46274\ldots$입니다. (5)에 의해 $\sum_{n=0}^{\infty} \operatorname{pt}(n)\,2^{-n}$이 이 수입니다. $n = 10$까지 더하면 $3.38085\ldots$, $n = 30$까지 더하면 $3.46273\ldots$입니다.
:::

:::counterexample[값이 있는 원소의 역원에 값이 없을 수 있다]
$f = 1 - q$에서는 모든 $x$에서 $M_r(f) = 1 + r$이 유한합니다. 그러나 $f^{-1} = \sum_{n \ge 0} q^n$에서 $M_r(f^{-1})$은 $r \ge 1$이면 $\infty$입니다. $x = 2$에서 $\operatorname{val}_2(f) = -1$이지만 $\operatorname{val}_2(f^{-1})$은 정해지지 않습니다. (1)의 마지막 문장이 $f$와 $f^{-1}$ 모두의 $M_r$을 가정하는 까닭입니다.
:::

:::counterexample[합의 값과 값의 합이 다른 족]
$x = 1$이라 하고 $n \ge 0$마다 $f_n = q^n - q^{n+1}$로 두겠습니다. 이 족은 합산 가능하고 합은 상수급수 $1$입니다. 그래서 $\operatorname{val}_1\bigl(\sum_{n \ge 0} f_n\bigr) = 1$이지만, 모든 $n$에서 $\operatorname{val}_1(f_n) = 0$이므로 값들의 합은 $0$입니다. $M_1(f_n) = 2$여서 (2)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[(3)의 증명에서 부분곱의 열이 $\operatorname{val}_x(f)$로 가까이 간다는 것은 어디에서 나오는가?]
부분곱은 $\{1, \dots, N\}$의 부분집합만 모은 합입니다. 전체 합과의 차는 남은 $J$에 걸친 $m_J$의 합 이하입니다. $m_J$ 전체의 합이 유한하므로, $N$을 크게 하면 남은 부분이 얼마든지 작아집니다.
:::

:::check[$|x| < 1$일 때 $\operatorname{val}_x\bigl((q; q)_{\infty}\bigr)$이 $0$이 될 수 있는가?]
될 수 없습니다. (4)에 의해 이 값은 $\prod_{n=1}^{\infty} (1 - x^n)$이고, 절대수렴하는 무한곱의 (3)에 의해 값이 $0$이려면 $x^n = 1$인 $n$이 있어야 합니다. $|x| < 1$이면 그런 $n$이 없습니다.
:::
