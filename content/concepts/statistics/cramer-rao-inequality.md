---
title: 크라메르–라오 부등식
title_en: The Cramér–Rao Inequality
aliases: [정보 부등식, 크라메르-라오 부등식, 크라메르–라오 하한, information inequality, Cramér–Rao lower bound, CRLB]
kind: theorem
field: statistics
msc: ["62F10"]
level: undergrad
summary: 정칙 통계모형에서 추정량의 분산은 기댓값의 미분계수의 제곱을 피셔 정보량으로 나눈 수보다 작을 수 없다. 추정량과 점수의 공분산이 그 미분계수라는 것과 코시–슈바르츠 부등식으로 증명하고, 편향이 있는 추정량의 평균제곱오차에 대한 식과 크기 n 인 표본에 대한 식을 얻는다. 추정량의 기댓값을 합이나 적분 안에서 미분할 수 있다는 가정이 성립하는 조건을 적고, 정칙이 아닌 균등분포에서는 이 수보다 분산이 작은 불편추정량이 있음을 본다.
requires: [fisher-information, statistical-model, estimator-bias-and-mean-squared-error, derivative-rules, variance, linearity-of-expectation, covariance-and-correlation, cauchy-schwarz-inequality-for-expectations, expectation-with-respect-to-a-density, sufficiency-examples]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "8.2절 Main Theorems and Proofs, Theorem 8.7 (p.64); 8.3절, Example 8.11, 8.12 (p.65), Example 8.14, 8.15 (p.66); 8.5절, Remark 8.19 (p.68)"
    checked: original
    note: "Theorem 8.7 은 정칙 조건 (R1)–(R4)와, 분산이 유한한 통계량의 기댓값을 적분 기호 아래에서 미분할 수 있다는 가정 아래 크기 n 인 표본의 부등식을 증명한다. 증명은 통계량과 점수의 공분산을 셈하고 코시–슈바르츠 부등식을 쓴다. 이 항목의 (1)과 (3)이 같은 방법이다. 출처는 정보량이 양수라고 가정하고, 이 항목은 정보량이 0 인 경우를 따로 적는다. Remark 8.19 가 편향이 있을 때의 분산의 하한을 증명 없이 적으며, (2)는 이것을 평균제곱오차로 적은 것이다. Example 8.11, 8.12, 8.14 가 하한에 이르는 표본평균의 예이고, Example 8.15 가 균등분포의 반례이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "5강 3절 Information inequality, Theorem 2 (p.6), 번호 붙은 두 따름 (p.6–7), Example 6, 7 (p.7)"
    checked: original
    note: "Theorem 2 는 모수가 벡터인 경우까지 진술하고 실수인 경우를 증명한다. 이 항목은 모수가 실수인 경우만 다룬다. 둘째 따름이 (2)의 분산의 꼴이다. Example 6 이 베르누이 표본, Example 7 이 균등분포의 반례이다."
  - ref: guney-theory-of-statistics
    loc: "8.5절 Remark 8.18, 8.19 (p.68); 8.4.1절, 8.4.3절 (p.66–68); 8.7절 Exercise 8.1 (p.68, 풀이 p.225)"
    checked: original
    note: "Remark 8.18 은 정보량이 관측의 수에 비례하므로 표준오차가 관측의 수의 제곱근에 반비례한다고 적고, 확인 질문 '불편추정량의 분산의 하한을 절반으로 줄이려면 관측은 얼마나 늘려야 하나요?'가 같은 사실을 쓴다. Remark 8.19 는 편향이 있는 추정량의 평균제곱오차가 불편추정량의 하한보다 작을 수 있다고 적고, 예시 '편향을 허락하면'이 이와 같은 내용이다. Exercise 8.1 은 기하분포에서 성공 확률의 역수의 불편추정량인 표본평균이 하한에 이르는지를 묻는다. 8.4.1절은 포아송 표본평균이 하한에 이름을, 8.4.3절은 지수분포의 비율의 불편추정량이 하한에 이르지 못함과 균등분포의 최댓값으로 만든 추정량의 분산이 식만 따라 쓴 하한보다 작음을 모의실험으로 본다. 반례 '균등분포의 최댓값'이 뒤의 것과 같은 현상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, 모형의 합 $\int_{\mathcal{X}}$, 표본의 모형은 [[statistical-model|통계모형과 통계량]]의 것이고, 추정량, 편향, 불편추정량, 평균제곱오차는 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. 정칙 통계모형, 점수 $s_\theta$, 모수에 관한 미분계수 $\dot p_\theta(x)$, 피셔 정보량 $I(\theta)$, 합 안에서 미분할 수 있다는 말은 [[fisher-information|점수와 피셔 정보량]]의 것이다. $\Theta$는 $\mathbb{R}$의 열린구간이고 $(p_\theta)$는 모수 집합이 $\Theta$인 정칙 통계모형이다.

