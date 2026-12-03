---
title: 생성함수로 구하는 기댓값과 분산
title_en: Mean and Variance from the Generating Function
aliases: [확률 생성함수의 도함수와 적률, 계승 적률, 생성함수의 미분으로 구하는 평균, factorial moments from the probability generating function, mean and variance from the probability generating function]
kind: theorem
field: probability
msc: ["60E10"]
level: undergrad
summary: 값이 0 이상인 정수인 확률변수의 멱급수가 절댓값이 1보다 큰 어떤 실수에서 수렴하면, 그 멱급수가 나타내는 함수 f 는 1 에서 무한 번 미분가능하고, k번째 도함수의 1 에서의 값이 내림 곱 X(X − 1)⋯(X − k + 1) 의 기댓값이다. 특히 기댓값과 분산이 있고 E(X) = f′(1), Var(X) = f″(1) + f′(1) − f′(1)² 이다.
requires: [set, function, real-valued-function, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, factorial-from-zero, interval, natural-numbers-are-infinite, series-indexed-from-zero, power-series, radius-of-convergence, derivatives-of-power-series, higher-derivative, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, random-variable-and-its-distribution, expectation, expectation-from-distribution, linearity-of-expectation, variance, properties-of-probability, geometric-distribution, probability-generating-function]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 10.1절 Generating Functions for Discrete Distributions, 소절 Ordinary Generating Functions 의 h(1) = g(0) = 1, h′(1) = g′(0) = µ1, h″(1) = g″(0) − g′(0) = µ2 − µ1 문단 (p.369); 10.1절 연습문제 2 (p.374), 연습문제 10 (p.376); 10.1절 Example 10.7 의 E(T) = h_T′(1) (p.374); 10.1절 연습문제 6 (p.375); 10.1절 적률생성함수의 g^{(n)}(0) = µn (p.366); 10.2절 Branching Processes 의 식 (10.4)와 h″(z) 의 급수 (p.379), h′(1) = p1 + 2p2 + 3p3 + ⋯ = m 문단 (p.380), Example 10.11 의 m = h′(1) (p.384); 6.1절 Example 6.3 (p.227)
    checked: original
    note: "출처 10.1절 소절 Ordinary Generating Functions(p.369)는 값이 0, 1, …, n 인 유한한 경우에 h(z) = Σ_{j=0}^n z^j p(j) 를 두고, 적률생성함수 g(t) 와 h(z) = g(log z) 의 관계에서 'h(1) = g(0) = 1, h′(1) = g′(0) = µ1, and h″(1) = g″(0) − g′(0) = µ2 − µ1' 이라 적는다. 여기서 µ1, µ2 는 출처의 첫째·둘째 적률 E(X), E(X²) 이다. 이 항목의 (4)와 (5)의 𝔼(X) = f′(1), 𝔼(X(X − 1)) = f″(1) 이 그것이고, 이 항목은 적률생성함수를 쓰지 않고 멱급수의 항별 미분(급수와 멱급수 강의의 멱급수의 고계 도함수 항목)으로 증명한다. 출처의 그 문단은 값이 유한 개인 경우만 다룬다. 이 항목은 값이 무한히 많아도 X 의 멱급수가 절댓값이 1보다 큰 실수에서 수렴하면 성립한다는 것을 증명하고, 수렴 반지름이 정확히 1 인 경우는 다루지 않는다. 출처 10.1절 연습문제 2(p.374)는 공정한 동전, 공정한 주사위, 늘 3 이 나오는 주사위, {n, …, n + k} 위의 균등 분포에 대하여 µ1, µ2 를 정의로 구하고 h(1) = 1, h′(1) = µ1, h″(1) = µ2 − µ1 을 확인하라고 한다. 출처 10.1절 연습문제 10(p.376)은 h(z) = (1 − √(1 − 4pqz²))/(2qz) 에서 p = q 이면 h′(1) = ∞ 라고 적어, 1 에서의 도함수를 극한값 ∞ 로 읽는다. 이 항목은 1 이 I 에 드는 경우만 다루므로 그런 값을 쓰지 않는다. 출처 10.2절(p.380)은 자손 수의 생성함수에 대하여 h′(1) = p1 + 2p2 + 3p3 + ⋯ = m 을 자손 수의 기댓값이라 적는다. 이 항목의 (4)의 꼴이다. 같은 절(p.379)의 식 (10.4)는 h′(z) = p1 + 2p2 z + 3p3 z² + ⋯, h″(z) = 2p2 + 3 · 2p3 z + 4 · 3p4 z² + ⋯ 로 항별로 미분한 급수를 적는다. 이 항목의 (3)의 증명이 쓰는 급수의 k = 1, 2 인 경우이다. 출처 Example 10.11(p.384)은 h(z) = 1 − b/(1 − c) + bz/(1 − cz) 에서 m = h′(1) = b/(1 − c)² 을 구하고, 출처 Example 10.7(p.374)은 p > q 일 때 E(T) = h_T′(1) = 1/(p − q) 를 적는다. 출처 10.1절 연습문제 6(p.375)의 (d)는 n 겹 합성곱 p_n 의 처음 두 적률과 평균, 분산을 h_n(z) 로 구하게 한다. 출처 p.366 은 적률생성함수에 대하여 g^{(n)}(0) = µn 을 적는다. 이 항목의 (2)와 (3)의 k ≥ 3 인 내림 곱의 기댓값과 h 의 k계 도함수의 관계는 출처에서 찾지 못했다(책 전체의 검색어 'factorial moment', 'X(X − 1)', '(X − 1)(X − 2)', 'h000', 'third derivative', 'µ3'; 10.1–10.3절 연습문제를 처음부터 읽었다). 반례 '기댓값이 무한인 확률변수의 생성함수'의 확률변수는 출처 6.1절 Example 6.3(p.227)의 상트페테르부르크 역설의 지불액 Y(P(Y = 2ⁿ) = 1/2ⁿ, 'Y has no expectation')과 같은 분포를 갖는다. 예시 '세 값을 갖는 확률변수의 적률'과 확인 질문 '$P(X = 0) = P(X = 2) = 1/2$이면 생성함수로 구한 $\\operatorname{Var}(X)$는?'은 출처 10.1절 연습문제 2(p.374)(유한 분포에서 h′(1), h″(1) 과 적률을 맞춰 보기)와 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(기하·포아송의 f′(1), f″(1) 과 분산 재계산, 음이항 계수의 첨자, z₀ = 2/(1+q) 의 경계, 계승 적률의 출처 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수, 함수가 정하는 사건, 분포 $m_X$는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값 $\mathbb{E}$, $0$ 이상인 확률변수, 기댓값이 있다는 것은 [[expectation|기댓값]]의 것이고, 분산이 있다는 것, $X^2$, $\operatorname{Var}(X)$는 [[variance|분산]]의 것이다. $\mathbb{Z}_{\ge 0}$, $X$의 멱급수, 확률 생성함수 $h_X$는 [[probability-generating-function|확률 생성함수]]의 것이다. 멱급수와 실수 $z$에서의 수렴은 [[power-series]]의 것이고, 집합 $A$, 수렴 반지름 $\rho$, 모든 실수에서 수렴하는 멱급수, 집합 $I$와 멱급수가 $I$ 위에 나타내는 함수는 [[radius-of-convergence]]의 것이다. 무한 번 미분가능, $k$계 도함수 $f^{(k)}$, $f'$, $f''$는 [[higher-derivative]]의 것이고, $0$ 이상인 정수의 계승 $n!$은 [[factorial-from-zero]]의 것이다. 0부터 번호가 붙은 수열의 급수의 합 $\sum_{n=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이고, 길이 $k$인 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 닫힌구간 $[-1, 1]$은 [[interval]]의 것이다.

