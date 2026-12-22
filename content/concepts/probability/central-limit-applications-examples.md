---
title: 정규 근사를 쓰는 여러 예
title_en: Further Examples of Normal Approximation
aliases: []
kind: proposition
field: probability
msc: ["60F05"]
level: undergrad
summary: "치우친 반올림 오차의 합, 순열의 역전의 수가 평균 이하일 확률, 세 어림이 1 을 넘어 아무것도 알려 주지 않는 범위, 되돌려 넣지 않고 뽑을 때의 분산을 계산해 정규 근사를 쓸 때 살펴야 할 것을 보인다."
requires: [injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, limit-of-sum-and-product, basic-limits, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, exponential-power-series, symmetric-group, discrete-probability-space, uniform-distribution, properties-of-probability, random-variable-and-its-distribution, independent-random-variables, binomial-distribution, hypergeometric-distribution, expectation, expectations-of-standard-distributions, linearity-of-expectation, variance, variances-of-standard-distributions, standard-normal-cumulative-function, central-limit-theorem, normal-approximation-of-poisson, inversion-code-of-permutation, normal-approximation-of-inversions, normal-approximation-of-records]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.1 Important Distributions, Hypergeometric Distribution 소절 p.193; 6.3 Continuous Random Variables, Exercise 15 p.280; 9.1 Central Limit Theorem for Bernoulli Trials p.332 와 Example 9.4 p.333; 9.2 Central Limit Theorem for Discrete Independent Trials, Example 9.6 p.343–344, Exercise 1 과 Exercise 4 p.354, Exercise 7 p.355"
    checked: original
    note: "출처의 Example 9.6 은 성적을 적을 때 생기는 오차가 0 에 대해 대칭인 분포를 따를 때 30개의 합이 작을 확률을 정규 근사로 어림한다. Exercise 4 는 끝자리가 0 부터 9 까지 고른 난수 1000개의 평균을 다루고, Exercise 7 은 오차가 −2, −1, 0, 1, 2 에 고른 측정 18번의 평균을 묻는다. (1)은 오차가 −4 부터 5 까지 고르게 나와 평균이 0 이 아닌 경우이다. 확인 질문 '(1)에서 끝자리가 5 일 때 반은 올리고 반은 내리면 무엇이 달라지는가?'의 분포는 Example 9.6 처럼 0 에 대해 대칭이다. 6.3절 Exercise 15 는 [0, 20] 에서 고르게 뽑은 수를 내림한 것과 가장 가까운 정수로 반올림한 것의 오차를 견주게 한다. 9.2절 Exercise 1 은 주사위 24개의 눈의 합이 평균 84 보다 클 확률과 84 와 같을 확률을 어림하는 문제이고, 평균에 대해 대칭인 분포에서 평균 자신의 확률이 만드는 차라는 점에서 (2)와 같은 발상이다. 9.1절은 i 이상 j 이하일 확률을 어림할 때 끝점을 i − 1/2 과 j + 1/2 로 옮기며(p.332) 이것을 '1/2 correction' 이라 부른다. 예시 '네 수의 역전에서 반 칸 보정'이 같은 보정이다. 같은 쪽은 중심극한정리로 얻은 값이 실제 값과 그리 가깝지 않을 때도 있다고 주의를 준다. 5.1절은 공의 수가 뽑는 수보다 훨씬 많으면 되돌려 넣는지가 확률에 큰 영향을 주지 않아 초기하분포가 이항분포로 다가간다고 설명하고, Example 9.4 는 여론조사의 표본에 이것을 쓴다. (4)는 공의 절반을 뽑아 두 분포의 분산이 다른 채로 남는 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
이산 확률공간과 서로 독립은 [[discrete-probability-space|이산 확률공간]]과 [[independent-random-variables|독립인 확률변수]]의 것이고, 균등 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. $S_n$ 위의 균등 확률공간의 확률 $P_n$과 역전의 수 $\operatorname{inv}$는 [[normal-approximation-of-inversions|역전의 수의 정규 근사]]의 것이다.

1. (치우친 반올림 오차의 합) 자연수 $n$마다 이산 확률공간과 그 위의 서로 독립인 확률변수 $U_{n,1}, \dots, U_{n,n}$이 정해져 있고, 이들이 모두 $\{-4, -3, \dots, 5\}$ 위의 균등 분포를 따른다고 하자. 그 확률을 $P'_n$, 합을 $V_n = U_{n,1} + \cdots + U_{n,n}$으로 쓴다. 각 $U_{n,i}$의 평균은 $\frac12$, 분산은 $\frac{33}{4}$이다. 모든 양의 실수 $c$에서 $n$번째 항이
   $$
   P'_n\Bigl(\Bigl|V_n - \frac{n}{2}\Bigr| \le c\sqrt{n}\Bigr)
   $$
   인 수열은 $2\,\Phi\bigl(\frac{2c}{\sqrt{33}}\bigr) - 1$로 수렴하고, $n$번째 항이 $P'_n(|V_n| \le c\sqrt{n})$인 수열은 $0$으로 수렴한다.
