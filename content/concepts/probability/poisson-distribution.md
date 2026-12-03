---
title: 포아송분포와 이항분포의 극한
title_en: The Poisson Distribution as a Limit of Binomial Distributions
aliases: [포아송분포, 포아송 근사, 소수의 법칙, Poisson distribution, Poisson approximation, Poisson limit theorem]
kind: theorem
field: probability
msc: ["60E05"]
level: undergrad
summary: λ ≥ 0 일 때 0 이상인 정수 위의 함수 ψ_λ(k) = exp(−λ) λ^k / k! 가 확률 질량 함수라는 것을 지수함수의 멱급수로 보이고, 이 분포를 포아송분포라 한다. k 를 고정하면 성공 확률이 λ/n 인 이항분포의 k 에서의 값이 n → ∞ 일 때 ψ_λ(k) 로 수렴한다는 것을 증명하고, 이웃한 두 값의 비를 구한다.
requires: [set, function, sequence, limit-of-sequence, limit-is-unique, basic-limits, limit-of-sum-and-product, tail-of-a-sequence, archimedean-property, mathematical-induction, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, factorial, factorial-from-zero, series-indexed-from-zero, exponential-function, exponential-power-series, limit-of-compound-interest, extended-nonnegative-reals, sum-of-nonnegative-terms-over-a-set, operations-on-countable-sets, binomial-coefficient, number-of-injections, combinations-and-permutations, discrete-probability-space, random-variable-and-its-distribution, binomial-distribution]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 5.1절 Important Distributions, 소절 Poisson Distribution (p.187–189)의 식 (5.2) (p.189); Example 5.3 과 Table 5.1 (p.189–190); 5.1절 연습문제 12, 13 (p.199), 23 (p.200)
    checked: original
    note: "출처 5.1절 소절 Poisson Distribution(p.187–189)은 시간 구간을 n 개의 작은 구간으로 나누어 베르누이 시행으로 보고 p = λt/n 으로 둔 뒤, P(X = 0) = (1 − λ/n)^n 이 'For large n, this is approximately e^{−λ}' 이고 b(n, p, k)/b(n, p, k − 1) = (λ − (k − 1)p)/(kq) 가 큰 n 에서 대략 λ/k 라는 것에서 식 (5.2) P(X = k) ≈ λ^k e^{−λ}/k! 를 얻는다. 이 항목의 (2)는 이 '≈' 를 수열의 극한으로 진술하고 증명한다(출처는 이것을 정리로 진술하지 않고 계산의 흐름으로 보인다). 출처는 같은 곳에서 '(5.2)가 정말 분포인지, 곧 값이 음이 아니고 합이 1 인지 확인해야 한다'고 적고 그것을 연습문제 12(p.199)로 넘긴다. 이 항목의 (1)이 그것을 지수함수의 멱급수로 증명한다. 이 항목은 λ = 0 도 허용한다(ψ_0 은 0 에 질량 1). 이웃한 값의 비 (3)은 출처의 이항분포의 비가 n → ∞ 에서 다가가는 λ/k 와 같은 꼴이다. 출처 Example 5.3(p.189)은 n = 100, p = 1/1000 인 이항분포의 값과 λ = .1 인 포아송분포의 값을 Table 5.1(p.190)로 비교하고, 그 표는 n = 100, p = .01(λ = 1)과 n = 1000, p = .01(λ = 10)도 함께 싣는다. 예시 '모수가 2 인 포아송분포와 성공 확률이 2/n 인 이항분포'는 같은 비교를 λ = 2 에서 극한으로 한 것이다. 확인 질문 '$\\lambda > 0$이면 $\\psi_\\lambda(k + 1) > \\psi_\\lambda(k)$인 것은 언제인가?'는 출처 5.1절 연습문제 23(p.200)이 가장 그럴듯한 값을 이웃한 확률의 비로 찾으라고 하는 것과 같은 발상이다. 확인 질문 '확률변수 $X$가 포아송분포 $\\psi_\\lambda$를 따르면 $P(X = 0)$은?'은 출처 5.1절 연습문제 13(p.199)이 λ = .3 인 포아송분포에서 P(X = 0) 을 구하라고 하는 것, 출처 p.189 가 P(X = 0) 이 큰 n 에서 대략 e^{−λ} 라고 적는 것과 같은 계산이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(합성곱의 결합 법칙 증명 통독, 포아송 극한의 λ ≤ n 경계). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간은 [[discrete-probability-space|이산 확률공간]]의 것이고, 분포를 따른다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이며, 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이다. 지수함수 $\exp$는 [[exponential-function]]의 것이고, $0$ 이상인 정수 $k$의 계승 $k!$($0! = 1$)은 [[factorial-from-zero|0부터의 계승]]의 것이며, 실수의 거듭제곱 $a^k$($a^0 = 1$)는 [[power-of-a-real-number]]의 것이다. 수열, 수렴, $\lim_{n \to \infty}$는 [[sequence]], [[limit-of-sequence]], [[limit-is-unique]]의 것이다. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$이고, 자연수 $n$과 실수 $x$에 대하여 $x/n$은 $x n^{-1}$이다.