아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이며 $\mathbb{E}$는 그 위의 기댓값이다. $X$는 $(\Omega, m)$ 위의 확률변수이고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이며, $A$와 $\rho$는 $X$의 멱급수의 것이다.

**내림 곱.** $k$가 자연수이고 $x$가 실수이면, $i$번째 항이 $x - i + 1$인 길이 $k$인 실수의 열의 곱을 $x(x - 1)\cdots(x - k + 1)$로 쓴다. $k = 1$이면 이것은 $x$이고, $k = 2$이면 $x(x - 1)$이다. $\omega$에서의 값이 $X(\omega)\bigl(X(\omega) - 1\bigr)\cdots\bigl(X(\omega) - k + 1\bigr)$인 확률변수를 $X(X - 1)\cdots(X - k + 1)$로 쓴다. $k = 1$이면 이것은 $X$이다.

다음이 성립한다.

1. ($1$보다 큰 점에서의 수렴)
   - (i) $X$의 멱급수가 $|z_0| > 1$인 어떤 실수 $z_0$에서 수렴하는 것은 정확히, $X$의 멱급수가 모든 실수에서 수렴하는 멱급수이거나 $A$가 위로 유계이고 $1 < \rho$일 때이다.
   - (ii) $n$이 $0$ 이상인 정수이고 $n$보다 큰 모든 정수 $k$에서 $P(X = k) = 0$이면 (i)의 두 조건이 성립한다.
   - (iii) (i)의 조건이 성립하면 [[radius-of-convergence]]의 (7)의 (i)의 집합 $I$에 대하여 $[-1, 1] \subseteq I$이다. 또 $X$의 멱급수가 $I$ 위에 나타내는 함수를 $f$라 하면 $f$는 무한 번 미분가능하고, $[-1, 1]$의 모든 $z$에서 $f(z) = h_X(z)$이다.
