---
title: 베르누이 분포와 이항분포
title_en: Bernoulli and Binomial Distributions
aliases: [베르누이 분포, 이항분포, Bernoulli distribution, binomial distribution]
kind: theorem
field: probability
msc: ["60E05"]
level: undergrad
summary: 시행 횟수가 n 이고 성공 확률이 p 인 이항분포 b_{n,p}(j) = C(n, j) p^j q^{n−j} 와 n = 1 인 베르누이 분포를 정의한다. n 번의 베르누이 시행의 성공 횟수가 이항분포를 따르고 그래서 이항분포가 이산 확률공간이라는 것, 지시확률변수가 베르누이 분포를 따른다는 것, 서로 독립이고 같은 베르누이 분포를 따르는 n 개의 확률변수의 합이 이항분포를 따른다는 것을 증명한다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, operations-on-countable-sets, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-sum-of-reals, sum-over-a-finite-set, sum-of-nonnegative-terms-over-a-set, binomial-coefficient, number-of-subsets-of-given-size, discrete-probability-space, properties-of-probability, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 3.2절 Combinations, 소절 Bernoulli Trials 의 Definition 3.5 (p.96), Theorem 3.6 과 그 증명 (p.98), Example 3.8, Example 3.9 (p.98), 소절 Binomial Distributions 의 Definition 3.6 (p.99); 3.2절 연습문제 7 (p.114); 4.1절 Discrete Conditional Probability, Example 4.15 (p.145); 5.1절 Important Distributions, 소절 Binomial Distribution (p.184); 1.2절 Discrete Probability Distributions, 연습문제 17 (p.37)
    checked: original
    note: "출처 Theorem 3.6(p.98)은 n 번의 베르누이 시행에서 성공이 정확히 j 번일 확률이 b(n, p, j) = C(n, j) p^j q^{n−j} 라는 것을, 성공이 j 번인 경로마다 확률이 p^j q^{n−j} 이고 그런 경로는 n 번 가운데 성공할 j 번을 고르는 방법의 수만큼 있다는 것으로 증명한다. 이 항목의 (2)의 (ii)는 같은 셈을 곱 확률공간 위에서 한 것이다. 출처 Definition 3.6(p.99)은 n 을 양의 정수, p 를 'a real number between 0 and 1' 로 두고 성공 횟수를 세는 확률변수의 분포 b(n, p, k) 를 이항분포라 한다. 이 항목은 p = 0, 1 도 허용하고(0⁰ = 1), 기호를 b(n, p, j) 대신 b_{n,p}(j) 로 쓰며, 분포가 이산 확률공간이라는 것을 (2)의 (iii)에서 성공 횟수의 분포라는 것으로 보인다(출처의 이항정리를 쓰지 않는다). 출처 4.1절 Example 4.15(p.145)는 베르누이 시행의 j 번째 결과가 성공이면 1, 실패이면 0 인 X_j 들이 독립 시행 과정을 이루고 S_n = X_1 + ⋯ + X_n 이 이항분포를 갖는다고 적는다. 이 항목의 (2)의 (i)과 (4)가 이것을 증명한다. 출처 5.1절 소절 Binomial Distribution(p.184)은 이항 확률변수를 '값 1 을 확률 p 로 갖는 n 개의 독립인 0 − 1 확률변수의 합'으로 흉내 낼 수 있다고 적는데, 이 항목의 (4)가 그 근거이다. 예시 '성공 확률이 1/3 인 다섯 번의 시행'은 출처 Example 3.8(p.98, 동전 여섯 번에서 앞면 세 번)과 Example 3.9(p.98, 주사위 네 번에서 6 한 번)처럼 b 의 값을 계산하는 것과 같은 발상이고, 두 값이 같은 j 를 찾는 것은 출처 3.2절 연습문제 7(p.114)이 b 의 값이 가장 큰 j 를 묻는 것과 닿아 있다. 확인 질문 '성공 확률이 $p$인 $n$번의 베르누이 시행에서 성공이 한 번 이상일 확률은?'은 출처 1.2절 연습문제 17 의 (a)(p.37)가 성공 확률이 1/n 인 실험을 m 번 할 때 성공이 한 번도 없을 확률 (1 − 1/n)^m 을 보이라고 하는 것과 같은 발상(여사건의 확률)이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(합성곱의 결합 법칙 증명 통독, 포아송 극한의 λ ≤ n 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{X \in B\}$, 분포를 따른다, 합성 $\varphi(X)$, 지시확률변수는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 결합 함수 $\vec{X}$와 $\operatorname{Seq}(W, \dots, W)$는 [[joint-distribution|결합분포와 주변분포]]의 것이고, 서로 독립인 함수는 [[independent-random-variables|독립인 확률변수]]의 것이다. 곱 확률공간, 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간과 성공 횟수 $k(\omega)$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다. 이항계수 $C(n, j)$는 [[binomial-coefficient|이항계수]]의 것이고 실수로 본다. 정수 구간 $\{r, \dots, s\}$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이고, 실수의 거듭제곱 $a^j$($a^0 = 1$)는 [[power-of-a-real-number]]의 것이며, 실수의 유한 합 $\sum_{i=1}^{n}$은 [[finite-sum-of-reals]]의 것이다.

