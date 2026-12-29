---
title: 최대우도추정의 점근 정규성
title_en: Asymptotic Normality of Maximum Likelihood in an Exponential Family
aliases: [최대우도추정량의 점근 정규성, 점근 정규성, 월드 신뢰구간, 윌크스의 정리의 가장 작은 경우, 델타 방법, asymptotic normality of the MLE, Wald confidence interval, "Wilks' theorem"]
kind: theorem
field: statistics
msc: ["62F12", "60F05"]
level: undergrad
summary: "이산형인 한 모수 지수족에서 표본이 커지면, 최대우도추정값과 참 모수의 차에 표본의 피셔 정보량의 제곱근을 곱한 것이 표준정규 누적함수로 분포수렴한다는 것을 중심극한정리로 증명한다. 모수의 함수로 옮긴 꼴, 정보량도 추정값으로 바꾼 신뢰구간, 최대 로그우도와 참 모수의 로그우도의 차의 두 배가 자유도 1 인 카이제곱분포의 확률로 가는 것을 함께 얻는다."
requires: [likelihood-in-an-exponential-family, maximum-likelihood-estimator, equality-in-cramer-rao, exponential-family, fisher-information, statistical-model, central-limit-theorem, weak-law-of-large-numbers, convergence-in-distribution, convergence-in-probability, perturbation-of-convergence-in-distribution, standard-normal-cumulative-function, independent-random-variables, random-variable-and-its-distribution, expectation-from-distribution, variance, chi-squared-distribution, normal-distribution, derivative, derivative-of-inverse-function, differentiable-implies-continuous, chain-rule, continuous-function, composition-of-continuous-functions, power-function-is-continuous, taylor-theorem, binomial-distribution, poisson-distribution, sufficiency-examples, limit-of-compound-interest]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "12.3절 Asymptotic Normality, Theorem 12.6 (p.91–92), Corollary 12.7 (p.92); 12.4절 The Delta Method, Theorem 12.8 (p.92); 12.7절, Example 12.22 (p.97); 15.2절, Theorem 15.5 (p.123)"
    checked: original
    note: "Theorem 12.6 은 정칙 조건과 로그우도의 셋째 도함수를 누르는 함수가 있다는 조건 아래, 일치하는 우도방정식의 해가 점근 정규임을 우도방정식을 참 모수에서 펼쳐 증명한다. 이 항목은 이산형인 한 모수 지수족만 다루고, 최대우도추정값이 표본평균의 함수라는 것에 중심극한정리를 바로 쓴다. Corollary 12.7 이 (3), Theorem 12.8 의 증명 방법이 (1)과 (2)에서 쓰는 방법이다. Theorem 15.5 는 모수가 여럿인 윌크스의 정리이고 증명은 모수가 하나인 경우만 적는다. (4)는 그 경우를 지수족에서 증명한 것이다. Example 12.22 는 오즈의 점근분산을 델타 방법으로 구한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "6강 1절 Consistency and asymptotic normality, Theorem 2 (p.2–3), Example 3 (p.3–4)"
    checked: original
    note: "Theorem 2 가 같은 정리의 일반적인 꼴이고, 증명은 개요만 적는다. Example 3 은 균등분포의 최댓값에 표본의 크기를 곱한 오차가 지수분포로 수렴한다는 것을 계산해, 매끄러움이 없으면 점근 정규성이 깨질 수 있음을 보인다. 이 항목의 반례가 같은 모형이다."
  - ref: guney-theory-of-statistics
    loc: "12.9절 Remark 12.31 (p.103); 15.3절 Example 15.8 (p.124)"
    checked: original
    note: "Example 15.8 은 포아송 표본에서 로그우도의 차의 두 배를 적고 카이제곱분포로 어림한다. (4)의 예이다. Remark 12.31 은 오즈의 추정량이 유한한 표본에서 기댓값이 무한대이면서도 점근분포를 가진다고 적고, 확인 질문 '이 정리에서 최대우도추정량의 분산이 1/(nI) 로 간다고 할 수 있나요?'가 이와 같은 발상이다. Example 12.22 가 다루는 오즈의 로그가 예시 '동전의 로그오즈에 대한 신뢰구간'의 모수이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "6강 1절, Example 1 (p.3); 10강 1절 Theorem 1 (p.2), Example 2 (p.3), 2절 Wald test (p.3–6); 11강 3절 Example 3 (p.6–7)"
    checked: original
    note: "10강의 Theorem 1 은 모수가 하나이고 귀무가설이 점 하나일 때 로그우도의 차의 두 배가 자유도 1 의 카이제곱분포로 수렴한다는 것이고, (4)가 지수족에서 이것이다. Example 2 는 포아송 표본에서의 식이다. 2절은 정보량을 추정량으로 바꾸어 표준화한 오차가 표준정규분포로 수렴한다는 것을 쓰고, (3)이 이와 같은 꼴이다. 6강의 Example 1 은 최대우도추정량이 평균을 가지지 않아도 점근 정규일 수 있음을 보이고, 확인 질문 '이 정리에서 최대우도추정량의 분산이 1/(nI) 로 간다고 할 수 있나요?'가 이와 같은 발상이다. 11강의 Example 3 은 베르누이 표본에서 오즈의 근사 신뢰구간과, 로그우도의 차로 만든 신뢰집합을 구한다. 예시 '동전의 로그오즈에 대한 신뢰구간'은 오즈의 로그를 다룬다."
  - ref: statproofbook
    loc: "P/llr-wilks (Wilks' theorem for nested regular models); P/ci-wilks (Construction of confidence intervals using Wilks' theorem)"
    checked: original
    note: "P/llr-wilks 는 모수가 여럿인 매끄러운 모형에서 로그우도의 차의 두 배가 카이제곱분포로 수렴한다는 것이고, P/ci-wilks 는 그것으로 근사 신뢰집합을 만든다. (4)는 모수가 하나인 지수족의 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 표본의 모형 $\mathcal{X}^n$, $P^{(n)}$은 [[statistical-model|통계모형과 통계량]]의 것이고, 지수족과 정규화 함수 $K$, 자연 꼴은 [[exponential-family|지수족]]의 것이다. $J$, $(p_\eta)$, $\overline{T}_n$, $V = K'(J)$와 역함수 $\hat\eta : V \to J$는 [[likelihood-in-an-exponential-family|한 모수 지수족의 최대우도추정]]의 것이다. 곧 $J$는 열린구간이고, $(p_\eta)$는 모수 집합이 $J$인 자연 꼴의 한 모수 지수족이며, 모든 $\eta \in J$에서 $K''(\eta) > 0$이다. 여기서는 이에 더해 모형이 **이산형**이라고 하고 $\eta_0 \in J$를 정한다. [[equality-in-cramer-rao|크라메르–라오 부등식의 등호와 지수족]]의 (2)의 (i)에 의해 $K''(\eta_0)$은 $\eta_0$에서의 [[fisher-information|피셔 정보량]]이다.

