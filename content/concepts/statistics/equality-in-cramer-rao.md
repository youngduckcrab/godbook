---
title: 크라메르–라오 부등식의 등호와 지수족
title_en: Equality in the Cramér–Rao Inequality and Exponential Families
aliases: [크라메르–라오 하한에 이르는 추정량, 효율추정량, 정보 부등식의 등호, equality in the information inequality, attainment of the Cramér–Rao bound, efficient estimator]
kind: theorem
field: statistics
msc: ["62F10"]
level: undergrad
summary: 크라메르–라오 부등식에서 추정량의 분산과 하한의 차는 추정량과 점수의 일차식 사이의 제곱 평균이고, 등호는 추정량이 점수의 일차식일 때에만 성립한다. 한 모수 지수족에서는 자연통계량의 일차식만 하한에 이르고, 거꾸로 모든 모수에서 하한에 이르는 추정량이 있는 모형은 지수족이다. 분산이 가장 작은 불편추정량이면서 하한에 이르지 못하는 예를 포아송 표본과 지수표본에서 든다.
requires: [cramer-rao-inequality, fisher-information, exponential-family, lehmann-scheffe-theorem, minimum-variance-examples, statistical-model, estimator-bias-and-mean-squared-error, expectation-with-respect-to-a-density, expectation, variance, linearity-of-expectation, covariance-and-correlation, chain-rule, derivative-rules, derivative-and-monotonicity, continuous-function, upper-bound-and-supremum, extreme-value-theorem, natural-logarithm, laws-of-logarithm, laws-of-exponential-function, poisson-distribution, gamma-and-beta-densities]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "8.2절 Main Theorems and Proofs, Corollary 8.8, Proposition 8.9 (p.65); 8.3절, Example 8.14 (p.66)"
    checked: original
    note: "Corollary 8.8 은 등호가 성립하는 것은 점수가 추정량의 일차식일 때라고 적고, 그 식을 모수에 관해 적분하면 모형이 지수족이 된다고 말한다. 이 항목의 (1)과 (3)이다. 출처는 적분하는 단계의 조건을 따로 적지 않는다. 이 항목은 확률이 0 인 점과 모수마다 다를 수 있는 예외를 다루려고 이산형과 연속형의 가정을 나누어 적고, 적분하는 대신 자료의 점 둘에서의 로그우도로 자연모수를 정한다. Proposition 8.9 가 (2)의 (iv)에 쓰는 모수 바꾸기이다. Example 8.14 가 (4)의 (ii)이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "5강 4절 Attainability of the bound, Lemma 3 과 그 증명 (p.7–8)"
    checked: original
    note: "Lemma 3 은 불편추정량이 하한에 이르는 것이 점수와 정보량으로 적은 일차식과 같을 때라고 진술하고, 모수가 실수인 경우를 코시–슈바르츠 부등식의 등호로 증명한다. (1)의 (ii)에 해당한다. 그 뒤의 문단은 하한에 이르는 것이 지수족에서만 가능하다고 증명 없이 적는다. 이 항목은 등호 조건을 코시–슈바르츠 부등식에서 가져오지 않고 차를 제곱의 평균으로 적어 얻는다."
  - ref: guney-theory-of-statistics
    loc: "8.2절 Corollary 8.8 (p.65); 8.3절 Example 8.11, 8.12 (p.65), Example 8.13 (p.66); 8.7절 Exercise 8.4 (p.69, 풀이 p.226); 9.3절 Example 9.14 (p.73)"
    checked: original
    note: "Corollary 8.8 은 하한에 이르는 추정 대상이 충분통계량의 기댓값의 일차식뿐이라고도 적고, 이것이 (2)의 (ii)에 해당한다. Example 8.12 의 베르누이 표본은 예시 '동전에서 하한에 이르는 추정량 전부'와 같은 모형이다. Example 8.13 은 정규표본의 표본분산이, Exercise 8.4 는 정규평균의 제곱의 추정량이 불편추정량 가운데 분산이 가장 작으면서도 하한보다 분산이 큰 예이다. (4)와 반례 '하한에 이르지 못하면 더 나은 불편추정량이 있다는 추측'이 이와 같은 현상을 다룬다. Example 9.14 는 포아송 표본에서 값이 0 일 확률의 불편추정량 가운데 분산이 가장 작은 것과 그 분산을 구한다. 예시 '값이 0 일 확률을 추정할 때 남는 차'가 같은 추정량을 다룬다."
  - ref: kolesar-eco517-lecture-notes
    loc: "5강 4절 Example 8 (p.8–9)"
    checked: original
    note: "정규표본에서 평균과 분산을 함께 추정할 때 표본평균은 하한에 이르고 표본분산은 이르지 못함을 본다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이고, 추정량과 불편추정량은 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. 정칙 통계모형, 점수 $s_\theta$, 피셔 정보량 $I(\theta)$, 합 안에서 미분할 수 있다는 말은 [[fisher-information|점수와 피셔 정보량]]의 것이다. 지수족, 자연모수 집합 $\mathcal{N}(h, T)$, 정규화 함수 $K$, 자연 꼴은 [[exponential-family|지수족]]의 것이다. 두 추정량이 $\theta$에서 거의 같다는 말과 최소분산 불편추정량은 [[lehmann-scheffe-theorem|레만–셰페 정리]]의 것이다.

