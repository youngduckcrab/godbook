---
title: 여러 분포의 생성함수
title_en: Generating Functions of Standard Distributions
aliases: [이항분포의 생성함수, 기하분포의 생성함수, 포아송분포의 생성함수, probability generating functions of the binomial, geometric and Poisson distributions]
kind: theorem
field: probability
msc: ["60E10"]
level: undergrad
summary: 이항분포 b_{n,p}, 기하분포 g_p, 0부터 센 기하분포, 포아송분포 ψ_λ 의 확률 생성함수는 각각 (q + pz)^n, pz/(1 − qz), p/(1 − qz), exp(λ(z − 1)) 이고, 그 멱급수는 모두 절댓값이 1보다 큰 실수에서 수렴한다. 1 에서의 도함수로 구한 기댓값과 분산은 정의로 구한 값과 같다.
requires: [set, function, real-valued-function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, factorial-from-zero, interval, ring, ring-examples, binomial-coefficient, binomial-theorem, polynomials-and-polynomial-functions, series-indexed-from-zero, power-series, power-series-examples, radius-of-convergence, algebra-of-power-series, derivative, derivative-rules, chain-rule, derivative-of-power, exponential-function, laws-of-exponential-function, exponential-power-series, discrete-probability-space, random-variable-and-its-distribution, expectation, variance, binomial-distribution, geometric-distribution, poisson-distribution, expectations-of-standard-distributions, variances-of-standard-distributions, probability-generating-function, moments-from-generating-function]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 10.1절 Generating Functions for Discrete Distributions, Example 10.2 (p.367), Example 10.3 (p.367–368), Example 10.4 (p.368), 소절 Ordinary Generating Functions 의 h(z) = g(log z) 문단 (p.369), Example 10.5 (p.371–372), Example 10.6 (p.372); 10.1절 연습문제 1, 2 (p.374); 10.2절 Branching Processes 의 Example 10.11 (p.384), Example 10.14 안의 포아송분포의 생성함수 h(z) = e^{m(z−1)} 문단 (p.391), 10.2절 연습문제 1 (p.392)
    checked: original
    note: "출처 10.1절은 적률생성함수 g(t) 로 Example 10.2(이항분포, g(t) = (pe^t + q)^n, µ1 = np, µ2 = n(n − 1)p² + np, p.367), Example 10.3(값이 1, 2, 3, … 인 기하분포 p_X(j) = q^{j−1}p, g(t) = pe^t/(1 − qe^t), µ1 = 1/p, µ2 = (1 + q)/p², σ² = q/p², p.367–368), Example 10.4(포아송분포, g(t) = e^{λ(e^t − 1)}, µ1 = λ, µ2 = λ² + λ, σ² = λ, p.368)를 계산하고, 소절 Ordinary Generating Functions(p.369)에서 h(z) = g(log z) 로 생성함수 h 를 얻는다. 이 항목은 적률생성함수를 쓰지 않고 h 를 멱급수의 합으로 직접 구하며, 기댓값과 분산은 이 사이트의 생성함수로 구하는 기댓값과 분산 항목의 (4), (5)로 h 의 1 에서의 도함수에서 얻는다. 출처 Example 10.5(p.371)는 이항분포의 생성함수를 h_X(z) = (pz + q)^n 으로 적는다. 이 항목의 (1)이다. 출처 Example 10.6(p.372)은 값이 0, 1, 2, … 인 기하분포 p_X(j) = q^j p 의 적률생성함수를 p/(1 − qe^t) 로 적는다. 이 사이트의 기하분포 g_p 는 출처 5.1절과 Example 10.3 의 값이 1, 2, 3, … 인 것이고, 출처 Example 10.6 의 것은 이 사이트의 0부터 센 기하분포 g⁰_p 이다. 이 항목은 둘을 (2)의 (iv)와 (v)로 나눠 진술한다. 출처 10.2절 Example 10.14(p.391)는 포아송분포의 생성함수를 h(z) = e^{−m} Σ m^j z^j/j! = e^{m(z−1)} 로 구한다. 이 항목의 (3)이다. 출처 10.2절 Example 10.11(p.384)의 p_k = bc^{k−1}(k ≥ 1) 은 b = 1 − c 이면 p_0 = 0 이어서 이 사이트의 g_{1−c} 이고, 그때 출처가 구한 h(z) = 1 − b/(1 − c) + bz/(1 − cz) 는 (2)의 (iv)의 pz/(1 − qz)(p = 1 − c) 이다. 출처 10.2절 연습문제 1(p.392)의 (d), (e), (f)는 자손 수의 분포로 p_j = 1/2^{j+1}, p_j = (1/3)(2/3)^j(이 사이트의 g⁰_{1/2}, g⁰_{1/3}), p_j = e^{−2}2^j/j!(ψ_2)를 주고 멸종 확률을 구하게 한다. 예시 '시행 횟수 3, 성공 확률 1/2 인 이항분포'는 출처 10.1절 연습문제 1 (e)({n, n + 1, …, n + k} 위의 이항분포의 생성함수 구하기)와 연습문제 2(h′(1), h″(1) 과 적률을 맞춰 보기, p.374)와 같은 발상이다. 확인 질문 '$X$가 기하분포 $g_{1/3}$을 따르고 $X(\\Omega) \\subseteq \\mathbb{Z}_{\\ge 0}$일 때 $X$의 멱급수가 나타내는 함수 $f$의 $f'(1)$과 $f''(1)$은?'은 출처 10.1절 연습문제 1 (f)(값이 0, 1, 2, … 인 기하분포 p(j) = 2/3^{j+1} 의 생성함수, p.374 — 이 사이트의 g⁰_{2/3})와 같은 발상이다. 출처 10.2절 연습문제 1 (e)(p.392)의 p_j = (1/3)(2/3)^j 는 이 사이트의 g⁰_{1/3} 이어서, 질문의 g_{1/3} 과 성공 확률이 같고 값이 1 작다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(기하·포아송의 f′(1), f″(1) 과 분산 재계산, 음이항 계수의 첨자, z₀ = 2/(1+q) 의 경계, 계승 적률의 출처 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 분포를 따른다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값과 분산은 [[expectation|기댓값]]과 [[variance|분산]]의 것이다. 이항분포 $b_{n,p}$와 베르누이 분포는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 기하분포 $g_p$와 0부터 센 기하분포 $g^0_p$는 [[geometric-distribution|기하분포]]의 것이며, 포아송분포 $\psi_\lambda$는 [[poisson-distribution|포아송분포]]의 것이다. $\mathbb{Z}_{\ge 0}$, $X$의 멱급수, 확률 생성함수 $h_X$는 [[probability-generating-function|확률 생성함수]]의 것이다. 멱급수와 실수 $z$에서의 수렴과 합은 [[power-series]]의 것이고, 집합 $A$, 수렴 반지름 $\rho$, 모든 실수에서 수렴하는 멱급수, 집합 $I$와 멱급수가 $I$ 위에 나타내는 함수는 [[radius-of-convergence]]의 것이다. $f'$, $f''$는 [[higher-derivative]]의 것이다. 0부터 번호가 붙은 수열의 유한 합 $\sum_{k=0}^{n}$은 [[series-indexed-from-zero]]의 것이고, 거듭제곱은 [[power-of-a-real-number]]의 것이며, 지수함수 $\exp$는 [[exponential-function]]의 것이다. 구간의 기호는 [[interval]]의 것이다.

