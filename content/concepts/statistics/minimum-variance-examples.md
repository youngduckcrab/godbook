---
title: 최소분산 불편추정량의 계산
title_en: Examples of Minimum Variance Unbiased Estimators
aliases: [최소분산 불편추정량의 예, 표본분산의 최소분산성, 포아송 표본의 최소분산 불편추정량, examples of UMVU estimators, UMVU estimators for standard models]
kind: proposition
field: statistics
msc: ["62F10"]
level: undergrad
summary: 베르누이, 포아송, 정규, 지수 표본에서 자연통계량의 함수로 최소분산 불편추정량을 구하고 그 분산을 계산한다. 균등분포의 최댓값으로 만든 추정량은 직접 증명한다. 불편추정량이 없는 양, 하나뿐인 불편추정량이 쓸모없는 양, 불편추정량의 분산이 모두 없는 양도 나온다.
requires: [lehmann-scheffe-theorem, completeness-of-exponential-families, exponential-family, estimator-bias-and-mean-squared-error, statistical-model, sufficiency-examples, normal-distribution, normal-sample-theorem, gamma-and-beta-densities, gamma-functional-equation, binomial-distribution, poisson-distribution, variances-of-standard-distributions, sums-of-binomial-poisson-geometric, expectation-from-distribution, exponential-power-series, roots-of-polynomial-function, coefficients-of-polynomial-function, integral-on-an-open-set, probability-density-on-an-open-set, expectation-with-respect-to-a-density]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "10.3절 Worked Examples, Example 10.11–10.14 (p.79), Example 10.16 (p.80); 9.3절 Worked Examples, Example 9.14 (p.73)"
    checked: original
    note: "이항 표본의 p 와 p(1−p), 균등분포의 최댓값, 정규표본의 표본평균과 표본분산, 포아송 표본에서 값이 k 일 확률의 최소분산 불편추정량을 레만–셰페 정리로 얻는다. (1)의 (i)과 (ii), (2)의 (ii)에서 a = −1 인 경우, (3)의 추정량은 이것과 같다. 예시 '포아송 표본에서 값이 1 일 확률' 은 Example 10.16 에서 k = 1 인 경우이다. 출처는 조건부 확률로 얻고 이 항목은 평균을 계산해 확인한다. (5)는 출처가 완비와 레만–셰페 정리로 얻은 것을, 균등분포의 식에서 바로 증명한 것이다."
  - ref: guney-theory-of-statistics
    loc: "10.2절 Main Theorems and Proofs, Remark 10.6 (p.78)"
    checked: original
    note: "완비 충분통계량의 함수 가운데 평균이 맞는 것을 찾는 길과, 아무 불편추정량이나 조건부 기댓값으로 고치는 길을 견준다. 이 항목의 (1)–(4)는 앞의 길로 간다."
  - ref: guney-theory-of-statistics
    loc: "10.7절 Exercises, Exercise 10.1 (p.82)과 부록 B 의 풀이 (p.227); 8.3절 Worked Examples, Example 8.14 (p.66)"
    checked: original
    note: "Exercise 10.1 은 지수표본에서 λ 와 1/λ 의 최소분산 불편추정량을 묻고, 풀이의 답은 (4)의 (i), (ii)의 추정량과 같다. Example 8.14 는 합의 역수와 그 제곱의 평균에서 λ 의 추정량이 불편이고 분산이 λ²/(n − 2) 임을 얻는다. (4)의 (ii)와 같은 계산이다."
  - ref: guney-theory-of-statistics
    loc: "7.7절 Exercises, Exercise 7.1, Exercise 7.2 (p.61)와 부록 B 의 풀이 (p.224–225); 10.5절 Comments and Notes, Remark 10.17 (p.81–82); 7.3절 Worked Examples, Example 7.15 (p.58)"
    checked: original
    note: "Exercise 7.2 는 포아송 관측값 하나에서 exp(−2λ) 의 불편추정량이 (−1)^X 뿐임을 보이고 왜 불합리한지 묻는 문제이며, 풀이는 그 평균제곱오차 1 − exp(−4λ) 를 편향이 있는 추정량 exp(−2X) 의 것과 견준다. (2)의 (iii)과 같고, 반례 '상수보다 못한 최소분산 불편추정량' 은 상수 0 과 견준다. Exercise 7.1 의 풀이는 포아송 표본의 표본평균이 λ 의 최소분산 불편추정량이라고 적는다((2)의 (i)). Remark 10.17 은 최소분산 불편추정량이 평균제곱오차에서 질 수 있다는 것을 Example 7.15 의 표본분산으로 든다. 반례 '분산이 가장 작아도 평균제곱오차가 가장 작지는 않다' 와 같은 대상이다."
  - ref: guney-theory-of-statistics
    loc: "7.3절 Worked Examples, Example 7.16, Example 7.18 (p.58); 9.7절 Exercises, Exercise 9.3 (p.75)과 부록 B 의 풀이 (p.226); 18.7절 Exercises, Exercise 18.4 (p.159)와 부록 B 의 풀이 (p.233)"
    checked: original
    note: "Example 7.16 은 구간 (0, θ) 위의 균등분포에서 표본평균의 두 배와 최댓값으로 만든 추정량들의 평균제곱오차를 견준다. 예시 '균등분포에서 두 추정량의 분산' 과 같은 두 추정량이 들어 있다. Example 7.18 은 이항분포에서 추정량의 기댓값이 차수가 n 이하인 다항식이라는 것으로 1/p 의 불편추정량이 없음을 보인다. 확인 질문 '베르누이 표본에서 불편추정량이 있는 양은 어떤 것인가요?' 와 (1)의 (iii)이 같은 발상이다. Exercise 9.3 은 베르누이 표본에서 p² 의 추정량을 처음 두 관측값의 곱에서 얻는다. Exercise 18.4 와 풀이는 정규표본에서 μ² 의 최소분산 불편추정량으로 확인 질문 '정규표본에서 μ² 의 최소분산 불편추정량은 무엇인가요?' 의 답과 같은 식을 준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 표본의 모형, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이고, 추정량, 불편추정량, 평균제곱오차는 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. 최소분산 불편추정량은 [[lehmann-scheffe-theorem|레만–셰페 정리]]의 것이다. $n$은 자연수이고, 다음은 모두 크기 $n$인 표본의 모형에 관한 것이다. $0^0 = 1$로 둔다.

