---
title: 이항·포아송·기하 확률변수의 합
title_en: Sums of Binomial, Poisson and Geometric Random Variables
aliases: [음이항분포, 이항분포의 합, 포아송분포의 합, 기하분포의 합, negative binomial distribution, sum of independent Poisson random variables, sum of independent binomial random variables]
kind: theorem
field: probability
msc: ["60E10"]
level: undergrad
summary: 서로 독립이고 성공 확률이 같은 이항분포를 따르는 확률변수의 합은 시행 횟수를 더한 이항분포를, 서로 독립인 포아송분포의 합은 모수를 더한 포아송분포를 따른다. 성공 확률이 p 인 서로 독립인 기하분포 r 개의 합은 x 에서의 확률이 C(x − 1, r − 1) p^r q^{x−r} 인 음이항분포를 따르고, 이 식은 r 이상인 정수 위의 확률 질량 함수이다.
requires: [set, subset, binomial-coefficient-identities, coefficients-of-powers-of-geometric-series, function, real-valued-function, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, finite-sum-of-reals, finite-product-of-reals, binomial-coefficient, number-of-subsets-of-given-size, operations-on-countable-sets, interval, series-indexed-from-zero, power-series, power-series-examples, algebra-of-power-series, exponential-function, laws-of-exponential-function, sum-of-nonnegative-terms-over-a-set, discrete-probability-space, random-variable-and-its-distribution, joint-distribution, product-probability-space, independent-random-variables, distribution-of-a-sum, binomial-distribution, geometric-distribution, poisson-distribution, probability-generating-function, uniqueness-of-probability-generating-function, generating-function-of-a-sum, generating-functions-of-standard-distributions]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 5.1절 Important Distributions, 소절 Negative Binomial Distribution (p.186–187), Example 5.2 (p.187); 5.1절 연습문제 32 (p.202); 7.1절 Sums of Discrete Random Variables 의 이항분포와 기하분포의 합성곱 문단 (p.289); 10.1절 연습문제 8 (p.375); 10.1절 Generating Functions for Discrete Distributions, Example 10.5 (p.371–372), Example 10.6 (p.372)
    checked: original
    note: "출처 5.1절 소절 Negative Binomial Distribution(p.186–187)은 앞면이 나올 확률이 p 인 동전을 k번째 앞면이 나올 때까지 던진 횟수 X 의 분포를 음이항분포라 하고 u(x, k, p) = P(X = x) = C(x − 1, k − 1) p^k q^{x−k} 로 구하며, 'When k = 1, X is geometrically distributed' 라고 적는다. 이 항목의 η_{r,p} 가 그 u(x, r, p) 이고, (5)가 r = 1 인 경우이다. 출처는 그 식을 x − 1 번 가운데 k − 1 번이 앞면인 열의 개수 C(x − 1, k − 1) 에 열 하나의 확률을 곱해 얻는데, 열 하나의 확률이 PDF 화면(p.187)에도 'p^{k−1} q^{x−k}' 로 찍혀 있고 이어지는 u(x, k, p) 의 식과 맞으려면 p^k q^{x−k} 여야 한다. 출처는 같은 곳에서 X 를 'the sum of k outcomes of a geometrically distributed experiment with parameter p' 로 이해할 수 있다고 적고, 7.1절(p.289)은 'The convolution of k geometric distributions with common parameter p is a negative binomial distribution with parameters p and k' 라고 적는다. 이 항목의 (4)가 그것이고, 이 항목은 동전 던지기의 표본공간을 두지 않고 서로 독립인 기하분포의 합의 확률 생성함수 (pz/(1 − qz))^r 의 계수로 증명한다. (4)의 (iii)(η_{r,p} 의 값의 합이 1 이라는 것)은 곱 확률공간의 좌표 함수로 그런 확률변수를 만들어 얻는다. 출처 10.1절 Example 10.6(p.372)은 값이 0, 1, 2, … 인 기하분포(이 사이트의 0부터 센 기하분포 g⁰_p)를 따르는 독립인 두 확률변수의 합 Z 에 대하여 h_Z(z) = p²/(1 − qz)² = p² Σ_{k≥0} (k + 1) q^k z^k 이라 적고 p_Z 를 'a negative binomial distribution (see Section 5.1)' 이라 부른다. 그 Z 는 5.1절의 정의로는 실패 횟수를 센 것이어서, 이 항목의 말로는 Z + 2 가 η_{2,p} 를 따른다. 이 항목은 이 사이트의 기하분포 g_p(값이 1, 2, 3, …)로 진술한다. (3)의 계수 C(n + r − 1, r − 1) q^n 은 Example 10.6 의 r = 2 인 계수 (k + 1)q^k 의 일반형이다. 출처 7.1절(p.289)은 'The convolution of two binomial distributions, one with parameters m and p and the other with parameters n and p, is a binomial distribution with parameters (m+n) and p' 라고 적고, 출처 Example 10.5(p.371–372)는 같은 n, p 의 독립인 두 이항분포의 합의 생성함수가 (pz + q)^{2n} 이라는 것으로 합이 b_{2n,p} 를 따름을 확인한다. 이 항목의 (1)이 r 개와 서로 다른 n_i 로 넓힌 것이다(두 개의 경우는 이 사이트의 독립인 정수값 확률변수의 합의 분포 항목의 (6)에 합성곱으로 있다). 출처 10.1절 연습문제 8(p.375)은 값이 0, 1 이고 평균이 1/3 인 독립 시행의 합 S_n 의 생성함수를 구하게 한다. 이 항목의 (1)에서 모든 n_i 가 1 인 경우이다. 출처 5.1절 연습문제 32(p.202)는 모수가 m, m̄ 인 독립인 포아송분포의 합이 모수 m + m̄ 인 포아송분포를 따름을 보이라고 한다. 이 항목의 (2)의 r = 2 인 경우이다. 예시 '성공 확률 1/2 인 두 기하분포의 합'은 출처 Example 5.2(p.187)의 u(x, 2, 1/2) 와 같은 분포를 다룬다. 확인 질문 '$X_1$, $X_2$가 독립이고 값이 $0$ 이상인 정수이며 각각 $b_{2,1/3}$, $b_{3,1/3}$을 따를 때 $P(X_1 + X_2 = 5)$는?'은 출처 7.1절(p.289)의 모수가 m, p 와 n, p 인 두 이항분포의 합성곱 문장과 같은 대상(시행 횟수가 다르고 성공 확률이 같은 두 이항분포)을 다룬다. 확인 질문 '$X_1$, $X_2$, $X_3$이 서로 독립이고 값이 $0$ 이상인 정수이며 각각 $\\psi_1$, $\\psi_2$, $\\psi_3$을 따를 때 $P(X_1 + X_2 + X_3 = 0)$은?'은 출처 5.1절 연습문제 32(p.202)와 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(기하·포아송의 f′(1), f″(1) 과 분산 재계산, 음이항 계수의 첨자, z₀ = 2/(1+q) 의 경계, 계승 적률의 출처 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 확률 $P$는 [[discrete-probability-space|이산 확률공간]]의 것이고, 분포를 따른다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. 이항분포 $b_{n,p}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것이고, 기하분포 $g_p$는 [[geometric-distribution|기하분포]]의 것이며, 포아송분포 $\psi_\lambda$는 [[poisson-distribution|포아송분포]]의 것이다. $\mathbb{Z}_{\ge 0}$과 확률 생성함수 $h_X$는 [[probability-generating-function|확률 생성함수]]의 것이고, 멱급수와 실수 $z$에서의 수렴·절대수렴과 합은 [[power-series]]의 것이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이고 실수로 본다. 0부터 번호가 붙은 수열의 유한 합 $\sum_{i=0}^{n}$과 급수의 합은 [[series-indexed-from-zero]]의 것이고, 유한 합 $\sum_{i=1}^{r}$은 [[finite-sum-of-reals|실수의 유한 합]]의 것이며, 거듭제곱($0^0 = 1$)은 [[power-of-a-real-number]]의 것이고, 지수함수 $\exp$는 [[exponential-function]]의 것이다. 정수 구간 $\{0, \dots, N\}$은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다.

