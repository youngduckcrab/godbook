---
title: 확률 생성함수
title_en: Probability Generating Function
aliases: [확률변수의 생성함수, probability generating function, ordinary generating function of a random variable]
kind: definition
field: probability
msc: ["60E10"]
level: undergrad
summary: 값이 0 이상인 정수인 확률변수 X 에 대하여, 계수가 P(X = k) 인 멱급수가 −1 이상 1 이하인 모든 z 에서 절대수렴한다는 것을 보이고 그 합으로 확률 생성함수 h_X 를 정의한다. h_X(1) = 1, h_X(0) = P(X = 0), 수렴 반지름이 1 이상이라는 것, h_X 가 분포에만 기댄다는 것, 값이 유한 개이면 h_X 가 유한 합이라는 것을 보인다.
requires: [set, subset, function, interval, real-valued-function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, sum-of-a-series, series-indexed-from-zero, power-series, radius-of-convergence, power-series-examples, sum-of-nonnegative-terms-over-a-set, number-of-subsets-of-given-size, discrete-probability-space, discrete-probability-space-examples, properties-of-probability, random-variable-and-its-distribution]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 10.1절 Generating Functions for Discrete Distributions, 소절 Ordinary Generating Functions (p.369), Example 10.6 (p.372), Example 10.7 (p.372–374); 10.1절 연습문제 1 (p.374); 10.2절 Branching Processes, 소절 Problem of Extinction 의 h(0) = p_0 문장 (p.379), h(z) = E(z^X) 문장 (p.383); 10.2절 연습문제 8 (p.393)
    checked: original
    note: "출처 10.1절 소절 Ordinary Generating Functions(p.369)는 값이 0 부터 n 까지의 정수인 확률변수에 대하여 h(z) = Σ_{j=0}^{n} z^j p(j) 로 두고 이것을 X 의 보통 생성함수(ordinary generating function)라 부르며, 적률생성함수 g 와 h(z) = g(log z) 로 잇는다. 출처 Example 10.6(p.372)은 값이 0 이상인 모든 정수인 경우에 같은 이름의 h_Z 를 급수로 쓰고 'even though h(z) is not a polynomial in this case' 라고 적는다. 이 항목은 값이 0 이상인 정수인 확률변수 전체에 대하여 h_X 를 계수가 P(X = k) 인 멱급수의 합으로 정의하고, 그 멱급수가 |z| ≤ 1 에서 절대수렴한다는 것을 (1)로, 수렴 반지름이 1 이상이라는 것을 (2)로 증명한다. 이름 '확률 생성함수'는 출처의 'ordinary generating function' 을 옮긴 것이다. 출처 p.369 는 h(1) = g(0) = 1 을 적고, 출처 10.2절(p.379)은 h(0) = p_0 이라 적는다. 이 항목의 (1)의 h_X(1) = 1, h_X(0) = P(X = 0) 이 그것이다. 출처 10.2절(p.383)은 정수값 확률변수의 생성함수를 h(z) = E(z^X) = p0 + p1 z + p2 z² + ⋯ 로도 적는다. 예시 '값이 넷인 확률변수의 확률 생성함수'는 출처 10.1절 연습문제 1(p.374)이 여러 분포의 보통 생성함수를 구하게 하는 것과 같은 발상이고, 예시 '상수 확률변수의 확률 생성함수'는 그 연습문제의 (c)(언제나 3 이 나오는 주사위)와 같은 대상이다. 반례 '수렴 반지름이 정확히 1 인 예'와 관련하여, 출처 Example 10.7(p.372–374)은 처음 앞서는 시각 T 의 생성함수 h_T 를 구하고 p = q 일 때 E(T) = h_T′(1) 을 ∞ 로 적는다. 같은 반례의 분포처럼 확률이 n² 꼴로 줄어드는 분포로, 출처 10.2절 연습문제 8(p.393)은 (b)에서 가지치기 과정이 정확히 n 번째 세대에서 끝날 확률 1/n(n + 1) 을 구하게 하고 (c)에서 기대 수명이 무한임을 보이게 한다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Grinstead–Snell Example 10.5 의 X/Z 오식 원문 대조, 계수 유일성 (2) 의 점열 꼴 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수, 함수가 정하는 사건, 분포 $m_X$, 같은 분포를 갖는다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 멱급수, 실수 $z$에서의 수렴·절대수렴과 합은 [[power-series]]의 것이고, 집합 $A$, 수렴 반지름 $\rho$, 모든 실수에서 수렴하는 멱급수, 집합 $I$와 멱급수가 $I$ 위에 나타내는 함수는 [[radius-of-convergence]]의 것이다. 0부터 번호가 붙은 수열과 그 유한 합 $\sum_{k=0}^{n}$, 급수의 합 $\sum_{k=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이다. 거듭제곱은 [[power-of-a-real-number]]의 것이고 $0^0 = 1$이다. 닫힌구간 $[-1, 1]$과 열린구간 $(-1, 1)$은 [[interval]]의 것이고, 정수 구간 $\{0, \dots, n\}$은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