아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이며, $X$는 $(\Omega, m)$ 위의 확률변수이고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이다. $X$의 멱급수가 절댓값이 $1$보다 큰 어떤 실수에서 수렴할 때 $f$는 $X$의 멱급수가 $I$ 위에 나타내는 함수이다([[moments-from-generating-function|생성함수로 구하는 기댓값과 분산]]의 (1)).

1. (이항분포) $n$이 자연수이고 $0 \le p \le 1$이며 $q = 1 - p$라 하자.
   - (i) 모든 실수 $z$에서
     $$
     \sum_{k=0}^{n} b_{n,p}(k)\, z^k = (q + pz)^n
     $$
     이다.
   - (ii) $X$가 이항분포 $b_{n,p}$를 따르면 $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이고, 모든 실수 $z$에서 그 합은 $(q + pz)^n$이다. 따라서 $I = \mathbb{R}$이고 $f(z) = (q + pz)^n$이며, $z \in [-1, 1]$에서 $h_X(z) = (q + pz)^n$이다. 특히 $X$가 성공 확률이 $p$인 베르누이 분포를 따르면 $h_X(z) = q + pz$이다. 또 $f'(1) = np$, $f''(1) = n(n - 1)p^2$이다.
2. (기하분포) $0 < p \le 1$이고 $q = 1 - p$이며 $J = \{z \in \mathbb{R} : |qz| < 1\}$이라 하자.
   - (i) $0$ 이상인 정수 $k$에서 계수가 $q^k p$이고 중심이 $0$인 멱급수를 생각한다. $q > 0$이면 $A$는 위로 유계이고 $\rho = 1/q$이며, $q = 0$이면 이 멱급수는 모든 실수에서 수렴하는 멱급수이다. 두 경우 모두 이 멱급수의 $I$는 $J$와 같고, $J$의 모든 $z$에서
     $$
     \sum_{k=0}^{\infty} q^k p\, z^k = \frac{p}{1 - qz}
     $$
     이다.
   - (ii) $c_0 = 0$이고 자연수 $k$에서 $c_k = q^{k-1} p$인 계수를 갖고 중심이 $0$인 멱급수는 (i)의 멱급수와 집합 $A$가 같고, 그 $I$는 $J$와 같으며, $J$의 모든 $z$에서 그 합은 $\dfrac{pz}{1 - qz}$이다.
   - (iii) $[-1, 1] \subseteq J$이고, $z_0 = 2/(1 + q)$는 $1 < z_0$이고 $z_0 \in J$이다.
   - (iv) $X$가 기하분포 $g_p$를 따르면 $X$의 멱급수는 (ii)의 멱급수이고, 절댓값이 $1$보다 큰 실수 $z_0$에서 수렴한다. $I = J$이고 $J$의 모든 $z$에서 $f(z) = \dfrac{pz}{1 - qz}$이며, $z \in [-1, 1]$에서 $h_X(z) = \dfrac{pz}{1 - qz}$이다. 또 $f'(1) = 1/p$, $f''(1) = 2q/p^2$이다.
   - (v) $X$가 $(\mathbb{Z}_{\ge 0}, g^0_p)$를 따르면 $X$의 멱급수는 (i)의 멱급수이고, 절댓값이 $1$보다 큰 실수 $z_0$에서 수렴한다. $I = J$이고 $J$의 모든 $z$에서 $f(z) = \dfrac{p}{1 - qz}$이며, $z \in [-1, 1]$에서 $h_X(z) = \dfrac{p}{1 - qz}$이다. 또 $f'(1) = q/p$, $f''(1) = 2q^2/p^2$이다.
