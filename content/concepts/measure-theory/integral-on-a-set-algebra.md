---
title: 집합대수 위의 적분가능한 함수
title_en: Integrable Functions on an Algebra of Sets
aliases: [집합대수 위의 적분, 단순함수의 급수 표현, 집합대수 확률공간의 적분가능한 함수, integrable function on an algebra of sets, integral on an algebra of sets, series representation by simple functions]
kind: theorem
field: measure-theory
msc: ["28A25", "28C05", "28A20"]
level: undergrad
summary: "집합대수 확률공간에서 크기의 합이 유한한 단순함수열의 급수로 거의 어디서나 적히는 함수를 적분가능하다고 하고, 적분이 급수를 고르는 방법에 관계없다는 것, 선형성과 단조성, 부분합으로 근사하기, 적분가능한 함수의 급수를 항별로 적분하는 정리를 선택 공리 없이 증명한다."
requires: [set-algebra-probability, simple-functions-on-a-set-algebra, null-sets-for-a-set-algebra, measurable-function, extended-measurable-function, indicator-function, sum-of-a-series, series-in-extended-nonnegative-reals, pairing-of-natural-numbers, power-of-a-real-number, well-ordering-principle, geometric-series, geometric-sequence-limit, absolute-convergence, absolute-value, limits-preserve-inequalities, order-properties-of-reals, nonnegative-double-series, fubini-for-double-series, algebra-of-intervals-in-unit-interval, null-set-of-reals, floor-function]
proof: full
sources:
  - ref: blackstone-mikusinski-daniell-integral
    loc: "2절 Definition 2.7 (p.4); 3절 Definition 3.1, Lemma 3.3 (p.5), Corollary 3.4, 3.5 (p.6), Theorem 3.6 (p.7), Theorem 3.9 (p.8), Corollary 3.11 (p.9)"
    checked: original
    note: "출처는 적분이 주어진 함수공간에서 출발하여, 크기의 적분의 합이 유한한 함수열의 급수로 적히는 함수에 적분을 정한다(Definition 2.7, 3.1). 이 항목은 그 방법을 집합대수 위의 단순함수에 쓴다. 출처의 조건 B 는 급수가 절대수렴하는 모든 점에서 함숫값이 급수의 합과 같을 것을 요구하고, 이 항목은 거의 모든 점에서 같을 것을 요구한다. (2)의 (i)은 출처의 Lemma 3.3, Corollary 3.4 와 Corollary 3.5 의 끝 문장에, (3)의 (ii)는 Theorem 3.6 에 해당한다. (6)은 Theorem 3.9 와 Corollary 3.11 에 해당하는데, 출처의 Theorem 3.9 는 증명에서 함수마다 'Choose' 라는 말로 급수를 하나씩 고르고, 이 항목은 그 급수들이 하나의 족으로 주어졌다고 가정한다."
  - ref: neri-finitely-additive-ergodic
    loc: 2.1절, Definition 2.2, 2.3 (p.5)과 그 뒤의 설명 (p.6)
    checked: original
    note: "출처는 확률이 유한 가법적인 것까지 다루며, 단순함수열이 외측도의 뜻으로 함수에 다가가고 서로의 차의 적분이 0 으로 갈 때 그 함수를 적분가능하다고 하고 적분을 단순함수의 적분의 극한으로 정한다. 이 항목은 가산 가법적인 확률에서 거의 어디서나의 급수로 정한다. 두 정의를 비교하는 것은 다루지 않는다. 출처는 적분이 잘 정해진다는 것과 선형성, 단조성을 다른 책에서 인용한다."
  - ref: sandoval-romero-measure-and-integration
    loc: "6.2절 Corollary 6.16 (p.177)"
    checked: original
    note: "출처는 측도공간에서, 크기의 적분의 합이 유한한 적분가능한 함수열의 급수가 거의 어디서나 적분가능한 함수로 수렴하고 항별로 적분할 수 있다는 것을 보인다. (6)은 집합대수 위에서 그것에 해당하고, 함수마다 급수 표현 하나가 주어진 경우를 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]]의 것이고, 단순함수와 그 적분, $\lVert f \rVert_1$, $\lVert f \rVert_\infty$는 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 것이며, $\mu$-영 덮개열, $\mu$-영집합, $\mu$-거의 어디서나는 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 것이다. $X$ 위의 실숫값 함수와 그 연산, $f^+$, $f^-$는 [[measurable-function|가측함수]]의 것이고 실숫값 함수열은 [[extended-measurable-function|∞ 까지의 값을 갖는 가측함수]]의 것이며, 지시함수 $\chi_A$는 [[indicator-function|지시함수]]의 것이다. 급수의 합의 기호는 [[sum-of-a-series|급수의 합의 기호]]의 것이고, 항이 $0$ 이상인 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이고, 거듭제곱 $(1/2)^k$은 [[power-of-a-real-number]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이다. 모든 항이 단순함수인 $X$ 위의 실숫값 함수열을 **단순함수열**이라 한다.

**급수 표현과 적분가능.** $f$를 $X$ 위의 실숫값 함수라 하자. 단순함수열 $(\varphi_j)$가 $f$의 **급수 표현**(series representation)인 것은 정확히 다음 둘이 성립할 때이다.

- $\sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 < \infty$이다.
- $\mu$-거의 모든 $x$에서, $j$번째 항이 $\varphi_j(x)$인 수열의 급수가 수렴하고 $f(x) = \sum_{j=1}^{\infty} \varphi_j(x)$이다.

$f$가 **적분가능**(integrable)한 것은 정확히 $f$의 급수 표현이 있을 때이다. 이때 $f$의 $\mu$에 대한 **적분**(integral)을
$$
\int f\,d\mu = \sum_{j=1}^{\infty} \int \varphi_j\,d\mu
$$
로 정한다. $\left|\int \varphi_j\,d\mu\right| \le \lVert \varphi_j \rVert_1$이므로 오른쪽 급수는 절대수렴하고, 아래 (2)에 의해 그 합은 급수 표현을 고르는 방법에 관계없으며 $f$가 단순함수이면 앞에서 정한 적분과 같다. $f$가 적분가능하면 아래 (3)에 의해 $|f|$도 적분가능하고, $\lVert f \rVert_1 = \int |f|\,d\mu$로 쓴다. 또 $A \in \mathcal{A}$이면 $f\chi_A$가 적분가능하고, $\int_A f\,d\mu = \int f\chi_A\,d\mu$로 쓴다.

다음이 성립한다. $f$, $g$는 $X$ 위의 실숫값 함수이다.