**확률변수의 멱급수.** $X$가 $(\Omega, m)$ 위의 확률변수이고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이라 하자. $k \in \mathbb{Z}_{\ge 0}$에서의 값이 $P(X = k)$인 0부터 번호가 붙은 수열을 계수로 하고 중심이 $0$인 멱급수를 **$X$의 멱급수**라 한다. 실수 $z$에서 그 항은 $\bigl(P(X = k)\,z^k\bigr)_{k \ge 0}$이다.

**확률 생성함수.** 아래 (1)에 의해 $|z| \le 1$인 모든 실수 $z$에서 $X$의 멱급수는 수렴하므로, $z \in [-1, 1]$에서의 값이
$$
h_X(z) = \sum_{k=0}^{\infty} P(X = k)\, z^k
$$
인 실함수 $h_X : [-1, 1] \to \mathbb{R}$가 있다. 이것을 $X$의 **확률 생성함수**(probability generating function)라 한다.

다음이 성립한다. 아래에서 $X$는 $(\Omega, m)$ 위의 확률변수이고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이다.

1. (수렴과 값의 범위) $\sum_{k=0}^{\infty} P(X = k) = 1$이다. $|z| \le 1$인 모든 실수 $z$에서 $X$의 멱급수는 $z$에서 절대수렴하고
   $$
   \begin{aligned}
   &|h_X(z)| \\
   &\le \sum_{k=0}^{\infty} P(X = k)\, |z|^k \le 1
   \end{aligned}
   $$
   이다. 특히 $h_X(1) = 1$이고 $h_X(0) = P(X = 0)$이다.
2. (수렴 반지름) $X$의 멱급수의 집합 $A$에 대하여 $1 \in A$이다. 따라서 $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이거나, $A$가 위로 유계이고 $1 \le \rho$이다. 두 경우 모두 [[radius-of-convergence]]의 (7)의 (i)의 집합 $I$가 정해지고 $(-1, 1) \subseteq I$이며, $X$의 멱급수가 $I$ 위에 나타내는 함수를 $f$라 하면 $[-1, 1] \cap I$의 모든 $z$에서 $h_X(z) = f(z)$이다.
3. (분포에만 기댄다) $(\Omega', m')$이 이산 확률공간이고 $P'$이 그 확률이며 $Y$가 $(\Omega', m')$ 위의 확률변수이고 $Y(\Omega') \subseteq \mathbb{Z}_{\ge 0}$이라 하자. $h_Y$는 $P'$으로 위와 같이 정한 것이다. $X$와 $Y$가 같은 분포를 가지면 $X$의 멱급수와 $Y$의 멱급수는 같고 $h_X = h_Y$이다.
4. (값이 유한 개일 때) $n$이 $0$ 이상인 정수이고 $n$보다 큰 모든 정수 $k$에서 $P(X = k) = 0$이면(특히 $X(\Omega) \subseteq \{0, \dots, n\}$이면), $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이고 모든 실수 $z$에서
   $$
   \sum_{k=0}^{\infty} P(X = k)\, z^k = \sum_{k=0}^{n} P(X = k)\, z^k
   $$
   이다. 특히 $z \in [-1, 1]$에서 $h_X(z) = \sum_{k=0}^{n} P(X = k)\, z^k$이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and random variables, the events determined by a function, the distribution $m_X$, and being identically distributed are as in the entry on random variables and their distributions. Power series and their convergence, absolute convergence and sum at a real number $z$ are as in the entry on power series, and the set $A$, the radius of convergence $\rho$, power series converging at every real number, the set $I$ and the function represented by a power series on $I$ are as in the entry on the radius of convergence. Sequences indexed from zero, their finite sums $\sum_{k=0}^{n}$ and the sums $\sum_{k=0}^{\infty}$ of series are as in the entry on sequences and series indexed from zero. Powers are as in the entry on powers of a real number, with $0^0 = 1$. The closed interval $[-1, 1]$ and the open interval $(-1, 1)$ are as in the entry on intervals, and the integer interval $\{0, \dots, n\}$ is as in the entry on the number of subsets of a given size. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$. Below, $(\Omega, m)$ is a discrete probability space and $P$ its probability.