3. (포아송분포) $\lambda$가 $0 \le \lambda$인 실수라 하자.
   - (i) $0$ 이상인 정수 $k$에서 계수가 $\psi_\lambda(k)$이고 중심이 $0$인 멱급수는 모든 실수에서 수렴하는 멱급수이고, 모든 실수 $z$에서
     $$
     \begin{aligned}
     &\sum_{k=0}^{\infty} \psi_\lambda(k)\, z^k \\
     &= \exp\bigl(\lambda(z - 1)\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $X$가 포아송분포 $\psi_\lambda$를 따르면 $X$의 멱급수는 (i)의 멱급수이고, $I = \mathbb{R}$이며 $f(z) = \exp(\lambda(z - 1))$이고, $z \in [-1, 1]$에서 $h_X(z) = \exp(\lambda(z - 1))$이다. 또 $f'(1) = \lambda$, $f''(1) = \lambda^2$이다.
4. (기댓값과 분산) (1)의 (ii), (2)의 (iv), (v), (3)의 (ii)의 $X$에 [[moments-from-generating-function|생성함수로 구하는 기댓값과 분산]]의 (4)와 (5)를 쓰면 $X$의 기댓값과 분산이 있고, $\mathbb{E}(X)$와 $\operatorname{Var}(X)$는 차례로 $np$와 $npq$, $1/p$와 $q/p^2$, $q/p$와 $q/p^2$, $\lambda$와 $\lambda$이다. 이 값들은 [[expectations-of-standard-distributions|여러 분포의 기댓값]]의 (1)의 (i), (2), (3)과 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i), (2), (3)의 값과 같다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and following a distribution is as in the entry on random variables and their distributions. Expectation and variance are as in the entries on expectation and on variance. The binomial distribution $b_{n,p}$ and the Bernoulli distribution are as in the entry on Bernoulli and binomial distributions, the geometric distribution $g_p$ and the geometric distribution counted from zero $g^0_p$ are as in the entry on the geometric distribution, and the Poisson distribution $\psi_\lambda$ is as in the entry on the Poisson distribution. $\mathbb{Z}_{\ge 0}$, the power series of $X$ and the probability generating function $h_X$ are as in the entry on probability generating functions. Power series and convergence and sums at a real number $z$ are as in the entry on power series, and the set $A$, the radius of convergence $\rho$, power series converging at every real number, the set $I$ and the function represented by a power series on $I$ are as in the entry on the radius of convergence. $f'$ and $f''$ are as in the entry on higher derivatives. The finite sum $\sum_{k=0}^{n}$ of a sequence indexed from zero is as in the entry on sequences and series indexed from zero, powers are as in the entry on powers of a real number, and the exponential function $\exp$ is as in the entry on the exponential function. Interval notation is as in the entry on intervals.