2. (정수에서의 내림 곱) $k$가 자연수이고 $x$가 $0$ 이상인 정수라 하자. $x < k$이면 $x(x - 1)\cdots(x - k + 1) = 0$이다. $n$이 $0$ 이상인 정수이고 $x = n + k$이면
   $$
   \begin{aligned}
   &x(x - 1)\cdots(x - k + 1) \\
   &= \frac{(n + k)!}{n!}
   \end{aligned}
   $$
   이고 이 수는 양수이다. 여기서 $\dfrac{(n + k)!}{n!}$은 $(n + k)!\,(n!)^{-1}$이다.
3. (내림 곱의 기댓값) (1)의 (i)의 조건이 성립하고 $f$가 (1)의 (iii)의 것이라 하자. 자연수 $k$마다 $X(X - 1)\cdots(X - k + 1)$은 $0$ 이상인 확률변수이고 그 기댓값이 있으며
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(X(X - 1)\cdots(X - k + 1)\bigr) \\
   &= f^{(k)}(1) \\
   &= \sum_{n=0}^{\infty} \frac{(n + k)!}{n!}\, P(X = n + k)
   \end{aligned}
   $$
   이다. 오른쪽 급수는 수렴한다.
4. (기댓값) (3)의 가정 아래 $X$의 기댓값이 있고 $\mathbb{E}(X) = f'(1)$이다.
5. (분산) (3)의 가정 아래 $X$의 분산이 있고
   $$
   \begin{aligned}
   \mathbb{E}\bigl(X(X - 1)\bigr) &= f''(1), \\
   \mathbb{E}(X^2) &= f''(1) + f'(1), \\
   \operatorname{Var}(X) &= f''(1) + f'(1) \\
   &\quad - f'(1)^2
   \end{aligned}
   $$
   이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and random variables, events determined by functions and the distribution $m_X$ are as in the entry on random variables and their distributions. The expectation $\mathbb{E}$, nonnegative random variables and having an expectation are as in the entry on expectation, and having a variance, $X^2$ and $\operatorname{Var}(X)$ are as in the entry on variance. $\mathbb{Z}_{\ge 0}$, the power series of $X$ and the probability generating function $h_X$ are as in the entry on probability generating functions. Power series and convergence at a real number $z$ are as in the entry on power series, and the set $A$, the radius of convergence $\rho$, power series converging at every real number, the set $I$ and the function represented by a power series on $I$ are as in the entry on the radius of convergence. Infinitely differentiable, the $k$th derivative $f^{(k)}$, $f'$ and $f''$ are as in the entry on higher derivatives, and the factorial $n!$ of an integer $n \ge 0$ is as in the entry on factorials from zero. The sum $\sum_{n=0}^{\infty}$ of a series of a sequence indexed from zero is as in the entry on sequences and series indexed from zero, and the product of a sequence of real numbers of length $k$ is as in the entry on finite products of real numbers. The closed interval $[-1, 1]$ is as in the entry on intervals.

Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability and $\mathbb{E}$ the expectation on it. $X$ is a random variable on $(\Omega, m)$ with $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$, and $A$ and $\rho$ are those of the power series of $X$.