**The power series of a random variable.** Let $X$ be a random variable on $(\Omega, m)$ with $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$. The power series with center $0$ whose coefficients are the sequence indexed from zero with value $P(X = k)$ at $k \in \mathbb{Z}_{\ge 0}$ is called the **power series of $X$**. At a real number $z$ its terms are $\bigl(P(X = k)\,z^k\bigr)_{k \ge 0}$.

**Probability generating function.** By (1) below, the power series of $X$ converges at every real number $z$ with $|z| \le 1$, so there is a real-valued function $h_X : [-1, 1] \to \mathbb{R}$ whose value at $z \in [-1, 1]$ is
$$
h_X(z) = \sum_{k=0}^{\infty} P(X = k)\, z^k.
$$
It is called the **probability generating function** of $X$.

The following hold. Below, $X$ is a random variable on $(\Omega, m)$ with $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$.

1. (Convergence and range of values) $\sum_{k=0}^{\infty} P(X = k) = 1$. At every real number $z$ with $|z| \le 1$ the power series of $X$ converges absolutely at $z$, and
   $$
   \begin{aligned}
   &|h_X(z)| \\
   &\le \sum_{k=0}^{\infty} P(X = k)\, |z|^k \le 1.
   \end{aligned}
   $$
   In particular $h_X(1) = 1$ and $h_X(0) = P(X = 0)$.
2. (Radius of convergence) For the set $A$ of the power series of $X$ we have $1 \in A$. Hence either the power series of $X$ converges at every real number, or $A$ is bounded above and $1 \le \rho$. In both cases the set $I$ of (7)(i) in the entry on the radius of convergence is defined and $(-1, 1) \subseteq I$, and if $f$ denotes the function represented by the power series of $X$ on $I$, then $h_X(z) = f(z)$ for all $z \in [-1, 1] \cap I$.
3. (Dependence only on the distribution) Let $(\Omega', m')$ be a discrete probability space with probability $P'$, and let $Y$ be a random variable on $(\Omega', m')$ with $Y(\Omega') \subseteq \mathbb{Z}_{\ge 0}$; $h_Y$ is defined as above using $P'$. If $X$ and $Y$ are identically distributed, then the power series of $X$ and of $Y$ are equal and $h_X = h_Y$.
4. (Finitely many values) If $n$ is an integer with $n \ge 0$ and $P(X = k) = 0$ for every integer $k > n$ (in particular, if $X(\Omega) \subseteq \{0, \dots, n\}$), then the power series of $X$ converges at every real number, and for every real number $z$
   $$
   \sum_{k=0}^{\infty} P(X = k)\, z^k = \sum_{k=0}^{n} P(X = k)\, z^k.
   $$
   In particular $h_X(z) = \sum_{k=0}^{n} P(X = k)\, z^k$ for $z \in [-1, 1]$.
:::

## 직관

확률변수 $X$의 값이 $0, 1, 2, \dots$ 가운데 하나라면, 분포는 수의 목록 $P(X = 0), P(X = 1), P(X = 2), \dots$ 입니다. 확률 생성함수는 이 목록을 $z$의 거듭제곱의 계수로 삼아 함수 하나로 묶은 것입니다. 빨랫줄에 번호 붙은 집게마다 수를 하나씩 걸어 두는 것과 비슷합니다. 집게의 번호가 $z^k$의 지수이고 걸린 수가 계수 $P(X = k)$입니다. 줄이 끝없이 길어도 걸린 수의 합이 $1$이므로, $|z| \le 1$에서는 무게 $|z|^k$를 곱해도 합이 $1$을 넘지 않습니다((1)).

계수가 모두 $0$ 이상이고 합이 $1$이라는 것만으로는 $|z| > 1$에서의 수렴을 말할 수 없습니다. 그래서 정의역을 $[-1, 1]$로 두고, 멱급수의 수렴 반지름은 $1$ 이상이라는 것까지만 진술합니다((2)). 아래 반례처럼 수렴 반지름이 정확히 $1$일 수 있으므로, $z = 1$은 멱급수의 정리들이 다루는 열린구간 $I$의 바깥에 있을 수 있습니다.