Below, $(\Omega, m)$ is a discrete probability space with probability $P$, and $X$ is a random variable on $(\Omega, m)$ with $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$. When the power series of $X$ converges at some real number of absolute value greater than $1$, $f$ is the function represented by the power series of $X$ on $I$ (item (1) of the entry on the mean and variance from the generating function).

1. (Binomial distribution) Let $n$ be a natural number, $0 \le p \le 1$ and $q = 1 - p$.
   - (i) For every real number $z$,
     $$
     \sum_{k=0}^{n} b_{n,p}(k)\, z^k = (q + pz)^n.
     $$
   - (ii) If $X$ follows the binomial distribution $b_{n,p}$, then the power series of $X$ converges at every real number, and its sum at every real number $z$ is $(q + pz)^n$. Hence $I = \mathbb{R}$, $f(z) = (q + pz)^n$, and $h_X(z) = (q + pz)^n$ for $z \in [-1, 1]$. In particular, if $X$ follows the Bernoulli distribution with success probability $p$, then $h_X(z) = q + pz$. Moreover $f'(1) = np$ and $f''(1) = n(n - 1)p^2$.
2. (Geometric distribution) Let $0 < p \le 1$, $q = 1 - p$ and $J = \{z \in \mathbb{R} : |qz| < 1\}$.
   - (i) Consider the power series with centre $0$ whose coefficient at an integer $k \ge 0$ is $q^k p$. If $q > 0$, then $A$ is bounded above and $\rho = 1/q$; if $q = 0$, then this power series converges at every real number. In both cases the set $I$ of this power series equals $J$, and for every $z \in J$
     $$
     \sum_{k=0}^{\infty} q^k p\, z^k = \frac{p}{1 - qz}.
     $$
   - (ii) The power series with centre $0$ and coefficients $c_0 = 0$, $c_k = q^{k-1} p$ for natural numbers $k$ has the same set $A$ as the power series in (i), its set $I$ equals $J$, and its sum at every $z \in J$ is $\dfrac{pz}{1 - qz}$.
   - (iii) $[-1, 1] \subseteq J$, and $z_0 = 2/(1 + q)$ satisfies $1 < z_0$ and $z_0 \in J$.
   - (iv) If $X$ follows the geometric distribution $g_p$, then the power series of $X$ is the power series in (ii), and it converges at the real number $z_0$ of absolute value greater than $1$. We have $I = J$, $f(z) = \dfrac{pz}{1 - qz}$ for every $z \in J$, and $h_X(z) = \dfrac{pz}{1 - qz}$ for $z \in [-1, 1]$. Moreover $f'(1) = 1/p$ and $f''(1) = 2q/p^2$.
   - (v) If $X$ follows $(\mathbb{Z}_{\ge 0}, g^0_p)$, then the power series of $X$ is the power series in (i), and it converges at the real number $z_0$ of absolute value greater than $1$. We have $I = J$, $f(z) = \dfrac{p}{1 - qz}$ for every $z \in J$, and $h_X(z) = \dfrac{p}{1 - qz}$ for $z \in [-1, 1]$. Moreover $f'(1) = q/p$ and $f''(1) = 2q^2/p^2$.
3. (Poisson distribution) Let $\lambda$ be a real number with $0 \le \lambda$.
   - (i) The power series with centre $0$ whose coefficient at an integer $k \ge 0$ is $\psi_\lambda(k)$ converges at every real number, and for every real number $z$
     $$
     \begin{aligned}
     &\sum_{k=0}^{\infty} \psi_\lambda(k)\, z^k \\
     &= \exp\bigl(\lambda(z - 1)\bigr).
     \end{aligned}
     $$
   - (ii) If $X$ follows the Poisson distribution $\psi_\lambda$, then the power series of $X$ is the power series in (i), $I = \mathbb{R}$, $f(z) = \exp(\lambda(z - 1))$, and $h_X(z) = \exp(\lambda(z - 1))$ for $z \in [-1, 1]$. Moreover $f'(1) = \lambda$ and $f''(1) = \lambda^2$.