1. (베르누이 표본) $\Theta = (0, 1)$이고 $p_\theta$가 성공 확률이 $\theta$인 [[binomial-distribution|베르누이 분포]]이며 $T(x) = x(1) + \cdots + x(n)$이라 하자.
   - (i) $T/n$은 $\theta$의 최소분산 불편추정량이고 분산은 $\theta(1 - \theta)/n$이다.
   - (ii) $n \ge 2$이면 $\dfrac{T(n - T)}{n(n - 1)}$는 $\theta(1 - \theta)$의 최소분산 불편추정량이다. 이것은 $\tfrac{1}{n-1}\sum_{i=1}^{n} (x(i) - T/n)^2$과 같다.
   - (iii) $n = 1$이면 $\theta(1 - \theta)$의 불편추정량은 없다.
2. (포아송 표본) $\Theta = (0, \infty)$이고 $p_\lambda$가 [[poisson-distribution|포아송분포]] $\psi_\lambda$이며 $T(x) = x(1) + \cdots + x(n)$이라 하자.
   - (i) $T/n$은 $\lambda$의 최소분산 불편추정량이고 분산은 $\lambda/n$이다.
   - (ii) $a$가 실수이면 $(1 + a/n)^T$은 $e^{a\lambda}$의 최소분산 불편추정량이고 분산은 $e^{2a\lambda}\bigl(e^{a^2\lambda/n} - 1\bigr)$이다.
   - (iii) $n = 1$이면 $e^{-2\lambda}$의 불편추정량은 $x$에서의 값이 $(-1)^{x(1)}$인 것 하나뿐이다. 그 값은 $1$과 $-1$이고 분산은 $1 - e^{-4\lambda}$이다.