2. (역전의 수가 평균 이하일 확률) $n$이 자연수이고 $m = \frac{n(n - 1)}{4}$이라 하자. $m$이 정수이면
   $$
   \begin{aligned}
   &P_n(\operatorname{inv} \le m) - \Phi(0) \\
   &\quad = \frac12 P_n(\operatorname{inv} = m)
   \end{aligned}
   $$
   이고, $m$이 정수가 아니면 $P_n(\operatorname{inv} \le m) = \frac12$이다. $n = 4$이면 $m = 3$이고 $P_4(\operatorname{inv} \le 3) = \frac58$이다.
3. (어림이 1 이상인 범위)
   - (i) $0 < \lambda \le \frac{169}{4}$이면 [[normal-approximation-of-poisson|포아송분포의 정규 근사]]의 (2)의 오른쪽 $\frac{13}{2\sqrt\lambda}$은 $1$ 이상이다.
   - (ii) $2 \le n \le 576$이면 역전의 수의 정규 근사의 (2)의 오른쪽 $\frac{24}{\sqrt{n}}$은 $1$ 이상이다.
   - (iii) $2 \le n \le 10^{27}$이면 [[normal-approximation-of-records|기록의 수의 정규 근사]]의 (2)의 오른쪽 $\frac{8}{s_n}$은 $1$보다 크다.
4. (되돌려 넣지 않고 뽑기) $n$이 자연수이고 확률변수 $X$가 [[hypergeometric-distribution|초기하분포]] $h_{2n,n,n}$을 따르면 $\mathbb{E}(X) = \frac{n}{2}$이고
   $$
   \operatorname{Var}(X) = \frac{n}{4}\cdot\frac{n}{2n - 1}
   $$
   이다. [[binomial-distribution|이항분포]] $b_{n,1/2}$를 따르는 확률변수의 평균은 같은 $\frac{n}{2}$이고 분산은 $\frac{n}{4}$이며, 두 분산의 비 $\frac{n}{2n - 1}$은 $n$이 커질 때 $\frac12$로 수렴한다.
:::

:::english
Discrete probability spaces and mutual independence are as in the entries on them, and following a uniform distribution is as in the entry on random variables and their distributions. $\Phi$ is the standard normal cumulative distribution function. The probability $P_n$ on the uniform probability space on $S_n$ and the number of inversions $\operatorname{inv}$ are as in the entry on the normal approximation of the number of inversions.

1. (Sum of biased rounding errors) For each natural number $n$, let there be given a discrete probability space and mutually independent random variables $U_{n,1}, \dots, U_{n,n}$ on it, all following the uniform distribution on $\{-4, -3, \dots, 5\}$. Write $P'_n$ for its probability and $V_n = U_{n,1} + \cdots + U_{n,n}$ for the sum. Each $U_{n,i}$ has mean $\frac12$ and variance $\frac{33}{4}$. For every positive real $c$, the sequence whose $n$th term is
   $$
   P'_n\Bigl(\Bigl|V_n - \frac{n}{2}\Bigr| \le c\sqrt{n}\Bigr)
   $$
   converges to $2\,\Phi\bigl(\frac{2c}{\sqrt{33}}\bigr) - 1$, and the sequence whose $n$th term is $P'_n(|V_n| \le c\sqrt{n})$ converges to $0$.
2. (Probability that the number of inversions is at most its mean) Let $n$ be a natural number and $m = \frac{n(n - 1)}{4}$. If $m$ is an integer, then
   $$
   \begin{aligned}
   &P_n(\operatorname{inv} \le m) - \Phi(0) \\
   &\quad = \frac12 P_n(\operatorname{inv} = m),
   \end{aligned}
   $$
   and if $m$ is not an integer, then $P_n(\operatorname{inv} \le m) = \frac12$. For $n = 4$ we have $m = 3$ and $P_4(\operatorname{inv} \le 3) = \frac58$.