**포아송분포.** $\lambda$를 $0 \le \lambda$인 실수라 하자. $k \in \mathbb{Z}_{\ge 0}$에서의 값이
$$
\psi_\lambda(k) = \frac{\exp(-\lambda)\,\lambda^k}{k!}
$$
인 함수 $\psi_\lambda : \mathbb{Z}_{\ge 0} \to \mathbb{R}$를 생각한다. 오른쪽은 실수 $\exp(-\lambda)\,\lambda^k\,(k!)^{-1}$이다. 아래 (1)에 의해 $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$는 이산 확률공간이고, 이것을 모수가 $\lambda$인 **포아송분포**(Poisson distribution)라 한다. 이산 확률공간 위의 함수 $X : \Omega \to S$($\mathbb{Z}_{\ge 0} \subseteq S$)가 $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$를 따를 때 "$X$는 포아송분포 $\psi_\lambda$를 따른다"고 한다.

다음이 성립한다. 아래에서 $\lambda$는 $0 \le \lambda$인 실수이다.

1. (확률 질량 함수) $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$는 이산 확률공간이다. $\lambda > 0$이면 $\psi_\lambda$의 값은 모두 양수이다. $\lambda = 0$이면 $\psi_0(0) = 1$이고 $k \ge 1$에서 $\psi_0(k) = 0$이다.
2. (이항분포의 극한) $k$를 $0$ 이상인 정수라 하자. 자연수 $n$이 $k \le n$이고 $\lambda \le n$이면 $0 \le \lambda/n \le 1$이고 $k \in \{0, \dots, n\}$이므로 $b_{n,\lambda/n}(k)$가 정해진다. 수열 $(a_n)$이 $k \le n$이고 $\lambda \le n$인 모든 자연수 $n$에서 $a_n = b_{n,\lambda/n}(k)$를 만족하면, $(a_n)$은 $\psi_\lambda(k)$로 수렴한다. $n < k$이거나 $n < \lambda$인 $n$에서 $a_n$은 아무 실수여도 된다.
3. (이웃한 값의 비) $0$ 이상인 모든 정수 $k$에서
   $$
   \psi_\lambda(k + 1) = \psi_\lambda(k) \cdot \frac{\lambda}{k + 1}
   $$
   이다.
:::

:::english
Discrete probability spaces are as in the entry on discrete probability spaces, having a given distribution is as in the entry on random variables and their distributions, and the binomial distribution $b_{n,p}$ is as in the entry on Bernoulli and binomial distributions. The exponential function $\exp$ is as in the entry on the exponential function, the factorial $k!$ of an integer $k \ge 0$ ($0! = 1$) is as in the entry on factorials from zero, and the power $a^k$ of a real number ($a^0 = 1$) is as in the entry on powers of real numbers. Sequences, convergence, and $\lim_{n \to \infty}$ are as in the entries on sequences, limits of sequences, and uniqueness of limits. $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$, and for a natural number $n$ and a real number $x$, $x/n$ means $x n^{-1}$.

**Poisson distribution.** Let $\lambda$ be a real number with $0 \le \lambda$. Consider the function $\psi_\lambda : \mathbb{Z}_{\ge 0} \to \mathbb{R}$ whose value at $k \in \mathbb{Z}_{\ge 0}$ is
$$
\psi_\lambda(k) = \frac{\exp(-\lambda)\,\lambda^k}{k!},
$$
the real number $\exp(-\lambda)\,\lambda^k\,(k!)^{-1}$. By (1) below, $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$ is a discrete probability space; it is called the **Poisson distribution** with parameter $\lambda$. When a function $X : \Omega \to S$ ($\mathbb{Z}_{\ge 0} \subseteq S$) on a discrete probability space has distribution $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$, we say "$X$ has the Poisson distribution $\psi_\lambda$".

The following hold. Below, $\lambda$ is a real number with $0 \le \lambda$.