조합론과 그래프 이론 강의의 [[generating-function|수열의 생성함수]]는 같은 계수를 형식적 멱급수의 계수로 담은 것이고, 값을 넣는 함수가 아닙니다. 이 항목의 $h_X$는 실수 $z$에서 값을 갖는 함수입니다.

## 성질의 증명

:::proof
아래에서 $0$ 이상인 정수 $k$마다 $p_k = P(X = k)$로 쓴다. [[series-indexed-from-zero]]의 진술에 의해 $(p_k)_{k \ge 0}$은 0부터 번호가 붙은 수열이고, 이것이 $X$의 멱급수의 계수이다. [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 모든 $k$에서 $0 \le p_k \le 1$이다.

**(1)의 증명.** 먼저 $\sum_{k \in \mathbb{Z}_{\ge 0}} p_k = 1$임을 보인다. $x \in X(\Omega)$이면 분포의 정의에 의해 $p_x = P(X = x) = m_X(x)$이다. $x \in \mathbb{Z}_{\ge 0} - X(\Omega)$이면 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)에 의해 $p_x = 0$이다. $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이므로 [[sum-of-nonnegative-terms-over-a-set]]의 (3)(등호의 경우)과 확률변수와 그 분포의 (2)에 의해
$$
\begin{aligned}
\sum_{x \in \mathbb{Z}_{\ge 0}} p_x &= \sum_{x \in X(\Omega)} p_x \\
&= \sum_{x \in X(\Omega)} m_X(x) = 1
\end{aligned}
$$
이다. 이 합은 실수이므로 [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 (iii)에 의해 $(p_k)_{k \ge 0}$의 급수는 수렴하고 $\sum_{k=0}^{\infty} p_k = 1$이다.

이제 $z$가 $|z| \le 1$인 실수라 하자. $0 \le k$인 정수 $k$에서 [[power-series]]의 (2)와 [[absolute-value]]의 (1)($0 \le p_k$)에 의해 $|p_k z^k| = p_k\,|z|^k$이다. $0 \le |z| \le 1$이므로 [[power-of-a-real-number]]의 (6)의 (i), (ii)와 같은 항목의 (2)의 (iv)에 의해 $0 \le |z|^k \le 1^k = 1$이고, [[order-properties-of-reals]]의 (4)의 (iii)을 $c = p_k \ge 0$에 쓰면 $p_k\,|z|^k \le p_k$이다. 또 $p_k\,|z|^k$는 $0$ 이상인 두 수의 곱이므로 같은 (4)의 (iii)($0 \le |z|^k$에 $c = p_k$)에 의해 $0 \le p_k\,|z|^k$이다. 따라서 [[series-indexed-from-zero]]의 (10)의 (iii)에 의해 $k$에서의 값이 $p_k\,|z|^k$인 수열의 급수는 수렴하고
$$
0 \le \sum_{k=0}^{\infty} p_k\,|z|^k \le \sum_{k=0}^{\infty} p_k = 1
$$
이다. 곧 $X$의 멱급수는 $z$에서 절대수렴한다. [[power-series]]의 (4)에 의해 $z$에서 수렴하고
$$
\begin{aligned}
|h_X(z)| &\le \sum_{k=0}^{\infty} |p_k z^k| \\
&= \sum_{k=0}^{\infty} p_k\,|z|^k \le 1
\end{aligned}
$$
이다. $z = 1$이면 [[power-of-a-real-number]]의 (2)의 (iv)에 의해 모든 $k$에서 $p_k \cdot 1^k = p_k$이므로 $h_X(1) = \sum_{k=0}^{\infty} p_k = 1$이다. $z = 0$은 멱급수의 중심이므로 [[power-series]]의 (3)에 의해 $h_X(0) = p_0 = P(X = 0)$이다.

**(2)의 증명.** $r = 1$이면 모든 $k$에서 $|p_k|\,1^k = p_k \le 1$이므로 $(|p_k|\,1^k)_{k \ge 0}$은 유계이고, $0 \le 1$이므로 $1 \in A$이다. $A$가 위로 유계가 아니면 정의에 의해 $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이고, [[radius-of-convergence]]의 (7)의 (i)에 의해 $I = \mathbb{R}$이다. $A$가 위로 유계이면 그 항목의 (1)의 (iii)에 의해 $1 \le \rho$이므로 $0 < \rho$이고, (7)의 (i)에 의해 $I = \{x \in \mathbb{R} : |x| < \rho\}$이다. 이때 $-1 < x < 1$이면 [[absolute-value]]의 (7)에 의해 $|x| < 1 \le \rho$이므로 $x \in I$이다. 두 경우 모두 [[interval]]의 열린구간의 정의에 의해 $(-1, 1) \subseteq I$이다. $z \in [-1, 1] \cap I$이면 $f(z)$와 $h_X(z)$는 둘 다 $X$의 멱급수의 $z$에서의 합 $\sum_{k=0}^{\infty} p_k z^k$이므로 같다.

**(3)의 증명.** $X$와 $Y$가 같은 분포를 가지므로 정의에 의해 모든 실수 $x$에서 $P(X = x) = P'(Y = x)$이다. 특히 $0$ 이상인 모든 정수 $k$에서 $P(X = k) = P'(Y = k)$이므로, 두 멱급수의 계수는 같은 0부터 번호가 붙은 수열이고 중심도 둘 다 $0$이다. 멱급수는 중심과 계수의 순서쌍이므로 두 멱급수는 같다. 그러면 모든 $z \in [-1, 1]$에서 $h_X(z)$와 $h_Y(z)$는 같은 급수의 합이므로 같고, [[real-valued-function]]의 (2)에 의해 $h_X = h_Y$이다.

**(4)의 증명.** 먼저 $X(\Omega) \subseteq \{0, \dots, n\}$이면 가정이 성립함을 본다. $k$가 $n$보다 큰 정수이면 정수 구간의 정의에 의해 $k \notin \{0, \dots, n\}$이므로 $k \notin X(\Omega)$이고, [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)에 의해 $P(X = k) = 0$이다.

이제 $n$보다 큰 모든 정수 $k$에서 $p_k = 0$이라 하자. $N = n + 1$로 두면 $N$은 자연수이고, $N$ 이상인 모든 정수 $k$는 $n$보다 크므로 $p_k = 0$이다. [[power-series-examples|멱급수의 예]]의 (7)을 $a = 0$에 쓰면 $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이고, 모든 실수 $z$에서 $\sum_{k=0}^{\infty} p_k z^k = \sum_{k=0}^{N-1} p_k z^k = \sum_{k=0}^{n} p_k z^k$이다. $z \in [-1, 1]$이면 왼쪽은 $h_X(z)$이다.
:::

## 예시와 반례

:::example[값이 넷인 확률변수의 확률 생성함수]
[[discrete-probability-space-examples|이산 확률공간의 예]]의 (1)의 이산 확률공간 $\Omega = \{1, 2, 3, 4\}$, $m(k) = k/10$에서 $X(\omega) = \omega$라 합시다. $\{X = k\}$는 $k \in \Omega$이면 $\{k\}$이고 그 밖의 $k$에서는 공집합이므로, [[discrete-probability-space|이산 확률공간]]의 (1)과 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)에 의해 $P(X = 0) = 0$이고 $k = 1, 2, 3, 4$에서 $P(X = k) = k/10$입니다. $X(\Omega) \subseteq \{0, \dots, 4\}$이므로 (4)에 의해 $z \in [-1, 1]$에서
$$
h_X(z) = \frac{z + 2z^2 + 3z^3 + 4z^4}{10}
$$
입니다. $h_X(1) = 10/10 = 1$, $h_X(0) = 0 = P(X = 0)$이고, $h_X(-1) = (-1 + 2 - 3 + 4)/10 = 1/5$입니다.
:::