$W : \mathcal{X} \to \mathbb{R}$가 추정량이고 $\theta_0 \in \Theta$라 하자. $\theta_0$에서 $W$의 분산이 있고, $W$의 기댓값을 $\theta_0$에서 합 안에서 미분할 수 있다고 가정한다. $\theta_0$에 가까운 $\theta$에서 $m(\theta) = \mathbb{E}_\theta(W)$로 쓴다.

1. (크라메르–라오 부등식) $m'(\theta_0) = \mathbb{E}_{\theta_0}(W s_{\theta_0})$이고
   $$
   m'(\theta_0)^2 \le I(\theta_0)\operatorname{Var}_{\theta_0}(W)
   $$
   이다. 따라서 $I(\theta_0) > 0$이면
   $$
   \operatorname{Var}_{\theta_0}(W) \ge \frac{m'(\theta_0)^2}{I(\theta_0)}
   $$
   이고, $I(\theta_0) = 0$이면 $m'(\theta_0) = 0$이다.
2. (평균제곱오차의 하한) $I(\theta_0) > 0$이라 하고, $u : \Theta \to \mathbb{R}$가 $\theta_0$에서 미분가능하다고 하자. $\theta_0$에 가까운 $\theta$에서 $b(\theta) = m(\theta) - u(\theta)$로 쓰면, $u$의 추정량으로서
   $$
   \begin{aligned}
   &\operatorname{MSE}_{\theta_0}(W) \\
   &\quad \ge \frac{\bigl(u'(\theta_0) + b'(\theta_0)\bigr)^2}{I(\theta_0)} \\
   &\qquad + b(\theta_0)^2
   \end{aligned}
   $$
   이다. 특히 $W$가 $u$의 불편추정량이면
   $$
   \operatorname{Var}_{\theta_0}(W) \ge \frac{u'(\theta_0)^2}{I(\theta_0)}
   $$
   이다.
3. (표본)
   - (i) 크기 $n$인 표본의 모형에서는 (1)과 (2)가 $I(\theta_0)$을 $nI(\theta_0)$으로 바꾸어 성립한다. $W$는 표본의 모형의 추정량이고 가정도 그 모형에서의 것이다.
   - (ii) 추정량 $h : \mathcal{X} \to \mathbb{R}$가 모든 $\theta \in \Theta$에서 분산을 가지고, $h$의 기댓값을 $\theta_0$에서 합 안에서 미분할 수 있다고 하자. 그러면 표본의 모형에서 $\bar{h}_n(x) = \tfrac1n\bigl(h(x(1)) + \cdots + h(x(n))\bigr)$의 기댓값도 $\theta_0$에서 합 안에서 미분할 수 있고, 그 미분계수는 $h$의 것과 같다.
4. (가정이 성립하는 경우)
   - (i) $\mathcal{X}$가 유한집합이면 모든 추정량 $W$와 모든 $\theta_0$에서 위의 두 가정이 성립한다.
   - (ii) $W$가 유계이고, $\theta_0$에서 [[fisher-information|점수와 피셔 정보량]]의 (2)의 (i)의 가정이 상수 $1$에 대하여 성립하면 $W$와 $\theta_0$에서 두 가정이 성립한다.
   - (iii) $W_1$, $W_2$와 $\theta_0$에서 두 가정이 성립하고 $a$, $b$, $c$가 실수이면, $aW_1 + bW_2 + c$와 $\theta_0$에서도 성립한다.
:::

:::english
Statistical models, discrete type, continuous type, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, the model sum $\int_{\mathcal{X}}$ and the sample model are those of the entry on statistical models, and estimators, bias, unbiased estimators and the mean squared error are those of the entry on bias and mean squared error. Regular statistical models, the score $s_\theta$, the derivative $\dot p_\theta(x)$ in the parameter, the Fisher information $I(\theta)$ and differentiability under the sum or integral are those of the entry on the score and Fisher information. $\Theta$ is an open interval of $\mathbb{R}$, and $(p_\theta)$ is a regular statistical model with parameter space $\Theta$.

Let $W : \mathcal{X} \to \mathbb{R}$ be an estimator and $\theta_0 \in \Theta$. Assume that $W$ has a variance at $\theta_0$ and that the expectation of $W$ is differentiable under the sum or integral at $\theta_0$. For $\theta$ near $\theta_0$ write $m(\theta) = \mathbb{E}_\theta(W)$.

1. (The Cramér–Rao inequality) We have $m'(\theta_0) = \mathbb{E}_{\theta_0}(W s_{\theta_0})$ and
   $$
   m'(\theta_0)^2 \le I(\theta_0)\operatorname{Var}_{\theta_0}(W).
   $$
   Hence, if $I(\theta_0) > 0$, then
   $$
   \operatorname{Var}_{\theta_0}(W) \ge \frac{m'(\theta_0)^2}{I(\theta_0)},
   $$
   and if $I(\theta_0) = 0$, then $m'(\theta_0) = 0$.
2. (A lower bound for the mean squared error) Let $I(\theta_0) > 0$ and let $u : \Theta \to \mathbb{R}$ be differentiable at $\theta_0$. Writing $b(\theta) = m(\theta) - u(\theta)$ for $\theta$ near $\theta_0$, we have, for $W$ as an estimator of $u$,
   $$
   \begin{aligned}
   &\operatorname{MSE}_{\theta_0}(W) \\
   &\quad \ge \frac{\bigl(u'(\theta_0) + b'(\theta_0)\bigr)^2}{I(\theta_0)} \\
   &\qquad + b(\theta_0)^2.
   \end{aligned}
   $$
   In particular, if $W$ is an unbiased estimator of $u$, then
   $$
   \operatorname{Var}_{\theta_0}(W) \ge \frac{u'(\theta_0)^2}{I(\theta_0)}.
   $$
3. (Samples)
   - (i) In the model of samples of size $n$, (1) and (2) hold with $I(\theta_0)$ replaced by $nI(\theta_0)$. Here $W$ is an estimator in the sample model, and the assumptions are those in that model.
   - (ii) Let an estimator $h : \mathcal{X} \to \mathbb{R}$ have a variance at every $\theta \in \Theta$, and let the expectation of $h$ be differentiable under the sum or integral at $\theta_0$. Then in the sample model the expectation of $\bar{h}_n(x) = \tfrac1n\bigl(h(x(1)) + \cdots + h(x(n))\bigr)$ is also differentiable under the sum or integral at $\theta_0$, and its derivative equals that of $h$.
4. (Cases in which the assumptions hold)
   - (i) If $\mathcal{X}$ is a finite set, the two assumptions above hold for every estimator $W$ and every $\theta_0$.
   - (ii) If $W$ is bounded and the assumption of (2)(i) of the entry on the score and Fisher information holds at $\theta_0$ for the constant $1$, then the two assumptions hold for $W$ and $\theta_0$.
   - (iii) If the two assumptions hold for $W_1$, $W_2$ at $\theta_0$ and $a$, $b$, $c$ are real numbers, then they also hold for $aW_1 + bW_2 + c$ at $\theta_0$.
:::

## 직관

모수를 추정하는 통계량 $W$는 $\theta$가 바뀌면 그것을 알아차려야 합니다. 알아차린다는 것은 $\theta$를 조금 움직일 때 $W$의 평균도 따라 움직인다는 뜻이고, 그 빠르기가 $m'(\theta)$입니다. 그런데 $\theta$를 움직일 때 바뀌는 것은 자료의 확률뿐입니다. 확률이 얼마나 바뀌는지를 자료마다 적은 것이 점수 $s_\theta$이므로, $W$의 평균이 움직이려면 $W$의 값이 점수와 함께 오르내려야 합니다. 식으로 적으면 $m'(\theta)$는 $W$와 $s_\theta$의 공분산입니다.

함께 오르내리는 정도에는 한도가 있습니다. [[cauchy-schwarz-inequality-for-expectations|코시–슈바르츠 부등식]]에 의해 공분산의 제곱은 두 분산의 곱을 넘지 못합니다. 점수의 분산은 모형이 정해 둔 수 $I(\theta)$입니다. 따라서 $W$의 평균이 빠르기 $m'(\theta)$로 움직이려면 $W$ 자신도 $m'(\theta)^2/I(\theta)$만큼은 흔들려야 합니다. 정보량이 작은 모형에서는 평균이 같은 빠르기로 움직이는 추정량이 모두 많이 흔들립니다.

이 부등식은 어떤 추정량이 있는지를 말하지 않고, 있을 수 없는 것을 말합니다. 하한에 이르는 불편추정량이 있으면, 가정을 만족하는 불편추정량 가운데에서는 더 찾을 필요가 없습니다. 이르지 못했다고 해서 더 좋은 것이 있다는 보장은 없습니다.

가정도 눈여겨보아야 합니다. 평균의 미분을 자료마다의 미분의 합으로 바꾸는 것이 증명의 첫걸음입니다. 확률이 양수인 곳이 $\theta$를 따라 움직이는 모형에서는 이 걸음을 뗄 수 없고, 마지막 반례가 보여 주듯이 결론도 거짓이 됩니다.

## 증명

:::idea
합 안에서 미분하면 $m'(\theta_0) = \int_{\mathcal{X}} W\dot p_{\theta_0} = \mathbb{E}_{\theta_0}(W s_{\theta_0})$입니다. 점수의 평균이 $0$이므로 이것은 $W$와 점수의 공분산이고, 코시–슈바르츠 부등식이 바로 결론을 줍니다. 나머지는 이 부등식에 분산과 편향의 식, 표본의 정보량을 넣는 것입니다.
:::

:::hint[힌트 1]
$\dot p_{\theta_0} = s_{\theta_0}p_{\theta_0}$을 $m'(\theta_0)$의 식에 넣어 보세요. 무엇의 기댓값인가요?
:::

:::hint[힌트 2]
$\mathbb{E}_{\theta_0}(s_{\theta_0}) = 0$을 쓰면 $\mathbb{E}_{\theta_0}(W s_{\theta_0})$을 공분산으로 읽을 수 있습니다.
:::

:::hint[힌트 3]
(3)의 (ii)에서는 $\bar{h}_n$과 점수의 평균 $\bar{s}_n$의 공분산이 필요합니다. $h + s_{\theta_0}$과 $h - s_{\theta_0}$의 표본평균의 분산을 견주어 보세요.
:::

:::proof
기댓값, 분산, 공분산의 성질을 이산형에서는 [[linearity-of-expectation|기댓값의 선형성]], [[variance|분산]], [[covariance-and-correlation|공분산과 상관계수]]에서, 연속형에서는 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]에서 쓴다. $s = s_{\theta_0}$으로 쓴다. 정칙이므로 $\mathbb{E}_{\theta_0}(s) = 0$이고 $\operatorname{Var}_{\theta_0}(s) = I(\theta_0)$이다.

**1의 증명.** 합 안에서 미분할 수 있으므로 $m'(\theta_0) = \int_{\mathcal{X}} W\dot p_{\theta_0}$이다. 모든 점에서 $\dot p_{\theta_0} = s\,p_{\theta_0}$이므로 이것은 $\int_{\mathcal{X}} Ws\,p_{\theta_0} = \mathbb{E}_{\theta_0}(Ws)$이다. $W$와 $s$는 $\theta_0$에서 분산이 있으므로, 공분산과 상관계수의 (2)와 밀도에 관한 기댓값과 분산의 (5)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{Cov}_{\theta_0}(W, s) \\
&\quad = \mathbb{E}_{\theta_0}(Ws) - \mathbb{E}_{\theta_0}(W)\,\mathbb{E}_{\theta_0}(s) \\
&\quad = m'(\theta_0)
\end{aligned}
$$
이다. 코시–슈바르츠 부등식(이산형은 [[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 (3), 연속형은 밀도에 관한 기댓값과 분산의 (7)의 (ii))에 의해
$$
\begin{aligned}
m'(\theta_0)^2 &= \operatorname{Cov}_{\theta_0}(W, s)^2 \\
&\le \operatorname{Var}_{\theta_0}(W)\,I(\theta_0)
\end{aligned}
$$
이다. $I(\theta_0) > 0$이면 나누고, $I(\theta_0) = 0$이면 오른쪽이 $0$이므로 $m'(\theta_0) = 0$이다.

**2의 증명.** $b = m - u$는 $\theta_0$에서 미분가능하고 $m'(\theta_0) = u'(\theta_0) + b'(\theta_0)$이다([[derivative-rules|미분의 선형성]]의 (3)). $b(\theta_0)$은 $u$의 추정량으로서 $W$의 $\theta_0$에서의 편향이므로, [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (1)에 의해 $\operatorname{MSE}_{\theta_0}(W) = \operatorname{Var}_{\theta_0}(W) + b(\theta_0)^2$이다. 여기에 (1)을 쓴다. $W$가 불편추정량이면 $b$는 값이 $0$인 상수함수이므로 $b(\theta_0) = b'(\theta_0) = 0$이고 평균제곱오차는 분산이다.

**3의 증명.** (i): [[fisher-information|점수와 피셔 정보량]]의 (3)의 (ii)에 의해 표본의 모형은 정칙이고 피셔 정보량은 $nI(\theta_0)$이다. (1)과 (2)를 표본의 모형에 쓴다.

(ii): $\mu(\theta) = \mathbb{E}_\theta(h)$로 쓴다. 추정량의 편향과 평균제곱오차의 (3)의 (i)에 의해 표본의 모형에서 $\bar{h}_n$의 기댓값은 모든 $\theta$에서 $\mu(\theta)$이고, $\mu$는 $\theta_0$에서 미분가능하다. $\bar{h}_n$은 $\theta_0$에서 분산이 있고, 표본의 모형의 점수 $S(x) = s(x(1)) + \cdots + s(x(n))$도 $\theta_0$에서 분산이 있으므로 $\bar{h}_nS$의 기댓값이 있다. 따라서 표본의 모형에서 $\bar{h}_n$과 $S$의 곱의 기댓값이 $\mu'(\theta_0)$임을 보이면 된다.

$\theta_0$ 하나만을 모수로 갖는 모형에서 생각하자. $h + s$와 $h - s$는 분산이 있는 추정량이고, 그 표본평균은 $\bar{h}_n + \tfrac1nS$와 $\bar{h}_n - \tfrac1nS$이다. 같은 항목의 (3)의 (i)과 (1)에 의해 이 표본평균들의 분산은 $h \pm s$의 분산을 $n$으로 나눈 것이다. 분산이 있는 두 함수 $Y$, $Z$에서 공분산의 쌍선형성(공분산과 상관계수의 (3), 밀도에 관한 기댓값과 분산의 (5)의 (ii))에 의해
$$
\begin{aligned}
&4\operatorname{Cov}(Y, Z) \\
&\quad = \operatorname{Var}(Y + Z) - \operatorname{Var}(Y - Z)
\end{aligned}
$$
이므로, 표본의 모형에서 $\bar{h}_n$과 $\tfrac1nS$의 공분산은 $\operatorname{Cov}_{\theta_0}(h, s)/n$이다. $n$을 곱하면 $\bar{h}_n$과 $S$의 공분산은 $\operatorname{Cov}_{\theta_0}(h, s)$이고, 이것은 (1)의 증명에 의해 $\mu'(\theta_0)$이다. $S$의 기댓값은 $0$이므로 $\bar{h}_nS$의 기댓값도 $\mu'(\theta_0)$이다.

**4의 증명.** (i): 유한집합 위의 함수는 분산을 갖고, 합 안에서 미분할 수 있다는 것은 점수와 피셔 정보량의 (2)의 (ii)이다.

(ii): $|W| \le L$인 실수 $L \ge 0$을 잡자. 유계인 추정량은 모든 $\theta$에서 기댓값과 분산을 갖는다(분산의 (1)의 (ii), 밀도에 관한 기댓값과 분산의 (1)의 (iv)). 상수 $1$에 대한 가정의 함수가 $g$이면 $|W\dot p_\theta| \le Lg$이므로, $Lg$로 그 항목의 (2)의 (i)을 $W$에 쓴다.

(iii): $W = aW_1 + bW_2 + c$의 분산은 있다(공분산과 상관계수의 (1)의 (ii), 밀도에 관한 기댓값과 분산의 (5)의 (i)). $\theta_0$에 가까운 $\theta$에서 $\mathbb{E}_\theta(W) = a\,\mathbb{E}_\theta(W_1) + b\,\mathbb{E}_\theta(W_2) + c$이고, $\theta_0$에서의 미분계수는
$$
\begin{aligned}
&a\int_{\mathcal{X}} W_1\dot p_{\theta_0} + b\int_{\mathcal{X}} W_2\dot p_{\theta_0} \\
&\quad = \int_{\mathcal{X}} (W - c)\,\dot p_{\theta_0}
\end{aligned}
$$
이다. 정칙이므로 $\int_{\mathcal{X}} \dot p_{\theta_0} = \mathbb{E}_{\theta_0}(s) = 0$이고, 오른쪽은 $\int_{\mathcal{X}} W\dot p_{\theta_0}$이다.
:::

## 예시와 반례

:::example[하한에 이르는 표본평균]
[[fisher-information|점수와 피셔 정보량]]의 (5)의 네 모형에서 $h(x) = x$라 합시다. 네 경우 모두 점수는 $s_\theta(x) = a(\theta)(x - \mathbb{E}_\theta(h))$ 꼴이고, $\mathbb{E}_\theta(h s_\theta) = a(\theta)\operatorname{Var}_\theta(h)$입니다. 이 값은 $h$의 기댓값의 미분계수와 같습니다.

| 모형 | $\mathbb{E}_\theta(h)$ | 미분계수 | $a(\theta)\operatorname{Var}_\theta(h)$ |
|---|---|---|---|
| 베르누이 분포 | $\theta$ | $1$ | $\frac{1}{\theta(1-\theta)} \cdot \theta(1-\theta)$ |
| 포아송분포 | $\theta$ | $1$ | $\frac1\theta \cdot \theta$ |
| 정규밀도 | $\theta$ | $1$ | $\frac{1}{\sigma^2} \cdot \sigma^2$ |
| 지수밀도 | $1/\theta$ | $-1/\theta^2$ | $-1 \cdot \frac{1}{\theta^2}$ |

따라서 $h$의 기댓값은 합 안에서 미분할 수 있고, (3)에 의해 표본평균 $\bar{h}_n$의 기댓값도 그렇습니다. $\bar{h}_n$의 분산은 차례로 $\theta(1-\theta)/n$, $\theta/n$, $\sigma^2/n$, $1/(n\theta^2)$이고, 하한 $m'(\theta)^2/(nI(\theta))$도 차례로 같은 값입니다. 지수밀도에서는 $\theta^{-4}/(n\theta^{-2}) = 1/(n\theta^2)$입니다. 따라서 $\mathbb{E}_\theta(h)$의 불편추정량 가운데 (1)의 가정을 만족하는 것은 모두 표본평균보다 분산이 작지 않습니다.
:::

:::example[하한에 이르지 못하는 불편추정량]
베르누이 표본에서 $n = 2$이고 $W(x) = x(1)$이라 합시다. $W$는 $\theta$의 불편추정량이고 분산은 $\theta(1 - \theta)$입니다. 하한은 $1/(2I(\theta)) = \theta(1 - \theta)/2$입니다. 둘째 관측을 버린 만큼 두 배로 흔들립니다.
:::

:::example[편향을 허락하면]
정규밀도 $\varphi_{\theta,1}$에서 관측 하나로 $u(\theta) = \theta$를 추정한다고 합시다. $W(x) = x/2$의 분산은 $1/4$이고, 불편추정량의 하한 $1/I(\theta) = 1$보다 작습니다. (1)과 어긋나지 않습니다. $m(\theta) = \theta/2$이므로 (1)의 하한은 $(1/2)^2 = 1/4$이고 $W$는 이 하한에 이릅니다. 편향은 $b(\theta) = -\theta/2$이고 (2)의 오른쪽은 $\tfrac14 + \tfrac{\theta^2}{4}$이며, 이것이 $W$의 평균제곱오차입니다. $|\theta| < \sqrt{3}$이면 불편추정량 $x$의 평균제곱오차 $1$보다 작습니다.
:::

:::counterexample[균등분포의 최댓값]
$\Theta = \mathcal{X} = (0, \infty)$이고 $x < \theta$이면 $p_\theta(x) = 1/\theta$, $x \ge \theta$이면 $p_\theta(x) = 0$이라 합시다. $x$를 정하면 $p_\theta(x)$는 $\theta = x$에서 연속이 아니므로 이 모형은 정칙이 아닙니다. 확률이 양수인 곳에서만 로그를 미분한 $-1/\theta$를 점수처럼 쓰면 제곱의 평균은 $1/\theta^2$이고, 공식에 억지로 넣은 하한은 $\theta^2/n$입니다.

그런데 [[sufficiency-examples|포아송 표본, 균등분포의 최댓값, 순서통계량]]의 (2)의 (iii)에 의해, 크기 $n$인 표본의 최댓값 $M$으로 만든 $\tfrac{n+1}{n}M$은 $\theta$의 불편추정량이고 분산은
$$
\frac{\theta^2}{n(n + 2)}
$$
입니다. 이것은 $\theta^2/n$보다 작습니다. $n = 10$이면 $\theta^2/120$과 $\theta^2/10$입니다. 정칙이라는 가정을 빼면 부등식은 거짓입니다.
:::

## 확인 질문

:::check[값이 늘 같은 추정량의 분산은 0 인데, 크라메르–라오 부등식과 어긋나지 않나요?]
어긋나지 않습니다. $W = c$이면 $m(\theta) = c$이고 $m'(\theta) = 0$이므로 (1)의 하한도 $0$입니다. 이 추정량은 자료를 보지 않으므로 $\theta$가 바뀌어도 평균이 따라 움직이지 않습니다.
:::

:::check[불편추정량의 분산의 하한을 절반으로 줄이려면 관측은 얼마나 늘려야 하나요?]
크기 $n$인 표본에서 하한은 $u'(\theta)^2/(nI(\theta))$이므로 하한이 절반이 되려면 관측이 두 배 필요합니다. 표준편차의 하한은 이것의 제곱근이므로, 그것을 절반으로 줄이려면 네 배가 필요합니다.
:::

:::check[증명에서 점수의 평균이 0 이라는 것은 어디에 쓰였나요?]
$\mathbb{E}_{\theta_0}(W s_{\theta_0})$을 공분산으로 바꾸는 데 쓰였습니다. 이것이 없으면 코시–슈바르츠 부등식은 $W$의 분산이 아니라 $\mathbb{E}_{\theta_0}(W^2)$에 관한 부등식만 줍니다. 그 부등식은 $W$에 상수를 더할 때마다 달라져 쓸모가 적습니다.
:::