**음이항분포.** $r$이 자연수이고 $0 < p \le 1$이며 $q = 1 - p$라 하자. $\mathbb{Z}_{\ge r} = \{x \in \mathbb{Z} : r \le x\}$로 두고, $x \in \mathbb{Z}_{\ge r}$에서의 값이
$$
\eta_{r,p}(x) = C(x - 1, r - 1)\, p^r\, q^{x - r}
$$
인 함수 $\eta_{r,p} : \mathbb{Z}_{\ge r} \to \mathbb{R}$를 생각한다. 아래 (4)의 (iii)에 의해 $(\mathbb{Z}_{\ge r}, \eta_{r,p})$는 이산 확률공간이고, 이것을 성공 횟수가 $r$이고 성공 확률이 $p$인 **음이항분포**(negative binomial distribution)라 한다. 이산 확률공간 위의 함수 $X : \Omega \to S$($\mathbb{Z}_{\ge r} \subseteq S$)가 $(\mathbb{Z}_{\ge r}, \eta_{r,p})$를 따를 때 "$X$는 음이항분포 $\eta_{r,p}$를 따른다"고 한다.

아래 (1), (2), (4)에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이며, $r$은 자연수이고 $X_1, \dots, X_r$은 $(\Omega, m)$ 위의 서로 독립인 확률변수이며 모든 $i$에서 $X_i(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이다. $1 \le k \le r$마다 $\omega$에서의 값이 $\sum_{i=1}^{k} X_i(\omega)$인 확률변수를 $S_k$라 한다([[generating-function-of-a-sum|독립인 확률변수의 합의 생성함수]]의 (2)의 것). $S_r$을 $X_1 + \cdots + X_r$로도 쓴다.

1. (이항분포의 합) $0 \le p \le 1$이고, $n_1, \dots, n_r$이 자연수이며 모든 $i$에서 $X_i$가 이항분포 $b_{n_i,p}$를 따른다고 하자. $N = \sum_{i=1}^{r} n_i$로 두면 $S_r$은 이항분포 $b_{N,p}$를 따른다.
2. (포아송분포의 합) $\lambda_1, \dots, \lambda_r$이 $0$ 이상인 실수이고 모든 $i$에서 $X_i$가 포아송분포 $\psi_{\lambda_i}$를 따른다고 하자. $\Lambda = \sum_{i=1}^{r} \lambda_i$로 두면 $\Lambda \ge 0$이고 $S_r$은 포아송분포 $\psi_\Lambda$를 따른다.
3. (음이항 계수의 멱급수) $r$이 자연수이고 $q$가 실수라 하자.
   - (i) $0$ 이상인 모든 정수 $n$에서
     $$
     \begin{aligned}
     &\sum_{i=0}^{n} C(i + r - 1, r - 1) \\
     &= C(n + r, r)
     \end{aligned}
     $$
     이다.
   - (ii) $0$ 이상인 정수 $n$마다 $a_n = C(n + r - 1, r - 1)\, q^n$으로 두자. $|qz| < 1$인 모든 실수 $z$에서, 계수가 $a_n$이고 중심이 $0$인 멱급수는 $z$에서 절대수렴하고
     $$
     \sum_{n=0}^{\infty} a_n z^n = \bigl((1 - qz)^{-1}\bigr)^r
     $$
     이다.
4. (기하분포의 합) $0 < p \le 1$이고 $q = 1 - p$이며 모든 $i$에서 $X_i$가 기하분포 $g_p$를 따른다고 하자.
   - (i) $z \in [-1, 1]$인 모든 $z$에서 $h_{S_r}(z) = \Bigl(\dfrac{pz}{1 - qz}\Bigr)^r$이다.
   - (ii) $x \in \mathbb{Z}_{\ge r}$이면 $P(S_r = x) = \eta_{r,p}(x)$이고, $x$가 $0 \le x < r$인 정수이면 $P(S_r = x) = 0$이다.
   - (iii) $(\mathbb{Z}_{\ge r}, \eta_{r,p})$는 이산 확률공간이고, $S_r$은 음이항분포 $\eta_{r,p}$를 따른다.
5. (음이항분포의 값) $r$, $p$, $q$가 음이항분포의 정의에서와 같다고 하자. $\mathbb{Z}_{\ge 1} = \mathbb{N}$이고 $\eta_{1,p} = g_p$이다. $p = 1$이면 $\eta_{r,1}(r) = 1$이고 $x > r$에서 $\eta_{r,1}(x) = 0$이다. $p < 1$이면 $\eta_{r,p}$의 값은 모두 양수이다.
:::

:::english
Discrete probability spaces and the probability $P$ are as in the entry on discrete probability spaces, and following a distribution is as in the entry on random variables and their distributions. Mutual independence is as in the entry on independent random variables. The binomial distribution $b_{n,p}$ is as in the entry on Bernoulli and binomial distributions, the geometric distribution $g_p$ is as in the entry on the geometric distribution, and the Poisson distribution $\psi_\lambda$ is as in the entry on the Poisson distribution. $\mathbb{Z}_{\ge 0}$ and the probability generating function $h_X$ are as in the entry on probability generating functions, and power series and convergence, absolute convergence and sums at a real number $z$ are as in the entry on power series. The binomial coefficient $C(n, k)$ is as in the entry on binomial coefficients and is regarded as a real number. The finite sum $\sum_{i=0}^{n}$ and the sum of a series of a sequence indexed from zero are as in the entry on sequences and series indexed from zero, the finite sum $\sum_{i=1}^{r}$ is as in the entry on finite sums of real numbers, powers ($0^0 = 1$) are as in the entry on powers of a real number, and the exponential function $\exp$ is as in the entry on the exponential function. The integer interval $\{0, \dots, N\}$ is as in the entry on the number of subsets of a given size.

**Negative binomial distribution.** Let $r$ be a natural number, $0 < p \le 1$ and $q = 1 - p$. Put $\mathbb{Z}_{\ge r} = \{x \in \mathbb{Z} : r \le x\}$ and consider the function $\eta_{r,p} : \mathbb{Z}_{\ge r} \to \mathbb{R}$ whose value at $x \in \mathbb{Z}_{\ge r}$ is
$$
\eta_{r,p}(x) = C(x - 1, r - 1)\, p^r\, q^{x - r}.
$$
By (4)(iii) below, $(\mathbb{Z}_{\ge r}, \eta_{r,p})$ is a discrete probability space; it is called the **negative binomial distribution** with $r$ successes and success probability $p$. When a function $X : \Omega \to S$ ($\mathbb{Z}_{\ge r} \subseteq S$) on a discrete probability space follows $(\mathbb{Z}_{\ge r}, \eta_{r,p})$, we say that "$X$ follows the negative binomial distribution $\eta_{r,p}$".

In (1), (2) and (4) below, $(\Omega, m)$ is a discrete probability space with probability $P$, $r$ is a natural number, and $X_1, \dots, X_r$ are mutually independent random variables on $(\Omega, m)$ with $X_i(\Omega) \subseteq \mathbb{Z}_{\ge 0}$ for every $i$. For $1 \le k \le r$, $S_k$ is the random variable whose value at $\omega$ is $\sum_{i=1}^{k} X_i(\omega)$ (as in item (2) of the entry on the generating function of a sum of independent random variables). We also write $S_r$ as $X_1 + \cdots + X_r$.

1. (Sums of binomial random variables) Let $0 \le p \le 1$, let $n_1, \dots, n_r$ be natural numbers, and suppose $X_i$ follows the binomial distribution $b_{n_i,p}$ for every $i$. With $N = \sum_{i=1}^{r} n_i$, $S_r$ follows the binomial distribution $b_{N,p}$.
2. (Sums of Poisson random variables) Let $\lambda_1, \dots, \lambda_r$ be real numbers $\ge 0$ and suppose $X_i$ follows the Poisson distribution $\psi_{\lambda_i}$ for every $i$. With $\Lambda = \sum_{i=1}^{r} \lambda_i$, we have $\Lambda \ge 0$ and $S_r$ follows the Poisson distribution $\psi_\Lambda$.
3. (The power series of negative binomial coefficients) Let $r$ be a natural number and $q$ a real number.
   - (i) For every integer $n \ge 0$,
     $$
     \begin{aligned}
     &\sum_{i=0}^{n} C(i + r - 1, r - 1) \\
     &= C(n + r, r).
     \end{aligned}
     $$
   - (ii) For each integer $n \ge 0$ put $a_n = C(n + r - 1, r - 1)\, q^n$. For every real number $z$ with $|qz| < 1$, the power series with centre $0$ and coefficients $a_n$ converges absolutely at $z$, and
     $$
     \sum_{n=0}^{\infty} a_n z^n = \bigl((1 - qz)^{-1}\bigr)^r.
     $$
4. (Sums of geometric random variables) Let $0 < p \le 1$, $q = 1 - p$, and suppose $X_i$ follows the geometric distribution $g_p$ for every $i$.
   - (i) For every $z \in [-1, 1]$, $h_{S_r}(z) = \Bigl(\dfrac{pz}{1 - qz}\Bigr)^r$.
   - (ii) If $x \in \mathbb{Z}_{\ge r}$, then $P(S_r = x) = \eta_{r,p}(x)$; if $x$ is an integer with $0 \le x < r$, then $P(S_r = x) = 0$.
   - (iii) $(\mathbb{Z}_{\ge r}, \eta_{r,p})$ is a discrete probability space, and $S_r$ follows the negative binomial distribution $\eta_{r,p}$.
5. (Values of the negative binomial distribution) Let $r$, $p$, $q$ be as in the definition of the negative binomial distribution. Then $\mathbb{Z}_{\ge 1} = \mathbb{N}$ and $\eta_{1,p} = g_p$. If $p = 1$, then $\eta_{r,1}(r) = 1$ and $\eta_{r,1}(x) = 0$ for $x > r$. If $p < 1$, all values of $\eta_{r,p}$ are positive.
:::

## 직관

독립인 확률변수의 합의 확률 생성함수는 각각의 확률 생성함수의 곱입니다([[generating-function-of-a-sum|독립인 확률변수의 합의 생성함수]]). 이항분포의 생성함수 $(q + pz)^{n_i}$를 곱하면 지수가 더해져 $(q + pz)^{n_1 + \cdots + n_r}$이 되고, 포아송분포의 $\exp(\lambda_i(z - 1))$을 곱하면 지수함수의 덧셈 법칙으로 $\exp((\lambda_1 + \cdots + \lambda_r)(z - 1))$이 됩니다. 결과가 다시 같은 종류의 분포의 생성함수이므로, 생성함수가 분포를 정한다는 것([[uniqueness-of-probability-generating-function|확률 생성함수가 분포를 정한다]])에 의해 합의 분포가 정해집니다.

동전 던지기로 읽으면 이항분포의 합은 "성공 확률이 같은 시행을 $n_1$번, 이어서 $n_2$번, … 던진 성공 횟수"이고, 기하분포의 합은 "처음 성공까지, 그 뒤로 다음 성공까지, …를 $r$번 기다린 횟수", 곧 $r$번째 성공이 나올 때까지 던진 횟수입니다. $r$번째 성공이 $x$번째 시행에서 나오려면 앞의 $x - 1$번 가운데 $r - 1$번이 성공이어야 하므로 $C(x - 1, r - 1)$이 나타납니다. 이 항목은 이 그림을 표본공간으로 만들지 않고 생성함수 $\bigl(pz/(1 - qz)\bigr)^r$의 계수를 읽어 증명합니다.

(3)의 (i)은 [[binomial-coefficient-identities|이항계수의 항등식]]의 (2)(하키 스틱 항등식)에서 $k = r - 1$로 두고 첨자를 $r - 1$만큼 옮긴 것이고, (3)의 (ii)의 계수 $a_n$은 [[coefficients-of-powers-of-geometric-series|(1 − cX)⁻ᵏ 의 계수]]의 (1)에서 $c = q$, $k = r$로 둔 계수와 같은 모양입니다. 앞의 것은 정수의 합, 뒤의 것은 형식적 멱급수에 관한 진술이고 여기서는 실수의 합과 수렴하는 급수가 필요하므로, 이 항목은 두 사실을 실수에서 다시 증명합니다.

두 개의 이항분포의 합은 [[distribution-of-a-sum|독립인 정수값 확률변수의 합의 분포]]의 (6)에서 합성곱으로 이미 보았고, (1)은 그것을 $r$개와 서로 다른 시행 횟수로 넓힌 것입니다. 이항분포의 합에는 성공 확률이 같다는 가정이 필요합니다. 성공 확률이 다르면 생성함수의 곱이 $(q + pz)^N$ 꼴이 되지 않고, 합은 이항분포를 따르지 않을 수 있습니다(아래 반례). 확률 $1$로 같은 값인 경우($p = 0$, $p = 1$, $\lambda = 0$)도 이 진술에 들어 있습니다.

## 증명

:::idea
합의 생성함수는 생성함수의 곱이다. 이항분포와 포아송분포는 곱이 같은 종류의 생성함수가 되므로, 그 멱급수의 계수를 생성함수의 유일성으로 읽는다. 기하분포는 $(1 - qz)^{-r}$를 코시 곱과 파스칼 규칙으로 멱급수로 펼치고 $z^r$을 곱해 계수를 읽는다. 음이항분포의 값의 합이 $1$이라는 것은 곱 확률공간의 좌표 함수로 그런 확률변수를 만들어 얻는다.
:::

:::proof
**(1)의 증명.** [[generating-function-of-a-sum|독립인 확률변수의 합의 생성함수]]의 (2)에 의해 $S_r(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고 $z \in [-1, 1]$에서 $h_{S_r}(z) = h_{X_1}(z) \cdots h_{X_r}(z)$이다. [[generating-functions-of-standard-distributions|여러 분포의 생성함수]]의 (1)의 (ii)에 의해 $h_{X_i}(z) = (q + pz)^{n_i}$이다. 실수 $t$에 대하여 "$i$번째 항이 $t^{n_i}$인 길이 $k$인 열의 곱은 $t^{N_k}$이다($N_k = \sum_{i=1}^{k} n_i$)"를 $k$에 대한 귀납법으로 보인다. $k = 1$이면 [[finite-product-of-reals|실수의 유한 곱]]의 (1)과 [[finite-sum-of-reals|실수의 유한 합]]의 (2)에 의해 양쪽이 $t^{n_1}$이다. $k + 1 \le r$이면 실수의 유한 곱의 (1), 귀납 가정, [[power-of-a-real-number]]의 (2)의 (i), 실수의 유한 합의 (3)에 의해 그 곱은 $t^{N_k}\, t^{n_{k+1}} = t^{N_k + n_{k+1}} = t^{N_{k+1}}$이다. $t = q + pz$로 두면 $[-1, 1]$에서 $h_{S_r}(z) = (q + pz)^N$이다. $N$은 자연수이다.

여러 분포의 생성함수의 (1)의 (i)에 의해 모든 실수 $z$에서 $(q + pz)^N = \sum_{k=0}^{N} b_{N,p}(k)\, z^k$이다. $0 \le k \le N$에서 $c_k = b_{N,p}(k)$, $k > N$에서 $c_k = 0$으로 두면 [[power-series-examples|멱급수의 예]]의 (7)에 의해 중심이 $0$이고 계수가 $(c_k)_{k \ge 0}$인 멱급수는 모든 실수 $z$에서 수렴하고 그 합은 이 유한 합이다. 따라서 $|z| < 1$인 모든 $z$에서 그 합은 $h_{S_r}(z)$이고, [[uniqueness-of-probability-generating-function|확률 생성함수가 분포를 정한다]]의 (2)를 $\delta = 1$에 쓰면 $0$ 이상인 모든 정수 $k$에서 $P(S_r = k) = c_k$이다. 특히 $k \in \{0, \dots, N\}$에서 $P(S_r = k) = b_{N,p}(k)$이므로 $S_r$은 $(\{0, \dots, N\}, b_{N,p})$를 따른다.

**(2)의 증명.** $\Lambda_k = \sum_{i=1}^{k} \lambda_i$로 두면, 실수의 유한 합의 (2), (3)과 [[order-properties-of-reals]]에 의해 귀납적으로 $\Lambda_k \ge 0$이다. 독립인 확률변수의 합의 생성함수의 (2)와 여러 분포의 생성함수의 (3)의 (ii)에 의해 $[-1, 1]$에서 $h_{S_r}(z)$는 $i$번째 항이 $\exp(\lambda_i(z - 1))$인 길이 $r$인 열의 곱이다. $k$에 대한 귀납법으로 길이 $k$인 열의 곱이 $\exp(\Lambda_k(z - 1))$임을 보인다. $k = 1$은 실수의 유한 곱의 (1)이다. $k$에서 $k + 1$로는 실수의 유한 곱의 (1)과 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
&\exp\bigl(\Lambda_k(z - 1)\bigr)\exp\bigl(\lambda_{k+1}(z - 1)\bigr) \\
&= \exp\bigl((\Lambda_k + \lambda_{k+1})(z - 1)\bigr)
\end{aligned}
$$
이고 $\Lambda_k + \lambda_{k+1} = \Lambda_{k+1}$이다. 따라서 $[-1, 1]$에서 $h_{S_r}(z) = \exp(\Lambda(z - 1))$이다. 여러 분포의 생성함수의 (3)의 (i)에 의해 계수가 $\psi_\Lambda(k)$인 멱급수는 모든 실수에서 수렴하고 그 합이 $\exp(\Lambda(z - 1))$이므로, 확률 생성함수가 분포를 정한다의 (2)를 $\delta = 1$에 쓰면 $0$ 이상인 모든 정수 $k$에서 $P(S_r = k) = \psi_\Lambda(k)$이다. 따라서 $S_r$은 $(\mathbb{Z}_{\ge 0}, \psi_\Lambda)$를 따른다.

**(3)의 증명.** (i) $n$에 대한 귀납법이다. $n = 0$이면 [[series-indexed-from-zero]]의 (1)에 의해 왼쪽은 $C(r - 1, r - 1)$이고, [[binomial-coefficient|이항계수]]의 (2)에 의해 이것과 $C(r, r)$은 모두 $1$이다. $n$에서 $n + 1$로: 0부터 번호가 붙은 수열과 급수의 (2)와 귀납 가정에 의해
$$
\begin{aligned}
&\sum_{i=0}^{n+1} C(i + r - 1, r - 1) \\
&= C(n + r, r) + C(n + r, r - 1)
\end{aligned}
$$
이고, 이항계수의 파스칼 규칙을 $n + r$과 $r$에 쓰면 이것은 $C(n + r + 1, r)$이다.

(ii) $|qz| < 1$인 실수 $z$를 고정하고 $r$에 대한 귀납법으로 보인다. $n$에서의 값이 $C(n + r - 1, r - 1)\, q^n$인 0부터 번호가 붙은 수열을 $a^{(r)}$로 쓰자(이 $r$에서 진술의 $a_n$은 $a^{(r)}_n$이다). $qz \le |qz| < 1$이므로 $1 - qz \ne 0$이다.

$r = 1$: 이항계수의 (2)에 의해 $C(n, 0) = 1$이므로 $z$에서의 항은 거듭제곱의 (2)의 (iii)에 의해 $q^n z^n = (qz)^n$이고, 거듭제곱의 (4)에 의해 그 절댓값은 $|qz|^n$이다. $|qz| < 1$이므로 0부터 번호가 붙은 수열과 급수의 (13)의 (ii)에 의해 $\sum_{n} |qz|^n$은 수렴하고 $\sum_{n=0}^{\infty} (qz)^n = (1 - qz)^{-1}$이다. 거듭제곱의 (1)에 의해 이것은 $((1 - qz)^{-1})^1$이다.

$r$에서 $r + 1$로: 귀납 가정과 $r = 1$의 경우에 의해 계수가 $a^{(r)}$인 멱급수와 $a^{(1)}$인 멱급수는 $z$에서 절대수렴한다. [[algebra-of-power-series|멱급수의 합과 곱]]의 (2)에 의해 두 멱급수의 곱의 멱급수는 $z$에서 절대수렴하고 그 합은 $((1 - qz)^{-1})^r (1 - qz)^{-1} = ((1 - qz)^{-1})^{r+1}$이다(거듭제곱의 (1)). 곱의 멱급수의 계수는 코시 곱
$$
\begin{aligned}
e_n &= \sum_{i=0}^{n} C(i + r - 1, r - 1)\, q^i\, q^{n-i} \\
&= q^n \sum_{i=0}^{n} C(i + r - 1, r - 1)
\end{aligned}
$$
이다(거듭제곱의 (2)의 (i)과 0부터 번호가 붙은 수열과 급수의 (5)). (i)에 의해 $e_n = C(n + r, r)\, q^n = C(n + (r + 1) - 1, (r + 1) - 1)\, q^n$이므로 곱의 멱급수는 계수가 $a^{(r+1)}$인 멱급수이다.

**(4)의 증명.** (i) 여러 분포의 생성함수의 (2)의 (iv)에 의해 모든 $i$와 $z \in [-1, 1]$에서 $h_{X_i}(z) = pz/(1 - qz)$이다. 독립인 확률변수의 합의 생성함수의 (2)에 의해 $S_r(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고 $h_{S_r}(z)$는 모든 항이 $pz/(1 - qz)$인 길이 $r$인 열의 곱이므로, 실수의 유한 곱의 (4)에 의해 $(pz/(1 - qz))^r$이다.

(ii) $a_n$을 (3)의 (ii)의 것이라 하자. $0 \le j \le r$인 정수 $j$마다 0부터 번호가 붙은 수열 $b^{(j)}$를 $n \ge j$이면 $b^{(j)}_n = a_{n-j}$, $n < j$이면 $b^{(j)}_n = 0$으로 정한다. $b^{(0)}$은 $(a_n)_{n \ge 0}$이다. $b^{(j+1)}_0 = 0$이고, 자연수 $n$에서 $b^{(j)}_{n-1}$은 $n - 1 \ge j$, 곧 $n \ge j + 1$일 때 $a_{n-1-j}$이고 그 밖에는 $0$이므로 $b^{(j+1)}_n = b^{(j)}_{n-1}$이다. 곧 계수가 $b^{(j+1)}$인 멱급수는 계수가 $b^{(j)}$인 멱급수에 $(x - 0)$을 곱한 멱급수이다.

$|z| < 1$인 실수 $z$를 잡자. $|qz| = q|z| < 1$이므로 (3)의 (ii)에 의해 계수가 $b^{(0)}$인 멱급수는 $z$에서 수렴하고 그 합은 $w = ((1 - qz)^{-1})^r$이다. 멱급수의 합과 곱의 (4)와 $j$에 대한 귀납법으로, 계수가 $b^{(j)}$인 멱급수는 $z$에서 수렴하고 그 합은 $z^j w$이다(거듭제곱의 (1)). 같은 항목의 (1)에 의해 계수가 $d_n = p^r b^{(r)}_n$인 멱급수는 $z$에서 수렴하고 그 합은 거듭제곱의 (2)의 (iii)에 의해
$$
p^r z^r w = \Bigl(\frac{pz}{1 - qz}\Bigr)^r = h_{S_r}(z)
$$
이다. [[uniqueness-of-probability-generating-function|확률 생성함수가 분포를 정한다]]의 (2)를 $\delta = 1$에 쓰면 $0$ 이상인 모든 정수 $x$에서 $P(S_r = x) = d_x$이다. $x < r$이면 $d_x = 0$이다. $x \ge r$이면 $d_x = p^r a_{x-r} = C(x - 1, r - 1)\, p^r q^{x-r} = \eta_{r,p}(x)$이다.

(iii) $1 \le i \le r$마다 $\Omega_i = \mathbb{N}$, $m_i = g_p$로 두고, [[product-probability-space|곱 확률공간과 베르누이 시행]]의 곱 확률공간을 집합 $\mathbb{R}$ 안에서 만들어 $(\Omega^{\times}, m^{\times})$, 그 확률을 $P^{\times}$라 하자. [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 좌표 함수 $Z_1, \dots, Z_r$은 서로 독립이고 모두 $(\mathbb{N}, g_p)$를 따르며, 그 값은 $\mathbb{N} \subseteq \mathbb{Z}_{\ge 0}$에 있다. 이 $Z_i$에 (ii)를 쓰면, $\omega$에서의 값이 $\sum_{i=1}^{r} Z_i(\omega)$인 확률변수 $T$에 대하여 $x \in \mathbb{Z}_{\ge r}$에서 $P^{\times}(T = x) = \eta_{r,p}(x)$이고 $0 \le x < r$에서 $P^{\times}(T = x) = 0$이다.

(i)의 증명에서처럼 $T(\Omega^{\times}) \subseteq \mathbb{Z}_{\ge 0}$이므로 [[probability-generating-function|확률 생성함수]]의 (1)에 의해 $\sum_{x=0}^{\infty} P^{\times}(T = x) = 1$이고, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (10)의 (iii)에 의해 $\sum_{x \in \mathbb{Z}_{\ge 0}} P^{\times}(T = x) = 1$이다. $\mathbb{Z}_{\ge r} \subseteq \mathbb{Z}_{\ge 0}$이고 그 바깥에서 $P^{\times}(T = x) = 0$이므로 같은 항목의 (3)에 의해
$$
\sum_{x \in \mathbb{Z}_{\ge r}} \eta_{r,p}(x) = \sum_{x \in \mathbb{Z}_{\ge r}} P^{\times}(T = x) = 1
$$
이다. 또 $x \in \mathbb{Z}_{\ge r}$이면 $0 \le r - 1 \le x - 1$이므로 이항계수의 (2)에 의해 $C(x - 1, r - 1)$은 자연수이고, 거듭제곱의 (6)의 (i)에 의해 $p^r > 0$, $q^{x-r} \ge 0$이어서 $\eta_{r,p}(x) \ge 0$이다. $\mathbb{Z}_{\ge r}$은 $\mathbb{Z}$의 부분집합이므로 [[operations-on-countable-sets|가산집합의 연산]]의 (1)과 (6)에 의해 가산이다. 따라서 $(\mathbb{Z}_{\ge r}, \eta_{r,p})$는 이산 확률공간이다. (ii)에 의해 처음의 $S_r$은 모든 $x \in \mathbb{Z}_{\ge r}$에서 $P(S_r = x) = \eta_{r,p}(x)$이므로 $(\mathbb{Z}_{\ge r}, \eta_{r,p})$를 따른다.

**(5)의 증명.** $\mathbb{Z}_{\ge 1} = \{x \in \mathbb{Z} : 1 \le x\}$는 자연수의 집합 $\mathbb{N}$이다. 이항계수의 (2)에 의해 $C(x - 1, 0) = 1$이므로 $\eta_{1,p}(x) = p\,q^{x-1} = g_p(x)$이다. $p = 1$이면 $q = 0$이고, $\eta_{r,1}(r) = C(r - 1, r - 1) \cdot 1 \cdot 0^0 = 1$이며, $x > r$이면 거듭제곱의 (2)의 (iv)에 의해 $0^{x-r} = 0$이므로 $\eta_{r,1}(x) = 0$이다. $p < 1$이면 $q > 0$이므로 거듭제곱의 (6)의 (i)에 의해 $p^r > 0$, $q^{x-r} > 0$이고, (4)의 (iii)의 증명에서처럼 $C(x - 1, r - 1)$은 자연수이므로 $\eta_{r,p}(x) > 0$이다.
:::

## 예시와 반례

:::example[성공 확률 1/2 인 두 기하분포의 합]
$X_1$, $X_2$가 독립이고 값이 $0$ 이상인 정수이며 모두 기하분포 $g_{1/2}$를 따른다고 합시다. (4)에 의해 $X_1 + X_2$는 음이항분포 $\eta_{2,1/2}$를 따르고, $x \ge 2$에서
$$
\begin{aligned}
&P(X_1 + X_2 = x) \\
&= C(x - 1, 1)\,\Bigl(\frac12\Bigr)^2 \Bigl(\frac12\Bigr)^{x-2} \\
&= \frac{x - 1}{2^x}
\end{aligned}
$$
입니다(이항계수의 (2)에 의해 $C(x - 1, 1) = x - 1$). 예를 들어 $P(X_1 + X_2 = 3) = 2/8 = 1/4$입니다.

직접 세어 확인할 수 있습니다. 값이 자연수인 두 수의 합이 $3$인 경우는 $(1, 2)$, $(2, 1)$뿐이고, 독립이므로 $P(X_1 = 1, X_2 = 2) = \tfrac12 \cdot \tfrac14 = \tfrac18$, $P(X_1 = 2, X_2 = 1) = \tfrac18$이어서 합이 $\tfrac14$입니다. 또 (4)의 (ii)에 의해 $P(X_1 + X_2 = 1) = 0$인데, 두 값이 모두 $1$ 이상이어서 합이 $1$일 수 없다는 것과 맞습니다.
:::

:::counterexample[성공 확률이 다른 두 베르누이 확률변수의 합]
$\{0, 1\}$ 위의 두 베르누이 분포 $b_{1,1/2}$와 $b_{1,1/4}$의 [[product-probability-space|곱 확률공간]] 위에서 $Z_1$, $Z_2$를 첫째, 둘째 좌표 함수라 하면, [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 둘은 독립이고 각각 성공 확률이 $1/2$, $1/4$인 베르누이 분포를 따릅니다. 값이 $0$, $1$이므로 $Z_1 + Z_2 = 0$인 것은 두 값이 모두 $0$일 때이고, $Z_1 + Z_2 = 2$인 것은 두 값이 모두 $1$일 때입니다. 독립의 정의에 의해
$$
\begin{aligned}
P(Z_1 + Z_2 = 0) &= \tfrac12 \cdot \tfrac34 = \tfrac38, \\
P(Z_1 + Z_2 = 2) &= \tfrac12 \cdot \tfrac14 = \tfrac18
\end{aligned}
$$
입니다.

$Z_1 + Z_2$가 어떤 $p'$에 대해 $b_{2,p'}$를 따른다고 하면, $q' = 1 - p'$에 대하여 $q'^2 = 3/8$, $p'^2 = 1/8$이어야 합니다. 그러면 $1 = (p' + q')^2 = p'^2 + 2p'q' + q'^2 = \tfrac12 + 2p'q'$이므로 $p'q' = 1/4$이고 $p'^2 q'^2 = 1/16$인데, $p'^2 q'^2 = \tfrac18 \cdot \tfrac38 = \tfrac{3}{64}$이어서 모순입니다. 따라서 $Z_1 + Z_2$는 어떤 이항분포도 따르지 않습니다. (1)의 "성공 확률이 같다"는 가정이 여기서 빠졌습니다.
:::

## 확인 질문

:::check[$X_1$, $X_2$가 독립이고 값이 $0$ 이상인 정수이며 각각 $b_{2,1/3}$, $b_{3,1/3}$을 따를 때 $P(X_1 + X_2 = 5)$는?]
$1/243$입니다. (1)에 의해 $X_1 + X_2$는 $b_{5,1/3}$을 따르므로 $P(X_1 + X_2 = 5) = b_{5,1/3}(5) = (1/3)^5 = 1/243$입니다. 직접 보면 합이 $5$인 것은 $X_1 = 2$이고 $X_2 = 3$일 때뿐이고, 그 확률은 $(1/3)^2 (1/3)^3$입니다.
:::

:::check[$X_1$, $X_2$, $X_3$이 서로 독립이고 값이 $0$ 이상인 정수이며 각각 $\psi_1$, $\psi_2$, $\psi_3$을 따를 때 $P(X_1 + X_2 + X_3 = 0)$은?]
$\exp(-6)$입니다. (2)에 의해 $X_1 + X_2 + X_3$은 $\psi_6$을 따르므로 $P(X_1 + X_2 + X_3 = 0) = \psi_6(0) = \exp(-6)$입니다. 세 값이 모두 $0$일 확률 $\exp(-1)\exp(-2)\exp(-3)$과 같습니다.
:::