4. (Mean and variance) Applying items (4) and (5) of the entry on the mean and variance from the generating function to the $X$ of (1)(ii), (2)(iv), (v) and (3)(ii), $X$ has an expectation and a variance, and $\mathbb{E}(X)$ and $\operatorname{Var}(X)$ are, respectively, $np$ and $npq$, $1/p$ and $q/p^2$, $q/p$ and $q/p^2$, $\lambda$ and $\lambda$. These agree with the values in items (1)(i), (2), (3) of the entry on expectations of standard distributions and items (1)(i), (2), (3) of the entry on variances of standard distributions.
:::

## 직관

분포마다 확률 생성함수는 이미 아는 급수의 꼴로 정리됩니다. 이항분포는 이항정리로 $(q + pz)^n$이 되고, 기하분포는 등비급수로 $pz/(1 - qz)$, 포아송분포는 지수함수의 멱급수로 $\exp(\lambda(z - 1))$이 됩니다. 이렇게 닫힌 꼴을 얻으면 미분은 다항식이나 분수식의 미분이 되어, 기댓값과 분산을 정의의 무한 합 대신 미분 두 번으로 구할 수 있습니다.

[[moments-from-generating-function|생성함수로 구하는 기댓값과 분산]]을 쓰려면 멱급수가 $1$보다 큰 점에서 수렴해야 합니다. 이항분포와 포아송분포의 멱급수는 모든 실수에서 수렴하므로 문제가 없습니다. 기하분포의 멱급수는 $|qz| < 1$에서만 수렴하지만, $q < 1$이므로 수렴 반지름 $1/q$가 $1$보다 커서 역시 조건이 성립합니다. $q = 0$, 곧 $p = 1$이면 $X$는 확률 $1$로 $1$이고 생성함수는 $z$입니다.

닫힌 꼴 $pz/(1 - qz)$는 $z = 1/q$가 아닌 모든 실수에서 정해지지만, 멱급수가 그 값을 합으로 갖는 것은 $|qz| < 1$인 곳뿐입니다(아래 반례).

## 증명

:::idea
이항분포는 실수의 환에서의 이항정리, 기하분포는 등비급수와 "$(x - a)$를 곱한 멱급수", 포아송분포는 지수함수의 멱급수와 덧셈 법칙으로 합을 구한다. 도함수는 연쇄법칙과 몫의 법칙으로 계산하고 $z = 1$을 넣는다.
:::

:::proof
**(1)의 증명.** (i) 실수의 집합은 단위원을 갖는 가환환이다([[ring-examples|환의 예]]의 (2)). [[binomial-theorem|이항정리]]의 (1)을 $a = pz$, $b = q$에 쓰면 환 $\mathbb{R}$에서 $(pz + q)^n = \sum_{k=0}^{n} C(n, k) \cdot \bigl((pz)^k q^{n-k}\bigr)$이다. [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)의 (i)과 (ii)에 의해 이 합은 [[series-indexed-from-zero]]의 유한 합이고, 거듭제곱은 실수의 거듭제곱이며, 정수배는 실수의 곱이다. [[power-of-a-real-number]]의 (2)의 (iii)에 의해 $(pz)^k = p^k z^k$이므로 $k$번째 항은 $C(n, k)\,p^k q^{n-k} z^k = b_{n,p}(k)\, z^k$이다. [[real-number-arithmetic]]에 의해 $pz + q = q + pz$이다.

(ii) $X$는 $(\{0, \dots, n\}, b_{n,p})$를 따르므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)에 의해 $0 \le k \le n$에서 $P(X = k) = b_{n,p}(k)$이고 $k > n$에서 $P(X = k) = 0$이다. [[probability-generating-function|확률 생성함수]]의 (4)에 의해 $X$의 멱급수는 모든 실수에서 수렴하는 멱급수이고, 모든 실수 $z$에서 그 합은 $\sum_{k=0}^{n} b_{n,p}(k)\, z^k = (q + pz)^n$이다((i)). 따라서 $I = \mathbb{R}$이고 $f(z) = (q + pz)^n$이며, 확률 생성함수의 (2)에 의해 $[-1, 1]$에서 $h_X = f$이다. $n = 1$이면 $f(z) = q + pz$이다.