**Falling products.** For a natural number $k$ and a real number $x$, the product of the sequence of real numbers of length $k$ whose $i$th term is $x - i + 1$ is written $x(x - 1)\cdots(x - k + 1)$. For $k = 1$ this is $x$, and for $k = 2$ it is $x(x - 1)$. The random variable whose value at $\omega$ is $X(\omega)\bigl(X(\omega) - 1\bigr)\cdots\bigl(X(\omega) - k + 1\bigr)$ is written $X(X - 1)\cdots(X - k + 1)$. For $k = 1$ it is $X$.

The following hold.

1. (Convergence at a point beyond $1$)
   - (i) The power series of $X$ converges at some real number $z_0$ with $|z_0| > 1$ if and only if the power series of $X$ converges at every real number, or $A$ is bounded above and $1 < \rho$.
   - (ii) If $n$ is an integer $\ge 0$ and $P(X = k) = 0$ for every integer $k > n$, then the conditions in (i) hold.
   - (iii) If the condition in (i) holds, then the set $I$ of item (7)(i) of the entry on the radius of convergence satisfies $[-1, 1] \subseteq I$. Moreover, if $f$ is the function represented by the power series of $X$ on $I$, then $f$ is infinitely differentiable and $f(z) = h_X(z)$ for every $z \in [-1, 1]$.
2. (Falling products at integers) Let $k$ be a natural number and $x$ an integer $\ge 0$. If $x < k$, then $x(x - 1)\cdots(x - k + 1) = 0$. If $n$ is an integer $\ge 0$ and $x = n + k$, then
   $$
   \begin{aligned}
   &x(x - 1)\cdots(x - k + 1) \\
   &= \frac{(n + k)!}{n!},
   \end{aligned}
   $$
   and this number is positive. Here $\dfrac{(n + k)!}{n!}$ means $(n + k)!\,(n!)^{-1}$.
3. (Expectations of falling products) Suppose the condition in (1)(i) holds and $f$ is as in (1)(iii). For every natural number $k$, $X(X - 1)\cdots(X - k + 1)$ is a nonnegative random variable, it has an expectation, and
   $$
   \begin{aligned}
   &\mathbb{E}\bigl(X(X - 1)\cdots(X - k + 1)\bigr) \\
   &= f^{(k)}(1) \\
   &= \sum_{n=0}^{\infty} \frac{(n + k)!}{n!}\, P(X = n + k).
   \end{aligned}
   $$
   The series on the right converges.
4. (Expectation) Under the hypotheses of (3), $X$ has an expectation and $\mathbb{E}(X) = f'(1)$.
5. (Variance) Under the hypotheses of (3), $X$ has a variance and
   $$
   \begin{aligned}
   \mathbb{E}\bigl(X(X - 1)\bigr) &= f''(1), \\
   \mathbb{E}(X^2) &= f''(1) + f'(1), \\
   \operatorname{Var}(X) &= f''(1) + f'(1) \\
   &\quad - f'(1)^2.
   \end{aligned}
   $$
:::

## 직관

확률 생성함수 $h_X(z) = \sum_k P(X = k)\,z^k$를 $z$로 한 번 미분하면 각 항이 $k\,P(X = k)\,z^{k-1}$이 되고, $z = 1$을 넣으면 $\sum_k k\,P(X = k)$, 곧 기댓값이 남습니다. 두 번 미분하면 $k(k - 1)$이 앞에 붙으므로 $\mathbb{E}(X(X - 1))$이 나옵니다. $k$번 미분하면 $k$개의 내림 곱이 붙습니다. 분포의 목록을 하나하나 더하는 대신 함수 하나를 미분하면 되는 것입니다.

이 계산이 정당하려면 멱급수를 $1$에서 항별로 미분할 수 있어야 합니다. 멱급수의 항별 미분은 수렴하는 열린구간 $I$ 안에서만 보장되므로, $1$이 $I$의 안쪽에 있어야 합니다. 그래서 (1)의 조건, 곧 멱급수가 $1$보다 조금 바깥의 점에서도 수렴한다는 가정이 들어갑니다. 값이 유한 개이면 멱급수가 다항식이어서 이 조건이 저절로 성립합니다((1)의 (ii)).