**이항분포와 베르누이 분포.** $n$을 자연수, $p$를 $0 \le p \le 1$인 실수라 하고 $q = 1 - p$로 두자. $j \in \{0, \dots, n\}$에서의 값이
$$
b_{n,p}(j) = C(n, j)\,p^j\,q^{n-j}
$$
인 함수 $b_{n,p} : \{0, \dots, n\} \to \mathbb{R}$를 생각한다. 아래 (2)의 (iii)에 의해 $(\{0, \dots, n\}, b_{n,p})$는 이산 확률공간이고, 이것을 시행 횟수가 $n$이고 성공 확률이 $p$인 **이항분포**(binomial distribution)라 한다. $n = 1$인 이항분포 $(\{0, 1\}, b_{1,p})$를 성공 확률이 $p$인 **베르누이 분포**(Bernoulli distribution)라 한다. 집합 $S$가 $\{0, \dots, n\}$을 포함하고 $X : \Omega \to S$가 이산 확률공간 $(\Omega, m)$ 위의 함수일 때, "$X$가 이항분포 $b_{n,p}$를 따른다"는 것은 $X$가 $(\{0, \dots, n\}, b_{n,p})$를 따른다는 것이고, 베르누이 분포를 따른다는 것도 같은 뜻이다.

다음이 성립한다. 아래에서 $n$, $p$, $q$는 위와 같고, (3)과 (4)에서 $(\Omega, m)$은 이산 확률공간이며 $P$는 그 확률이다.

1. (값) $j \in \{0, \dots, n\}$이면 $b_{n,p}(j) \ge 0$이다. $b_{n,p}(0) = q^n$, $b_{n,p}(n) = p^n$이고, $b_{1,p}(1) = p$, $b_{1,p}(0) = q$이다. $p = 0$이면 $b_{n,0}(0) = 1$이고 $1 \le j \le n$에서 $b_{n,0}(j) = 0$이다. $p = 1$이면 $b_{n,1}(n) = 1$이고 $0 \le j \le n - 1$에서 $b_{n,1}(j) = 0$이다.
2. (베르누이 시행의 성공 횟수) $(\Omega', m')$이 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간이고 $P'$이 그 확률이라 하자.
   - (i) 모든 $\omega \in \Omega'$에서 $k(\omega) = \sum_{i=1}^{n} \omega(i)$이다.
   - (ii) $\omega$에서의 값이 $k(\omega)$인 함수 $k : \Omega' \to \mathbb{R}$는 $k(\Omega') \subseteq \{0, \dots, n\}$인 확률변수이다. 모든 $j \in \{0, \dots, n\}$에서 사건 $\{k = j\}$는 원소를 $C(n, j)$개 갖는 유한집합이고 $P'(k = j) = b_{n,p}(j)$이다.
   - (iii) $\{0, \dots, n\}$ 위의 유한 합 $\sum_{j \in \{0, \dots, n\}} b_{n,p}(j)$는 $1$이고, $(\{0, \dots, n\}, b_{n,p})$는 이산 확률공간이다. 성공 횟수 $k$는 이항분포 $b_{n,p}$를 따른다.