$g(z) = q + pz$로 정한 함수 $g : \mathbb{R} \to \mathbb{R}$는 [[derivative-of-power|거듭제곱의 도함수]]의 (1)과 [[derivative-rules|미분법칙]]의 (6)에 의해 미분가능한 함수이고 $g'$은 값이 $p$인 상수함수이다. $f = p_n \circ g$이므로($p_n(x) = x^n$) [[chain-rule|연쇄법칙]]의 (2)와 거듭제곱의 도함수의 (1)에 의해 $f'(z) = n\,(q + pz)^{n-1}\,p$이다. $n = 1$이면 $f'$은 값이 $p$인 상수함수이므로 $f''$은 값이 $0$인 상수함수이다. $n \ge 2$이면 $f' = np\,(p_{n-1} \circ g)$이므로 같은 이유로 $f''(z) = np\,(n - 1)(q + pz)^{n-2}\,p$이다. $z = 1$에서 $q + p = 1$이고 거듭제곱의 (2)의 (iv)에 의해 $1^j = 1$이므로 $f'(1) = np$이고, $f''(1) = n(n - 1)p^2$이다($n = 1$이면 두 쪽이 모두 $0$이다).

**(2)의 증명.** (i) $a_k = q^k p$로 두자. $z \in J$이면 거듭제곱의 (2)의 (iii)에 의해 $a_k z^k = p\,(qz)^k$이고, $|qz| < 1$이므로 [[series-indexed-from-zero]]의 (13)의 (ii)에 의해 멱급수는 $z$에서 수렴하고 그 합은 $p/(1 - qz)$이다.

$q > 0$이고 $|z| \ge 1/q$라 하자. $|qz| = q|z| \ge 1$이므로 거듭제곱의 (4), (6)의 (ii), (2)의 (iv)에 의해 모든 $k$에서 $|a_k z^k| = p\,|qz|^k \ge p > 0$이다. 멱급수가 $z$에서 수렴하면 [[power-series]]의 (5)에 의해 $(a_k z^k)_{k \ge 1}$은 $0$으로 수렴하여 어떤 $k$에서 $|a_k z^k| < p$여야 하므로 모순이다. 따라서 멱급수는 $|z| > 1/q$인 모든 $z$에서 발산하고, $|z| < 1/q$이면 $|qz| < 1$이어서 수렴한다. [[radius-of-convergence]]의 (6)의 (i)을 $\rho' = 1/q$에 쓰면 $A$는 위로 유계이고 $\rho = 1/q$이다. 같은 항목의 (7)의 (i)에 의해 $I = \{z : |z| < 1/q\}$이고, $q > 0$이므로 이것은 $J$이다.

$q = 0$이면 $p = 1$이고, 거듭제곱의 (2)의 (iv)와 $0^0 = 1$에 의해 $a_0 = 1$, $k \ge 1$에서 $a_k = 0$이다. [[power-series-examples|멱급수의 예]]의 (7)에 의해 멱급수는 모든 실수에서 수렴하는 멱급수이고 $I = \mathbb{R}$이다. 모든 실수 $z$에서 $|0 \cdot z| = 0 < 1$이므로 $J = \mathbb{R} = I$이다.

(ii) $c_0 = 0$이고 자연수 $k$에서 $c_k = a_{k-1}$이므로, 이 멱급수는 (i)의 멱급수에 $(x - 0)$을 곱한 멱급수([[algebra-of-power-series|멱급수의 합과 곱]])이다. 그 항목의 (4)에 의해 두 멱급수의 집합 $A$는 같으므로 (i)에서와 같은 경우가 되고 $I = J$이다. 또 그 (4)에 의해 $z \in J$에서 이 멱급수는 수렴하고 그 합은 $z \cdot p/(1 - qz) = pz/(1 - qz)$이다.

(iii) $p > 0$이므로 $0 \le q < 1$이다. $z \in [-1, 1]$이면 $|qz| = q|z| \le q < 1$이므로 $z \in J$이다. $1 + q < 2$이므로 $z_0 = 2/(1 + q) > 1$이고, $2q < 1 + q$이므로 $0 \le qz_0 = 2q/(1 + q) < 1$이어서 $z_0 \in J$이다.

(iv) $X$는 $(\mathbb{N}, g_p)$를 따르므로 확률변수와 그 분포의 (3)의 (ii)에 의해 자연수 $k$에서 $P(X = k) = g_p(k) = q^{k-1} p$이고, $0 \notin \mathbb{N}$이므로 $P(X = 0) = 0$이다. 따라서 $X$의 멱급수는 (ii)의 멱급수이다. (iii)에 의해 그것은 $z_0 \in J = I$에서 수렴하고 $|z_0| > 1$이다. $f$는 그 멱급수가 $I = J$ 위에 나타내는 함수이므로 (ii)에 의해 $f(z) = pz/(1 - qz)$이고, (iii)과 확률 생성함수의 (2)에 의해 $[-1, 1]$에서 $h_X = f$이다.