분포수렴은 [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 것이고 $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다. 자연수 $n$마다 이산 확률공간으로 $(\mathcal{X}^n, p_{\eta_0}^{(n)})$을 잡고, 그 확률 $P_{\eta_0}^{(n)}$을 $P_n$으로 쓴다. 아래의 확률변수는 모두 이 공간 위의 것이다.

**약속.** 자연수 $n$마다 확률변수 $\hat\eta_n : \mathcal{X}^n \to \mathbb{R}$가 정해져 있고, $\overline{T}_n(x) \in V$인 모든 $x$에서 $\hat\eta_n(x) = \hat\eta(\overline{T}_n(x))$라 하자. $\overline{T}_n(x) \notin V$인 $x$에서의 값은 무엇이어도 된다. 한 모수 지수족의 최대우도추정의 (1)에 의해, $p_{\eta_0}^{(n)}(x) > 0$이고 $\overline{T}_n(x) \in V$이면 $\hat\eta_n(x)$는 하나뿐인 최대우도추정값이고, $p_{\eta_0}^{(n)}(x) > 0$이고 $\overline{T}_n(x) \notin V$이면 최대우도추정값은 없다. $n$번째 항이 $P_n(\overline{T}_n \notin V)$인 수열은 $0$으로 수렴한다.

다음이 성립한다. (2)–(4)에 나오는 확률변수도 $\overline{T}_n(x) \in V$인 $x$에서만 식으로 정하고, 나머지 $x$에서의 값은 무엇이어도 된다.

1. (점근 정규성) $\sqrt{nK''(\eta_0)}\,(\hat\eta_n - \eta_0)$은 $\Phi$로 분포수렴한다.
2. (모수의 함수)
   - (i) $u : J \to \mathbb{R}$가 $\eta_0$에서 미분가능하고 $u'(\eta_0) \ne 0$이면
     $$
     \frac{\sqrt{nK''(\eta_0)}}{u'(\eta_0)}\,\bigl(u(\hat\eta_n) - u(\eta_0)\bigr)
     $$
     은 $\Phi$로 분포수렴한다.
   - (ii) (다른 모수) $\Theta$가 $\mathbb{R}$의 열린구간이고 $\phi : \Theta \to J$가 순단조이고 미분가능한 전단사이며 모든 $\theta$에서 $\phi'(\theta) \ne 0$이라 하자. $q_\theta = p_{\phi(\theta)}$로 두고, $\theta_0 = \phi^{-1}(\eta_0)$, $\hat\theta_n = \phi^{-1}(\hat\eta_n)$이라 하자. $I(\theta_0)$이 $(q_\theta)$의 $\theta_0$에서의 피셔 정보량이면 $\sqrt{nI(\theta_0)}\,(\hat\theta_n - \theta_0)$은 $\Phi$로 분포수렴한다.
3. (정보량도 추정하기)
   - (i) $\sqrt{nK''(\hat\eta_n)}\,(\hat\eta_n - \eta_0)$은 $\Phi$로 분포수렴한다.
   - (ii) $z$가 양의 실수이면, $\overline{T}_n(x) \in V$이고
     $$
     \begin{aligned}
     &|\hat\eta_n(x) - \eta_0| \\
     &\quad \le \frac{z}{\sqrt{nK''(\hat\eta_n(x))}}
     \end{aligned}
     $$
     인 $x$ 전체의 집합의 확률은 $n$이 커질 때 $\Phi(z) - \Phi(-z)$로 수렴한다.
4. (로그우도의 차) $\overline{T}_n(x) \in V$인 $x$에서
   $$
   \begin{aligned}
   &\Lambda_n(x) \\
   &\ = 2n\bigl(K(\eta_0) - K(\hat\eta_n(x)) \\
   &\quad - K'(\hat\eta_n(x)) \\
   &\qquad \cdot (\eta_0 - \hat\eta_n(x))\bigr)
   \end{aligned}
   $$
   로 둔다. $p_{\eta_0}^{(n)}(x) > 0$이면 이것은 최대우도추정값에서의 로그우도에서 $\eta_0$에서의 로그우도를 뺀 것의 두 배이다. 모든 양수 $c$에서
   $$
   \begin{aligned}
   &\lim_{n \to \infty} P_n(\Lambda_n \le c) \\
   &\quad = \Phi(\sqrt{c}) - \Phi(-\sqrt{c})
   \end{aligned}
   $$
   이다. 오른쪽은 자유도가 $1$인 [[chi-squared-distribution|카이제곱분포]] $\chi^2_1$을 따르는 통계량이 $c$ 이하일 확률이다.
:::

:::english
Statistical models, discrete type, and the sample model with $\mathcal{X}^n$, $P^{(n)}$ are those of the entry on statistical models, and exponential families, the log-partition function $K$ and the natural form are those of the entry on exponential families. $J$, $(p_\eta)$, $\overline{T}_n$, $V = K'(J)$ and the inverse function $\hat\eta : V \to J$ are those of the entry on maximum likelihood in a one-parameter exponential family. That is, $J$ is an open interval, $(p_\eta)$ is the one-parameter exponential family in natural form with parameter space $J$, and $K''(\eta) > 0$ for all $\eta \in J$. Here we assume in addition that the model is of **discrete type**, and we fix $\eta_0 \in J$. By (2)(i) of the entry on equality in the Cramér–Rao inequality, $K''(\eta_0)$ is the Fisher information at $\eta_0$.

Convergence in distribution is that of the entry on convergence in distribution to a continuous distribution function, and $\Phi$ is the standard normal cumulative distribution function. For each natural number $n$ we take the discrete probability space $(\mathcal{X}^n, p_{\eta_0}^{(n)})$ and write its probability $P_{\eta_0}^{(n)}$ as $P_n$. All random variables below are on this space.

**Convention.** For each natural number $n$ let a random variable $\hat\eta_n : \mathcal{X}^n \to \mathbb{R}$ be given with $\hat\eta_n(x) = \hat\eta(\overline{T}_n(x))$ for every $x$ with $\overline{T}_n(x) \in V$. Its values at $x$ with $\overline{T}_n(x) \notin V$ may be anything. By (1) of the entry on maximum likelihood in a one-parameter exponential family, if $p_{\eta_0}^{(n)}(x) > 0$ and $\overline{T}_n(x) \in V$, then $\hat\eta_n(x)$ is the only maximum likelihood estimate, and if $p_{\eta_0}^{(n)}(x) > 0$ and $\overline{T}_n(x) \notin V$, there is no maximum likelihood estimate. The sequence with $n$-th term $P_n(\overline{T}_n \notin V)$ converges to $0$.

The following hold. The random variables in (2)–(4) are also defined by their formulas only at $x$ with $\overline{T}_n(x) \in V$, and their values at the remaining $x$ may be anything.

1. (Asymptotic normality) $\sqrt{nK''(\eta_0)}\,(\hat\eta_n - \eta_0)$ converges in distribution to $\Phi$.
2. (Functions of the parameter)
   - (i) If $u : J \to \mathbb{R}$ is differentiable at $\eta_0$ and $u'(\eta_0) \ne 0$, then
     $$
     \frac{\sqrt{nK''(\eta_0)}}{u'(\eta_0)}\,\bigl(u(\hat\eta_n) - u(\eta_0)\bigr)
     $$
     converges in distribution to $\Phi$.
   - (ii) (Other parameters) Let $\Theta$ be an open interval of $\mathbb{R}$ and $\phi : \Theta \to J$ a strictly monotone differentiable bijection with $\phi'(\theta) \ne 0$ for all $\theta$. Put $q_\theta = p_{\phi(\theta)}$, $\theta_0 = \phi^{-1}(\eta_0)$ and $\hat\theta_n = \phi^{-1}(\hat\eta_n)$. If $I(\theta_0)$ is the Fisher information of $(q_\theta)$ at $\theta_0$, then $\sqrt{nI(\theta_0)}\,(\hat\theta_n - \theta_0)$ converges in distribution to $\Phi$.
3. (Estimating the information as well)
   - (i) $\sqrt{nK''(\hat\eta_n)}\,(\hat\eta_n - \eta_0)$ converges in distribution to $\Phi$.
   - (ii) If $z$ is a positive real number, the probability of the set of all $x$ with $\overline{T}_n(x) \in V$ and
     $$
     \begin{aligned}
     &|\hat\eta_n(x) - \eta_0| \\
     &\quad \le \frac{z}{\sqrt{nK''(\hat\eta_n(x))}}
     \end{aligned}
     $$
     converges to $\Phi(z) - \Phi(-z)$ as $n$ grows.
4. (Differences of log-likelihoods) At $x$ with $\overline{T}_n(x) \in V$ put
   $$
   \begin{aligned}
   &\Lambda_n(x) \\
   &\ = 2n\bigl(K(\eta_0) - K(\hat\eta_n(x)) \\
   &\quad - K'(\hat\eta_n(x)) \\
   &\qquad \cdot (\eta_0 - \hat\eta_n(x))\bigr).
   \end{aligned}
   $$
   If $p_{\eta_0}^{(n)}(x) > 0$, this is twice the log-likelihood at the maximum likelihood estimate minus the log-likelihood at $\eta_0$. For every positive number $c$
   $$
   \begin{aligned}
   &\lim_{n \to \infty} P_n(\Lambda_n \le c) \\
   &\quad = \Phi(\sqrt{c}) - \Phi(-\sqrt{c}).
   \end{aligned}
   $$
   The right-hand side is the probability that a statistic following the chi-squared distribution $\chi^2_1$ with $1$ degree of freedom is at most $c$.
:::

## 직관

최대우도추정값은 표본평균 $\overline{T}_n$을 역함수 $\hat\eta$에 넣은 값입니다. 표본평균이 참값 둘레에서 어떻게 흔들리는지는 중심극한정리가 말해 줍니다. $\sqrt{n}$을 곱하면 종 모양이 되고 폭은 $T$의 표준편차 $\sqrt{K''(\eta_0)}$입니다. 표본이 크면 표본평균은 참값 $K'(\eta_0)$에 아주 가까우므로, 그 좁은 범위에서 매끄러운 함수 $\hat\eta$는 직선과 거의 같습니다. 직선은 종 모양을 종 모양으로 옮기고, 폭에는 기울기 $1/K''(\eta_0)$을 곱합니다. 그래서 $\hat\eta_n$의 흔들림의 폭은 $1/\sqrt{nK''(\eta_0)}$이 됩니다.

이 폭의 제곱 $1/(nI(\eta_0))$은 [[cramer-rao-inequality|크라메르–라오 부등식]]이 불편추정량에 주는 하한과 같은 수입니다. 최대우도추정량은 대개 불편추정량이 아니고 작은 표본에서는 하한과 견줄 대상도 아니지만, 큰 표본에서는 하한만큼만 흔들리는 것처럼 보입니다. 다만 이 정리는 확률의 극한에 대한 것이고, 분산의 극한에 대해서는 아무 말도 하지 않습니다.

(3)은 실제로 쓰기 위한 꼴입니다. 참 모수를 모르면 $K''(\eta_0)$도 모르므로 추정값을 넣습니다. 추정값이 참값에 가까우니 넣어도 극한이 달라지지 않습니다.

(4)는 같은 사실을 높이로 읽은 것입니다. 봉우리가 둥근 포물선이면 꼭대기에서 옆으로 $d$만큼 떨어진 곳은 $d^2$에 비례해 낮습니다. 옆으로 떨어진 거리를 폭으로 잰 것이 표준정규분포를 닮으므로, 높이의 차의 두 배는 표준정규분포를 따르는 수의 제곱을 닮고, 그것이 자유도 $1$인 카이제곱분포입니다. 높이의 차는 모수를 어떤 눈금으로 재든 같습니다.

## 증명

:::idea
$\hat\eta(t)$를 $t_0 = K'(\eta_0)$에서 차분몫으로 적으면 $\hat\eta(\overline{T}_n) - \eta_0 = g(\overline{T}_n)(\overline{T}_n - t_0)$이고, $g$는 $t_0$에서 연속이며 $g(t_0) = 1/K''(\eta_0)$입니다. 큰 수의 법칙으로 $g(\overline{T}_n)$은 $g(t_0)$으로 확률수렴하고, 중심극한정리로 $\sqrt{n}(\overline{T}_n - t_0)$은 정규분포에 가까워집니다. 곱에 대한 정리가 둘을 합칩니다. (2)–(4)도 $1$로 확률수렴하는 인자 하나를 곱하는 같은 방법입니다.
:::

:::hint[힌트 1]
$\sqrt{nK''(\eta_0)}\,(\hat\eta_n - \eta_0)$을 표준화한 합과 어떤 확률변수의 곱으로 적어 보세요.
:::

:::hint[힌트 2]
최대우도추정값이 없는 자료는 확률이 $0$으로 가는 사건 안에 있습니다. 그런 곳에서 확률변수의 값을 바꾸면 분포수렴이 달라지나요?
:::

:::hint[힌트 3]
(4)에서 $\Lambda_n$을 $n(\hat\eta_n - \eta_0)^2$으로 나눈 것은 $\hat\eta_n$만의 함수입니다. $\hat\eta_n$이 $\eta_0$에 가까워지면 그 값은 어디로 가나요?
:::

:::proof
$t_0 = K'(\eta_0)$, $\sigma = \sqrt{K''(\eta_0)} > 0$으로 쓴다. $V$는 $t_0$을 원소로 갖는 열린구간이다. 확률공간의 열은 모두 $(\mathcal{X}^n, p_{\eta_0}^{(n)})$이다.

**준비 1 (표본평균).** 통계모형과 통계량의 (5)의 (i)과 [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 $T(x(1)), \dots, T(x(n))$은 서로 독립이고, $(\mathcal{X}, p_{\eta_0})$에서의 $T$와 같은 분포를 갖는다([[random-variable-and-its-distribution|확률변수와 그 분포]]의 (5), (6)). $T$의 분포는 $T(\mathcal{X}) \subseteq \mathbb{R}$ 위의 이산 확률공간이고, 지수족의 (4)의 (i)과 [[expectation-from-distribution|분포로 구하는 기댓값]]에 의해 그 기댓값은 $t_0$, 분산은 $\sigma^2$이며 제곱의 기댓값은 유한하다. 따라서 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)에 의해 $\overline{T}_n$은 $t_0$으로 확률수렴하고, [[central-limit-theorem|중심극한정리]]의 (1)에 의해
$$
Z_n = \frac{\sqrt{n}\,(\overline{T}_n - t_0)}{\sigma}
$$
은 $\Phi$로 분포수렴한다. $V$는 열린구간이므로 양수 $r$이 있어 $|t - t_0| < r$이면 $t \in V$이고, $P_n(\overline{T}_n \notin V) \le P_n(|\overline{T}_n - t_0| \ge r)$은 $0$으로 수렴한다.

**준비 2 (값을 바꾸어도 되는 까닭).** 두 확률변수의 열이 $\overline{T}_n(x) \in V$인 모든 $x$에서 같다고 하자. 두 값이 다를 확률은 $P_n(\overline{T}_n \notin V)$ 이하이므로 $0$으로 수렴한다. 따라서 [[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (4)에 의해 하나가 $\Phi$로 분포수렴하면 다른 하나도 그렇다. 또 하나가 실수 $c$로 확률수렴하면 다른 하나도 그렇다. $\{|D'_n - c| \ge \varepsilon\}$은 $\{|D_n - c| \ge \varepsilon\}$과 $\{D_n \ne D'_n\}$의 합집합에 포함되기 때문이다. 이제부터 $\overline{T}_n(x) \notin V$인 $x$에서의 값은 편한 대로 정한다.

**1의 증명.** $g : \mathbb{R} \to \mathbb{R}$를, $t \in V$이고 $t \ne t_0$이면
$$
g(t) = \frac{\hat\eta(t) - \eta_0}{t - t_0}
$$
으로, 나머지 $t$에서는 $g(t) = 1/\sigma^2$으로 정한다. $\hat\eta(t_0) = \eta_0$이고, 한 모수 지수족의 최대우도추정에 의해 $\hat\eta$는 $t_0$에서 미분가능하며 미분계수가 $1/K''(\eta_0) = 1/\sigma^2$이므로, $g$는 $t_0$에서 연속이다. [[convergence-in-probability|확률수렴]]의 (4)와 (3)에 의해 $\sigma^2g(\overline{T}_n)$은 $1$로 확률수렴한다. 작은 교란과 분포수렴의 (2)에 의해 $\sigma^2g(\overline{T}_n)Z_n$은 $\Phi$로 분포수렴한다. $\overline{T}_n(x) \in V$이면
$$
\begin{aligned}
&\sigma^2g(\overline{T}_n)Z_n \\
&\quad = \sigma\sqrt{n}\,g(\overline{T}_n)(\overline{T}_n - t_0) \\
&\quad = \sqrt{nK''(\eta_0)}\,(\hat\eta_n - \eta_0)
\end{aligned}
$$
이므로 준비 2에 의해 (1)이 성립한다. 이 확률변수를 $Y_n$으로 쓴다. $\hat\eta$는 $t_0$에서 연속이므로, $V$ 밖에서 값을 $\eta_0$으로 정한 함수에 확률수렴의 (4)를 쓰고 준비 2를 쓰면 $\hat\eta_n$은 $\eta_0$으로 확률수렴한다.

**인자 하나를 곱하기.** 함수 $w : J \to \mathbb{R}$가 $\eta_0$에서 연속이고 $w(\eta_0) = 1$이라 하자. $J$ 밖에서 $w$의 값을 $1$로 정하면 $w : \mathbb{R} \to \mathbb{R}$는 여전히 $\eta_0$에서 연속이므로, $w(\hat\eta_n)$은 $1$로 확률수렴하고 $w(\hat\eta_n)Y_n$은 $\Phi$로 분포수렴한다. 이것을 $(\ast)$라 하자.

**2의 증명.** (i): $\eta \ne \eta_0$이면
$$
w(\eta) = \frac{u(\eta) - u(\eta_0)}{u'(\eta_0)(\eta - \eta_0)}
$$
으로, $w(\eta_0) = 1$로 둔다. 미분계수의 정의에 의해 $w$는 $\eta_0$에서 연속이다. $\overline{T}_n(x) \in V$에서 $w(\hat\eta_n)Y_n$은 (i)의 확률변수이므로 $(\ast)$와 준비 2를 쓴다.

(ii): $\phi^{-1} : J \to \Theta$는 $\eta_0$에서 미분가능하고 미분계수는 $1/\phi'(\theta_0)$이다([[derivative-of-inverse-function|역함수의 미분]]의 (1)). 크라메르–라오 부등식의 등호와 지수족의 (2)의 (iv)에 의해 $I(\theta_0) = \phi'(\theta_0)^2K''(\eta_0)$이다. $u = \phi^{-1}$로 (i)을 쓰면
$$
\phi'(\theta_0)\sqrt{nK''(\eta_0)}\,(\hat\theta_n - \theta_0)
$$
은 $\Phi$로 분포수렴한다. $\phi'(\theta_0) > 0$이면 이것이 구하는 확률변수이다. $\phi'(\theta_0) < 0$이면 구하는 확률변수는 이것의 $-1$배이다. $D_n$이 $\Phi$로 분포수렴하면 $-D_n$도 그렇다. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (i)과 표준정규 누적함수의 (3)에 의해 $P_n(-D_n \le t) = P_n(D_n \ge -t)$가 $1 - \Phi(-t) = \Phi(t)$로 수렴하기 때문이다.

**3의 증명.** (i): $w(\eta) = \sqrt{K''(\eta)/K''(\eta_0)}$은 $\eta_0$에서 연속이고 $w(\eta_0) = 1$이다. $K''$은 미분가능하므로 연속이고 제곱근 함수도 연속이기 때문이다([[power-function-is-continuous|거듭제곱 함수와 제곱근 함수는 연속이다]]의 (2)). $\overline{T}_n(x) \in V$에서 $w(\hat\eta_n)Y_n$은 (i)의 확률변수이다.

(ii): $D_n$을 (i)의 확률변수라 하자. 적은 집합은 $\{\overline{T}_n \in V\} \cap \{|D_n| \le z\}$이고, 이 집합과 $\{-z \le D_n \le z\}$의 확률의 차는 $P_n(\overline{T}_n \notin V)$ 이하이다. 연속인 누적분포함수로의 분포수렴의 (3)의 (ii)를 쓴다.

**4의 증명.** 로그우도의 차라는 말은 한 모수 지수족의 최대우도추정의 (1)의 (iii)이다. $\eta \in J$, $\eta \ne \eta_0$에서
$$
\begin{aligned}
r(\eta) &= \frac{2}{(\eta_0 - \eta)^2}\bigl(K(\eta_0) - K(\eta) \\
&\quad - K'(\eta)(\eta_0 - \eta)\bigr)
\end{aligned}
$$
로, $r(\eta_0) = K''(\eta_0)$으로 둔다. [[taylor-theorem|테일러 정리]]의 (3)에 의해 $\eta \ne \eta_0$이면 $\eta$와 $\eta_0$ 사이의 $\xi$가 있어 $r(\eta) = K''(\xi)$이다. 따라서 $r$의 값은 모두 양수이고, $K''$이 $\eta_0$에서 연속이므로 $r$도 $\eta_0$에서 연속이다. $w(\eta) = \sqrt{r(\eta)/K''(\eta_0)}$은 $\eta_0$에서 연속이고 $w(\eta_0) = 1$이므로 $(\ast)$에 의해 $D_n = w(\hat\eta_n)Y_n$은 $\Phi$로 분포수렴한다. $\overline{T}_n(x) \in V$이면
$$
\begin{aligned}
D_n^2 &= \frac{r(\hat\eta_n)}{K''(\eta_0)} \cdot nK''(\eta_0)(\hat\eta_n - \eta_0)^2 \\
&= \Lambda_n
\end{aligned}
$$
이다. $c > 0$이면 $\{D_n^2 \le c\} = \{-\sqrt{c} \le D_n \le \sqrt{c}\}$이고, 그 확률은 $\Phi(\sqrt{c}) - \Phi(-\sqrt{c})$로 수렴한다. $\{\Lambda_n \le c\}$의 확률과의 차는 $P_n(\overline{T}_n \notin V)$ 이하이므로 극한이 같다.

$\varphi$를 표준정규밀도라 하면, $\mathbb{R}$ 위의 밀도 $\varphi$에 관해 항등함수는 $N(0, 1)$을 따르고 되돌림 조건을 만족하므로, 카이제곱분포의 (3)에 의해 $z$를 $z^2$으로 보내는 통계량은 $0$을 뺀 곳에서 $\chi^2_1$을 따른다. 그 값이 $c$ 이하일 확률은 $-\sqrt{c}$ 이상 $\sqrt{c}$ 이하인 구간의 확률 $\Phi(\sqrt{c}) - \Phi(-\sqrt{c})$이다. 점 $0$의 확률은 $0$이고, 구간의 확률은 [[normal-distribution|정규분포]]의 (2)로 구한다.
:::

## 예시와 반례

:::example[동전의 로그오즈에 대한 신뢰구간]
베르누이 분포의 자연모수는 $\eta = \ln(\theta/(1 - \theta))$이고 $K''(\eta) = \theta(1 - \theta)$입니다. $n = 100$번 던져 앞면이 $60$번 나왔다면 $\hat\eta = \ln 1.5$, 약 $0.405$이고 $nK''(\hat\eta) = 100 \cdot 0.6 \cdot 0.4 = 24$입니다. $z = 1.96$이면 (3)의 (ii)의 구간은 $0.405 \pm 1.96/\sqrt{24}$, 곧 약 $0.005$에서 $0.806$까지입니다. $\theta$로 옮기면 약 $0.501$에서 $0.691$까지입니다. $n$이 클 때 이 방법으로 만든 구간이 참 모수를 품을 확률은 약 $0.95$입니다. 이 구간 하나가 참 모수를 품을 확률이 $0.95$라는 말은 아닙니다.

(4)로 $\theta = 1/2$과 견주면 $\Lambda = 200(0.6\ln 1.2 + 0.4\ln 0.8)$, 약 $4.03$입니다. 참 모수가 $1/2$일 때 이 값을 넘을 확률의 극한값은 $1 - \bigl(\Phi(2.007) - \Phi(-2.007)\bigr)$, 약 $0.045$입니다.
:::

:::example[앞면 확률로 적으면 중심극한정리]
같은 모형에서 $\theta$로 적으면 $\hat\theta_n = \overline{T}_n$은 앞면의 비율이고 $I(\theta) = 1/(\theta(1 - \theta))$입니다. (2)의 (ii)는 $\sqrt{n}(\hat\theta_n - \theta_0)/\sqrt{\theta_0(1 - \theta_0)}$이 $\Phi$로 분포수렴한다는 것이고, 이것은 중심극한정리 그대로입니다. 포아송분포에서도 $\lambda$로 적으면 $I(\lambda) = 1/\lambda$이고 $\sqrt{n/\lambda_0}\,(\overline{T}_n - \lambda_0)$에 대한 중심극한정리입니다. 자연통계량의 평균을 모수로 쓰면 새로 얻는 것이 없고, 다른 눈금으로 옮길 때 이 정리가 일을 합니다.
:::

:::example[연속형에서 정확히 셈할 수 있는 경우]
이 항목은 이산형만 다룹니다. 연속형 표본에 쓸 중심극한정리를 앞에서 증명하지 않았기 때문입니다. 정규밀도 $\varphi_{\mu,\sigma^2}$에서 $\sigma$를 알고 $\mu$를 추정하면 극한을 쓸 필요가 없습니다. 최대우도추정값은 표본평균이고([[maximum-likelihood-estimator|최대우도추정량]]의 (4)의 (i)), 정규분포의 (4)와 (2)에 의해 $\sqrt{n}(\overline{X}_n - \mu)/\sigma$는 모든 $n$에서 정확히 $N(0, 1)$을 따릅니다.
:::

:::counterexample[매끄럽지 않은 모형에서는 종 모양이 나오지 않습니다]
$\Theta = \mathcal{X} = (0, \infty)$이고 $x < \theta$이면 $p_\theta(x) = 1/\theta$, $x \ge \theta$이면 $p_\theta(x) = 0$이라 합시다. $M$을 크기 $n$인 표본의 최댓값이라 하면 [[sufficiency-examples|포아송 표본, 균등분포의 최댓값, 순서통계량]]의 (2)의 (i)에 의해 $0 < c \le \theta$에서 $P(M \le c) = (c/\theta)^n$입니다. $s \ge 0$이고 $n > s$이면
$$
P\Bigl(\frac{n(\theta - M)}{\theta} \ge s\Bigr) = \Bigl(1 - \frac{s}{n}\Bigr)^n
$$
이고, 이것은 [[limit-of-compound-interest|복리의 극한]]의 (2)에 의해 $e^{-s}$으로 수렴합니다. 오차에 곱해야 하는 수가 $\sqrt{n}$이 아니라 $n$이고, 오차는 늘 한쪽으로만 납니다. 밀도를 $x \le \theta$에서 $1/\theta$인 것으로 고르면 $M$은 최대우도추정값입니다. 지수족이 아니고 정칙도 아닌 모형이어서 이 항목의 가정 밖에 있습니다.
:::

## 확인 질문

:::check[(2)에서 u′(η₀) = 0 이면 어떻게 되나요?]
(i)의 식은 $0$으로 나누게 되어 쓸 수 없습니다. 이때 $\sqrt{n}\,(u(\hat\eta_n) - u(\eta_0))$은 $0$으로 확률수렴합니다. 차분몫이 $0$으로 확률수렴하고 거기에 $\Phi$로 분포수렴하는 것을 곱하기 때문입니다([[perturbation-of-convergence-in-distribution|작은 교란과 분포수렴]]의 (5)의 (ii)). 베르누이 분포에서 분산 $\theta(1 - \theta)$를 $\theta_0 = 1/2$에서 추정할 때가 그렇습니다.
:::

:::check[최대우도추정값이 없는 자료에서 η̂ₙ 의 값을 엉뚱하게 정해도 결론이 그대로인 까닭은 무엇인가요?]
그런 자료의 확률이 $0$으로 수렴하고, 분포수렴은 확률의 극한에 대한 말이기 때문입니다. 그러나 $\hat\eta_n$의 기댓값이나 분산에 대해서는 이렇게 말할 수 없습니다. 확률이 양수인 그런 자료가 있으면, 거기서 아주 큰 값을 줄 때 기댓값은 얼마든지 커집니다.
:::

:::check[이 정리에서 최대우도추정량의 분산이 1/(nI) 로 간다고 할 수 있나요?]
없습니다. 정리는 $P_n(\,\cdot\, \le t)$의 극한만 말합니다. 포아송 표본에서 $\ln\overline{T}_n$은 값이 모두 $0$인 자료에서 정해지지도 않고, 그 자료에서 값을 어떻게 정하는지에 따라 분산이 달라집니다.
:::