3. (지시확률변수) $E$가 사건이면 지시확률변수 $\chi_E$는 성공 확률이 $P(E)$인 베르누이 분포를 따른다. $Z$가 $Z(\Omega) \subseteq \{0, 1\}$인 확률변수이면 $Z$는 성공 확률이 $P(Z = 1)$인 베르누이 분포를 따른다. 함수 $X$가 성공 확률이 $p$인 베르누이 분포를 따르는 것은 정확히 $P(X = 1) = p$이고 $P(X = 0) = q$일 때이다.
4. (서로 독립인 베르누이 확률변수의 합) $X_1, \dots, X_n$이 $(\Omega, m)$ 위의 서로 독립인 확률변수이고 모두 성공 확률이 $p$인 베르누이 분포를 따르면, $\omega$에서의 값이 $\sum_{i=1}^{n} X_i(\omega)$인 확률변수 $X_1 + \cdots + X_n$은 이항분포 $b_{n,p}$를 따른다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and the events $\{X \in B\}$ determined by a function, having a given distribution, the composite $\varphi(X)$, and indicator random variables are as in the entry on random variables and their distributions. The joint function $\vec{X}$ and $\operatorname{Seq}(W, \dots, W)$ are as in the entry on joint and marginal distributions, and mutually independent functions are as in the entry on independent random variables. Product probability spaces, the probability space of $n$ Bernoulli trials with success probability $p$, and the number of successes $k(\omega)$ are as in the entry on product probability spaces and Bernoulli trials. The binomial coefficient $C(n, j)$ is as in the entry on binomial coefficients and is regarded as a real number. The integer interval $\{r, \dots, s\}$ is as in the entry on the number of subsets of a given size, the power $a^j$ of a real number ($a^0 = 1$) is as in the entry on powers of real numbers, and the finite sum $\sum_{i=1}^{n}$ of reals is as in the entry on finite sums of reals.

**Binomial and Bernoulli distributions.** Let $n$ be a natural number and $p$ a real number with $0 \le p \le 1$, and put $q = 1 - p$. Consider the function $b_{n,p} : \{0, \dots, n\} \to \mathbb{R}$ whose value at $j \in \{0, \dots, n\}$ is
$$
b_{n,p}(j) = C(n, j)\,p^j\,q^{n-j}.
$$
By (2)(iii) below, $(\{0, \dots, n\}, b_{n,p})$ is a discrete probability space; it is called the **binomial distribution** with $n$ trials and success probability $p$. The binomial distribution $(\{0, 1\}, b_{1,p})$ with $n = 1$ is called the **Bernoulli distribution** with success probability $p$. When a set $S$ contains $\{0, \dots, n\}$ and $X : \Omega \to S$ is a function on a discrete probability space $(\Omega, m)$, "$X$ has the binomial distribution $b_{n,p}$" means that $X$ has distribution $(\{0, \dots, n\}, b_{n,p})$, and likewise for the Bernoulli distribution.

The following hold. Below, $n$, $p$, $q$ are as above, and in (3) and (4) $(\Omega, m)$ is a discrete probability space and $P$ its probability.