3. (Ranges where the bounds are at least 1)
   - (i) If $0 < \lambda \le \frac{169}{4}$, the right side $\frac{13}{2\sqrt\lambda}$ of (2) of the normal approximation of the Poisson distribution is at least $1$.
   - (ii) If $2 \le n \le 576$, the right side $\frac{24}{\sqrt{n}}$ of (2) of the normal approximation of the number of inversions is at least $1$.
   - (iii) If $2 \le n \le 10^{27}$, the right side $\frac{8}{s_n}$ of (2) of the normal approximation of the number of records is greater than $1$.
4. (Drawing without replacement) If $n$ is a natural number and a random variable $X$ follows the hypergeometric distribution $h_{2n,n,n}$, then $\mathbb{E}(X) = \frac{n}{2}$ and
   $$
   \operatorname{Var}(X) = \frac{n}{4}\cdot\frac{n}{2n - 1}.
   $$
   A random variable following the binomial distribution $b_{n,1/2}$ has the same mean $\frac{n}{2}$ and variance $\frac{n}{4}$, and the ratio $\frac{n}{2n - 1}$ of the two variances converges to $\frac12$ as $n$ grows.
:::

## 직관

정규 근사를 쓸 때 틀리기 쉬운 곳을 하나씩 봅니다.

(1)은 가운데를 잘못 잡는 경우입니다. 정수의 끝자리를 반올림해 없애면 끝자리가 $0, 1, \dots, 4$일 때 값은 $0, -1, \dots, -4$만큼, $5, \dots, 9$일 때 $5, 4, \dots, 1$만큼 달라집니다. 끝자리가 고르게 나온다면 오차는 $-4$부터 $5$까지 고르고, 평균은 $0$이 아니라 $\frac12$입니다. 하나에서는 보잘것없는 치우침이지만 $n$개를 더하면 $\frac{n}{2}$이 되어, 흩어짐의 크기 $\sqrt{n}$을 금세 넘어섭니다.

(2)는 값이 띄엄띄엄 있어서 생기는 차입니다. 분포가 평균에 대해 대칭이면 "평균 이하"와 "평균 이상"의 확률이 같고, 둘은 평균 자신의 확률만큼 겹칩니다. 그 절반이 $\Phi(0) = \frac12$과의 차로 남습니다.

(3)은 증명된 어림과 실제 가까움을 섞지 말라는 이야기입니다. 어림이 $1$ 이상이면 참이지만 아무것도 알려 주지 않습니다. 그때 실제 차가 크다는 뜻도 아닙니다.

(4)는 항이 독립이 아닌 합입니다. 공 $2n$개 가운데 절반이 붉을 때 $n$개를 되돌려 넣지 않고 뽑으면, 붉은 공이 많이 나올수록 남은 붉은 공이 줄어 합이 평균 쪽으로 당겨집니다. 독립인 것처럼 분산을 $\frac{n}{4}$으로 놓으면 흩어짐을 실제보다 크게 잡게 됩니다.

## 증명

:::idea
(1)은 중심극한정리를 바로 쓰고, 가운데를 $0$으로 잡은 구간은 $\Phi$의 왼쪽 끝으로 밀려나는 것을 본다. (2)는 순열을 거꾸로 읽는 전단사로 대칭을 얻는다. (3)의 (iii)은 $\ln 10 < \frac73$이면 된다.
:::

:::hint
순열 $\sigma$를 거꾸로 읽은 순열에서는 어떤 쌍이 역전이 되는가?
:::

:::hint
$\exp(1) > \frac{27}{10}$이고 $\bigl(\frac{27}{10}\bigr)^7 > 1000$이다.
:::