3. (정규표본) $\Theta = \mathbb{R} \times (0, \infty)$이고 $p_{\mu,\sigma}$가 [[normal-distribution|정규밀도]] $\varphi_{\mu,\sigma^2}$라 하자.
   - (i) 표본평균 $\overline{X}_n$은 $\mu$의 최소분산 불편추정량이고 분산은 $\sigma^2/n$이다.
   - (ii) $n \ge 2$이면 $V_n = \tfrac{1}{n-1}\sum_{i=1}^{n} (x_i - \overline{X}_n)^2$은 $\sigma^2$의 최소분산 불편추정량이고 분산은 $2\sigma^4/(n - 1)$이다.
4. (지수표본) $\Theta = (0, \infty)$이고 $p_\lambda(x) = \lambda e^{-\lambda x}$가 $(0, \infty)$ 위의 [[gamma-and-beta-densities|지수밀도]]이며 $T(x) = x_1 + \cdots + x_n$이라 하자.
   - (i) $T/n$은 $1/\lambda$의 최소분산 불편추정량이고 분산은 $1/(n\lambda^2)$이다.
   - (ii) $n \ge 2$이면 $(n - 1)/T$는 $\lambda$의 불편추정량이다. $n \ge 3$이면 이것은 $\lambda$의 최소분산 불편추정량이고 분산은 $\lambda^2/(n - 2)$이다.
   - (iii) $n = 2$이면 $\lambda$의 불편추정량은 있지만, 어떤 불편추정량도 어느 $\lambda$에서도 분산이 없다. 따라서 $\lambda$의 최소분산 불편추정량은 없다.
5. (균등분포의 최댓값) $\Theta = (0, \infty)$이고 $p_\theta$는 $(0, \theta)$에서 $1/\theta$, $[\theta, \infty)$에서 $0$인 $(0, \infty)$ 위의 밀도라 하자. $M(x)$를 $x_1, \dots, x_n$ 가운데 가장 큰 수라 하면 $\tfrac{n+1}{n}M$은 $\theta$의 최소분산 불편추정량이고 분산은 $\theta^2/(n(n + 2))$이다.
:::

:::english
Statistical models, the model of a sample, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, estimators, unbiased estimators and mean squared errors are those of the corresponding entries. Uniformly minimum variance unbiased (UMVU) estimators are those of the entry on the Lehmann–Scheffé theorem. Let $n$ be a natural number. All of the following concern the model of a sample of size $n$. We put $0^0 = 1$.

1. (Bernoulli samples) Let $\Theta = (0, 1)$, let $p_\theta$ be the Bernoulli distribution with success probability $\theta$, and let $T(x) = x(1) + \cdots + x(n)$.
   - (i) $T/n$ is a UMVU estimator of $\theta$ and has variance $\theta(1 - \theta)/n$.
   - (ii) If $n \ge 2$, then $\dfrac{T(n - T)}{n(n - 1)}$ is a UMVU estimator of $\theta(1 - \theta)$. It is equal to $\tfrac{1}{n-1}\sum_{i=1}^{n} (x(i) - T/n)^2$.
   - (iii) If $n = 1$, then $\theta(1 - \theta)$ has no unbiased estimator.
2. (Poisson samples) Let $\Theta = (0, \infty)$, let $p_\lambda$ be the Poisson distribution $\psi_\lambda$, and let $T(x) = x(1) + \cdots + x(n)$.
   - (i) $T/n$ is a UMVU estimator of $\lambda$ and has variance $\lambda/n$.
   - (ii) If $a$ is a real number, then $(1 + a/n)^T$ is a UMVU estimator of $e^{a\lambda}$ and has variance $e^{2a\lambda}\bigl(e^{a^2\lambda/n} - 1\bigr)$.
   - (iii) If $n = 1$, then the only unbiased estimator of $e^{-2\lambda}$ is the one with value $(-1)^{x(1)}$ at $x$. Its values are $1$ and $-1$, and its variance is $1 - e^{-4\lambda}$.