1. (Values) If $j \in \{0, \dots, n\}$, then $b_{n,p}(j) \ge 0$. $b_{n,p}(0) = q^n$, $b_{n,p}(n) = p^n$, $b_{1,p}(1) = p$, and $b_{1,p}(0) = q$. If $p = 0$, then $b_{n,0}(0) = 1$ and $b_{n,0}(j) = 0$ for $1 \le j \le n$. If $p = 1$, then $b_{n,1}(n) = 1$ and $b_{n,1}(j) = 0$ for $0 \le j \le n - 1$.
2. (Number of successes in Bernoulli trials) Let $(\Omega', m')$ be the probability space of $n$ Bernoulli trials with success probability $p$, and $P'$ its probability.
   - (i) For all $\omega \in \Omega'$, $k(\omega) = \sum_{i=1}^{n} \omega(i)$.
   - (ii) The function $k : \Omega' \to \mathbb{R}$ whose value at $\omega$ is $k(\omega)$ is a random variable with $k(\Omega') \subseteq \{0, \dots, n\}$. For every $j \in \{0, \dots, n\}$, the event $\{k = j\}$ is a finite set with $C(n, j)$ elements and $P'(k = j) = b_{n,p}(j)$.
   - (iii) The finite sum $\sum_{j \in \{0, \dots, n\}} b_{n,p}(j)$ over $\{0, \dots, n\}$ equals $1$, and $(\{0, \dots, n\}, b_{n,p})$ is a discrete probability space. The number of successes $k$ has the binomial distribution $b_{n,p}$.
3. (Indicator random variables) If $E$ is an event, the indicator random variable $\chi_E$ has the Bernoulli distribution with success probability $P(E)$. If $Z$ is a random variable with $Z(\Omega) \subseteq \{0, 1\}$, then $Z$ has the Bernoulli distribution with success probability $P(Z = 1)$. A function $X$ has the Bernoulli distribution with success probability $p$ exactly when $P(X = 1) = p$ and $P(X = 0) = q$.
4. (Sum of mutually independent Bernoulli random variables) If $X_1, \dots, X_n$ are mutually independent random variables on $(\Omega, m)$, each having the Bernoulli distribution with success probability $p$, then the random variable $X_1 + \cdots + X_n$ whose value at $\omega$ is $\sum_{i=1}^{n} X_i(\omega)$ has the binomial distribution $b_{n,p}$.
:::

## 직관

동전을 $n$번 던질 때 "앞면이 몇 번 나왔는가"는 결과마다 $0$부터 $n$까지의 정수 하나를 정합니다. 앞면이 $j$번인 결과 하나의 확률은 $p^j q^{n-j}$이고, 그런 결과는 $n$번 가운데 앞면이 나온 $j$번을 고르는 방법의 수 $C(n, j)$만큼 있으므로, 둘을 곱한 것이 이항분포입니다. 이 분포가 확률 질량 함수라는 것(값의 합이 $1$)은 따로 계산하지 않아도, 그것이 어떤 확률변수의 분포라는 데서 나옵니다.

같은 분포를 다른 공간에서도 얻습니다. 서로 독립이고 성공 확률이 같은 베르누이 확률변수 $n$개를 더하면, 그 확률변수들이 어떤 공간 위에 있든 합은 이항분포를 따릅니다. 서로 독립이라는 가정이 빠지면 이것은 성립하지 않습니다(아래 반례).

## 증명

:::idea
(2)의 (ii)는 성공 횟수가 $j$인 결과가 $C(n, j)$개이고 각각의 질량이 $p^j q^{n-j}$라는 셈이다. (4)는 독립인 확률변수들의 결합 함수가 베르누이 시행의 곱 확률공간을 따른다는 것으로 (2)에 옮긴다.
:::

:::proof
[[random-variable-and-its-distribution|확률변수와 그 분포]]의 번호를 "분포의 (3)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "유한 합의 (4)"처럼, [[product-probability-space|곱 확률공간과 베르누이 시행]]의 번호를 "곱 확률공간의 (5)"처럼, [[power-of-a-real-number]]의 번호를 "거듭제곱의 (2)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이다.