1. (Probability mass function) $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$ is a discrete probability space. If $\lambda > 0$, all values of $\psi_\lambda$ are positive. If $\lambda = 0$, then $\psi_0(0) = 1$ and $\psi_0(k) = 0$ for $k \ge 1$.
2. (Limit of binomial distributions) Let $k$ be an integer $\ge 0$. If a natural number $n$ satisfies $k \le n$ and $\lambda \le n$, then $0 \le \lambda/n \le 1$ and $k \in \{0, \dots, n\}$, so $b_{n,\lambda/n}(k)$ is defined. If a sequence $(a_n)$ satisfies $a_n = b_{n,\lambda/n}(k)$ for all natural numbers $n$ with $k \le n$ and $\lambda \le n$, then $(a_n)$ converges to $\psi_\lambda(k)$. For $n$ with $n < k$ or $n < \lambda$, $a_n$ may be any real number.
3. (Ratio of neighboring values) For every integer $k \ge 0$,
   $$
   \psi_\lambda(k + 1) = \psi_\lambda(k) \cdot \frac{\lambda}{k + 1}.
   $$
:::

## 직관

어떤 일이 시간 구간 하나에서 평균 $\lambda$번쯤 일어난다고 합시다. 구간을 $n$개의 짧은 조각으로 나누고 조각마다 그 일이 일어날 확률을 $\lambda/n$으로 두면, 일어난 횟수는 이항분포 $b_{n,\lambda/n}$를 따릅니다. 조각을 잘게 나눌수록($n$이 클수록) 이 분포의 값은 $n$에 기대지 않는 값 $\psi_\lambda(k)$에 다가가고((2)), 그 극한이 다시 확률 질량 함수입니다((1)). 그래서 시행 횟수가 많고 성공 확률이 작은 이항분포의 값을 포아송분포의 값으로 어림합니다.

(2)의 증명에서 이항분포의 값은 세 인수로 나뉩니다. $C(n, k)\,k!/n^k$는 $1$로, $(1 - \lambda/n)^n$은 $\exp(-\lambda)$로, $1/(1 - \lambda/n)^k$는 $1$로 갑니다. 가운데 것이 [[limit-of-compound-interest|복리의 극한]]입니다.

## 증명

:::idea
(1)은 $\exp(\lambda)$의 멱급수의 합에 상수 $\exp(-\lambda)$를 곱한 것이다. (2)는 $k!\,C(n, k) = P(n, k)$와 $(1 - \lambda/n)^{n-k} = (1 - \lambda/n)^n / (1 - \lambda/n)^k$로 이항분포의 값을 극한을 아는 인수들의 곱으로 쓴다. 나누려면 $1 - \lambda/n \ne 0$이어야 하므로 $n > \lambda$인 꼬리에서 계산한다.
:::

:::proof
[[power-of-a-real-number]]의 번호를 "거듭제곱의 (2)"처럼, [[limit-of-sum-and-product|극한의 사칙연산]]의 번호를 "사칙연산의 (3)"처럼, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (4)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이다.

**1의 증명.** $k \in \mathbb{Z}_{\ge 0}$이라 하자. [[exponential-function]]의 (1)에 의해 $\exp(-\lambda) > 0$이고, 거듭제곱의 (6)의 (i)에 의해 $\lambda^k \ge 0$이며, [[factorial-from-zero|0부터의 계승]]의 (3)에 의해 $k! > 0$이므로 $(k!)^{-1} > 0$이다. 따라서 $\psi_\lambda(k) \ge 0$이고, $\lambda > 0$이면 $\lambda^k > 0$이어서 $\psi_\lambda(k) > 0$이다.

$\mathbb{Z}_{\ge 0}$의 원소 $k$에서의 값이 $\lambda^k/k!$인 함수 $f$를 생각하자. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $0$부터 번호가 붙은 수열 $(\lambda^k/k!)_{k \ge 0}$의 급수는 수렴하고 그 합은 $\exp(\lambda)$이다. 합의 (10)의 (iii)에 의해 $\sum_{x \in \mathbb{Z}_{\ge 0}} f(x) = \exp(\lambda)$이고, 합의 (4)의 상수배에 의해
$$
\begin{aligned}
\sum_{x \in \mathbb{Z}_{\ge 0}} \psi_\lambda(x) &= \exp(-\lambda) \sum_{x \in \mathbb{Z}_{\ge 0}} f(x) \\
&= \exp(-\lambda)\exp(\lambda)
\end{aligned}
$$
이다(두 실수의 $[0, \infty]$에서의 곱은 [[extended-nonnegative-reals]]에 의해 실수의 곱이다). [[exponential-function]]의 (5)에 의해 이 값은 $1$이다. $\mathbb{Z}_{\ge 0}$은 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (6)에 의해 가산이므로 $(\mathbb{Z}_{\ge 0}, \psi_\lambda)$는 이산 확률공간이다.