조건이 성립하면 모든 $k$에서 내림 곱의 기댓값이 유한하므로, 특히 기댓값과 분산이 있습니다. 거꾸로 기댓값이 $\infty$인 확률변수에서는 멱급수가 $1$ 너머의 어느 점에서도 수렴하지 않습니다(아래 반례). 수렴 반지름이 정확히 $1$이면서 기댓값이 유한한 경우도 있지만 이 항목은 그 경우를 다루지 않습니다.

## 증명

:::idea
$1$보다 큰 점에서 수렴하면 $1$이 $I$의 안쪽에 있으므로, 멱급수를 $k$번 항별 미분한 급수가 $1$에서 수렴하고 그 합이 $f^{(k)}(1)$이다. 그 급수의 항은 정확히 $x(x - 1)\cdots(x - k + 1)\,P(X = x)$를 $x = n + k$로 옮긴 것이므로, 분포로 구하는 기댓값의 합과 같다.
:::

:::proof
**(1)의 증명.** (i) $X$의 멱급수가 $|z_0| > 1$인 실수 $z_0$에서 수렴한다고 하자. 모든 실수에서 수렴하는 멱급수가 아니면 [[radius-of-convergence]]의 정의에 의해 $A$는 위로 유계이고, 같은 항목의 (6)의 (iv)에 의해 $|z_0 - 0| \le \rho$이므로 $1 < |z_0| \le \rho$이다. 거꾸로, 모든 실수에서 수렴하는 멱급수이면 같은 항목의 (4)에 의해 $z_0 = 2$에서 수렴한다. $A$가 위로 유계이고 $1 < \rho$이면 $z_0 = (1 + \rho)/2$로 두자. $1 < z_0 < \rho$이므로 $|z_0 - 0| < \rho$이고, 같은 항목의 (2)에 의해 멱급수는 $z_0$에서 수렴한다. $|z_0| = z_0 > 1$이다.

(ii) [[probability-generating-function|확률 생성함수]]의 (4)에 의해 $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이다.

(iii) 모든 실수에서 수렴하는 멱급수이면 $I = \mathbb{R}$이므로 $[-1, 1] \subseteq I$이다. $A$가 위로 유계이고 $1 < \rho$이면 $0 < \rho$이므로 $I = \{x \in \mathbb{R} : |x| < \rho\}$이고, $z \in [-1, 1]$이면 $|z| \le 1 < \rho$이므로 $z \in I$이다. 두 경우 모두 [[derivatives-of-power-series|멱급수의 고계 도함수]]의 (3)에 의해 $f$는 무한 번 미분가능하다. 확률 생성함수의 (2)에 의해 $[-1, 1] \cap I = [-1, 1]$의 모든 $z$에서 $h_X(z) = f(z)$이다.

**(2)의 증명.** $k$에 대한 귀납법으로, "$0$ 이상인 모든 정수 $x$에 대하여 $x < k$이면 내림 곱이 $0$이고, $x = n + k$($n \ge 0$)이면 내림 곱이 $(n + k)!\,(n!)^{-1}$이다"를 보인다. $i$번째 항이 $x - i + 1$인 길이 $k$인 열의 곱, 곧 $x(x - 1)\cdots(x - k + 1)$을 $\varphi_k(x)$로 쓰자.