**1의 증명.** $0 \le j \le n$이면 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, j)$는 자연수이므로 $0$보다 크다. $0 \le p$이고 $0 \le q$이므로 거듭제곱의 (6)의 (i)에 의해 $p^j \ge 0$, $q^{n-j} \ge 0$이고, 세 수의 곱은 $0$ 이상이다. 이항계수의 (2)에 의해 $C(n, 0) = C(n, n) = 1$이고 $p^0 = q^0 = 1$이므로 $b_{n,p}(0) = q^n$, $b_{n,p}(n) = p^n$이다. $n = 1$이면 거듭제곱의 (1)에 의해 $b_{1,p}(1) = p^1 = p$, $b_{1,p}(0) = q^1 = q$이다. $p = 0$이면 $q = 1$이므로 거듭제곱의 (2)의 (iv)에 의해 $b_{n,0}(0) = 1^n = 1$이고, $1 \le j \le n$이면 $p^j = 0^j = 0$이어서 $b_{n,0}(j) = 0$이다. $p = 1$이면 $q = 0$이므로 $b_{n,1}(n) = 1^n = 1$이고, $0 \le j \le n - 1$이면 $n - j \ge 1$이어서 $q^{n-j} = 0$이고 $b_{n,1}(j) = 0$이다.

**2의 증명.** (i) $\omega \in \Omega'$라 하자. $\Omega' = \operatorname{Seq}(\{0, 1\}, \dots, \{0, 1\})$이므로 $\omega$는 $\{1, \dots, n\}$에서 $\{0, 1\}$로의 함수이고, 실숫값 함수로도 본다. $A = \{1, \dots, n\}$, $E = \{i \in A : \omega(i) = 1\}$로 두자. 유한 합의 (2)의 (i)과 (5)의 (ii)에 의해
$$
\begin{aligned}
\sum_{i=1}^{n} \omega(i) &= \sum_{x \in A} \omega(x) \\
&= \sum_{x \in E} \omega(x) + \sum_{x \in A - E} \omega(x)
\end{aligned}
$$
이다. $x \in E$이면 $\omega(x) = 1$이고, $x \in A - E$이면 $\omega(x) \in \{0, 1\}$이면서 $\omega(x) \ne 1$이므로 $\omega(x) = 0$이다. 유한 합의 (4)의 (iv)에 의해 오른쪽은 $|E| \cdot 1 + |A - E| \cdot 0 = |E|$이고, 이것은 $k(\omega)$의 정의이다.