$\lambda = 0$이면 [[exponential-function]]의 (1)에 의해 $\exp(0) = 1$이고, $0^0 = 1$, $0! = 1$이므로 $\psi_0(0) = 1$이다. $k \ge 1$이면 거듭제곱의 (2)의 (iv)에 의해 $0^k = 0$이므로 $\psi_0(k) = 0$이다.

**2의 증명.** 앞 문장: $k \le n$이므로 $k \in \{0, \dots, n\}$이고, $0 \le \lambda \le n$이고 $n > 0$이므로 $0 \le \lambda/n \le 1$이다.

[[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $k + \lambda < M$인 자연수 $M$이 있다. $k \ge 0$, $\lambda \ge 0$이므로 $k < M$이고 $\lambda < M$이다. 자연수 $n$마다 $s_n = n + M$으로 두면 $s_n$은 자연수이고 $k < s_n$, $\lambda < s_n$이므로, $(a_n)$의 $M$-꼬리([[tail-of-a-sequence]])의 $n$번째 항은 $a_{s_n} = b_{s_n, \lambda/s_n}(k)$이다. 아래에서 $s = s_n$으로 줄여 쓰고, $u_n = 1 - \lambda/s_n$으로 둔다. $\lambda < s$이므로 $0 < u_n \le 1$이다.

(가) $n$번째 항이 $s_n^{-1}$인 수열은 $n$번째 항이 $n^{-1}$인 수열의 $M$-꼬리이므로 [[basic-limits]]의 (2)와 [[tail-of-a-sequence]]의 (1)에 의해 $0$으로 수렴한다. 사칙연산의 (5)에 의해 $n$번째 항이 $u_n = 1 + (-\lambda)\,s_n^{-1}$인 수열은 $1$로 수렴하고, 사칙연산의 (6)에 의해 $n$번째 항이 $u_n^k$인 수열은 $1^k = 1$로 수렴한다.

(나) [[limit-of-compound-interest|복리의 극한]]의 (2)를 $x = -\lambda$에 쓰면 $n$번째 항이 $(1 + (-\lambda)/n)^n = (1 - \lambda/n)^n$인 수열은 $\exp(-\lambda)$로 수렴하고, 그 $M$-꼬리인 $n$번째 항이 $u_n^{s_n}$인 수열도 [[tail-of-a-sequence]]의 (1)에 의해 $\exp(-\lambda)$로 수렴한다.

(다) [[number-of-injections|단사의 개수와 순열의 수]]의 순열의 수 $P(s, j)$(정수이고 실수로 본다)에 대하여, $0$ 이상인 모든 정수 $j$에서 $n$번째 항이 $v_{j,n} = P(s_n, j)\,(s_n^{-1})^j$인 수열이 $1$로 수렴한다는 것을 $j$에 대한 귀납법([[mathematical-induction]]의 시작점이 $0$인 꼴)으로 보인다. $j = 0$이면 그 항목의 (1)에 의해 $P(s, 0) = 1$이고 $(s^{-1})^0 = 1$이므로 상수 수열 $1$이다([[basic-limits]]의 (1)). $j$에서 참이라 하자. 그 항목의 (1)과 거듭제곱의 (1)에 의해
$$
\begin{aligned}
v_{j+1,n} &= P(s, j)(s - j) \cdot (s^{-1})^j s^{-1} \\
&= v_{j,n} \cdot \bigl(1 + (-j)\,s^{-1}\bigr)
\end{aligned}
$$
이다. (가)와 같이 $n$번째 항이 $1 + (-j)\,s_n^{-1}$인 수열은 $1$로 수렴하므로, 귀납 가정과 사칙연산의 (3)에 의해 $(v_{j+1,n})$은 $1 \cdot 1 = 1$로 수렴한다.

(라) 이제 $n$번째 항 $a_{s_n} = b_{s, \lambda/s}(k) = C(s, k)\,(\lambda/s)^k\,u_n^{s-k}$를 고쳐 쓴다. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (2)에 의해 $k \ge 1$이면 $k! \cdot C(s, k) = P(s, k)$이고 $k = 0$이면 $C(s, 0) = P(s, 0) = 1 = 0!$이다($k \ge 1$이면 두 계승은 0부터의 계승의 정의에 의해 같은 수이다). 거듭제곱의 (2)의 (iii)에 의해 $(\lambda/s)^k = \lambda^k (s^{-1})^k$이다. 거듭제곱의 (2)의 (i)에 의해 $u_n^{s} = u_n^{s-k}\,u_n^k$이고, $u_n > 0$이므로 거듭제곱의 (6)의 (i)에 의해 $u_n^k > 0$이어서 $u_n^{s-k} = u_n^{s}\,(u_n^k)^{-1}$이다. 따라서
$$
\begin{aligned}
k! \cdot a_{s_n} &= v_{k,n} \cdot \lambda^k \\
&\qquad \cdot u_n^{s_n} \cdot (u_n^k)^{-1}
\end{aligned}
$$
이다. (가)와 사칙연산의 (4)(모든 항 $u_n^k$가 $0$이 아니고 극한 $1$도 $0$이 아니다)에 의해 $n$번째 항이 $(u_n^k)^{-1}$인 수열은 $1$로 수렴한다. (나), (다)와 사칙연산의 (3), (5)에 의해 오른쪽의 수열은 $1 \cdot \lambda^k \cdot \exp(-\lambda) \cdot 1$로 수렴하고, 사칙연산의 (5)로 $(k!)^{-1}$을 곱하면 $(a_n)$의 $M$-꼬리는 $\exp(-\lambda)\,\lambda^k\,(k!)^{-1} = \psi_\lambda(k)$로 수렴한다. [[tail-of-a-sequence]]의 (1)에 의해 $(a_n)$도 $\psi_\lambda(k)$로 수렴한다.

**3의 증명.** 거듭제곱의 (1)에 의해 $\lambda^{k+1} = \lambda^k \lambda$이고, 0부터의 계승의 (4)에 의해 $\bigl((k + 1)!\bigr)^{-1} = (k!)^{-1}(k + 1)^{-1}$이다. 곱하면
$$
\begin{aligned}
&\psi_\lambda(k + 1) \\
&\quad = \exp(-\lambda)\,\lambda^k (k!)^{-1} \cdot \lambda\,(k + 1)^{-1} \\
&\quad = \psi_\lambda(k) \cdot \frac{\lambda}{k + 1}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[모수가 2 인 포아송분포와 성공 확률이 2/n 인 이항분포]
$\lambda = 2$이면 (3)에 의해
$$
\begin{aligned}
&\psi_2(0) = \exp(-2), \\
&\psi_2(1) = 2\exp(-2), \\
&\psi_2(2) = 2\exp(-2), \\
&\psi_2(3) = \tfrac{4}{3}\exp(-2)
\end{aligned}
$$
입니다. 한편 $n \ge 2$이면 $b_{n,2/n}(0) = (1 - 2/n)^n$이고, $n = 4$에서 $(1/2)^4 = 1/16$, $n = 10$에서 $(4/5)^{10} = 1048576/9765625$입니다. (2)에 의해 이 값들의 수열($n < 2$인 항은 아무 실수)은 $\psi_2(0) = \exp(-2)$로 수렴합니다. 같은 방법으로 $b_{n,2/n}(1) = n \cdot (2/n) \cdot (1 - 2/n)^{n-1} = 2(1 - 2/n)^{n-1}$은 $\psi_2(1) = 2\exp(-2)$로 수렴합니다.
:::

## 확인 질문

:::check[$\lambda > 0$이면 $\psi_\lambda(k + 1) > \psi_\lambda(k)$인 것은 언제인가?]
정확히 $k + 1 < \lambda$일 때입니다. (3)에 의해 $\psi_\lambda(k + 1) - \psi_\lambda(k) = \psi_\lambda(k)\bigl(\lambda/(k + 1) - 1\bigr)$이고 (1)에 의해 $\psi_\lambda(k) > 0$이므로, 차가 양수인 것은 정확히 $\lambda/(k + 1) > 1$, 곧 $\lambda > k + 1$일 때입니다. 같은 식으로 $\lambda = k + 1$이면 두 값이 같습니다. 예를 들어 $\lambda = 3$이면 $\psi_3(0) < \psi_3(1) < \psi_3(2) = \psi_3(3)$입니다.
:::

:::check[확률변수 $X$가 포아송분포 $\psi_\lambda$를 따르면 $P(X = 0)$은?]
$\exp(-\lambda)$입니다. 분포를 따른다는 것의 정의에 의해 $P(X = 0) = \psi_\lambda(0) = \exp(-\lambda)\,\lambda^0/0! = \exp(-\lambda)$입니다. 특히 $\lambda = 0$이면 $P(X = 0) = 1$입니다.
:::