$k = 1$: [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 길이 $1$인 열의 곱은 첫 항이므로 $\varphi_1(x) = x - 1 + 1 = x$이다. $x < 1$이면 $x$는 $0$ 이상인 정수이므로 $x = 0$이고 $\varphi_1(x) = 0$이다. $x = n + 1$이면 [[factorial-from-zero|0부터의 계승]]의 (4)에 의해 $(n + 1)!\,(n!)^{-1} = n + 1 = \varphi_1(x)$이다.

$k$에서 $k + 1$로: $i$번째 항이 $x - i + 1$인 길이 $k + 1$인 열의 처음 $k$개 항은 $i$번째 항이 $x - i + 1$인 길이 $k$인 열이고 $k + 1$번째 항은 $x - k$이므로, 실수의 유한 곱의 (1)에 의해 $\varphi_{k+1}(x) = \varphi_k(x)\,(x - k)$이다. $x < k$이면 귀납 가정에 의해 $\varphi_k(x) = 0$이므로 $\varphi_{k+1}(x) = 0$이다. $x = k$이면 $x - k = 0$이므로 $\varphi_{k+1}(x) = 0$이다. 따라서 $x < k + 1$이면 $\varphi_{k+1}(x) = 0$이다. $x = n + (k + 1)$이면 $x = (n + 1) + k$이므로 귀납 가정에 의해 $\varphi_k(x) = (n + k + 1)!\,\bigl((n + 1)!\bigr)^{-1}$이고 $x - k = n + 1$이다. 0부터의 계승의 (1)에 의해 $(n + 1)! = n!\,(n + 1)$이므로 $\bigl((n + 1)!\bigr)^{-1}(n + 1) = (n!)^{-1}$이고, 따라서
$$
\begin{aligned}
&\varphi_{k+1}(x) \\
&= (n + k + 1)!\,\bigl((n + 1)!\bigr)^{-1}(n + 1) \\
&= (n + (k + 1))!\,(n!)^{-1}
\end{aligned}
$$
이다. 0부터의 계승의 (3)에 의해 계승은 양수이므로 이 수는 양수이다.

**(3)의 증명.** $k$를 자연수라 하고, 실수 $x$에서의 값이 $\varphi_k(x)$인 함수 $\varphi_k : \mathbb{R} \to \mathbb{R}$를 생각한다. $X(X - 1)\cdots(X - k + 1)$은 합성 $\varphi_k(X)$이다. $X(\Omega)$의 원소는 $0$ 이상인 정수이므로 (2)에 의해 그 위에서 $\varphi_k \ge 0$이고, [[expectation-from-distribution|분포로 구하는 기댓값]]의 (1)에 의해 $\varphi_k(X)$는 $0$ 이상인 확률변수이며 $[0, \infty]$에서
$$
\mathbb{E}\bigl(\varphi_k(X)\bigr) = \sum_{x \in X(\Omega)} \varphi_k(x)\,m_X(x)
$$
이다.

$x \in \mathbb{Z}_{\ge 0}$에서의 값이 $u(x) = \varphi_k(x)\,P(X = x)$인 함수 $u : \mathbb{Z}_{\ge 0} \to [0, \infty)$를 생각한다((2)에 의해 $\varphi_k(x) \ge 0$이고 확률은 $0$ 이상이다). $x \in X(\Omega)$이면 $m_X(x) = P(X = x)$이므로 $u(x) = \varphi_k(x)\,m_X(x)$이고, $x \in \mathbb{Z}_{\ge 0} - X(\Omega)$이면 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)에 의해 $P(X = x) = 0$이므로 $u(x) = 0$이다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3)에 의해 위의 합은 $\sum_{x \in \mathbb{Z}_{\ge 0}} u(x)$와 같다. 또 $E_k = \{x \in \mathbb{Z}_{\ge 0} : k \le x\}$로 두면 $x \in \mathbb{Z}_{\ge 0} - E_k$에서 $x < k$이므로 (2)에 의해 $u(x) = 0$이고, 같은 (3)에 의해 $\sum_{x \in \mathbb{Z}_{\ge 0}} u(x) = \sum_{x \in E_k} u(x)$이다. $n \in \mathbb{Z}_{\ge 0}$에 $n + k$를 대응시키는 함수 $\mathbb{Z}_{\ge 0} \to E_k$는 전단사이므로($x \in E_k$에 $x - k$를 대응시키는 함수가 역함수이다) 같은 항목의 (7)에 의해
$$
\sum_{x \in E_k} u(x) = \sum_{n \in \mathbb{Z}_{\ge 0}} u(n + k)
$$
이고, (2)에 의해 $u(n + k) = (n + k)!\,(n!)^{-1}\,P(X = n + k)$이다.