3. (Normal samples) Let $\Theta = \mathbb{R} \times (0, \infty)$ and let $p_{\mu,\sigma}$ be the normal density $\varphi_{\mu,\sigma^2}$.
   - (i) The sample mean $\overline{X}_n$ is a UMVU estimator of $\mu$ and has variance $\sigma^2/n$.
   - (ii) If $n \ge 2$, then $V_n = \tfrac{1}{n-1}\sum_{i=1}^{n} (x_i - \overline{X}_n)^2$ is a UMVU estimator of $\sigma^2$ and has variance $2\sigma^4/(n - 1)$.
4. (Exponential samples) Let $\Theta = (0, \infty)$, let $p_\lambda(x) = \lambda e^{-\lambda x}$ be the exponential density on $(0, \infty)$, and let $T(x) = x_1 + \cdots + x_n$.
   - (i) $T/n$ is a UMVU estimator of $1/\lambda$ and has variance $1/(n\lambda^2)$.
   - (ii) If $n \ge 2$, then $(n - 1)/T$ is an unbiased estimator of $\lambda$. If $n \ge 3$, then it is a UMVU estimator of $\lambda$ and has variance $\lambda^2/(n - 2)$.
   - (iii) If $n = 2$, then $\lambda$ has unbiased estimators, but no unbiased estimator has a variance at any $\lambda$. Hence $\lambda$ has no UMVU estimator.
5. (The maximum of uniform samples) Let $\Theta = (0, \infty)$ and let $p_\theta$ be the density on $(0, \infty)$ equal to $1/\theta$ on $(0, \theta)$ and to $0$ on $[\theta, \infty)$. Let $M(x)$ be the largest of $x_1, \dots, x_n$. Then $\tfrac{n+1}{n}M$ is a UMVU estimator of $\theta$ and has variance $\theta^2/(n(n + 2))$.
:::

## 직관

레만–셰페 정리가 있으면 가장 좋은 불편추정량을 찾는 일은 식을 푸는 일이 됩니다. 자연통계량 $T$의 함수 $\delta(T)$ 가운데 평균이 알고 싶은 양과 같은 것을 하나 찾으면 끝입니다. 모든 추정량을 견줄 필요가 없습니다. 익숙한 표본평균과 표본분산이 정규표본에서 가장 좋은 불편추정량이라는 것도 이렇게 나옵니다.

불편이라는 조건은 생각보다 까다롭습니다. 동전을 한 번 던져서는 $\theta(1 - \theta)$를 편향 없이 추정할 수 없습니다. 포아송 관측값 하나로 $e^{-2\lambda}$를 추정할 때는 불편추정량이 있기는 하지만 $1$과 $-1$만 말하는 추정량입니다. $0$과 $1$ 사이의 수를 추정하면서 $-1$이라고 답하는 셈입니다. 가장 좋은 불편추정량이라는 말이 쓸 만한 추정량이라는 뜻은 아닙니다.

균등분포의 족은 지수족이 아닙니다. 밀도가 $0$이 아닌 구간이 모수에 따라 달라지기 때문입니다. 대신 바로 이 점을 쓸 수 있습니다. 모든 $\theta$에서 $(0, \theta)^n$ 위의 적분이 $0$인 함수는, $M$이 어느 범위에 있는 점들 위에서도 적분이 $0$입니다.

## 증명

:::idea
(1)–(4)는 지수족이므로 $T$의 함수 하나가 불편추정량인지와 그 분산만 계산하면 됩니다. (5)는 $M$을 $\{M \ge s\}$의 지시함수의 합으로 어림하여, $0$의 불편추정량과 $M$의 곱의 평균이 $0$임을 보입니다.
:::

:::hint[힌트 1]
포아송 표본의 합 $T$는 모수가 $n\lambda$인 포아송분포를 따릅니다. 실수 $r$에서 $r^T$의 평균은 무엇인가요?
:::