1. (크기의 합이 유한한 급수) $(\varphi_j)$가 단순함수열이고 $\sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 < \infty$라 하자.
   - (i) $\mu$-거의 모든 $x$에서 $\sum_{j=1}^{\infty} |\varphi_j(x)| < \infty$이다. 더 자세히, 자연수 $k$마다 $k \le n$이고 $\sum_{j=n+1}^{\infty} \lVert \varphi_j \rVert_1 \le (1/4)^k$인 자연수 $n$ 가운데 가장 작은 것을 $n_k$라 하면 $n_k \le n_{k+1}$이고,
     $$
     D_k = \Bigl\{ \sum_{j=n_k+1}^{n_{k+1}} |\varphi_j| > \bigl(\tfrac{1}{2}\bigr)^k \Bigr\}
     $$
     으로 둔 집합열 $(D_k)$는 $\bigl\{x \in X : \sum_{j=1}^{\infty} |\varphi_j(x)| = \infty\bigr\}$의 $\mu$-영 덮개열이며 모든 $k$에서 $\mu(D_k) \le (1/2)^k$이다.
   - (ii) $\sum_{j=1}^{\infty} |\varphi_j(x)| < \infty$이면 $h(x) = \sum_{j=1}^{\infty} \varphi_j(x)$, 아니면 $h(x) = 0$으로 정한 함수 $h$는 적분가능하고 $(\varphi_j)$는 $h$의 급수 표현이다.
2. (표현에 관계없음과 단조성)
   - (i) $f$, $g$가 적분가능하고 $\mu$-거의 모든 $x$에서 $f(x) \le g(x)$이면, $f$의 모든 급수 표현 $(\varphi_j)$와 $g$의 모든 급수 표현 $(\psi_j)$에서 $\sum_{j=1}^{\infty} \int \varphi_j\,d\mu \le \sum_{j=1}^{\infty} \int \psi_j\,d\mu$이다. 따라서 $\int f\,d\mu$는 급수 표현에 관계없이 정해지고, $\int f\,d\mu \le \int g\,d\mu$이다.
   - (ii) $f$가 적분가능하고 $\mu$-거의 모든 $x$에서 $f(x) = g(x)$이면, $f$의 급수 표현은 $g$의 급수 표현이다. 따라서 $g$는 적분가능하고 $\int f\,d\mu = \int g\,d\mu$이다.
   - (iii) $f$가 단순함수이면 첫째 항이 $f$이고 나머지 항이 값 $0$인 상수함수인 단순함수열은 $f$의 급수 표현이다. 따라서 $f$는 적분가능하고, 이 항목의 $\int f\,d\mu$와 $\lVert f \rVert_1$은 단순함수의 것과 같다.
3. (연산) $f$, $g$가 적분가능하고 $\alpha$, $\beta$가 실수이며 $w$가 단순함수라 하자.
   - (i) (선형) $\alpha f + \beta g$는 적분가능하고 $\int (\alpha f + \beta g)\,d\mu = \alpha \int f\,d\mu + \beta \int g\,d\mu$이다.
   - (ii) (절댓값) $|f|$, $f^+$, $f^-$, $\max\{f, g\}$, $\min\{f, g\}$는 적분가능하고 $\left| \int f\,d\mu \right| \le \lVert f \rVert_1$이다. $(\varphi_j)$가 $f$의 급수 표현이면 $\lVert f \rVert_1 = \lim_{m \to \infty} \bigl\lVert \sum_{j=1}^{m} \varphi_j \bigr\rVert_1$이다.
   - (iii) (삼각부등식과 상수배) $\lVert f + g \rVert_1 \le \lVert f \rVert_1 + \lVert g \rVert_1$이고 $\lVert \alpha f \rVert_1 = |\alpha|\,\lVert f \rVert_1$이다.
   - (iv) (단순함수와의 곱) $fw$는 적분가능하고 $\lVert fw \rVert_1 \le \lVert w \rVert_\infty \lVert f \rVert_1$이다. 특히 $A \in \mathcal{A}$이면 $f\chi_A$는 적분가능하고 $\lVert f\chi_A \rVert_1 \le \lVert f \rVert_1$이다.
4. (부분합으로 근사하기) $f$가 적분가능하다고 하자.
   - (i) $(\varphi_j)$가 $f$의 급수 표현이면, $0$ 이상인 모든 정수 $m$에서
     $$
     \begin{aligned}
     &\Bigl\lVert f - \sum_{j=1}^{m} \varphi_j \Bigr\rVert_1 \\
     &\quad \le \sum_{j=m+1}^{\infty} \lVert \varphi_j \rVert_1
     \end{aligned}
     $$
     이고, 오른쪽은 $m$이 커질 때 $0$으로 수렴한다. 특히 $\lVert f \rVert_1 \le \sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1$이고, 모든 양의 실수 $\varepsilon$에 대하여 $\lVert f - w \rVert_1 < \varepsilon$인 단순함수 $w$가 있다.
   - (ii) (마르코프 부등식) $\varepsilon$이 양의 실수이고 $A \in \mathcal{A}$이며 모든 $x \in A$에서 $|f(x)| \ge \varepsilon$이면 $\varepsilon\,\mu(A) \le \lVert f \rVert_1$이다.
5. ($0$이 되는 때) $f$가 적분가능하면, $\lVert f \rVert_1 = 0$인 것은 정확히 $\mu$-거의 모든 $x$에서 $f(x) = 0$일 때이다. $f$, $g$가 적분가능하면, $\lVert f - g \rVert_1 = 0$인 것은 정확히 $\mu$-거의 모든 $x$에서 $f(x) = g(x)$일 때이다.
6. (항별로 적분하기) $(f_k)$가 $X$ 위의 실숫값 함수열이고, 자연수 $k$, $j$마다 단순함수 $\varphi_{k,j}$가 정해져 있으며, 다음 세 가지가 성립한다고 하자.
   - (a) 모든 $k$에서 $\sum_{j=1}^{\infty} \lVert \varphi_{k,j} \rVert_1 < \infty$이다.
   - (b) $\mu$-거의 모든 $x$에서, 모든 자연수 $k$에 대하여 $f_k(x) = \sum_{j=1}^{\infty} \varphi_{k,j}(x)$이다.
   - (c) $\sum_{k=1}^{\infty} \lVert f_k \rVert_1 < \infty$이다.

   (a)와 (b)에 의해 모든 $f_k$는 적분가능하다. 그러면 $\mu$-거의 모든 $x$에서 $\sum_{k=1}^{\infty} |f_k(x)| < \infty$이다. 또 $\mu$-거의 모든 $x$에서 $f(x) = \sum_{k=1}^{\infty} f_k(x)$이면, $f$는 적분가능하고 $\int f\,d\mu = \sum_{k=1}^{\infty} \int f_k\,d\mu$이며 $0$ 이상인 모든 정수 $K$에서
   $$
   \Bigl\lVert f - \sum_{k=1}^{K} f_k \Bigr\rVert_1 \le \sum_{k=K+1}^{\infty} \lVert f_k \rVert_1
   $$
   이다. 이때 $f$의 급수 표현 하나가 $\varphi_{k,j}$들만으로 정해진다. 자연수 $k$마다 $\sum_{j=m+1}^{\infty} \lVert \varphi_{k,j} \rVert_1 \le (1/2)^k$인 가장 작은 자연수 $m$을 $m_k$라 하고 $\psi_{k,1} = \sum_{j=1}^{m_k} \varphi_{k,j}$, $l \ge 2$이면 $\psi_{k,l} = \varphi_{k,\,m_k + l - 1}$로 두면, $i$번째 항이 $\psi_{\kappa_1(i),\,\kappa_2(i)}$인 단순함수열이 그것이다.