한편 $X$의 멱급수의 계수는 $c_j = P(X = j)$이므로, 이 멱급수를 $k$번 항별 미분한 멱급수([[derivatives-of-power-series|멱급수의 고계 도함수]])의 계수는 $d^k_n = (n + k)!\,(n!)^{-1}\,P(X = n + k) = u(n + k)$이다. (1)의 (iii)에 의해 $1 \in I$이고, 멱급수의 고계 도함수의 (2)와 (3)에 의해 $k$번 항별 미분한 멱급수는 같은 $I$ 위에 $f^{(k)}$를 나타낸다. 따라서 [[radius-of-convergence]]의 (7)의 (ii)에 의해 그 멱급수는 $1$에서 수렴하고, [[power-of-a-real-number]]의 (2)의 (iv)에 의해 $(1 - 0)^n = 1$이므로
$$
f^{(k)}(1) = \sum_{n=0}^{\infty} u(n + k)
$$
이다. $n$에서의 값이 $u(n + k)$인 함수는 $\mathbb{Z}_{\ge 0}$에서 $[0, \infty)$로의 함수이고 그 급수가 수렴하므로, 집합 위의 $0$ 이상인 항의 합의 (10)의 (iii)에 의해 $\sum_{n \in \mathbb{Z}_{\ge 0}} u(n + k) = f^{(k)}(1)$이다. 위의 등식들을 모으면 $\mathbb{E}(\varphi_k(X)) = f^{(k)}(1)$이고 이것은 실수이다. [[expectation|기댓값]]의 (1)의 (i)에 의해 $\varphi_k(X)$의 기댓값이 있고 그 기댓값은 이 실수이다.

**(4)의 증명.** $k = 1$이면 $\varphi_1(x) = x$이므로 $X(X - 1)\cdots(X - k + 1)$은 $X$이다. (3)에 의해 $X$의 기댓값이 있고 [[higher-derivative]]의 (1)에 의해 $\mathbb{E}(X) = f^{(1)}(1) = f'(1)$이다.

**(5)의 증명.** $k = 2$이면 실수의 유한 곱의 (1)에 의해 $\varphi_2(x) = x(x - 1)$이므로, (3)에 의해 $X(X - 1)$의 기댓값이 있고 $\mathbb{E}(X(X - 1)) = f^{(2)}(1) = f''(1)$이다. 모든 $\omega$에서 [[real-number-arithmetic]]에 의해
$$
X(\omega)^2 = X(\omega)\bigl(X(\omega) - 1\bigr) + X(\omega)
$$
이고, 오른쪽의 두 항은 (2)와 $X(\omega) \ge 0$에 의해 $0$ 이상이다. 따라서 $X^2$은 $0$ 이상인 두 확률변수 $X(X - 1)$과 $X$의 합이고, [[linearity-of-expectation|기댓값의 선형성]]의 (1)에 의해 $[0, \infty]$에서
$$
\begin{aligned}
\mathbb{E}(X^2) &= \mathbb{E}\bigl(X(X - 1)\bigr) + \mathbb{E}(X) \\
&= f''(1) + f'(1)
\end{aligned}
$$
이다. 이것은 실수이므로 $\mathbb{E}(X^2) < \infty$이고 $X$의 분산이 있다. [[variance|분산]]의 (2)에 의해
$$
\begin{aligned}
\operatorname{Var}(X) &= \mathbb{E}(X^2) - \mathbb{E}(X)^2 \\
&= f''(1) + f'(1) - f'(1)^2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[세 값을 갖는 확률변수의 적률]
$\Omega = \{0, 1, 3\}$ 위에 $m(0) = 1/2$, $m(1) = 1/3$, $m(3) = 1/6$로 두면 값이 $0$ 이상이고 합이 $1$이므로 $(\Omega, m)$은 이산 확률공간입니다. $X(\omega) = \omega$로 두면 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고 $P(X = 0) = 1/2$, $P(X = 1) = 1/3$, $P(X = 3) = 1/6$이며 그 밖의 정수 $k$에서 $P(X = k) = 0$입니다. [[probability-generating-function|확률 생성함수]]의 (4)에 의해 $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이고, 그것이 $\mathbb{R}$ 위에 나타내는 함수는
$$
f(z) = \frac12 + \frac{z}{3} + \frac{z^3}{6}
$$
입니다. [[higher-derivative]]의 (8)에 의해 $f'(z) = \tfrac13 + \tfrac{z^2}{2}$, $f''(z) = z$, $f^{(3)}(z) = 1$이므로 $f'(1) = 5/6$, $f''(1) = 1$, $f^{(3)}(1) = 1$입니다.