$v(z) = 1 - qz$로 정한 함수 $v : J \to \mathbb{R}$는 $z \in J$에서 $qz \le |qz| < 1$이므로 값이 $0$이 아니고, 미분가능한 함수이며 $v' = -q$이다. $J$는 구간이다([[radius-of-convergence]]의 (7)의 (i)). 미분법칙의 (6)의 몫의 법칙에 의해
$$
\begin{aligned}
f'(z) &= \frac{p\,(1 - qz) - pz\,(-q)}{(1 - qz)^2} \\
&= \frac{p}{(1 - qz)^2}
\end{aligned}
$$
이다. $w = v^2 = vv$는 값이 $0$이 아니고, 미분법칙의 (6)의 곱의 법칙에 의해 $w' = 2vv' = -2q\,v$이므로, 역수의 법칙에 의해 $(1/w)' = 2q\,v/v^4 = 2q/v^3$이다. 따라서
$$
f''(z) = \frac{2pq}{(1 - qz)^3}
$$
이다. $z = 1$에서 $1 - q = p$이므로 $f'(1) = p/p^2 = 1/p$이고 $f''(1) = 2pq/p^3 = 2q/p^2$이다.

(v) $X$는 $(\mathbb{Z}_{\ge 0}, g^0_p)$를 따르므로 $0$ 이상인 정수 $k$에서 $P(X = k) = q^k p$이고, $X$의 멱급수는 (i)의 멱급수이다. (iv)에서와 같이 그것은 $z_0$에서 수렴하고 $I = J$에서 $f(z) = p/(1 - qz)$이며 $[-1, 1]$에서 $h_X = f$이다. 역수의 법칙에 의해 $f'(z) = pq/(1 - qz)^2$이고, (iv)의 $1/w$의 도함수에 의해 $f''(z) = 2pq^2/(1 - qz)^3$이다. 따라서 $f'(1) = pq/p^2 = q/p$, $f''(1) = 2pq^2/p^3 = 2q^2/p^2$이다.