7. (고른 극한) $(w_n)$이 단순함수열이고, 모든 양의 실수 $\varepsilon$에 대하여 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$과 모든 $x \in X$에서 $|f(x) - w_n(x)| \le \varepsilon$이라 하자. 그러면 $f$는 적분가능하고, $\lVert f - w_n \rVert_1$은 $0$으로, $\int w_n\,d\mu$는 $\int f\,d\mu$로 수렴한다.
:::

:::english
Set-algebra probability spaces are as in the entry on algebras of sets and probabilities on them; simple functions, their integrals, $\lVert f \rVert_1$ and $\lVert f \rVert_\infty$ are as in the entry on simple functions on an algebra of sets; and $\mu$-null cover sequences, $\mu$-null sets and "$\mu$-almost everywhere" are as in the entry on null sets for a set-algebra probability space. Real-valued functions on $X$, the operations on them, $f^+$ and $f^-$ are as in the entry on measurable functions, sequences of real-valued functions are as in the entry on measurable functions with values up to $\infty$, and the indicator function $\chi_A$ is as in the entry on indicator functions. The notation for the sum of a series is that of the entry on it, and sums with terms $\ge 0$ are those of the entry on series in the extended nonnegative reals. $\kappa_1$, $\kappa_2$ are as in the entry on the bijection between $\mathbb{N} \times \mathbb{N}$ and $\mathbb{N}$, and powers $(1/2)^k$ are as in the entry on powers of a real number. Below, $(X, \mathcal{A}, \mu)$ is a set-algebra probability space. A sequence of real-valued functions on $X$ all of whose terms are simple functions is called a **sequence of simple functions**.

**Series representations and integrability.** Let $f$ be a real-valued function on $X$. A sequence $(\varphi_j)$ of simple functions is a **series representation** of $f$ if and only if the following two hold.

- $\sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 < \infty$.
- For $\mu$-almost every $x$, the series with $j$-th term $\varphi_j(x)$ converges and $f(x) = \sum_{j=1}^{\infty} \varphi_j(x)$.

$f$ is **integrable** if and only if $f$ has a series representation. In that case the **integral** of $f$ with respect to $\mu$ is defined by
$$
\int f\,d\mu = \sum_{j=1}^{\infty} \int \varphi_j\,d\mu.
$$
Since $\left|\int \varphi_j\,d\mu\right| \le \lVert \varphi_j \rVert_1$, the series on the right converges absolutely; by (2) below its sum does not depend on the choice of the series representation, and for a simple function $f$ it equals the integral defined before. If $f$ is integrable, then by (3) below $|f|$ is integrable too, and we write $\lVert f \rVert_1 = \int |f|\,d\mu$. Moreover, if $A \in \mathcal{A}$, then $f\chi_A$ is integrable, and we write $\int_A f\,d\mu = \int f\chi_A\,d\mu$.

The following hold. Here $f$, $g$ are real-valued functions on $X$.

1. (Series with finite total size) Let $(\varphi_j)$ be a sequence of simple functions with $\sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 < \infty$.
   - (i) For $\mu$-almost every $x$, $\sum_{j=1}^{\infty} |\varphi_j(x)| < \infty$. In more detail, for each natural number $k$ let $n_k$ be the least natural number $n$ with $k \le n$ and $\sum_{j=n+1}^{\infty} \lVert \varphi_j \rVert_1 \le (1/4)^k$. Then $n_k \le n_{k+1}$, and the sequence $(D_k)$ of sets given by
     $$
     D_k = \Bigl\{ \sum_{j=n_k+1}^{n_{k+1}} |\varphi_j| > \bigl(\tfrac{1}{2}\bigr)^k \Bigr\}
     $$
     is a $\mu$-null cover sequence of $\bigl\{x \in X : \sum_{j=1}^{\infty} |\varphi_j(x)| = \infty\bigr\}$ with $\mu(D_k) \le (1/2)^k$ for every $k$.
   - (ii) The function $h$ defined by $h(x) = \sum_{j=1}^{\infty} \varphi_j(x)$ if $\sum_{j=1}^{\infty} |\varphi_j(x)| < \infty$, and $h(x) = 0$ otherwise, is integrable, and $(\varphi_j)$ is a series representation of $h$.
2. (Independence of the representation and monotonicity)
   - (i) If $f$, $g$ are integrable and $f(x) \le g(x)$ for $\mu$-almost every $x$, then $\sum_{j=1}^{\infty} \int \varphi_j\,d\mu \le \sum_{j=1}^{\infty} \int \psi_j\,d\mu$ for every series representation $(\varphi_j)$ of $f$ and every series representation $(\psi_j)$ of $g$. Hence $\int f\,d\mu$ is determined independently of the series representation, and $\int f\,d\mu \le \int g\,d\mu$.
   - (ii) If $f$ is integrable and $f(x) = g(x)$ for $\mu$-almost every $x$, then a series representation of $f$ is a series representation of $g$. Hence $g$ is integrable and $\int f\,d\mu = \int g\,d\mu$.
   - (iii) If $f$ is a simple function, then the sequence of simple functions whose first term is $f$ and whose other terms are the constant function with value $0$ is a series representation of $f$. Hence $f$ is integrable, and $\int f\,d\mu$ and $\lVert f \rVert_1$ in the sense of this entry equal those for simple functions.