:::example[상수 확률변수의 확률 생성함수]
$c$가 $0$ 이상인 정수이고 모든 $\omega \in \Omega$에서 $X(\omega) = c$라 합시다. 확률변수와 그 분포의 (8)에 의해 $X(\Omega) = \{c\}$이고 $P(X = c) = 1$이며, 그 (1)에 의해 $k \ne c$인 $k \in \mathbb{Z}_{\ge 0}$에서 $P(X = k) = 0$입니다. (4)를 $n = c$에 쓰면 $\sum_{k=0}^{c} P(X = k)\,z^k$에서 $k = c$인 항만 $0$이 아니므로 $z \in [-1, 1]$에서 $h_X(z) = z^c$입니다. 특히 $c = 0$이면 $h_X$는 값이 $1$인 상수함수입니다. $z = 0$에서도 $0^0 = 1$이므로 $h_X(0) = 1 = P(X = 0)$이고, (1)과 맞습니다.
:::

:::counterexample[수렴 반지름이 정확히 1 인 예]
[[power-series-examples|멱급수의 예]]의 (4)의 멱급수(중심 $0$, 계수 $d_0 = 0$, 자연수 $n$에서 $d_n = (n^2)^{-1}$)는 수렴 반지름이 $1$이고 $x = 1$에서 절대수렴합니다. 그 합 $s = \sum_{n=0}^{\infty} d_n$은 [[series-indexed-from-zero]]의 (10)의 (ii)에 의해 부분합 $d_0 + d_1 = 1$ 이상이므로 양수입니다. 같은 항목의 (8)에 의해 $s = d_0 + \sum_{n=1}^{\infty} d_n = \sum_{n=1}^{\infty} (n^2)^{-1}$입니다.