**(3)의 증명.** (i) [[exponential-power-series|지수함수의 멱급수]]의 (1)의 멱급수(계수 $(k!)^{-1}$)를 [[algebra-of-power-series|멱급수의 합과 곱]]의 (1)에 따라 $\exp(-\lambda)$배 한 멱급수는 모든 실수에서 수렴하고, 실수 $x$에서 그 합은 $\exp(-\lambda)\exp(x)$이다. $x = \lambda z$에서 그 항은 거듭제곱의 (2)의 (iii)에 의해
$$
\exp(-\lambda)\,(k!)^{-1}(\lambda z)^k = \psi_\lambda(k)\, z^k
$$
이므로, 계수가 $\psi_\lambda(k)$인 멱급수의 $z$에서의 항과 같다. 따라서 이 멱급수는 모든 실수 $z$에서 수렴하고, [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 그 합은 $\exp(-\lambda)\exp(\lambda z) = \exp(\lambda z - \lambda) = \exp(\lambda(z - 1))$이다. [[radius-of-convergence]]의 (4)에 의해 이 멱급수는 모든 실수에서 수렴하는 멱급수이다.

(ii) 확률변수와 그 분포의 (3)의 (ii)에 의해 $0$ 이상인 정수 $k$에서 $P(X = k) = \psi_\lambda(k)$이므로 $X$의 멱급수는 (i)의 멱급수이다. 따라서 $I = \mathbb{R}$이고 $f(z) = \exp(\lambda(z - 1))$이며, 확률 생성함수의 (2)에 의해 $[-1, 1]$에서 $h_X = f$이다. $g(z) = \lambda z - \lambda$는 미분가능한 함수이고 $g' = \lambda$이다. [[exponential-function]]의 (3)과 연쇄법칙의 (2)에 의해 $f' = \lambda f$이고, 미분법칙의 (6)에 의해 $f'' = \lambda f' = \lambda^2 f$이다. $\exp(0) = 1$(지수함수의 (1))이므로 $f'(1) = \lambda$, $f''(1) = \lambda^2$이다.

**(4)의 증명.** 네 경우 모두 $X$의 멱급수가 절댓값이 $1$보다 큰 실수에서 수렴하므로((1)의 (ii)는 모든 실수에서, (2)의 (iv)와 (v)는 $z_0$에서, (3)의 (ii)는 모든 실수에서), 생성함수로 구하는 기댓값과 분산의 (4)와 (5)에 의해 $X$의 기댓값과 분산이 있고 $\mathbb{E}(X) = f'(1)$, $\operatorname{Var}(X) = f''(1) + f'(1) - f'(1)^2$이다.

- 이항분포: $\mathbb{E}(X) = np$이고 $\operatorname{Var}(X) = n(n - 1)p^2 + np - n^2p^2 = np - np^2 = npq$이다.
- 기하분포 $g_p$: $\mathbb{E}(X) = 1/p$이고 $\operatorname{Var}(X) = (2q + p - 1)/p^2 = q/p^2$이다($p - 1 = -q$).
- $g^0_p$: $\mathbb{E}(X) = q/p$이고 $\operatorname{Var}(X) = (2q^2 + pq - q^2)/p^2 = q(q + p)/p^2 = q/p^2$이다.
- 포아송분포: $\mathbb{E}(X) = \lambda$이고 $\operatorname{Var}(X) = \lambda^2 + \lambda - \lambda^2 = \lambda$이다.

이 값들은 차례로 여러 분포의 기댓값의 (1)의 (i), (2), (3)과 여러 분포의 분산의 (1)의 (i), (2), (3)의 값이다.
:::

## 예시와 반례

:::example[시행 횟수 3, 성공 확률 1/2 인 이항분포]
$X$가 이항분포 $b_{3,1/2}$를 따르고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이라 합시다. (1)에 의해 모든 실수 $z$에서
$$
\begin{aligned}
f(z) &= \Bigl(\frac12 + \frac{z}{2}\Bigr)^3 \\
&= \frac{1 + 3z + 3z^2 + z^3}{8}
\end{aligned}
$$
이고, 계수 $\tfrac18, \tfrac38, \tfrac38, \tfrac18$은 $b_{3,1/2}(0), \dots, b_{3,1/2}(3)$, 곧 $C(3, k)/8$입니다. $f'(z) = \tfrac32 (\tfrac12 + \tfrac{z}{2})^2$이므로 $f'(1) = 3/2$이고, $f''(z) = \tfrac32 (\tfrac12 + \tfrac{z}{2})$이므로 $f''(1) = 3/2$입니다. 이것은 (1)의 $np = 3/2$, $n(n - 1)p^2 = 6/4 = 3/2$와 같습니다. 따라서 $\mathbb{E}(X) = 3/2$이고 $\operatorname{Var}(X) = \tfrac32 + \tfrac32 - \tfrac94 = \tfrac34 = npq$입니다.
:::

:::counterexample[성공 확률 1/2 인 기하분포의 멱급수와 z = 3]
$p = q = 1/2$이면 $J = \{z : |z| < 2\}$이고, (2)의 (i)과 (ii)에 의해 계수가 $g_{1/2}(k)$인 (ii)의 멱급수는 수렴 반지름이 $2$입니다. 닫힌 꼴 $pz/(1 - qz) = z/(2 - z)$는 $z = 3$에서 $3/(2 - 3) = -3$으로 정해지지만, 멱급수의 $z = 3$에서의 항은 자연수 $k$에서 $(1/2)^{k-1}(1/2)\,3^k = (3/2)^k \ge 1$이어서 $0$으로 수렴하지 않으므로 멱급수는 $3$에서 발산합니다([[power-series]]의 (5)). 계수가 모두 $0$ 이상인데 닫힌 꼴의 값이 음수라는 것도 두 값이 같을 수 없음을 보여 줍니다. 닫힌 꼴은 $|qz| < 1$인 곳에서만 멱급수의 합입니다.
:::

## 확인 질문

:::check[$X$가 포아송분포 $\psi_\lambda$를 따르고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$일 때 $h_X(-1)$은?]
$\exp(-2\lambda)$입니다. (3)의 (ii)에 의해 $h_X(-1) = \exp(\lambda(-1 - 1)) = \exp(-2\lambda)$입니다. $\lambda = 0$이면 $X$는 확률 $1$로 $0$이고 $h_X(-1) = 1$입니다.
:::

:::check[$X$가 기하분포 $g_{1/3}$을 따르고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$일 때 $X$의 멱급수가 나타내는 함수 $f$의 $f'(1)$과 $f''(1)$은?]
$f'(1) = 3$, $f''(1) = 12$입니다. $p = 1/3$, $q = 2/3$이므로 (2)의 (iv)에 의해 $f'(1) = 1/p = 3$, $f''(1) = 2q/p^2 = (4/3) \cdot 9 = 12$입니다. 따라서 $\mathbb{E}(X) = 3$이고 $\operatorname{Var}(X) = 12 + 3 - 9 = 6 = q/p^2$입니다. 닫힌 꼴은 $f(z) = z/(3 - 2z)$이고 수렴 반지름은 $3/2$입니다.
:::