3. (Operations) Let $f$, $g$ be integrable, let $\alpha$, $\beta$ be real numbers and let $w$ be a simple function.
   - (i) (Linearity) $\alpha f + \beta g$ is integrable and $\int (\alpha f + \beta g)\,d\mu = \alpha \int f\,d\mu + \beta \int g\,d\mu$.
   - (ii) (Absolute value) $|f|$, $f^+$, $f^-$, $\max\{f, g\}$, $\min\{f, g\}$ are integrable and $\left| \int f\,d\mu \right| \le \lVert f \rVert_1$. If $(\varphi_j)$ is a series representation of $f$, then $\lVert f \rVert_1 = \lim_{m \to \infty} \bigl\lVert \sum_{j=1}^{m} \varphi_j \bigr\rVert_1$.
   - (iii) (Triangle inequality and scalar multiples) $\lVert f + g \rVert_1 \le \lVert f \rVert_1 + \lVert g \rVert_1$ and $\lVert \alpha f \rVert_1 = |\alpha|\,\lVert f \rVert_1$.
   - (iv) (Products with simple functions) $fw$ is integrable and $\lVert fw \rVert_1 \le \lVert w \rVert_\infty \lVert f \rVert_1$. In particular, if $A \in \mathcal{A}$, then $f\chi_A$ is integrable and $\lVert f\chi_A \rVert_1 \le \lVert f \rVert_1$.