:::hint[힌트 2]
(4)의 (iii)에서는 $1/T$의 제곱의 평균이 $\infty$라는 것과 레만–셰페 정리의 (4)의 (ii)를 함께 보세요.
:::

:::proof
**1의 증명.** [[exponential-family|지수족]]의 (5)의 (i)에서 이항분포의 $n$이 $1$인 경우가 베르누이 분포의 족이고, 자연모수의 값 전체는 $\mathbb{R}$이다. [[completeness-of-exponential-families|지수족의 완비성]]의 (3)에 의해 $T$는 완비 충분통계량이다. 표본공간이 유한집합이므로 모든 추정량의 분산이 있다. 따라서 레만–셰페 정리의 (2)의 (iii)에 의해 $T$의 함수인 불편추정량은 최소분산 불편추정량이다.

(i) 베르누이 분포의 평균은 $\theta$, 분산은 $\theta(1 - \theta)$이므로([[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)) 추정량의 편향과 평균제곱오차의 (3)의 (i)에서 나온다.

(ii) $x(i)$는 $0$이나 $1$이므로 $x(i)^2 = x(i)$이고
$$
\begin{aligned}
\sum_{i=1}^{n} \Bigl(x(i) - \frac{T}{n}\Bigr)^2 &= T - \frac{T^2}{n} \\
&= \frac{T(n - T)}{n}
\end{aligned}
$$
이다. $n - 1$로 나눈 것은 표본분산이므로 추정량의 편향과 평균제곱오차의 (3)의 (ii)에 의해 $\theta(1 - \theta)$의 불편추정량이다.

(iii) $W$가 불편추정량이고 $x(1) = 0$, $x(1) = 1$일 때의 값이 $w_0$, $w_1$이라 하자. 모든 $\theta \in (0, 1)$에서 $w_0(1 - \theta) + w_1\theta = \theta - \theta^2$이다. $\theta^2 + (w_1 - w_0 - 1)\theta + w_0$은 $(0, 1)$의 서로 다른 세 점에서 $0$이므로 [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (2)에 의해 영함수이다. 그런데 $\theta^2$의 계수가 $1$이므로 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (2)에 모순이다.

**2의 증명.** 지수족의 (5)의 (ii)에 의해 자연모수의 값 전체는 $\mathbb{R}$이므로 $T$는 완비 충분통계량이다. [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (2)에 의해 $T$는 $\psi_{n\lambda}$를 따른다.

(i) 포아송분포 $\psi_\lambda$의 평균과 분산은 모두 $\lambda$이므로(여러 분포의 분산의 (3)) 추정량의 편향과 평균제곱오차의 (3)의 (i)과 레만–셰페 정리의 (2)의 (iii)에서 나온다.

(ii) $r$가 실수이면 [[expectation-from-distribution|분포로 구하는 기댓값]]의 (2)와 [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $r^T$의 기댓값이 있고
$$
\begin{aligned}
\mathbb{E}_\lambda(r^T) &= \sum_{t=0}^{\infty} r^t\,\frac{e^{-n\lambda}(n\lambda)^t}{t!} \\
&= e^{n\lambda(r - 1)}
\end{aligned}
$$
이다. $r = 1 + a/n$이면 이 값은 $e^{a\lambda}$이다. $r^2$에 대한 같은 식에서
$$
\begin{aligned}
\mathbb{E}_\lambda(r^{2T}) &= e^{n\lambda(r^2 - 1)} \\
&= e^{2a\lambda + a^2\lambda/n}
\end{aligned}
$$
이므로 분산이 있고 그 값은 적은 대로이다. 레만–셰페 정리의 (2)의 (iii)을 쓴다.

(iii) $n = 1$이면 모든 추정량은 $T(x) = x(1)$의 함수이다. (ii)에서 $a = -2$로 두면 $(-1)^T$은 불편추정량이고 분산은 $e^{-4\lambda}(e^{4\lambda} - 1) = 1 - e^{-4\lambda}$이다. $W$가 불편추정량이면 레만–셰페 정리의 (2)의 (i)에 의해 $P_\lambda(W = (-1)^T) = 1$이다. $\lambda > 0$이면 표본공간의 모든 점의 확률이 양수이므로([[poisson-distribution|포아송분포]]의 (1)) $W$와 $(-1)^T$은 모든 점에서 같다.

**3의 증명.** 지수족의 (6)의 (i)과 (2)에 의해 표본의 모형은 자연통계량이 $T_n(x) = (\sum x_i, \sum x_i^2)$이고 자연모수의 값 전체가 $\mathbb{R}^2$의 열린집합 $\{\eta_2 < 0\}$인 연속형 지수족이다. 레만–셰페 정리의 (4)를 $S = \mathbb{R}^2$로 쓴다.

(i) $\overline{X}_n = \delta(T_n)$이고 $\delta(t) = t_1/n$은 연속이다. 정규분포의 (4)와 (1)에 의해 $\overline{X}_n$의 평균은 $\mu$, 분산은 $\sigma^2/n$이다.

(ii) $\sum (x_i - \overline{X}_n)^2 = \sum x_i^2 - (\sum x_i)^2/n$이므로 $V_n = \delta(T_n)$이고 $\delta(t) = (t_2 - t_1^2/n)/(n - 1)$은 연속이다. [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (5)의 (i)에 의해 $V_n$의 평균은 $\sigma^2$, 분산은 $2\sigma^4/(n - 1)$이다.

**4의 증명.** $p_\lambda(x) = e^{-\lambda x + \ln \lambda}$이므로 지수족의 (1)의 (ii)에 의해 자연통계량이 $x$이고 자연모수가 $-\lambda$인 지수족이며, 자연모수의 값 전체는 $(-\infty, 0)$이다. 표본의 모형의 자연통계량은 $T$이다. 레만–셰페 정리의 (4)를 $S = (0, \infty)$로 쓴다. 감마밀도와 베타밀도의 (7)의 (ii)에 의해 $T$는 $\gamma_{n,\lambda}$를 밀도로 가진다($n = 1$이면 $T(x) = x$이므로 분명하다). 그 (4)와 [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (1)에 의해
$$
\begin{aligned}
\mathbb{E}_\lambda(T) &= \frac{n}{\lambda}, \\
\mathbb{E}_\lambda(T^2) &= \frac{n(n + 1)}{\lambda^2}, \\
\mathbb{E}_\lambda(T^{-1}) &= \frac{\lambda}{n - 1} \quad (n \ge 2), \\
\mathbb{E}_\lambda(T^{-2}) &= \frac{\lambda^2}{(n - 1)(n - 2)} \quad (n \ge 3)
\end{aligned}
$$
이고, $n = 2$이면 $\mathbb{E}_\lambda(T^{-2}) = \infty$이다.

(i) $T/n$의 평균은 $1/\lambda$, 분산은 $\frac{1}{n^2} \cdot \frac{n}{\lambda^2} = \frac{1}{n\lambda^2}$이고 $t/n$은 연속이다.

(ii) $(n - 1)/t$는 $(0, \infty)$에서 연속이고 $(n - 1)/T$의 평균은 $\lambda$이다. $n \ge 3$이면 분산은
$$
\begin{aligned}
&\frac{(n - 1)\lambda^2}{n - 2} - \lambda^2 = \frac{\lambda^2}{n - 2}
\end{aligned}
$$
이다.

(iii) $n = 2$이면 $1/T$은 불편추정량이고 모든 $\lambda$에서 분산이 없다. 어떤 불편추정량 $W$가 어떤 $\lambda$에서 분산이 있다면 레만–셰페 정리의 (4)의 (ii)에 의해 그 $\lambda$에서 $1/T$의 분산도 있어야 하므로 모순이다. 최소분산 불편추정량은 정의에 의해 모든 $\lambda$에서 분산이 있어야 한다.

**5의 증명.** $\delta = \tfrac{n+1}{n}M$이 불편추정량이고 분산이 적은 대로인 것은 [[sufficiency-examples|포아송 표본, 균등분포의 최댓값, 순서통계량]]의 (2)의 (iii)이다. $W$가 $\theta$의 불편추정량이고 $\theta_0 > 0$에서 분산이 있다고 하자. $D = W - \delta$로 두면 모든 $\theta$에서 $\mathbb{E}_\theta(|D|) < \infty$이고 $\mathbb{E}_\theta(D) = 0$이며, $\theta_0$에서 $D$의 분산이 있다.

$s > 0$이면 $p_s^{(n)}$은 $\{M < s\}$에서 $s^{-n}$이고 다른 곳에서 $0$이므로, $\mathbb{E}_s(D) = 0$은 $\int_{(0,\infty)^n} D\,\chi_{\{M < s\}} = 0$이라는 뜻이다. $0 < s < \theta_0$이면 $\chi_{\{M < s\}}\,p_{\theta_0}^{(n)} = \theta_0^{-n}\chi_{\{M < s\}}$이므로
$$
\begin{aligned}
&\mathbb{E}_{\theta_0}(D\,\chi_{\{M \ge s\}}) \\
&\quad = \mathbb{E}_{\theta_0}(D) \\
&\qquad - \theta_0^{-n}\int_{(0,\infty)^n} D\,\chi_{\{M < s\}} = 0
\end{aligned}
$$
이다. $\{M < s\} = (0, s)^n$은 조르당 가측이므로 사건이고([[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (3)), 위의 함수들은 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv)).

$N \ge 2$가 자연수일 때
$$
M_N = \frac{\theta_0}{N}\sum_{j=1}^{N-1} \chi_{\{M \ge j\theta_0/N\}}
$$
으로 두자. 앞의 식에 의해 $\mathbb{E}_{\theta_0}(D\,M_N) = 0$이다. $0 < M(x) < \theta_0$이면 합은 $j\theta_0/N \le M(x)$인 자연수 $j$의 개수이므로 $0 \le M(x) - M_N(x) < \theta_0/N$이다. $M(x) \ge \theta_0$인 점에서는 $p_{\theta_0}^{(n)}(x) = 0$이다. 따라서 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (1)과 (2)의 (i)에 의해
$$
\begin{aligned}
&|\mathbb{E}_{\theta_0}(D\,M)| \\
&\quad = |\mathbb{E}_{\theta_0}(D\,(M - M_N))| \\
&\quad \le \frac{\theta_0}{N}\,\mathbb{E}_{\theta_0}(|D|)
\end{aligned}
$$
이다. $N$은 얼마든지 클 수 있으므로 $\mathbb{E}_{\theta_0}(D\,M) = 0$이고 $\mathbb{E}_{\theta_0}(D\,\delta) = 0$이다. $W = \delta + D$이고 $\mathbb{E}_{\theta_0}(D) = 0$이므로
$$
\begin{aligned}
&\operatorname{Var}_{\theta_0}(W) \\
&\quad = \operatorname{Var}_{\theta_0}(\delta) + \mathbb{E}_{\theta_0}(D^2) \\
&\quad \ge \operatorname{Var}_{\theta_0}(\delta)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[균등분포에서 두 추정량의 분산]
(5)의 표본에서 $2\overline{X}_n$도 $\theta$의 불편추정량입니다. $X_1$의 분산이 $\theta^2/12$이므로 $2\overline{X}_n$의 분산은 $\theta^2/(3n)$입니다. $\tfrac{n+1}{n}M$의 분산 $\theta^2/(n(n + 2))$과 견주면 $n = 1$에서는 두 추정량이 $2X_1$로 같고, $n = 10$에서는 $\theta^2/30$과 $\theta^2/120$으로 네 배 차이가 납니다. 비는 $(n + 2)/3$이므로 표본이 커질수록 차이가 벌어집니다.
:::

:::example[포아송 표본에서 값이 1 일 확률]
$n \ge 2$일 때 $\psi_\lambda(1) = \lambda e^{-\lambda}$의 최소분산 불편추정량을 구해 봅시다. $r = 1 - 1/n > 0$이라 하면 $T r^{T-1}$의 평균은
$$
\begin{aligned}
&\sum_{t=1}^{\infty} t\,r^{t-1}\,\frac{e^{-n\lambda}(n\lambda)^t}{t!} \\
&\quad = n\lambda\,e^{-n\lambda}\,e^{n\lambda r} \\
&\quad = n\lambda\,e^{-\lambda}
\end{aligned}
$$
입니다. 따라서
$$
\frac{T}{n}\Bigl(1 - \frac{1}{n}\Bigr)^{T-1}
$$
은 $\lambda e^{-\lambda}$의 불편추정량입니다. 값의 절댓값이 $T$ 이하이므로 분산이 있고, $T$의 함수이므로 최소분산 불편추정량입니다. 이 값은 물건 $T$개를 하나씩 서로 독립으로 $n$개의 칸 가운데 하나에 같은 확률로 넣을 때, 첫 칸에 꼭 하나가 들어갈 확률입니다.
:::

:::counterexample[분산이 가장 작아도 평균제곱오차가 가장 작지는 않다]
정규표본에서 $n \ge 2$일 때 $V_n$의 분산은 $r\sigma^4$이고 $r = 2/(n - 1)$입니다. [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (2)의 (ii)에 의해 $V_n$에 $1/(1 + r) = (n - 1)/(n + 1)$을 곱한
$$
\frac{1}{n + 1}\sum_{i=1}^{n} (x_i - \overline{X}_n)^2
$$
의 평균제곱오차는 $2\sigma^4/(n + 1)$이고, 모든 $\sigma$에서 $V_n$의 $2\sigma^4/(n - 1)$보다 작습니다. 이 추정량은 편향이 있으므로 (3)과 어긋나지 않습니다. (5)에서도 $\tfrac{n+2}{n+1}M$의 평균제곱오차 $\theta^2/(n + 1)^2$이 $\theta^2/(n(n + 2))$보다 작습니다.
:::

:::counterexample[상수보다 못한 최소분산 불편추정량]
(2)의 (iii)의 추정량 $(-1)^{x(1)}$의 평균제곱오차는 $1 - e^{-4\lambda}$입니다. 자료를 보지 않고 늘 $0$이라고 답하는 추정량의 평균제곱오차는 $e^{-4\lambda}$입니다. $e^{-4\lambda} < 1/2$, 곧 $\lambda > (\ln 2)/4$이면 뒤의 것이 더 작습니다. 불편추정량이 하나뿐이라서 최소분산이 된 것이지, 좋은 추정량이라서가 아닙니다.
:::

## 확인 질문

:::check[정규표본에서 μ² 의 최소분산 불편추정량은 무엇인가요?]
$n \ge 2$이면 $\overline{X}_n^2 - V_n/n$입니다. $\overline{X}_n^2$의 평균은 $\mu^2 + \sigma^2/n$이고 $V_n/n$의 평균은 $\sigma^2/n$이기 때문입니다. 이것은 $T_n$의 연속함수이고, $\overline{X}_n^2$과 $V_n$의 분산이 모두 있으므로 분산이 있습니다. 다만 $\mu^2$은 $0$ 이상인데 이 추정량은 음수인 값도 가집니다.
:::

:::check[베르누이 표본에서 불편추정량이 있는 양은 어떤 것인가요?]
$\theta$에 관한 차수가 $n$ 이하인 다항함수로 적을 수 있는 양뿐입니다. 추정량 $W$의 평균은 $W(x)\,\theta^{T(x)}(1 - \theta)^{n - T(x)}$을 표본공간의 $2^n$개의 점에서 더한 것이므로 그런 다항함수입니다. 거꾸로 $1 \le j \le n$이면 $x(1) \cdots x(j)$의 평균이 $\theta^j$이므로, 상수와 이것들의 일차결합으로 그런 다항함수를 모두 얻습니다.
:::