(1)과 (3)에서 $\Theta$는 $\mathbb{R}$의 열린구간이고 $(p_\theta)$는 모수 집합이 $\Theta$인 정칙 통계모형이며 $W : \mathcal{X} \to \mathbb{R}$는 추정량이다. $W$와 $\theta_0 \in \Theta$가 **가정 (R)** 을 만족한다는 것은 $\theta_0$에서 $W$의 분산이 있고 $W$의 기댓값을 $\theta_0$에서 합 안에서 미분할 수 있다는 뜻으로 쓴다. 이것은 [[cramer-rao-inequality|크라메르–라오 부등식]]의 가정이다. $\theta_0$에 가까운 $\theta$에서 $m(\theta) = \mathbb{E}_\theta(W)$로 쓴다. 등호 $m'(\theta_0)^2 = I(\theta_0)\operatorname{Var}_{\theta_0}(W)$가 성립할 때 $W$가 $\theta_0$에서 **하한에 이른다**고 한다.

다음이 성립한다.

1. (모수 하나에서의 등호) $W$와 $\theta_0$이 가정 (R)을 만족하고 $I(\theta_0) > 0$이라 하자.
   $$
   L = m(\theta_0) + \frac{m'(\theta_0)}{I(\theta_0)}\,s_{\theta_0}
   $$
   으로 둔다.
   - (i) $L$은 추정량이고
     $$
     \begin{aligned}
     &\operatorname{Var}_{\theta_0}(W) - \frac{m'(\theta_0)^2}{I(\theta_0)} \\
     &\quad = \mathbb{E}_{\theta_0}\bigl((W - L)^2\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $W$가 $\theta_0$에서 하한에 이르는 것은 정확히 $W$와 $L$이 $\theta_0$에서 거의 같을 때이다. 이때 이산형에서는 $p_{\theta_0}(x) > 0$인 모든 $x$에서 $W(x) = L(x)$이고, 연속형에서는 $W$, $s_{\theta_0}$, $p_{\theta_0}$이 모두 연속이고 $p_{\theta_0}(x) > 0$인 모든 점 $x$에서 $W(x) = L(x)$이다.
2. (한 모수 지수족) $J \subseteq \mathcal{N}(h, T)$가 $\mathbb{R}$의 열린구간이고 $(p_\eta)$가 모수 집합이 $J$인 자연 꼴의 한 모수 지수족이라 하자.
   - (i) $(p_\eta)$는 정칙이고, $T - K'(\eta)$가 그 점수이며 $I(\eta) = K''(\eta)$이다. $W$가 모든 $\eta \in J$에서 분산을 갖는 추정량이면 $W$와 모든 $\eta \in J$는 가정 (R)을 만족한다.
   - (ii) 모든 $\eta \in J$에서 $K''(\eta) > 0$이고 $W$가 (i)에서와 같다고 하자. 다음 셋은 서로 같다. (가) $W$가 어떤 $\eta \in J$에서 하한에 이른다. (나) $W$가 모든 $\eta \in J$에서 하한에 이른다. (다) 실수 $a$, $b$가 있어 $W$와 $aT + b$가 모든 $\eta \in J$에서 거의 같다. 이때 모든 $\eta \in J$에서 $\mathbb{E}_\eta(W) = aK'(\eta) + b$이다.
   - (iii) (표본) 크기 $n$인 표본의 모형에서는 (i)과 (ii)가 $T$를 $T_n(x) = T(x(1)) + \cdots + T(x(n))$으로, $K$를 $nK$로 바꾸어 성립한다.
   - (iv) (다른 모수) $\Theta'$이 $\mathbb{R}$의 열린구간이고 $\phi : \Theta' \to J$가 미분가능하며 모든 $\theta \in \Theta'$에서 $\phi'(\theta) \ne 0$이라 하자. $q_\theta = p_{\phi(\theta)}$로 정한 모형은 정칙이고, 그 피셔 정보량은 $\phi'(\theta)^2K''(\phi(\theta))$이다. $W$가 (i)에서와 같으면 $W$와 모든 $\theta \in \Theta'$은 이 모형에서도 가정 (R)을 만족하고, $W$가 $(q_\theta)$에서 $\theta$에서 하한에 이르는 것은 정확히 $(p_\eta)$에서 $\phi(\theta)$에서 하한에 이를 때이다.
3. (모든 모수에서의 등호는 지수족에서만) $W$와 모든 $\theta \in \Theta$가 가정 (R)을 만족하고, 모든 $\theta$에서 $m'(\theta) \ne 0$이며 $W$가 하한에 이른다고 하자. 연속형에서는 이에 더해 $W$가 연속이고, 모든 $\theta$에서 $p_\theta$와 $s_\theta$가 $\mathcal{X}$에서 연속이며 $p_\theta$의 값이 모두 양수라고 하자. 그러면 $(p_\theta)$는 $W$를 자연통계량으로 하는 한 모수 지수족이다. 자세히는, $\theta_1 \in \Theta$를 하나 정할 때 함수 $\eta, B : \Theta \to \mathbb{R}$가 있어 모든 $\theta$와 $x$에서
   $$
   p_\theta(x) = p_{\theta_1}(x)\,e^{\eta(\theta)W(x) - B(\theta)}
   $$
   이고, $\eta$는 미분가능하며 모든 $\theta$에서 $\eta'(\theta) = I(\theta)/m'(\theta) \ne 0$이다.
4. (최소분산이지만 하한에 이르지 못하는 추정량) $n$은 자연수이다.
   - (i) $\Theta = (0, \infty)$이고 [[poisson-distribution|포아송분포]] $\psi_\lambda$에서 뽑은 크기 $n$인 표본의 모형에서, $a \ne 0$이 실수이고 $u(\lambda) = e^{a\lambda}$이면 하한 $u'(\lambda)^2/(nI(\lambda))$는 $a^2\lambda e^{2a\lambda}/n$이다. $u$의 최소분산 불편추정량의 분산은 모든 $\lambda$에서 이보다 크다.
   - (ii) $\Theta = (0, \infty)$이고 [[gamma-and-beta-densities|지수밀도]] $\gamma_{1,\lambda}$에서 뽑은 크기 $n \ge 3$인 표본의 모형에서, $\lambda$의 불편추정량의 하한은 $\lambda^2/n$이다. $\lambda$의 최소분산 불편추정량의 분산은 $\lambda^2/(n - 2)$이고 모든 $\lambda$에서 이보다 크다.
:::

:::english
Statistical models, discrete type, continuous type, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$ and the sample model are those of the entry on statistical models, and estimators and unbiased estimators are those of the entry on bias and mean squared error. Regular statistical models, the score $s_\theta$, the Fisher information $I(\theta)$, and differentiability under the sum or integral are those of the entry on the score and Fisher information. Exponential families, the natural parameter set $\mathcal{N}(h, T)$, the log-partition function $K$ and the natural form are those of the entry on exponential families. The phrase that two estimators are almost equal at $\theta$ and uniformly minimum variance unbiased estimators are those of the entry on the Lehmann–Scheffé theorem.

In (1) and (3), $\Theta$ is an open interval of $\mathbb{R}$, $(p_\theta)$ is a regular statistical model with parameter space $\Theta$, and $W : \mathcal{X} \to \mathbb{R}$ is an estimator. We say that $W$ and $\theta_0 \in \Theta$ satisfy **assumption (R)** if $W$ has a variance at $\theta_0$ and the expected value of $W$ is differentiable under the sum or integral at $\theta_0$. These are the assumptions of the Cramér–Rao inequality. For $\theta$ near $\theta_0$ we write $m(\theta) = \mathbb{E}_\theta(W)$. If the equality $m'(\theta_0)^2 = I(\theta_0)\operatorname{Var}_{\theta_0}(W)$ holds, we say that $W$ **attains the bound** at $\theta_0$.

The following hold.

1. (Equality at one parameter) Let $W$ and $\theta_0$ satisfy assumption (R) and let $I(\theta_0) > 0$. Put
   $$
   L = m(\theta_0) + \frac{m'(\theta_0)}{I(\theta_0)}\,s_{\theta_0}.
   $$
   - (i) $L$ is an estimator, and
     $$
     \begin{aligned}
     &\operatorname{Var}_{\theta_0}(W) - \frac{m'(\theta_0)^2}{I(\theta_0)} \\
     &\quad = \mathbb{E}_{\theta_0}\bigl((W - L)^2\bigr).
     \end{aligned}
     $$
   - (ii) $W$ attains the bound at $\theta_0$ exactly when $W$ and $L$ are almost equal at $\theta_0$. In that case $W(x) = L(x)$ for every $x$ with $p_{\theta_0}(x) > 0$ for discrete type, and for continuous type $W(x) = L(x)$ at every point $x$ at which $W$, $s_{\theta_0}$ and $p_{\theta_0}$ are all continuous and $p_{\theta_0}(x) > 0$.
2. (One-parameter exponential families) Let $J \subseteq \mathcal{N}(h, T)$ be an open interval of $\mathbb{R}$ and $(p_\eta)$ the one-parameter exponential family in natural form with parameter space $J$.
   - (i) $(p_\eta)$ is regular, $T - K'(\eta)$ is its score, and $I(\eta) = K''(\eta)$. If $W$ is an estimator with a variance at every $\eta \in J$, then $W$ and every $\eta \in J$ satisfy assumption (R).
   - (ii) Let $K''(\eta) > 0$ for all $\eta \in J$ and let $W$ be as in (i). The following three are equivalent. (a) $W$ attains the bound at some $\eta \in J$. (b) $W$ attains the bound at every $\eta \in J$. (c) There are real numbers $a$, $b$ such that $W$ and $aT + b$ are almost equal at every $\eta \in J$. In that case $\mathbb{E}_\eta(W) = aK'(\eta) + b$ for all $\eta \in J$.
   - (iii) (Samples) In the model of samples of size $n$, (i) and (ii) hold with $T$ replaced by $T_n(x) = T(x(1)) + \cdots + T(x(n))$ and $K$ replaced by $nK$.
   - (iv) (Other parameters) Let $\Theta'$ be an open interval of $\mathbb{R}$ and $\phi : \Theta' \to J$ differentiable with $\phi'(\theta) \ne 0$ for all $\theta \in \Theta'$. The model given by $q_\theta = p_{\phi(\theta)}$ is regular, and its Fisher information is $\phi'(\theta)^2K''(\phi(\theta))$. If $W$ is as in (i), then $W$ and every $\theta \in \Theta'$ satisfy assumption (R) in this model too, and $W$ attains the bound at $\theta$ in $(q_\theta)$ exactly when it attains the bound at $\phi(\theta)$ in $(p_\eta)$.
3. (Equality at all parameters only in exponential families) Let $W$ and every $\theta \in \Theta$ satisfy assumption (R), and suppose that for every $\theta$ we have $m'(\theta) \ne 0$ and $W$ attains the bound. For continuous type suppose in addition that $W$ is continuous and that for every $\theta$ the functions $p_\theta$ and $s_\theta$ are continuous on $\mathcal{X}$ and all values of $p_\theta$ are positive. Then $(p_\theta)$ is a one-parameter exponential family with natural statistic $W$. In detail, for a fixed $\theta_1 \in \Theta$ there are functions $\eta, B : \Theta \to \mathbb{R}$ such that for all $\theta$ and $x$
   $$
   p_\theta(x) = p_{\theta_1}(x)\,e^{\eta(\theta)W(x) - B(\theta)},
   $$
   and $\eta$ is differentiable with $\eta'(\theta) = I(\theta)/m'(\theta) \ne 0$ for all $\theta$.
4. (Estimators of minimum variance that do not attain the bound) Let $n$ be a natural number.
   - (i) In the model of samples of size $n$ from the Poisson distribution $\psi_\lambda$ with $\Theta = (0, \infty)$, if $a \ne 0$ is a real number and $u(\lambda) = e^{a\lambda}$, then the bound $u'(\lambda)^2/(nI(\lambda))$ is $a^2\lambda e^{2a\lambda}/n$. The variance of the uniformly minimum variance unbiased estimator of $u$ is larger than this for every $\lambda$.
   - (ii) In the model of samples of size $n \ge 3$ from the exponential density $\gamma_{1,\lambda}$ with $\Theta = (0, \infty)$, the bound for unbiased estimators of $\lambda$ is $\lambda^2/n$. The variance of the uniformly minimum variance unbiased estimator of $\lambda$ is $\lambda^2/(n - 2)$, which is larger than this for every $\lambda$.
:::

## 직관

크라메르–라오 부등식은 추정량 $W$와 점수가 함께 오르내리는 정도에서 나왔습니다. 함께 오르내리는 정도가 한도까지 차려면 $W$의 흔들림이 모두 점수의 흔들림이어야 합니다. 점수와 상관없이 따로 흔들리는 부분이 조금이라도 있으면 그만큼 분산이 하한보다 커집니다. (1)의 식은 이 남는 부분의 크기를 정확히 적은 것입니다. $L$은 점수의 일차식 가운데 $W$를 가장 가깝게 흉내 낸 것이고, 하한과의 차는 흉내 내고 남은 오차의 제곱 평균입니다.

점수는 $\theta$마다 다른 함수이고 $W$는 $\theta$를 모르는 함수 하나입니다. 모수 하나에서만 하한에 이르게 하는 것은 쉽습니다. 그 모수의 점수로 $W$를 만들면 됩니다. 모든 모수에서 이르려면 서로 다른 $\theta$의 점수들이 모두 같은 함수 $W$의 일차식이어야 합니다. 로그우도를 $\theta$에 관해 미분한 것이 점수이므로, 이 말은 로그우도가 $\theta$의 함수와 $W(x)$의 곱에 나머지를 더한 꼴이라는 것이고, 그것이 지수족의 식입니다.

그래서 하한은 대개 이를 수 없는 목표입니다. 지수족에서도 $T$의 일차식으로 추정할 수 있는 양에서만 이릅니다. 포아송 표본의 평균 $\lambda$는 표본평균으로 하한에 이르지만, 값이 $0$일 확률 $e^{-\lambda}$은 어떤 불편추정량으로도 이르지 못합니다. 하한에 이르지 못했다는 것이 더 나은 불편추정량이 있다는 뜻은 아닙니다. 가장 좋은 것이 무엇인지는 [[lehmann-scheffe-theorem|레만–셰페 정리]]가 따로 답합니다.

## 증명

:::idea
$W - L$의 제곱을 펼치면 $\mathbb{E}(W s) = m'$과 $\mathbb{E}(s^2) = I$만으로 (1)이 나옵니다. (2)는 지수족의 점수가 $T - K'(\eta)$라는 것을 (1)에 넣은 것입니다. (3)에서는 점수가 $W$의 일차식이므로, 자료의 점 $x$에서의 로그우도의 미분계수가 두 점 $x_1$, $x_2$에서의 것의 일차결합입니다. 미분계수가 같은 두 함수는 상수만큼만 다릅니다.
:::

:::hint[힌트 1]
$c = m'(\theta_0)/I(\theta_0)$으로 두고 $\mathbb{E}_{\theta_0}\bigl((W - m(\theta_0) - c\,s_{\theta_0})^2\bigr)$을 전개해 보세요.
:::

:::hint[힌트 2]
(2)의 (ii)에서 모수 하나에서의 등호가 모든 모수로 번지는 까닭은, $p_\eta(x) > 0$인 점 $x$ 전체의 집합이 $\eta$에 따르지 않기 때문입니다.
:::

:::hint[힌트 3]
(3)에서 $W(x_1) \ne W(x_2)$인 두 점을 잡고 $W(x) = (1 - \lambda)W(x_1) + \lambda W(x_2)$로 적어 보세요. $\ln p_\theta(x)$의 미분계수와 $(1 - \lambda)\ln p_\theta(x_1) + \lambda\ln p_\theta(x_2)$의 미분계수를 견주면 어떻게 되나요?
:::

:::proof
기댓값과 분산의 성질을 이산형에서는 [[linearity-of-expectation|기댓값의 선형성]], [[variance|분산]], [[covariance-and-correlation|공분산과 상관계수]]에서, 연속형에서는 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]에서 쓴다.

**1의 증명.** $s = s_{\theta_0}$, $\mu = m(\theta_0)$, $I = I(\theta_0)$, $c = m'(\theta_0)/I$로 쓴다. $s$는 연속형에서 상자마다 적분가능하므로 $L = \mu + cs$는 추정량이다. $W$와 $s$의 분산이 있으므로 $W - L$의 분산도 있다. 크라메르–라오 부등식의 (1)에 의해 $\mathbb{E}_{\theta_0}(Ws) = m'(\theta_0) = cI$이고, 정칙이므로 $\mathbb{E}_{\theta_0}(s) = 0$, $\mathbb{E}_{\theta_0}(s^2) = I$이다. 따라서 $\mathbb{E}_{\theta_0}\bigl((W - \mu)s\bigr) = cI$이고
$$
\begin{aligned}
&\mathbb{E}_{\theta_0}\bigl((W - \mu - cs)^2\bigr) \\
&\quad = \operatorname{Var}_{\theta_0}(W) - 2c \cdot cI + c^2I \\
&\quad = \operatorname{Var}_{\theta_0}(W) - c^2I
\end{aligned}
$$
이다. $c^2I = m'(\theta_0)^2/I$이므로 (i)이다.

(ii): $I > 0$이므로 하한에 이르는 것은 (i)의 왼쪽이 $0$인 것이고, 곧 $\mathbb{E}_{\theta_0}\bigl((W - L)^2\bigr) = 0$인 것이다. 이산형에서 이것은 모든 $x$에서 $(W(x) - L(x))^2p_{\theta_0}(x) = 0$이라는 것이고([[statistical-model|통계모형과 통계량]]의 (2)의 (iv)), $p_{\theta_0}(x) > 0$인 모든 $x$에서 $W(x) = L(x)$라는 것이며, $P_{\theta_0}(W = L) = 1$이라는 것이다. 연속형에서는 밀도에 관한 기댓값과 분산의 (4)에 의해 이것이 거의 같다는 말이고, $W - L$과 $p_{\theta_0}$이 연속이고 $p_{\theta_0}(x) > 0$인 점에서 $W(x) = L(x)$이다.

**2의 증명.** (i): $x$를 정하면 $p_\eta(x) = h(x)e^{\eta T(x) - K(\eta)}$이고, [[exponential-family|지수족]]의 (4)의 (i)에 의해 $K$는 미분가능하므로 [[chain-rule|연쇄 법칙]]에 의해 $\eta$에 관한 미분계수는 $\dot p_\eta(x) = \bigl(T(x) - K'(\eta)\bigr)p_\eta(x)$이다. 연속형에서 $T$는 연속이므로 $T - K'(\eta)$는 상자마다 적분가능하다. 따라서 이것이 점수이다. 같은 (i)에 의해 그 기댓값은 $0$이고 제곱의 기댓값은 $\operatorname{Var}_\eta(T) = K''(\eta)$로 유한하다. 따라서 정칙이고 $I(\eta) = K''(\eta)$이다.

$W$가 모든 $\eta \in J$에서 분산을 가지면 지수족의 (4)의 (iii)에 의해 (4)의 (ii)의 가정이 성립한다. 따라서 모든 $\eta \in J$에서 $\mathbb{E}_\eta(|W|) < \infty$, $\mathbb{E}_\eta(|W|\,|T|) < \infty$이고, $m$은 $J$에서 미분가능하며 $m'(\eta) = \mathbb{E}_\eta\bigl(W(T - K'(\eta))\bigr) = \int_{\mathcal{X}} W\dot p_\eta$이다. $\int_{\mathcal{X}} |W\dot p_\eta| \le \mathbb{E}_\eta(|W|\,|T|) + |K'(\eta)|\,\mathbb{E}_\eta(|W|) < \infty$이다. $\dot p_\eta$는 연속형에서 상자마다 적분가능하고 $J$는 열린구간이므로, $W$의 기댓값을 모든 $\eta$에서 합 안에서 미분할 수 있다.

(ii): (가)가 $\eta_0$에서 성립한다고 하자. $a = m'(\eta_0)/K''(\eta_0)$, $b = m(\eta_0) - aK'(\eta_0)$으로 두면 (1)의 $L$은 $aT + b$이고, (1)의 (ii)에 의해 $W$와 $aT + b$는 $\eta_0$에서 거의 같다. $p_\eta(x) > 0$인 것은 정확히 $h(x) > 0$일 때이므로(지수족의 (1)의 (iv)), 거의 같다는 정의에 나오는 집합과 조건은 모든 $\eta \in J$에서 같다. 이산형에서 $P_\eta(W = aT + b) = 1$인 것은 $h(x) > 0$인 모든 $x$에서 $W(x) = aT(x) + b$라는 것이고, 연속형에서 $(W(x) - aT(x) - b)\,p_\eta(x) \ne 0$인 것은 $(W(x) - aT(x) - b)\,h(x) \ne 0$인 것이기 때문이다. 따라서 (다)이다.

(다)라 하자. 거의 같은 두 추정량은 기댓값과 분산이 같다(이산형은 확률이 양수인 모든 점에서 값이 같기 때문이고, 연속형은 밀도에 관한 기댓값과 분산의 (2)의 (i)이다). 따라서 $m(\eta) = aK'(\eta) + b$이고 $\operatorname{Var}_\eta(W) = a^2K''(\eta)$이다. $m'(\eta) = aK''(\eta)$이므로 $m'(\eta)^2 = K''(\eta)\operatorname{Var}_\eta(W)$이고 (나)이다. (나)이면 (가)이다. 마지막 문장도 보였다.

(iii): 지수족의 (2)에 의해 표본의 모형은 $T_n$을 자연통계량으로 하는 자연 꼴의 지수족이고 $J$에서 정규화 함수는 $nK$이다. (i)과 (ii)를 이 지수족에 쓴다.

(iv): 점수와 피셔 정보량의 (4)에 의해 $(q_\theta)$는 정칙이고 정보량은 적은 대로이다. $W$의 $q_\theta$에 관한 기댓값은 $m(\phi(\theta))$이고, 연쇄 법칙에 의해 미분계수는 $\phi'(\theta)\,m'(\phi(\theta)) = \int_{\mathcal{X}} W\,\phi'(\theta)\,\dot p_{\phi(\theta)}$이다. $q_\theta(x)$의 $\theta$에 관한 미분계수가 $\phi'(\theta)\,\dot p_{\phi(\theta)}(x)$이므로 가정 (R)이 성립한다. 등호의 양변은 모두 $(p_\eta)$에서의 것에 $\phi'(\theta)^2 > 0$을 곱한 것이다.

**3의 증명.** 등호와 $m'(\theta) \ne 0$에서 $I(\theta) > 0$이고 $\operatorname{Var}_\theta(W) > 0$이다. $a(\theta) = I(\theta)/m'(\theta)$로 둔다. (1)의 (ii)에 의해 모든 $\theta$와, $p_\theta(x) > 0$인 모든 $x$에서
$$
s_\theta(x) = a(\theta)\bigl(W(x) - m(\theta)\bigr) \qquad (\ast)
$$
이다. 연속형에서는 연속이라는 가정 때문에 모든 $x$에서 그렇다. $p_\theta(x) > 0$이면 $\ln p_\theta(x)$의 $\theta$에 관한 미분계수가 $s_\theta(x)$이다(점수와 피셔 정보량의 (1)의 (i)).

*일차결합.* $E \subseteq \Theta$가 구간이고 $x$, $x_1$, $x_2$에서 $p_\theta$의 값이 모든 $\theta \in E$에서 양수이며 $W(x_1) \ne W(x_2)$라 하자. $W(x) = (1 - \lambda)W(x_1) + \lambda W(x_2)$인 실수 $\lambda$가 하나 있다. $(\ast)$에 의해 $E$에서
$$
\begin{aligned}
\ln p_\theta(x) &- (1 - \lambda)\ln p_\theta(x_1) \\
&- \lambda\ln p_\theta(x_2)
\end{aligned}
$$
의 미분계수는 $0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 이 식은 $E$에서 상수이다.

*양수인 점은 모수에 따르지 않는다.* 연속형에서는 가정이다. 이산형이라 하고, $p_{\theta_1}(x) > 0$인데 $p_{\theta_2}(x) = 0$인 $\theta_1, \theta_2 \in \Theta$가 있다고 하자. $\theta_1 < \theta_2$인 경우만 본다. 반대의 경우도 같다. $\beta$를 $\theta \ge \theta_1$이고 $p_\theta(x) = 0$인 $\theta \in \Theta$ 전체의 집합의 [[upper-bound-and-supremum|하한]]이라 하자(집합의 하한이고, 크라메르–라오 부등식의 하한과는 다른 말이다). $p_\theta(x)$는 $\theta$의 연속함수이므로 $p_\beta(x) = 0$이고 $\theta_1 < \beta \le \theta_2$이며, $\theta_1 \le \theta < \beta$에서 $p_\theta(x) > 0$이다([[continuous-function|연속함수]]의 (7)). $\operatorname{Var}_\beta(W) > 0$이므로 $p_\beta(x_1) > 0$, $p_\beta(x_2) > 0$이고 $W(x_1) \ne W(x_2)$인 $x_1$, $x_2$가 있다. 연속이므로 $\theta_1 \le \beta' < \beta$인 $\beta'$이 있어 $[\beta', \beta]$에서 $p_\theta(x_1)$과 $p_\theta(x_2)$가 양수이다. 구간 $E = [\beta', \beta)$에 일차결합의 결과를 쓰면 실수 $C$가 있어 $E$에서
$$
\begin{aligned}
\ln p_\theta(x) &= C + (1 - \lambda)\ln p_\theta(x_1) \\
&\quad + \lambda\ln p_\theta(x_2)
\end{aligned}
$$
이다. 오른쪽은 $[\beta', \beta]$에서 연속이므로 [[extreme-value-theorem|최대·최소 정리]]에 의해 최솟값 $-M$을 갖는다. 그러면 $E$에서 $p_\theta(x) \ge e^{-M}$이고, $\theta = \beta$에서 연속이므로 $p_\beta(x) \ge e^{-M} > 0$이다. 이것은 $p_\beta(x) = 0$에 어긋난다. 따라서 $x$마다, $p_\theta(x)$는 모든 $\theta$에서 양수이거나 모든 $\theta$에서 $0$이다.

*식.* $\theta_1 \in \Theta$를 정하자. $\operatorname{Var}_{\theta_1}(W) > 0$이므로 $p_{\theta_1}(x_1) > 0$, $p_{\theta_1}(x_2) > 0$이고 $W(x_1) \ne W(x_2)$인 두 점이 있고, 이 두 점에서 $p_\theta$의 값은 모든 $\theta$에서 양수이다. $r_i(\theta) = \ln p_\theta(x_i) - \ln p_{\theta_1}(x_i)$로 쓰고
$$
\begin{gathered}
\eta(\theta) = \frac{r_2(\theta) - r_1(\theta)}{W(x_2) - W(x_1)}, \\
B(\theta) = \eta(\theta)W(x_1) - r_1(\theta)
\end{gathered}
$$
로 둔다. $p_{\theta_1}(x) > 0$인 $x$에서 $E = \Theta$로 일차결합의 결과를 쓰면, $\theta$에서의 값과 $\theta_1$에서의 값이 같으므로
$$
\begin{aligned}
&\ln p_\theta(x) - \ln p_{\theta_1}(x) \\
&\quad = (1 - \lambda)r_1(\theta) + \lambda r_2(\theta) \\
&\quad = r_1(\theta) + \lambda\bigl(r_2(\theta) - r_1(\theta)\bigr) \\
&\quad = r_1(\theta) + \eta(\theta)\bigl(W(x) - W(x_1)\bigr) \\
&\quad = \eta(\theta)W(x) - B(\theta)
\end{aligned}
$$
이다. 셋째 등호는 $\lambda = (W(x) - W(x_1))/(W(x_2) - W(x_1))$이기 때문이다. $p_{\theta_1}(x) = 0$이면 구하는 식의 양변이 모두 $0$이다. 따라서 식이 모든 $x$에서 성립하고, 지수족의 (1)의 (ii)에 의해 $(p_\theta)$는 $(p_{\theta_1}, W, \eta)$로 표현되는 지수족이다. 연속형에서 $p_{\theta_1}$은 상자마다 적분가능하고 $W$는 연속이다. $(\ast)$에 의해 $\eta$는 미분가능하고
$$
\eta'(\theta) = \frac{s_\theta(x_2) - s_\theta(x_1)}{W(x_2) - W(x_1)} = a(\theta)
$$
이다. $a(\theta) \ne 0$이다.

**4의 증명.** (i): $u'(\lambda) = ae^{a\lambda}$이고 점수와 피셔 정보량의 (5)의 (ii), (3)의 (ii)에 의해 표본의 정보량은 $n/\lambda$이므로 하한은 $a^2\lambda e^{2a\lambda}/n$이다. [[minimum-variance-examples|최소분산 불편추정량의 계산]]의 (2)의 (ii)에 의해 최소분산 불편추정량의 분산은 $e^{2a\lambda}(e^t - 1)$이고 $t = a^2\lambda/n > 0$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $e^t - 1 > t$이다.

(ii): 표본의 정보량은 $n/\lambda^2$이므로(점수와 피셔 정보량의 (5)의 (iv), (3)의 (ii)) 하한은 $\lambda^2/n$이다. 분산은 최소분산 불편추정량의 계산의 (4)의 (ii)이고, $n \ge 3$이면 $1/(n - 2) > 1/n$이다.
:::

## 예시와 반례

:::example[동전에서 하한에 이르는 추정량 전부]
베르누이 분포는 $T(x) = x$, $\eta = \ln(\theta/(1 - \theta))$, $K(\eta) = \ln(1 + e^\eta)$인 지수족입니다([[exponential-family|지수족]]의 (5)의 (i)). (2)의 (iii)과 (iv)에 의해, 크기 $n$인 표본에서 하한에 이르는 추정량은 앞면의 개수 $T_n$의 일차식 $aT_n + b$뿐입니다. 그 기댓값은 $an\theta + b$입니다. 따라서 $\theta$의 일차식이 아닌 양, 이를테면 분산 $\theta(1 - \theta)$를 추정하는 불편추정량은 어떤 $\theta$에서도 하한에 이르지 못합니다. $n \ge 2$일 때 그런 불편추정량이 있다는 것은 [[minimum-variance-examples|최소분산 불편추정량의 계산]]의 (1)의 (ii)입니다.
:::

:::example[값이 0 일 확률을 추정할 때 남는 차]
(4)의 (i)에서 $a = -1$이면 $u(\lambda) = e^{-\lambda}$은 포아송분포에서 값이 $0$일 확률입니다. $\lambda = 2$, $n = 4$이면 최소분산 불편추정량의 분산은 $e^{-4}(e^{1/2} - 1)$, 약 $0.01188$이고 하한은 $e^{-4}/2$, 약 $0.00916$입니다. $n = 100$이면 두 값의 비는 $(e^{0.02} - 1)/0.02$, 약 $1.010$입니다. 표본이 커지면 하한에 이르지는 못해도 가까워집니다.
:::

:::example[모수 하나에서만 맞춘 추정량]
코시 밀도 $p_\theta(x) = \tfrac{1}{\pi(1 + (x - \theta)^2)}$의 모형은 [[fisher-information|점수와 피셔 정보량]]의 예시에서 본 것처럼 정칙입니다. 그 점수는 $2(x - \theta)/(1 + (x - \theta)^2)$이고 정보량은 $1/2$입니다. $\theta_0 = 0$에서의 점수로 $W(x) = 4x/(1 + x^2)$, 곧 $W = 2s_0$을 만들면 $W$는 유계이고, 그 예시의 부등식과 [[cramer-rao-inequality|크라메르–라오 부등식]]의 (4)의 (ii)에 의해 $\theta_0 = 0$에서 가정 (R)을 만족합니다. $m(0) = 0$이고 $m'(0) = \mathbb{E}_0(Ws_0) = 2 \cdot \tfrac12 = 1$이므로 (1)의 $L$은 $2s_0 = W$입니다. $W$는 $0$에서 하한에 이르고 분산은 $2$입니다. 한 모수에서의 등호는 이렇게 만들 수 있습니다. (3)이 요구하는 것은 모든 모수에서의 등호입니다.
:::

:::counterexample[하한에 이르지 못하면 더 나은 불편추정량이 있다는 추측]
(4)의 (ii)에서 $n = 3$이면 최소분산 불편추정량의 분산은 $\lambda^2$이고 하한은 $\lambda^2/3$입니다. 세 배나 차이가 나지만 분산이 더 작은 불편추정량은 없습니다. 하한은 분산이 이보다 작을 수 없다는 말이지, 하한까지 줄일 수 있다는 말이 아닙니다.
:::

## 확인 질문

:::check[지수족에서 자연모수 η 자신을 추정하는 불편추정량이 하한에 이를 수 있나요?]
(2)의 (ii)에 의해 그러려면 모든 $\eta \in J$에서 $\eta = aK'(\eta) + b$여야 합니다. 퍼진 정도 $\sigma$를 아는 정규밀도에서는 $K'(\eta) = \sigma^2\eta$이므로 $a = 1/\sigma^2$, $b = 0$으로 됩니다. 포아송분포에서는 $K'(\eta) = e^\eta$이고 이것은 $\eta$의 일차식이 아니므로 안 됩니다.
:::

:::check[(3)에서 m′(θ) ≠ 0 을 빼면 어떤 추정량이 끼어드나요?]
상수인 추정량이 끼어듭니다. $W = c$이면 분산도 $m'$도 $0$이어서 모든 모수에서 하한에 이르지만, 모형에 대해서는 아무것도 말해 주지 않습니다. 코시 밀도의 모형에도 상수인 추정량은 있습니다.
:::

:::check[같은 추정량이 모수를 θ 로 적을 때와 η 로 적을 때 하한에 이르는지가 달라질 수 있나요?]
(2)의 (iv)처럼 바꾸는 함수의 미분계수가 $0$이 아니면 달라지지 않습니다. 정보량도 기댓값의 미분계수의 제곱도 같은 수 $\phi'(\theta)^2$이 곱해지기 때문입니다.
:::