4. (Approximation by partial sums) Let $f$ be integrable.
   - (i) If $(\varphi_j)$ is a series representation of $f$, then for every integer $m \ge 0$
     $$
     \begin{aligned}
     &\Bigl\lVert f - \sum_{j=1}^{m} \varphi_j \Bigr\rVert_1 \\
     &\quad \le \sum_{j=m+1}^{\infty} \lVert \varphi_j \rVert_1,
     \end{aligned}
     $$
     and the right-hand side converges to $0$ as $m$ grows. In particular, $\lVert f \rVert_1 \le \sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1$, and for every positive real number $\varepsilon$ there is a simple function $w$ with $\lVert f - w \rVert_1 < \varepsilon$.
   - (ii) (Markov's inequality) If $\varepsilon$ is a positive real number, $A \in \mathcal{A}$ and $|f(x)| \ge \varepsilon$ for every $x \in A$, then $\varepsilon\,\mu(A) \le \lVert f \rVert_1$.
5. (When the size is $0$) If $f$ is integrable, then $\lVert f \rVert_1 = 0$ if and only if $f(x) = 0$ for $\mu$-almost every $x$. If $f$, $g$ are integrable, then $\lVert f - g \rVert_1 = 0$ if and only if $f(x) = g(x)$ for $\mu$-almost every $x$.
6. (Termwise integration) Let $(f_k)$ be a sequence of real-valued functions on $X$, let a simple function $\varphi_{k,j}$ be given for all natural numbers $k$, $j$, and suppose that the following three hold.
   - (a) $\sum_{j=1}^{\infty} \lVert \varphi_{k,j} \rVert_1 < \infty$ for every $k$.
   - (b) For $\mu$-almost every $x$, $f_k(x) = \sum_{j=1}^{\infty} \varphi_{k,j}(x)$ for every natural number $k$.
   - (c) $\sum_{k=1}^{\infty} \lVert f_k \rVert_1 < \infty$.

   By (a) and (b), every $f_k$ is integrable. Then $\sum_{k=1}^{\infty} |f_k(x)| < \infty$ for $\mu$-almost every $x$. Moreover, if $f(x) = \sum_{k=1}^{\infty} f_k(x)$ for $\mu$-almost every $x$, then $f$ is integrable, $\int f\,d\mu = \sum_{k=1}^{\infty} \int f_k\,d\mu$, and for every integer $K \ge 0$
   $$
   \Bigl\lVert f - \sum_{k=1}^{K} f_k \Bigr\rVert_1 \le \sum_{k=K+1}^{\infty} \lVert f_k \rVert_1.
   $$
   In this case one series representation of $f$ is determined by the $\varphi_{k,j}$ alone. For each natural number $k$ let $m_k$ be the least natural number $m$ with $\sum_{j=m+1}^{\infty} \lVert \varphi_{k,j} \rVert_1 \le (1/2)^k$, and put $\psi_{k,1} = \sum_{j=1}^{m_k} \varphi_{k,j}$ and $\psi_{k,l} = \varphi_{k,\,m_k + l - 1}$ for $l \ge 2$; then it is the sequence of simple functions whose $i$-th term is $\psi_{\kappa_1(i),\,\kappa_2(i)}$.
7. (Uniform limits) Let $(w_n)$ be a sequence of simple functions, and suppose that for every positive real number $\varepsilon$ there is a natural number $M$ such that $|f(x) - w_n(x)| \le \varepsilon$ for every natural number $n \ge M$ and every $x \in X$. Then $f$ is integrable, $\lVert f - w_n \rVert_1$ converges to $0$, and $\int w_n\,d\mu$ converges to $\int f\,d\mu$.
:::

## 직관

단순함수는 값이 유한 개뿐이어서, $[0, 1)$ 위의 $f(x) = x$ 같은 함수도 단순함수가 아닙니다. 그래서 단순함수를 끝없이 더해 만들 수 있는 함수까지 적분을 넓힙니다. 조건은 두 가지입니다. 더하는 조각들의 크기 $\lVert \varphi_j \rVert_1$의 합이 유한할 것, 그리고 거의 모든 점에서 조각들의 값의 합이 함숫값일 것. 적분은 조각들의 적분의 합입니다. 큰돈을 셀 때 액수가 빠르게 줄어드는 묶음들로 나누어 세는 것과 비슷합니다. 앞의 몇 묶음만 세어도 남은 액수가 얼마 이하인지 알 수 있습니다.

첫째 조건이 하는 일이 많습니다. 우선 이 조건만으로 거의 모든 점에서 급수가 절대수렴합니다. 또 부분합까지만 더했을 때 남는 오차를 꼬리의 합으로 어림할 수 있게 하고, 같은 함수를 다른 조각들로 나누어도 적분이 같다는 것을 보증합니다. 이 조건이 없으면 조각의 적분의 합이 나누는 방법에 따라 달라질 수 있습니다(아래 반례).

적분가능한 함수 $f$에서는 집합 $\{f > c\}$가 $\mathcal{A}$의 원소라고 기대하지 않습니다. 이 집합의 확률을 말하는 대신, 단순함수로 가까이 다가가서 부분합에 대해 증명한 뒤 오차를 $\lVert \cdot \rVert_1$로 다룹니다.

## 증명

:::idea
(2)가 중심이다. $f \le g$일 때 두 급수의 차의 부분합은 음수가 될 수 있지만, 그 음의 부분은 꼬리에 있는 항들의 절댓값의 합 이하이다. 그래서 부분합의 적분은 꼬리의 크기만큼만 음수일 수 있고, 꼬리의 크기는 $0$으로 간다. (6)은 함수마다 급수의 앞쪽을 한 항으로 묶어 크기의 합을 줄인 뒤, 모든 항을 한 줄로 늘어놓는 것이다.
:::

:::hint
(1)에서는 꼬리의 크기가 $(1/4)^k$ 이하가 되는 번호로 항들을 묶는다. 묶음 하나의 합이 $(1/2)^k$보다 큰 집합의 확률은 마르코프 부등식으로 $(1/2)^k$ 이하이다.
:::

:::hint
(2)에서 부분합 $s_m$의 음의 부분에 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (6)의 (ii)를 쓴다. 비교할 급수는 $m$번째 뒤의 항들의 절댓값이다.
:::

:::hint
(5)에서 $\lVert f \rVert_1 = 0$이면 모든 항이 $|f|$인 함수열에 (6)을 쓸 수 있다.
:::

:::proof
단순함수의 성질은 [[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 번호를 써서 "단순함수의 (n)"으로, 영집합의 성질은 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 번호를 써서 "영집합의 (n)"으로, $0$ 이상인 항의 합의 성질은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 번호를 써서 "합의 (n)"으로 인용한다. 유한 개의 조건이 저마다 $\mu$-거의 어디서나 성립하면 $\mu$-거의 모든 $x$에서 함께 성립한다는 것(영집합의 (2)의 (iii))은 말없이 쓴다. 단순함수열 $(\varphi_j)$에 대하여 $s_m = \sum_{j=1}^{m} \varphi_j$로 쓴다($s_0$은 값이 $0$인 상수함수이다). 이것은 단순함수이다(단순함수의 (1)의 (v)). $\sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 < \infty$이면 $r_m = \sum_{j=m+1}^{\infty} \lVert \varphi_j \rVert_1$은 전체의 합에서 부분합을 뺀 실수이고(합의 (4)), 단조감소하며 $0$으로 수렴한다(합의 (3)).

**(1)** (i) $(r_m)$이 $0$으로 수렴하므로 $k \le n$이고 $r_n \le (1/4)^k$인 자연수 $n$이 있고, [[well-ordering-principle|정렬 원리]]에 의해 $n_k$가 정해진다. $n_{k+1}$은 $k \le n$과 $r_n \le (1/4)^k$도 만족하므로 $n_k \le n_{k+1}$이다. $U_k = \sum_{j=n_k+1}^{n_{k+1}} |\varphi_j|$라 하자($n_k = n_{k+1}$이면 빈 합 $0$이다). $U_k$는 값이 $0$ 이상인 단순함수이므로 $D_k \in \mathcal{A}$이고(단순함수의 (1)의 (iv)), 단순함수의 (2)의 (i)에 의해 $\lVert U_k \rVert_1 = \sum_{j=n_k+1}^{n_{k+1}} \lVert \varphi_j \rVert_1 \le r_{n_k} \le (1/4)^k$이다. $D_k \subseteq \{U_k \ge (1/2)^k\}$이므로 마르코프 부등식(단순함수의 (4))에 의해
$$
\mu(D_k) \le 2^k \lVert U_k \rVert_1 \le \bigl(\tfrac{1}{2}\bigr)^k
$$
이고, $\sum_{k=1}^{\infty} \mu(D_k) \le 1$이다([[geometric-series|등비급수]]의 (2)).

$x \notin \limsup_{k \to \infty} D_k$라 하자. 자연수 $K$가 있어 $K$ 이상인 모든 $k$에서 $U_k(x) \le (1/2)^k$이다. $K < M$인 모든 자연수 $M$에서
$$
\sum_{j=n_K+1}^{n_M} |\varphi_j(x)| = \sum_{k=K}^{M-1} U_k(x) \le 1
$$
이다. $n_M \ge M$이므로 모든 부분합 $\sum_{j=1}^{N} |\varphi_j(x)|$은 $1 + \sum_{j=1}^{n_K} |\varphi_j(x)|$ 이하이고, $\sum_{j=1}^{\infty} |\varphi_j(x)| < \infty$이다. 따라서 $\sum_{j=1}^{\infty} |\varphi_j(x)| = \infty$인 $x$는 모두 $\limsup_{k \to \infty} D_k$의 원소이다.

(ii) $\sum_{j=1}^{\infty} |\varphi_j(x)| < \infty$이면 급수가 절대수렴하므로 수렴하고([[absolute-convergence|절대수렴]]의 (1)), $h$의 정의에 의해 그 합은 $h(x)$이다. (i)에 의해 이것은 $\mu$-거의 모든 $x$에서 성립한다.

**(2)** (i) $\theta_j = \psi_j - \varphi_j$라 하자. $\theta_j$는 단순함수이고 $\lVert \theta_j \rVert_1 \le \lVert \psi_j \rVert_1 + \lVert \varphi_j \rVert_1$이므로(단순함수의 (3)의 (iii)) $\sum_{j=1}^{\infty} \lVert \theta_j \rVert_1 < \infty$이다. $\mu$-거의 모든 $x$에서 $\theta_j(x)$의 급수는 수렴하고 합은 $g(x) - f(x) \ge 0$이다([[sum-of-a-series|급수의 합의 기호]]의 (3)). 이런 $x$를 하나 잡고 $m$을 자연수, $t_m = \sum_{j=1}^{m} \theta_j$라 하자. $\sum_{j=m+1}^{\infty} |\theta_j(x)|$가 유한하면
$$
\begin{aligned}
t_m(x) &= \sum_{j=1}^{\infty} \theta_j(x) - \sum_{j=m+1}^{\infty} \theta_j(x) \\
&\ge - \sum_{j=m+1}^{\infty} |\theta_j(x)|
\end{aligned}
$$
이다(급수의 합의 기호의 (2), (5)). 따라서 $t_m^-(x) = \max\{-t_m(x), 0\}$은 $\sum_{j=m+1}^{\infty} |\theta_j(x)|$ 이하이고, 이 합이 $\infty$일 때에도 그렇다. $t_m^-$와 $|\theta_j|$는 값이 $0$ 이상인 단순함수이므로 영집합의 (6)의 (ii)에 의해
$$
\int t_m^-\,d\mu \le \sum_{j=m+1}^{\infty} \lVert \theta_j \rVert_1
$$
이다. 모든 점에서 $t_m \ge -t_m^-$이므로 $\sum_{j=1}^{m} \int \theta_j\,d\mu = \int t_m\,d\mu \ge -\sum_{j=m+1}^{\infty} \lVert \theta_j \rVert_1$이다(단순함수의 (2)). $m$이 커질 때 왼쪽은 $\sum_{j=1}^{\infty} \int \psi_j\,d\mu - \sum_{j=1}^{\infty} \int \varphi_j\,d\mu$로, 오른쪽은 $0$으로 수렴하므로 첫 부등식이 나온다([[limits-preserve-inequalities|극한과 부등식]]의 (1)). 이것을 $f = g$에 두 방향으로 쓰면 적분이 급수 표현에 관계없고, 그러면 첫 부등식은 $\int f\,d\mu \le \int g\,d\mu$이다.

(ii) $\mu$-거의 모든 $x$에서 $g(x) = f(x) = \sum_{j=1}^{\infty} \varphi_j(x)$이므로 $f$의 급수 표현 $(\varphi_j)$는 $g$의 급수 표현이기도 하다.

(iii) 모든 점에서 급수의 합이 $f(x)$이고 크기의 합은 $\lVert f \rVert_1$이다. 적분의 합은 단순함수 $f$의 적분 하나이다. $|f|$도 단순함수이므로 $\lVert f \rVert_1$에 대해서도 같다.

**(3)** $(\varphi_j)$, $(\psi_j)$를 $f$, $g$의 급수 표현이라 하자.

(i) $j$번째 항이 $\alpha\varphi_j + \beta\psi_j$인 단순함수열은 크기의 합이 $|\alpha| \sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 + |\beta| \sum_{j=1}^{\infty} \lVert \psi_j \rVert_1$ 이하이고, $\mu$-거의 모든 $x$에서 급수의 합이 $\alpha f(x) + \beta g(x)$이다. 곧 $\alpha f + \beta g$의 급수 표현이고, 적분의 식은 단순함수의 (2)의 (i)과 급수의 합의 기호의 (3)에서 나온다.

(ii) 자연수 $j$마다 $\varphi'_j = |s_j| - |s_{j-1}|$이라 하자. 모든 점에서 $|\varphi'_j| \le |s_j - s_{j-1}| = |\varphi_j|$이므로([[absolute-value|절댓값]]) 단순함수의 (2)의 (ii)에 의해 $\lVert \varphi'_j \rVert_1 \le \lVert \varphi_j \rVert_1$이다. $m$번째 부분합은 $|s_m|$이고, $s_m(x)$가 $f(x)$로 수렴하면 $\bigl||s_m(x)| - |f(x)|\bigr| \le |s_m(x) - f(x)|$이므로 $|s_m(x)|$는 $|f(x)|$로 수렴한다. 따라서 $(\varphi'_j)$는 $|f|$의 급수 표현이고
$$
\begin{aligned}
\lVert f \rVert_1 &= \lim_{m \to \infty} \sum_{j=1}^{m} \int \varphi'_j\,d\mu \\
&= \lim_{m \to \infty} \lVert s_m \rVert_1
\end{aligned}
$$
이다. $\left|\int s_m\,d\mu\right| \le \lVert s_m \rVert_1$이고(단순함수의 (2)의 (iii)) $\int s_m\,d\mu$는 $\int f\,d\mu$로 수렴하므로 $\left|\int f\,d\mu\right| \le \lVert f \rVert_1$이다. $\max\{f, g\} = \frac{1}{2}(f + g + |f - g|)$, $\min\{f, g\} = \frac{1}{2}(f + g - |f - g|)$이고, $f^+ = \max\{f, 0\}$, $f^- = \max\{-f, 0\}$이므로 (i)에 의해 모두 적분가능하다.

(iii) 모든 점에서 $|f + g| \le |f| + |g|$이고 $|\alpha f| = |\alpha|\,|f|$이므로 (i)과 (2)의 (i)에서 나온다.

(iv) $\varphi_j w$는 단순함수이고 $\lVert \varphi_j w \rVert_1 \le \lVert w \rVert_\infty \lVert \varphi_j \rVert_1$이다(단순함수의 (3)의 (ii)를 $|\varphi_j|$와 $|w|$에 쓴다). $\mu$-거의 모든 $x$에서 $\varphi_j(x)w(x)$의 급수의 합은 $f(x)w(x)$이므로 $(\varphi_j w)$는 $fw$의 급수 표현이다. 모든 점에서 $|fw| \le \lVert w \rVert_\infty |f|$이므로 (2)의 (i)과 (3)의 (i)에 의해 $\lVert fw \rVert_1 \le \lVert w \rVert_\infty \lVert f \rVert_1$이다. $w = \chi_A$이면 $\lVert w \rVert_\infty \le 1$이다.

**(4)** (i) $\mu$-거의 모든 $x$에서 $f(x) - s_m(x) = \sum_{j=m+1}^{\infty} \varphi_j(x)$이다(급수의 합의 기호의 (2)). 곧 $n$번째 항이 $\varphi_{m+n}$인 단순함수열은 $f - s_m$의 급수 표현이다. 그 $n$번째 부분합의 크기 $\bigl\lVert \sum_{i=1}^{n} \varphi_{m+i} \bigr\rVert_1$는 $\sum_{i=1}^{n} \lVert \varphi_{m+i} \rVert_1 \le r_m$ 이하이므로 (3)의 (ii)와 극한과 부등식의 (3)에 의해 $\lVert f - s_m \rVert_1 \le r_m$이다. $m = 0$이면 둘째 부등식이다. $(r_m)$이 $0$으로 수렴하므로 $r_m < \varepsilon$인 $m$에서 $w = s_m$으로 두면 된다.

(ii) 모든 점에서 $\varepsilon \chi_A \le |f|$이므로 (2)의 (i)에 의해 $\varepsilon\,\mu(A) = \int \varepsilon \chi_A\,d\mu \le \lVert f \rVert_1$이다.

**(6)** (b)에서 예외인 점의 집합은 각 $k$에서 $f_k(x) = \sum_{j=1}^{\infty} \varphi_{k,j}(x)$가 아닌 점의 집합을 포함하므로, $j$번째 항이 $\varphi_{k,j}$인 단순함수열은 $f_k$의 급수 표현이다. $\varepsilon$을 $1$ 이하인 양의 실수라 하고, 자연수 $k$마다 $\sum_{j=m+1}^{\infty} \lVert \varphi_{k,j} \rVert_1 \le \varepsilon (1/2)^k$인 가장 작은 자연수 $m$을 $m_k$라 하자. $\varepsilon = 1$이면 진술의 $m_k$이다. $\psi_{k,l}$을 진술의 식으로 정한다. (4)의 (i)에 의해
$$
\begin{aligned}
\lVert \psi_{k,1} \rVert_1 &\le \lVert f_k \rVert_1 + \lVert \psi_{k,1} - f_k \rVert_1 \\
&\le \lVert f_k \rVert_1 + \varepsilon \bigl(\tfrac{1}{2}\bigr)^k
\end{aligned}
$$
이고 $\sum_{l=2}^{\infty} \lVert \psi_{k,l} \rVert_1 = \sum_{j=m_k+1}^{\infty} \lVert \varphi_{k,j} \rVert_1 \le \varepsilon (1/2)^k$이다. $\theta_i = \psi_{\kappa_1(i),\,\kappa_2(i)}$라 하면 [[nonnegative-double-series|0 이상인 이중급수]]의 (2)에 의해
$$
\begin{aligned}
\sum_{i=1}^{\infty} \lVert \theta_i \rVert_1 &= \sum_{k=1}^{\infty} \sum_{l=1}^{\infty} \lVert \psi_{k,l} \rVert_1 \\
&\le \sum_{k=1}^{\infty} \lVert f_k \rVert_1 + 2\varepsilon < \infty
\end{aligned}
$$
이다. (1)의 (i)을 $(\theta_i)$에 쓰면, $\mu$-거의 모든 $x$에서 $\sum_{k=1}^{\infty} \sum_{l=1}^{\infty} |\psi_{k,l}(x)| = \sum_{i=1}^{\infty} |\theta_i(x)| < \infty$이고 (b)의 등식들도 성립한다. 이런 $x$를 하나 잡자. $\psi_{k,l}(x)$를 $l$에 대하여 더한 급수는 $\varphi_{k,j}(x)$의 급수에서 처음 $m_k$개의 항을 하나로 묶은 것이므로 그 합은 $f_k(x)$이다(급수의 합의 기호의 (2)). [[fubini-for-double-series|이중급수의 푸비니 정리]]의 (1)과 (3)에 의해 $f_k(x)$의 급수는 절대수렴하고, $\theta_i(x)$의 급수의 합은 $\sum_{k=1}^{\infty} f_k(x)$이다. 이것으로 첫 결론이 나온다.

이제 $\mu$-거의 모든 $x$에서 $f(x) = \sum_{k=1}^{\infty} f_k(x)$라 하자. 앞 문단에 의해 $(\theta_i)$는 $f$의 급수 표현이다. 같은 까닭으로 $l$번째 항이 $\psi_{k,l}$인 단순함수열은 $f_k$의 급수 표현이다. $\left|\int \psi_{k,l}\,d\mu\right| \le \lVert \psi_{k,l} \rVert_1$이므로 이중급수의 푸비니 정리를 $\int \psi_{k,l}\,d\mu$들에 쓰면
$$
\begin{aligned}
\int f\,d\mu &= \sum_{i=1}^{\infty} \int \theta_i\,d\mu \\
&= \sum_{k=1}^{\infty} \sum_{l=1}^{\infty} \int \psi_{k,l}\,d\mu \\
&= \sum_{k=1}^{\infty} \int f_k\,d\mu
\end{aligned}
$$
이다. 또 (4)의 (i)에 의해 $\lVert f \rVert_1 \le \sum_{i=1}^{\infty} \lVert \theta_i \rVert_1 \le \sum_{k=1}^{\infty} \lVert f_k \rVert_1 + 2\varepsilon$이다. 이 부등식은 $1$ 이하인 모든 양의 실수 $\varepsilon$에서 성립하므로 $\lVert f \rVert_1 \le \sum_{k=1}^{\infty} \lVert f_k \rVert_1$이고([[order-properties-of-reals]]의 (9)), 이것이 $K = 0$인 경우이다. 일반의 $K$에서는 $n$번째 항이 $f_{K+n}$인 함수열과 단순함수 $\varphi_{K+n,j}$들이 (a)–(c)를 만족하고 $\mu$-거의 모든 $x$에서 $f(x) - \sum_{k=1}^{K} f_k(x) = \sum_{n=1}^{\infty} f_{K+n}(x)$이므로, 방금 보인 것을 여기에 쓰면 된다.

**(5)** $f(x) = 0$이 $\mu$-거의 모든 $x$에서 성립하면 $|f|$에 대해서도 그렇고, (2)의 (ii)에 의해 $\lVert f \rVert_1 = 0$이다. 거꾸로 $\lVert f \rVert_1 = 0$이라 하고 $|f|$의 급수 표현 $(\varphi'_j)$를 하나 잡자. 모든 $k$, $j$에서 $f_k = |f|$, $\varphi_{k,j} = \varphi'_j$로 두면 (6)의 (b)의 예외인 점의 집합은 $(\varphi'_j)$가 급수 표현이라는 것의 예외인 점의 집합과 같고, (a)와 (c)도 성립한다. (6)에 의해 $\mu$-거의 모든 $x$에서 $\sum_{k=1}^{\infty} |f(x)| < \infty$이고, 모든 항이 $|f(x)|$인 급수의 합이 유한하면 $f(x) = 0$이다. 둘째 문장은 $f - g$에 첫 문장을 쓴 것이다.

**(7)** 자연수 $k$마다, $n$ 이상인 모든 자연수 $i$와 모든 $x$에서 $|f(x) - w_i(x)| \le (1/2)^k$인 가장 작은 자연수 $n$을 $p_k$라 하자. $\varphi_1 = w_{p_1}$, $\varphi_{k+1} = w_{p_{k+1}} - w_{p_k}$라 하면 모든 점에서 $|\varphi_{k+1}| \le 2(1/2)^k$이므로 $\lVert \varphi_{k+1} \rVert_1 \le 2(1/2)^k$이고, 크기의 합은 유한하다. $(1/2)^k$이 $0$으로 수렴하므로([[geometric-sequence-limit|등비수열의 극한]]) $k$번째 부분합 $w_{p_k}$는 모든 $x$에서 $f(x)$로 수렴한다. 따라서 $(\varphi_k)$는 $f$의 급수 표현이다. $\varepsilon$에 대한 $M$을 가정대로 잡으면 $M$ 이상인 모든 $n$에서 $|f - w_n| \le \varepsilon$이므로 (2)의 (i)에 의해 $\lVert f - w_n \rVert_1 \le \varepsilon$이다. $\left|\int f\,d\mu - \int w_n\,d\mu\right| \le \lVert f - w_n \rVert_1$이므로 적분도 수렴한다.
:::

## 예시와 반례

[[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]] 위의 확률공간 $([0, 1), \mathcal{I}, \lambda)$에서 봅니다.

:::example[$f(x) = x$의 적분]
자연수 $n$에 대하여 $w_n(x) = 2^{-n}\lfloor 2^n x \rfloor$라 합시다($\lfloor \cdot \rfloor$는 [[floor-function|바닥 함수]]). $w_n$은 $0 \le i < 2^n$인 정수 $i$마다 $[i2^{-n}, (i+1)2^{-n})$에서 값이 $i2^{-n}$인 단순함수이고, 모든 $x$에서 $0 \le x - w_n(x) < 2^{-n}$입니다. (7)에 의해 $f(x) = x$는 적분가능하고, $\int f\,d\lambda$는
$$
\int w_n\,d\lambda = 2^{-n} \sum_{i=0}^{2^n - 1} i2^{-n} = \frac{1 - 2^{-n}}{2}
$$
의 극한 $\tfrac{1}{2}$입니다. 그런데 $0 \le c < 1$이면 $\{f > c\}$는 가장 작은 원소가 없는 집합이어서 $\mathcal{I}$의 원소가 아닙니다. $\mathcal{I}$의 공집합이 아닌 원소는 첫 구간 조각의 왼쪽 끝을 가장 작은 원소로 갖기 때문입니다.
:::

:::example[끝없이 커지는 함수]
자연수 $j$에 대하여 $\varphi_j = \chi_{[0,\ (1/2)^{j-1})}$이라 합시다. $\sum_{j=1}^{\infty} \lVert \varphi_j \rVert_1 = \sum_{j=1}^{\infty} (\tfrac{1}{2})^{j-1} = 2$입니다. 자연수 $k$에 대하여 $(\tfrac{1}{2})^k \le x < (\tfrac{1}{2})^{k-1}$이면 $\varphi_j(x) = 1$인 $j$는 $1, \dots, k$이므로 급수의 합은 $k$입니다. 그래서 이 구간에서 값이 $k$이고 $f(0) = 0$인 함수 $f$는 적분가능하고 $\int f\,d\lambda = 2$입니다. $f$는 얼마든지 큰 값을 갖습니다. $x = 0$에서는 모든 항이 $1$이어서 급수가 발산하지만, 한 점으로 된 집합 $\{0\}$은 $\lambda$-영집합입니다([[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (5)와 [[null-set-of-reals|ℝ 의 영집합]]의 (3)).
:::

:::example[유리수의 지시함수]
$Q$를 $[0, 1)$의 유리수 전체의 집합이라 하고, $x \in Q$이면 $f(x) = 1$, 아니면 $f(x) = 0$이라 합시다. 위에서 든 두 번호에 의해 $Q$는 $\lambda$-영집합이므로 $f$는 거의 어디서나 $0$이고, (2)의 (ii)에 의해 적분가능하며 $\int f\,d\lambda = 0$입니다. $Q$는 $\mathcal{I}$의 원소가 아니므로 $f$는 단순함수가 아닙니다($Q \in \mathcal{I}$라면 [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (4)의 (i)에 의해 $\lambda(Q) = 0$이고, 길이가 $0$인 $\mathcal{I}$의 원소는 공집합뿐입니다).
:::

:::counterexample[크기의 합이 유한하지 않으면 항별 적분의 합이 달라지는 예]
$G_m = 2^m \chi_{[0,\ (1/2)^m)}$이라 하고 $\varphi_1 = G_1$, $\varphi_{m+1} = G_{m+1} - G_m$이라 합시다. $m$번째 부분합은 $G_m$이고, $x > 0$이면 큰 $m$에서 $G_m(x) = 0$이므로 $x \ne 0$인 모든 점에서 급수의 합은 $0$입니다. 그런데 $\int \varphi_1\,d\lambda = 1$이고 나머지 항의 적분은 $1 - 1 = 0$이어서 적분의 합은 $1$입니다. 값이 $0$인 함수의 적분은 $0$이어야 하므로, 이런 함수열까지 급수 표현으로 받아들이면 적분이 하나로 정해지지 않습니다. 실제로 $\varphi_{m+1}$은 $[0, (\tfrac{1}{2})^{m+1})$에서 $2^m$, $[(\tfrac{1}{2})^{m+1}, (\tfrac{1}{2})^m)$에서 $-2^m$이므로 $\lVert \varphi_{m+1} \rVert_1 = 1$이고, 크기의 합은 $\infty$입니다.
:::

## 확인 질문

:::check[단위구간에서 $f(0) = 0$이고, 자연수 $k$마다 $(\tfrac{1}{2})^k \le x < (\tfrac{1}{2})^{k-1}$이면 $f(x) = 2^k$인 함수 $f$는 적분가능한가?]
아닙니다. $([0, 1), \mathcal{I}, \lambda)$에서 $f$가 적분가능하다고 합시다. 자연수 $K$마다 $1 \le k \le K$인 $k$의 구간에서는 $2^k$, 나머지에서는 $0$인 단순함수 $w_K$는 모든 점에서 $w_K \le f$이므로, (2)의 (i)에 의해 $\int w_K\,d\lambda \le \int f\,d\lambda$입니다. 그런데 $k$번째 구간의 길이는 $(\tfrac{1}{2})^k$이므로 왼쪽은 $\sum_{k=1}^{K} 2^k (\tfrac{1}{2})^k = K$입니다. 모든 자연수 $K$보다 크거나 같은 실수는 없습니다.
:::

:::check[적분가능한 함수의 값을 한 점에서 바꾸어도 적분은 같은가?]
그 점 $p$로 된 집합 $\{p\}$가 $\mu$-영집합이면 (2)의 (ii)에 의해 같습니다. $([0, 1), \mathcal{I}, \lambda)$에서는 모든 점이 그렇습니다. 그렇지 않은 공간도 있습니다. $X = \{1, 2\}$, $\mathcal{A} = \mathscr{P}(X)$이고 $\mu(\{1\}) = \mu(\{2\}) = \tfrac{1}{2}$이면, 값이 $0$인 함수를 점 $1$에서만 $1$로 바꿀 때 적분은 $0$에서 $\tfrac{1}{2}$로 바뀝니다.
:::