:::proof
**1의 증명.** $U_{n,i} + 5$는 $\{1, \dots, 10\}$ 위의 균등 분포를 따르므로 [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (4)와 [[variances-of-standard-distributions|여러 분포의 분산]]의 (4)에 의해 평균은 $\frac{11}{2}$, 분산은 $\frac{99}{12} = \frac{33}{4}$이다. [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 [[variance|분산]]의 (3)에 의해 $U_{n,i}$의 평균은 $\frac12$, 분산은 $\frac{33}{4}$이다. $\tau = \frac{\sqrt{33}}{2}$이라 하고 표준화한 합을 $W_n = \frac{V_n - n/2}{\tau\sqrt{n}}$이라 하자. 첫째 사건은 $-\frac{c}{\tau} \le W_n \le \frac{c}{\tau}$와 같으므로 [[central-limit-theorem|중심극한정리]]의 (3)에 의해 그 확률은 $\Phi\bigl(\frac{c}{\tau}\bigr) - \Phi\bigl(-\frac{c}{\tau}\bigr)$로 수렴하고, [[standard-normal-cumulative-function|표준정규 누적함수]]의 (3)에 의해 이 수는 $2\,\Phi\bigl(\frac{2c}{\sqrt{33}}\bigr) - 1$이다.

둘째 극한을 보자. $\varepsilon > 0$이라 하자. 표준정규 누적함수의 (5)에 의해 $\Phi(t) < \frac{\varepsilon}{2}$인 실수 $t$가 있다. $|V_n| \le c\sqrt{n}$이면 $V_n \le c\sqrt{n}$이므로
$$
W_n \le \frac{c\sqrt{n} - n/2}{\tau\sqrt{n}} = \frac{c}{\tau} - \frac{\sqrt{n}}{2\tau}
$$
이다. $\sqrt{n} \ge 2c + 2\tau|t|$이면 오른쪽은 $-|t| \le t$ 이하이고, 이때 $P'_n(|V_n| \le c\sqrt{n}) \le P'_n(W_n \le t)$이다. 중심극한정리의 (1)에 의해 $n$이 충분히 크면 오른쪽은 $\Phi(t) + \frac{\varepsilon}{2} < \varepsilon$보다 작다.

**2의 증명.** $\sigma \in S_n$에 $\sigma'(i) = \sigma(n + 1 - i)$인 $\sigma'$을 짝지으면, $\sigma'$은 두 전단사의 합성이므로 $S_n$의 원소이고 $(\sigma')' = \sigma$이므로 이 대응은 $S_n$에서 $S_n$으로의 전단사이다. $1 \le i < j \le n$이면 $1 \le n + 1 - j < n + 1 - i \le n$이고, $(i, j)$가 $\sigma'$의 역전인 것은 $\sigma(n + 1 - i) > \sigma(n + 1 - j)$, 곧 $(n + 1 - j, n + 1 - i)$가 $\sigma$의 역전이 아닌 것과 같다. $(i, j)$에 $(n + 1 - j, n + 1 - i)$를 짝짓는 것은 순서쌍 $\frac{n(n - 1)}{2} = 2m$개 사이의 전단사이므로 $\operatorname{inv}(\sigma') = 2m - \operatorname{inv}(\sigma)$이다. 전단사로 옮긴 사건은 원소의 개수가 같으므로 [[uniform-distribution|균등 분포]]의 (2)에 의해
$$
P_n(\operatorname{inv} \ge m) = P_n(\operatorname{inv} \le m)
$$
이다. 두 사건의 합집합은 전체이고 교집합은 $\{\operatorname{inv} = m\}$이므로 [[properties-of-probability|확률의 기본 성질]]의 (4)에 의해 $2P_n(\operatorname{inv} \le m) = 1 + P_n(\operatorname{inv} = m)$이다. $\Phi(0) = \frac12$이므로 $m$이 정수이면 첫째 식이다. $m$이 정수가 아니면 $\operatorname{inv}$의 값은 정수이므로 $P_n(\operatorname{inv} = m) = 0$이고 확률은 $\frac12$이다.

$n = 4$이면 [[inversion-code-of-permutation|순열의 역전표]]의 (1)의 (ii)와 (3)에 의해 역전의 수가 $3$인 순열은 $0 \le c_2 \le 1$, $0 \le c_3 \le 2$, $0 \le c_4 \le 3$이고 $c_2 + c_3 + c_4 = 3$인 정수의 짝과 같은 개수만큼 있다($c_1 = 0$이다). $c_2$와 $c_3$을 정하면 $c_4 = 3 - c_2 - c_3$이 $0$ 이상 $3$ 이하로 하나 정해지므로 개수는 $2\cdot 3 = 6$이다. 따라서 $P_4(\operatorname{inv} = 3) = \frac{6}{24} = \frac14$이고 $P_4(\operatorname{inv} \le 3) = \frac12 + \frac18 = \frac58$이다.

**3의 증명.** (i) $\sqrt\lambda \le \frac{13}{2}$이다. (ii) $\sqrt{n} \le 24$이다.

(iii) [[exponential-power-series|지수함수의 멱급수]]의 (1)에서 항이 모두 양수이므로
$$
\begin{aligned}
\exp(1) &> 1 + 1 + \frac12 + \frac16 + \frac{1}{24} \\
&= \frac{65}{24} > \frac{27}{10}
\end{aligned}
$$
이다. [[laws-of-exponential-function|지수함수의 성질]]에 의해 $\exp(7) = \exp(1)^7 > \bigl(\frac{27}{10}\bigr)^7$이고, $27^3 = 19683$이므로 $27^6 = 19683^2 > 387\,000\,000$, $27^7 > 10^{10}$이어서 $\exp(7) > 1000 = 10^3$이다. [[natural-logarithm|자연로그]]는 순증가이고 [[exponential-function|지수함수]]의 역함수이므로 $7 > \ln(10^3) = 3\ln 10$이다([[laws-of-logarithm|로그의 성질]]의 (3)). 곧 $\ln 10 < \frac73$이다. $2 \le n \le 10^{27}$이면 $\ln n \le 27\ln 10 < 63$이고, 기록의 수의 정규 근사의 (1)에 의해 $0 < s_n^2 < \ln n + 1 < 64$이다. 따라서 $0 < s_n < 8$이다.

**4의 증명.** 표준 분포의 기댓값의 (5)의 (i)에 의해 $\mathbb{E}(X) = \frac{n\cdot n}{2n} = \frac{n}{2}$이다. $2n \ge 2$이므로 여러 분포의 분산의 (5)에 의해
$$
\begin{aligned}
\operatorname{Var}(X) &= \frac{n\cdot n\cdot n\cdot n}{(2n)^2(2n - 1)} \\
&= \frac{n^2}{4(2n - 1)}
\end{aligned}
$$
이다. 이항분포의 평균과 분산은 두 항목의 (1)의 (i)이다. $\frac{n}{2n - 1} = \frac{1}{2 - 1/n}$은 [[basic-limits|기본 극한]]의 (2)와 [[limit-of-sum-and-product|극한의 합과 곱]]의 (4)에 의해 $\frac12$로 수렴한다.
:::

## 예시와 반례

:::example[반올림한 값 100개의 합]
$n = 100$, $c = 3$이면 (1)의 첫째 확률 $P'_{100}(|V_{100} - 50| \le 30)$은 약 $0.711$이고 극한 $2\,\Phi(6/\sqrt{33}) - 1$은 약 $0.704$입니다. 가운데를 $0$으로 잘못 잡은 $P'_{100}(|V_{100}| \le 30)$은 약 $0.246$입니다. 반올림한 값 $100$개를 더하면 참값의 합보다 끝자리 단위로 평균 $50$만큼 커집니다.
:::

:::example[네 수의 역전에서 반 칸 보정]
$n = 4$이면 분산은 $\frac{4\cdot 3\cdot 13}{72} = \frac{13}{6}$입니다. $P_4(\operatorname{inv} \le 3) = 0.625$를 $\Phi(0) = 0.5$로 어림하면 $0.125$가 모자랍니다. 끝점을 $3.5$로 옮겨 반 칸 보정하면 $\Phi\bigl(\frac12\big/\sqrt{13/6}\bigr)$, 약 $0.633$이 되어 차가 $0.01$보다 작아집니다.
:::

:::example[공 200개에서 100개를 뽑기]
(4)에서 $n = 100$이면 초기하분포의 분산은 약 $12.6$이고 이항분포의 분산은 $25$입니다. 붉은 공의 수가 $45$개 이상 $55$개 이하일 확률은 되돌려 넣지 않으면 약 $0.880$, 동전 $100$번의 앞면의 수이면 약 $0.729$입니다. 되돌려 넣지 않는 쪽이 가운데에 더 몰려 있습니다.
:::

:::counterexample[공을 모두 뽑는 경우]
초기하분포 $h_{n,K,n}$은 공 $n$개를 모두 뽑는 경우입니다. 붉은 공의 수는 언제나 $K$이고 분산은 $0$이어서, $n$이 아무리 커도 표준화조차 할 수 없습니다. 뽑는 수가 많다는 것만으로는 정규 근사가 나오지 않습니다.
:::

## 확인 질문

:::check[(1)에서 끝자리가 5 일 때 반은 올리고 반은 내리면 무엇이 달라지는가?]
끝자리가 $5$일 때의 오차가 확률 $\frac12$씩 $5$와 $-5$가 되어, 오차의 분포가 $0$에 대해 대칭이 되고 평균이 $0$이 됩니다. 그러면 $P'_n(|V_n| \le c\sqrt{n})$은 $0$이 아니라 양수로 수렴합니다.
:::

:::check[(2)에서 n = 2 와 n = 3 이면 역전의 수가 평균 이하일 확률은 얼마인가?]
$n = 2$이면 $m = \frac12$, $n = 3$이면 $m = \frac32$로 둘 다 정수가 아니므로 확률은 $\frac12$입니다. $n = 3$에서는 역전의 수가 $0$인 순열이 $1$개, $1$인 순열이 $2$개로 모두 $3$개이고 $\frac36 = \frac12$입니다.
:::