자연수 $n$에서 $m(n) = (s\,n^2)^{-1}$로 두면 $m(n) > 0$이고, [[sum-of-a-series]]의 (3)과 [[sum-of-nonnegative-terms-over-a-set]]의 (10)의 (ii)에 의해 $\sum_{n \in \mathbb{N}} m(n) = s^{-1} \cdot s = 1$이므로 $(\mathbb{N}, m)$은 이산 확률공간입니다. $X(\omega) = \omega$로 두면 $X(\mathbb{N}) = \mathbb{N} \subseteq \mathbb{Z}_{\ge 0}$이고, $P(X = 0) = 0$, 자연수 $k$에서 $P(X = k) = m(k)$입니다. 따라서 $0$ 이상인 모든 $k$에서 $X$의 멱급수의 계수는 $s^{-1} d_k$입니다.

$0 \le r$이면 모든 $k$에서 $|s^{-1} d_k|\, r^k = s^{-1}\,|d_k|\, r^k$이므로, $(|s^{-1} d_k|\, r^k)_{k \ge 0}$이 유계인 것은 정확히 $(|d_k|\, r^k)_{k \ge 0}$이 유계일 때입니다(한쪽의 상계에 $s$나 $s^{-1}$을 곱하면 다른 쪽의 상계입니다). 그래서 두 멱급수의 집합 $A$가 같고, $X$의 멱급수의 수렴 반지름도 $1$입니다. [[radius-of-convergence]]의 (3)에 의해 $X$의 멱급수는 $|z| > 1$인 모든 $z$에서 발산합니다. 한편 (1)에 의해 $z = 1$과 $z = -1$에서는 절대수렴합니다. 곧 $h_X$의 정의역 $[-1, 1]$은 멱급수가 수렴하는 점 전체이고, $1$은 (2)의 $I = (-1, 1)$에 들지 않습니다.
:::

## 확인 질문

:::check[$X(\Omega) \subseteq \{0, 1, 3\}$, $P(X = 0) = 1/5$, $P(X = 1) = 1/2$이면 $h_X(-1)$은?]
$-3/5$입니다. $X(\Omega) \subseteq \{0, \dots, 3\}$이므로 (4)를 $n = 3$에 쓰면 $z \in [-1, 1]$에서 $h_X(z) = \sum_{k=0}^{3} P(X = k)\,z^k$이고, $2 \notin X(\Omega)$이므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)에 의해 $P(X = 2) = 0$입니다. (1)의 $h_X(1) = 1$에서 $\tfrac15 + \tfrac12 + P(X = 3) = 1$이므로 $P(X = 3) = \tfrac{3}{10}$입니다. 따라서 $h_X(-1) = \tfrac15 + \tfrac12 \cdot (-1) + \tfrac{3}{10} \cdot (-1)^3 = \tfrac{2 - 5 - 3}{10} = -\tfrac35$입니다.
:::

:::check[$h_X(0) = 1$이면 $h_X$는 어떤 함수인가?]
값이 $1$인 상수함수입니다. (1)에 의해 $P(X = 0) = h_X(0) = 1$입니다. 자연수 $k$에서 두 사건 $\{X = 0\}$, $\{X = k\}$는 서로소이므로 [[properties-of-probability|확률의 성질]]의 (3)과 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $1 + P(X = k) = P(\{X = 0\} \cup \{X = k\}) \le 1$이고, $P(X = k) \ge 0$이므로 $P(X = k) = 0$입니다. 그러면 (4)를 $n = 0$에 쓸 수 있어 모든 $z \in [-1, 1]$에서 $h_X(z) = P(X = 0)\,z^0 = 1$입니다.
:::