(ii) 곱 확률공간의 (5)의 (ii)에 의해 모든 $\omega$에서 $k(\omega)$는 $0 \le k(\omega) \le n$인 정수이므로 $k$는 실숫값 함수, 곧 확률변수이고 $k(\Omega') \subseteq \{0, \dots, n\}$이다. $\Omega'$은 $\{1, \dots, n\}$에서 $\{0, 1\}$로의 함수 전체의 집합이고, $j \in \{0, \dots, n\}$이면 $\{k = j\}$는 그 가운데 $|\{i \in \{1, \dots, n\} : \omega(i) = 1\}| = j$인 $\omega$ 전체이므로, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (2)에 의해 원소를 정확히 $C(n, j)$개 갖는 유한집합이다. $\{k = j\}$의 모든 원소 $\omega$에서 곱 확률공간의 (5)의 (ii)에 의해 $m'(\omega) = p^{j} q^{n-j}$이다. 확률의 정의에 의해 $P'(k = j) = \sum_{\omega \in \{k = j\}} m'(\omega)$이고, $\{k = j\}$가 유한집합이므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 정의와 그 (2)의 (i)에 의해 이것은 유한 합이다. 유한 합의 (4)의 (iv)에 의해
$$
\begin{aligned}
P'(k = j) &= \sum_{\omega \in \{k = j\}} m'(\omega) \\
&= C(n, j)\,p^j q^{n-j} = b_{n,p}(j)
\end{aligned}
$$
이다.

(iii) (ii)와 분포의 (1)에 의해 $j \in \{0, \dots, n\} - k(\Omega')$이면 $b_{n,p}(j) = P'(k = j) = 0$이다. 분포의 (2)를 $B = \{0, \dots, n\}$에 쓰면 $\{k \in B\} = \Omega'$이므로
$$
1 = P'(\Omega') = \sum_{j \in k(\Omega')} m_k(j)
$$
이고, $j \in k(\Omega')$에서 $m_k(j) = P'(k = j) = b_{n,p}(j)$이다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (3)의 등호 부분에 의해 $\sum_{j \in \{0, \dots, n\}} b_{n,p}(j) = 1$이고, 그 항목의 정의에 의해 이 합은 유한집합 $\{0, \dots, n\}$ 위의 유한 합이다. (1)에 의해 $b_{n,p}$의 값은 $0$ 이상이고 $\{0, \dots, n\}$은 유한집합이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 가산이다. 따라서 $(\{0, \dots, n\}, b_{n,p})$는 이산 확률공간이고, (ii)에 의해 모든 $j \in \{0, \dots, n\}$에서 $P'(k = j) = b_{n,p}(j)$이므로 $k$는 이것을 따른다.

**3의 증명.** 셋째 문장부터 보이자. 분포를 따른다는 것의 정의에 의해 $X$가 $(\{0, 1\}, b_{1,p})$를 따르는 것은 정확히 $P(X = 1) = b_{1,p}(1)$이고 $P(X = 0) = b_{1,p}(0)$일 때이며, (1)에 의해 이 두 값은 $p$와 $q$이다. $E$가 사건이면 [[discrete-probability-space|이산 확률공간]]의 (1)에 의해 $0 \le P(E) \le 1$이므로 $b_{1,P(E)}$가 정해지고, 분포의 (7)에 의해 $P(\chi_E = 1) = P(E)$, $P(\chi_E = 0) = 1 - P(E)$이므로 셋째 문장에 의해 $\chi_E$는 성공 확률이 $P(E)$인 베르누이 분포를 따른다. $Z(\Omega) \subseteq \{0, 1\}$이면 분포의 (7)에 의해 $Z = \chi_{\{Z = 1\}}$이므로 방금 보인 것을 $E = \{Z = 1\}$에 쓴다.

**4의 증명.** [[independent-random-variables|독립인 확률변수]]의 (6)을 $W = \mathbb{R}$로 두고 쓴다. $1 \le i \le n$마다 $\Omega_i = \{0, 1\} \subseteq \mathbb{R}$, $m_i = b_{1,p}$로 두면 (2)의 (iii)에 의해 $(\Omega_i, m_i)$는 이산 확률공간이고, (1)에 의해 $m_i(1) = p$, $m_i(0) = q$이다. 그 곱 확률공간 $(\operatorname{Seq}(\Omega_1, \dots, \Omega_n), m^{\times})$는 성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간 $(\Omega', m')$이다(함수는 순서쌍의 집합이므로 값이 $\{0, 1\}$에 있는 함수 $\{1, \dots, n\} \to \mathbb{R}$와 함수 $\{1, \dots, n\} \to \{0, 1\}$은 같은 대상이다). 가정에 의해 $X_1, \dots, X_n$은 서로 독립이고 모든 $i$에서 $X_i$는 $(\Omega_i, m_i)$를 따르므로, 독립인 확률변수의 (6)의 (ii)에 의해 결합 함수 $\vec{X}$는 $(\Omega', m')$을 따른다.

$g \in \operatorname{Seq}(\mathbb{R}, \dots, \mathbb{R})$에서의 값이 $\sum_{i=1}^{n} g(i)$인 함수를 $\sigma : \operatorname{Seq}(\mathbb{R}, \dots, \mathbb{R}) \to \mathbb{R}$라 하자. $\vec{X}(\omega)(i) = X_i(\omega)$이므로 모든 $\omega$에서 $\sigma(\vec{X})(\omega) = \sum_{i=1}^{n} X_i(\omega)$이고, $X_1 + \cdots + X_n = \sigma(\vec{X})$이다. $j \in \{0, \dots, n\}$이라 하자. 분포의 (6)에 의해 $\{\sigma(\vec{X}) = j\} = \{\vec{X} \in \sigma^{-1}(\{j\})\}$이고, $\vec{X}$가 $(\Omega', m')$을 따르므로 분포의 (3)의 (ii)에 의해
$$
\begin{aligned}
&P(X_1 + \cdots + X_n = j) \\
&\quad = \sum_{g \in \sigma^{-1}(\{j\}) \cap \Omega'} m'(g)
\end{aligned}
$$
이다. (2)의 (i)에 의해 $g \in \Omega'$이면 $\sigma(g) = k(g)$이므로 $\sigma^{-1}(\{j\}) \cap \Omega' = \{k = j\}$이고, 오른쪽은 $P'(k = j)$이며 (2)의 (ii)에 의해 $b_{n,p}(j)$이다. 따라서 $X_1 + \cdots + X_n$은 $(\{0, \dots, n\}, b_{n,p})$를 따른다.
:::

## 예시와 반례

:::example[성공 확률이 1/3 인 다섯 번의 시행]
$n = 5$, $p = 1/3$이면 $q = 2/3$이고 $b_{5,1/3}(j) = C(5, j) \cdot 2^{5-j}/3^5 = C(5, j) \cdot 2^{5-j}/243$입니다. $C(5, j)$는 $j = 0, \dots, 5$에서 $1, 5, 10, 10, 5, 1$이므로
$$
\begin{aligned}
&b_{5,1/3}(0) = \tfrac{32}{243}, \quad b_{5,1/3}(1) = \tfrac{80}{243}, \\
&b_{5,1/3}(2) = \tfrac{80}{243}, \quad b_{5,1/3}(3) = \tfrac{40}{243}, \\
&b_{5,1/3}(4) = \tfrac{10}{243}, \quad b_{5,1/3}(5) = \tfrac{1}{243}
\end{aligned}
$$
이고, 분자의 합은 $32 + 80 + 80 + 40 + 10 + 1 = 243$으로 (2)의 (iii)과 맞습니다. 성공이 한 번일 확률과 두 번일 확률이 같습니다. 성공이 한 번 이상일 확률은 $1 - 32/243 = 211/243$입니다.
:::

:::counterexample[독립이 아닌 두 베르누이 확률변수의 합]
$\Omega = \{1, 2\}$ 위의 균등 확률공간에서 $E = \{1\}$이라 하고 $X = Y = \chi_E$로 둡시다. (3)에 의해 $X$와 $Y$는 둘 다 성공 확률이 $1/2$인 베르누이 분포를 따릅니다. 그러나 $X + Y$는 결과 $1$에서 $2$, 결과 $2$에서 $0$이므로 $P(X + Y = 1) = 0$이고, $b_{2,1/2}(1) = 2 \cdot (1/2) \cdot (1/2) = 1/2$이므로 $X + Y$는 이항분포 $b_{2,1/2}$를 따르지 않습니다. $P(X = 1, Y = 1) = P(E) = 1/2$이고 $P(X = 1)\,P(Y = 1) = 1/4$이어서 $X$와 $Y$는 독립이 아니고, (4)의 가정이 성립하지 않습니다.
:::

## 확인 질문

:::check[성공 확률이 $p$인 $n$번의 베르누이 시행에서 성공이 한 번 이상일 확률은?]
$1 - q^n$입니다. (2)의 (ii)에 의해 $k$의 값은 $\{0, \dots, n\}$에 있으므로 "성공이 한 번 이상"인 사건은 $\Omega' - \{k = 0\}$이고, [[properties-of-probability|확률의 기본 성질]]의 (2)와 (2)의 (ii), (1)에 의해 그 확률은 $1 - b_{n,p}(0) = 1 - q^n$입니다.
:::

:::check[확률변수 $X$가 이항분포 $b_{n,p}$를 따르면 $n - X$는 어떤 분포를 따르는가?]
이항분포 $b_{n,q}$를 따릅니다. $\varphi(x) = n - x$인 $\varphi : \mathbb{R} \to \mathbb{R}$에 대하여 $n - X = \varphi(X)$이고, $j \in \{0, \dots, n\}$이면 $\varphi^{-1}(\{j\}) = \{n - j\}$이므로 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (6)에 의해 $P(n - X = j) = P(X = n - j) = b_{n,p}(n - j)$입니다. [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(n, n - j) = C(n, j)$이고 $1 - q = p$이므로 이 값은 $C(n, j)\,q^j\,p^{n-j} = b_{n,q}(j)$입니다.
:::