값이 유한 개이므로 (1)의 (ii)에 의해 (1)의 조건이 성립하고, (4)와 (5)에 의해 $\mathbb{E}(X) = 5/6$이고
$$
\begin{aligned}
\mathbb{E}(X^2) &= 1 + \tfrac56 = \tfrac{11}{6}, \\
\operatorname{Var}(X) &= \tfrac{11}{6} - \tfrac{25}{36} = \tfrac{41}{36}
\end{aligned}
$$
입니다. 정의로 직접 구해도 $\mathbb{E}(X) = 0 \cdot \tfrac12 + 1 \cdot \tfrac13 + 3 \cdot \tfrac16 = \tfrac56$, $\mathbb{E}(X^2) = \tfrac13 + 9 \cdot \tfrac16 = \tfrac{11}{6}$입니다. (3)의 $k = 3$은 $\mathbb{E}(X(X - 1)(X - 2)) = 1$인데, 내림 곱은 $x = 0, 1$에서 $0$이고 $x = 3$에서 $3 \cdot 2 \cdot 1 = 6$이므로 정의로도 $6 \cdot \tfrac16 = 1$입니다.
:::

:::counterexample[기댓값이 무한인 확률변수의 생성함수]
[[geometric-distribution|기하분포]]의 (1)에 의해 $(\mathbb{N}, g_{1/2})$는 이산 확률공간이고, [[power-of-a-real-number]]의 (1)에 의해 $g_{1/2}(j) = (1/2)^{j-1}(1/2) = (1/2)^j$입니다. 이 공간 위에서 $X(j) = 2^j$로 두면 $X(\mathbb{N}) \subseteq \mathbb{Z}_{\ge 0}$이고, 거듭제곱의 (2)의 (iii)과 (iv)에 의해 $X(j)\,g_{1/2}(j) = (2 \cdot \tfrac12)^j = 1$입니다. [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (1)에 의해 $\mathbb{N}$은 무한집합이므로, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (11)에 의해 $\mathbb{E}(X) = \sum_{j \in \mathbb{N}} 1 = \infty$입니다. [[expectation|기댓값]]의 (1)의 (i)에 의해 $X$의 기댓값은 없습니다.

따라서 (4)에 의해 (1)의 (i)의 조건이 성립할 수 없습니다. 곧 $X$의 멱급수는 $|z| > 1$인 어떤 실수 $z$에서도 발산합니다. [[radius-of-convergence]]의 (6)의 (iii)을 $\rho' = 1$에 쓰면 $A$는 위로 유계이고 $\rho \le 1$이며, 확률 생성함수의 (2)에 의해 $1 \le \rho$이므로 $\rho = 1$입니다. 이때 $I = (-1, 1)$은 $1$을 품지 않으므로 $f'(1)$은 정해지지 않습니다. $h_X(1) = 1$은 여전히 정해지지만, 멱급수의 정리로 $1$에서 미분할 수는 없습니다.
:::

## 확인 질문

:::check[$P(X = 0) = P(X = 2) = 1/2$이면 생성함수로 구한 $\operatorname{Var}(X)$는?]
$1$입니다. 값이 유한 개이므로 (1)의 (ii)에 의해 (1)의 조건이 성립하고, [[probability-generating-function|확률 생성함수]]의 (4)에 의해 $f(z) = \tfrac12 + \tfrac12 z^2$입니다. $f'(z) = z$, $f''(z) = 1$이므로 $f'(1) = 1$, $f''(1) = 1$이고, (5)에 의해 $\operatorname{Var}(X) = 1 + 1 - 1^2 = 1$입니다. 정의로는 $\mathbb{E}(X) = 1$이고 $(0 - 1)^2 \cdot \tfrac12 + (2 - 1)^2 \cdot \tfrac12 = 1$입니다.
:::

:::check[(1)의 조건이 성립하고 $f'(1) = 0$이면 $X$의 분포는 무엇인가?]
$P(X = 0) = 1$입니다. (4)에 의해 $\mathbb{E}(X) = f'(1) = 0$이고 $X$는 $0$ 이상이므로, [[expectation|기댓값]]의 (1)의 (ii)에 의해 $P(X > 0) = 0$입니다. $X$의 값은 $0$ 이상인 정수이므로 $\{X = 0\}$은 $\Omega - \{X > 0\}$이고, [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해 $P(X = 0) = 1 - 0 = 1$입니다. 실제로 이때 $X$의 멱급수는 계수가 $1, 0, 0, \dots$이고 $f$는 값이 $1$인 상수함수입니다.
:::
