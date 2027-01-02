---
title: 에이다부스트의 마진
title_en: Margins of AdaBoost
aliases: [에이다부스트와 마진의 분포, 부스팅의 마진 이론, margin bound for AdaBoost, margins of boosting]
kind: theorem
field: computer-science
msc: ["68Q32", "68T05"]
level: undergrad
summary: 에이다부스트의 투표를 계수의 합으로 나누면 −1 과 1 사이의 값이 되고, 이 값과 라벨의 곱이 θ 이하인 점의 비율도 회마다 곱해지는 상수로 눌린다. 회마다 가중 오차가 1/2 보다 γ 이상 작으면 θ 가 γ 이하일 때 그 상수가 1 보다 작으므로, 훈련 오차가 0 이 된 뒤에도 회를 거듭하면 모든 점의 마진이 γ 를 넘는다.
requires: [supervised-learning-problem, adaboost, real-power, finite-product-of-reals, derivative-and-monotonicity]
proof: full
sources:
  - ref: schapire-advances-in-boosting
    loc: "3 Underlying theory, 식 (2)–(5)와 마진에 관한 마지막 문단, p. 447"
    checked: original
    note: "마진이 회를 거듭할수록 커지는 경향이 있다고 말로만 적고 부등식은 싣지 않는다. 식 (2)의 증명에서 부등식의 기준을 0 에서 θ 로 바꾸면 이 항목의 (1)이 되고, (2)와 (3)은 이 항목에서 계산하고 증명한 것이다."
  - ref: orabona-online-learning
    loc: "15.4, Boosting and Margins, p. 260"
    checked: original
    note: "온라인 학습으로 만든 다른 부스팅 알고리즘에서는 가장 작은 마진이 극한에서 2γ 이상이 된다고 적는다. 에이다부스트에 관한 부등식은 아니며, 직관에서 견주는 데 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
표본은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, $s$에서의 에이다부스트의 $T$회 실행 $b_1, \dots, b_T$와 그 $\varepsilon_t$, $\gamma_t = \frac12 - \varepsilon_t$, $\alpha_t$, $g = \sum_{t=1}^{T} \alpha_tb_t$는 [[adaboost|에이다부스트와 훈련 오차]]의 것이다. 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이고, $\prod_{t=1}^{T}$는 [[finite-product-of-reals|실수의 유한 곱]]이다.

$X$가 공집합이 아닌 집합, $n$과 $T$가 자연수이고 $s = ((x_1, y_1), \dots, (x_n, y_n))$은 라벨의 집합이 $\{1, -1\}$인 표본, $b_1, \dots, b_T$는 $s$에서의 에이다부스트의 실행이라 하자. 모든 $\alpha_t$가 양수이므로
$$
f = \frac{\alpha_1b_1 + \dots + \alpha_Tb_T}{\alpha_1 + \dots + \alpha_T}
$$
로 두면 $f$는 $b_1, \dots, b_T$의 볼록 결합이고 모든 $x \in X$에서 $|f(x)| \le 1$이다. $y_if(x_i)$를 이 투표의 $i$번째 점에서의 마진이라 한다. 실수 $\theta$와 $0 < u < \frac12$인 실수 $u$에 대하여
$$
\rho_\theta(u) = \sqrt{(1 - 2u)^{1 - \theta}(1 + 2u)^{1 + \theta}}
$$
로 쓴다.

1. (마진의 분포) 모든 실수 $\theta$에서
   $$
   \frac{|\{i : y_if(x_i) \le \theta\}|}{n} \le \prod_{t=1}^{T} \rho_\theta(\gamma_t)
   $$
   이다.
2. (한 회의 인수) $0 \le \theta \le \gamma < \frac12$이고 $\gamma > 0$이면 $\rho_\theta(\gamma) < 1$이고, $\gamma \le u < \frac12$인 모든 $u$에서 $\rho_\theta(u) \le \rho_\theta(\gamma)$이다.
3. (모든 점의 마진) $0 \le \theta \le \gamma$, $\gamma > 0$이고 모든 $t$에서 $\gamma_t \ge \gamma$라 하자. 그러면 $\gamma < \frac12$이고
   $$
   \frac{|\{i : y_if(x_i) \le \theta\}|}{n} \le \rho_\theta(\gamma)^T
   $$
   이다. 따라서 $T > \dfrac{\ln n}{-\ln \rho_\theta(\gamma)}$이면 모든 $i$에서 $y_if(x_i) > \theta$이다.
:::

:::english
Samples are as in the entry on the learning problem and risk, and a run $b_1, \dots, b_T$ of $T$ rounds of AdaBoost on $s$ with its $\varepsilon_t$, $\gamma_t = \frac12 - \varepsilon_t$, $\alpha_t$ and $g = \sum_{t=1}^{T} \alpha_tb_t$ is as in the entry on AdaBoost. Real powers of positive numbers and finite products are as in the corresponding entries.

Let $X$ be a nonempty set, $n$ and $T$ natural numbers, $s = ((x_1, y_1), \dots, (x_n, y_n))$ a sample with labels in $\{1, -1\}$ and $b_1, \dots, b_T$ a run of AdaBoost on $s$. All $\alpha_t$ are positive, so
$$
f = \frac{\alpha_1b_1 + \dots + \alpha_Tb_T}{\alpha_1 + \dots + \alpha_T}
$$
is a convex combination of $b_1, \dots, b_T$ and $|f(x)| \le 1$ for all $x \in X$. The number $y_if(x_i)$ is called the margin of this vote at the $i$-th point. For real $\theta$ and $0 < u < \frac12$ write
$$
\rho_\theta(u) = \sqrt{(1 - 2u)^{1 - \theta}(1 + 2u)^{1 + \theta}}.
$$

1. (Distribution of the margins) For every real $\theta$,
   $$
   \frac{|\{i : y_if(x_i) \le \theta\}|}{n} \le \prod_{t=1}^{T} \rho_\theta(\gamma_t).
   $$
2. (The factor of one round) If $0 \le \theta \le \gamma < \frac12$ and $\gamma > 0$, then $\rho_\theta(\gamma) < 1$, and $\rho_\theta(u) \le \rho_\theta(\gamma)$ for all $u$ with $\gamma \le u < \frac12$.
3. (Margins of all points) Let $0 \le \theta \le \gamma$, $\gamma > 0$ and $\gamma_t \ge \gamma$ for all $t$. Then $\gamma < \frac12$ and
   $$
   \frac{|\{i : y_if(x_i) \le \theta\}|}{n} \le \rho_\theta(\gamma)^T.
   $$
   Hence if $T > \dfrac{\ln n}{-\ln \rho_\theta(\gamma)}$, then $y_if(x_i) > \theta$ for all $i$.
:::

## 직관

훈련 오차가 $0$이 되면 더 배울 것이 없어 보입니다. 그러나 투표가 아슬아슬하게 이긴 점도 있고 크게 이긴 점도 있습니다. $y_if(x_i)$는 이긴 정도를 나타냅니다. $1$이면 분류기 모두가 맞춘 것이고, $0$에 가까우면 거의 반반으로 갈린 것입니다. 이 정리는 가중 오차가 늘 $\frac12$보다 $\gamma$ 이상 작으면, 회를 충분히 거듭했을 때 모든 점에서 이긴 정도가 $\gamma$를 넘는다고 말합니다.

증명은 훈련 오차의 증명에서 기준을 $0$에서 $\theta$로 옮긴 것입니다. 마진이 $\theta$ 이하인 점까지 세려면 회마다 $\exp(\theta\alpha_t)$만큼을 더 치러야 합니다. $\theta$가 $\gamma$ 이하이면 그 값을 치르고도 회마다 곱해지는 수가 $1$보다 작습니다.

[[weak-learnability-and-margins|약한 분류기와 마진]]에 따르면, 어떤 무게에서도 가중 오차가 $\frac12 - \gamma$ 이하인 분류기가 있는 모임에는 마진이 모든 점에서 $2\gamma$ 이상인 볼록 결합이 있습니다. 여기서 보장하는 것은 그 반인 $\gamma$까지입니다.

## 증명

:::idea
$y_if(x_i) \le \theta$는 $\exp(\theta\sum_t \alpha_t - y_ig(x_i)) \ge 1$과 같다. 이것을 더하면 (1)이 나온다. (2)는 로그를 취하여 $\theta = \gamma$인 경우의 부호를 미분으로 정한다.
:::

:::hint
$\exp(\alpha_t) = \sqrt{(1 - \varepsilon_t)/\varepsilon_t}$입니다. $\exp(\theta\alpha_t)Z_t$를 $\varepsilon_t$의 식으로, 다시 $\gamma_t$의 식으로 쓰십시오.
:::

:::hint
$\ln \rho_\theta(u)$를 $u$로 미분하면 분자는 $2\theta - 4u$입니다.
:::

:::hint
$\psi(u) = (1 - u)\ln(1 - 2u) + (1 + u)\ln(1 + 2u)$는 $\psi(0) = \psi'(0) = 0$을 만족합니다. 둘째 도함수의 부호를 보십시오.
:::

:::proof
**(1)의 증명.** $a = \alpha_1 + \dots + \alpha_T > 0$이라 하자. $y_if(x_i) \le \theta$는 $y_ig(x_i) \le \theta a$와 같고, 이때 $\exp(\theta a - y_ig(x_i)) \ge 1$이다. 지수함수의 값은 양수이므로, [[adaboost|에이다부스트와 훈련 오차]]의 (3)에 의해
$$
\begin{aligned}
&\frac{|\{i : y_if(x_i) \le \theta\}|}{n} \\
&\quad \le \frac{\exp(\theta a)}{n}\sum_{i=1}^{n} \exp(-y_ig(x_i)) \\
&\quad = \prod_{t=1}^{T} \exp(\theta\alpha_t)Z_t
\end{aligned}
$$
이다. 그 항목의 (1)에 의해 $Z_t = 2\sqrt{\varepsilon_t(1 - \varepsilon_t)}$이고, $\exp(\theta\alpha_t) = \bigl((1 - \varepsilon_t)/\varepsilon_t\bigr)^{\theta/2}$이므로
$$
\begin{aligned}
\exp(\theta\alpha_t)Z_t &= 2\sqrt{\varepsilon_t^{1 - \theta}(1 - \varepsilon_t)^{1 + \theta}} \\
&= \sqrt{(2\varepsilon_t)^{1 - \theta}(2 - 2\varepsilon_t)^{1 + \theta}}
\end{aligned}
$$
이다. 둘째 등식은 $2^{1 - \theta}2^{1 + \theta} = 4$에서 나온다. $2\varepsilon_t = 1 - 2\gamma_t$이고 $2 - 2\varepsilon_t = 1 + 2\gamma_t$이므로 이것은 $\rho_\theta(\gamma_t)$이다.

**(2)의 증명.** $0 \le u < \frac12$에서
$$
\begin{aligned}
L(u) &= (1 - \theta)\ln(1 - 2u) \\
&\quad + (1 + \theta)\ln(1 + 2u)
\end{aligned}
$$
로 두면 $0 < u < \frac12$에서 $\rho_\theta(u) = \exp\bigl(\frac12L(u)\bigr)$이다. 미분하면
$$
\begin{aligned}
L'(u) &= -\frac{2(1 - \theta)}{1 - 2u} + \frac{2(1 + \theta)}{1 + 2u} \\
&= \frac{4(\theta - 2u)}{1 - 4u^2}
\end{aligned}
$$
이다. $u \ge \gamma$이면 $\theta \le \gamma < 2u$이므로 $L'(u) < 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $L$은 $\gamma \le u < \frac12$에서 순감소이고, 이것이 둘째 주장이다.

첫째 주장은 $L(\gamma) < 0$이라는 것이다. $\gamma > 0$이면 $\ln(1 + 2\gamma) - \ln(1 - 2\gamma) > 0$이므로 $L(\gamma)$는 $\theta$를 키우면 커진다. 따라서 $\theta = \gamma$인 경우, 곧
$$
\begin{aligned}
\psi(u) &= (1 - u)\ln(1 - 2u) \\
&\quad + (1 + u)\ln(1 + 2u)
\end{aligned}
$$
가 $0 < u < \frac12$에서 음수임을 보이면 충분하다. $0 \le u < \frac12$에서
$$
\begin{aligned}
\psi'(u) &= \ln(1 + 2u) - \ln(1 - 2u) \\
&\quad - \frac{2(1 - u)}{1 - 2u} + \frac{2(1 + u)}{1 + 2u} \\
&= \ln(1 + 2u) - \ln(1 - 2u) \\
&\quad - \frac{4u}{1 - 4u^2}
\end{aligned}
$$
이고
$$
\begin{aligned}
\psi''(u) &= \frac{4}{1 - 4u^2} - \frac{4(1 + 4u^2)}{(1 - 4u^2)^2} \\
&= -\frac{32u^2}{(1 - 4u^2)^2}
\end{aligned}
$$
이다. $\psi'' \le 0$이므로 $\psi'$은 단조감소이고 $\psi'(0) = 0$이다. $0 < u < \frac12$에서는 $\psi'' < 0$이므로 $0 < v < u$이면 $\psi'(u) < \psi'(v) \le 0$이다. 따라서 $\psi$는 $0 \le u < \frac12$에서 단조감소이고 $0 < u < \frac12$에서 순감소이다. $0 < v < u$인 $v$를 하나 잡으면 $\psi(u) < \psi(v) \le \psi(0) = 0$이다.

**(3)의 증명.** 실행에서는 $\varepsilon_1 > 0$이므로 $\gamma \le \gamma_1 < \frac12$이다. (1)과 (2)에 의해 비율은 $\prod_{t=1}^{T} \rho_\theta(\gamma_t) \le \rho_\theta(\gamma)^T$ 이하이다. $T > \ln n/(-\ln \rho_\theta(\gamma))$이면 $-\ln \rho_\theta(\gamma) > 0$이므로 $T\ln \rho_\theta(\gamma) < -\ln n$이고 $\rho_\theta(\gamma)^T < \frac1n$이다. 그러면 $y_if(x_i) \le \theta$인 $i$의 개수는 $1$보다 작은 정수이므로 $0$이다.
:::

## 예시와 반례

:::example[회수를 견주기]
$n = 100$이고 모든 회에서 $\gamma_t \ge 0.2$라 합시다. $\theta = 0$이면 $-\ln \rho_0(0.2) = -\frac12\ln 0.84 \approx 0.0872$이므로 $53$회면 모든 점을 맞춥니다. $\theta = 0.1$이면 $-\ln \rho_{0.1}(0.2) \approx 0.0448$이므로 $103$회면 모든 점의 마진이 $0.1$보다 큽니다. 훈련 오차가 $0$이 된 뒤에도 회를 거듭할 까닭이 있습니다.
:::

:::example[세 회의 실행에서의 마진]
$n = 3$이고 라벨은 모두 $1$이며 $b_t$가 $x_t$에서만 $-1$인 세 회의 실행에서는 $\varepsilon_1, \varepsilon_2, \varepsilon_3$이 $\frac13, \frac14, \frac16$입니다. 이때 $\alpha_1, \alpha_2, \alpha_3$은 $\frac12\ln 2$, $\frac12\ln 3$, $\frac12\ln 5$이고 합은 $\frac12\ln 30$입니다. 마진은 $x_1, x_2, x_3$에서 차례로
$$
\frac{\ln(15/2)}{\ln 30}, \quad \frac{\ln(10/3)}{\ln 30}, \quad \frac{\ln(6/5)}{\ln 30}
$$
이고 약 $0.592$, $0.354$, $0.054$입니다. 세 점을 모두 맞추었지만 마지막 점은 아슬아슬합니다.
:::

:::counterexample[θ 를 2γ 로 올리면]
이 부등식으로 마진 $2\gamma$까지 보장할 수는 없습니다. $\gamma = 0.1$이면 $\rho_{0.1}(0.1) \approx 0.99986 < 1$이지만 $\rho_{0.2}(0.1) \approx 1.0203 > 1$입니다. 모든 회에서 $\gamma_t = 0.1$이면 뒤의 경우 (1)의 오른쪽은 $T$가 커질수록 커지므로 아무것도 알려 주지 않습니다.
:::

## 확인 질문

:::check[(1)에서 θ = 0 으로 두면 무엇이 되는가?]
$\rho_0(u) = \sqrt{(1 - 2u)(1 + 2u)} = \sqrt{1 - 4u^2}$이므로 에이다부스트의 훈련 오차의 첫째 상계가 됩니다.
:::

:::check[θ = 1 일 때 (1)은 왜 아무것도 말하지 않는가?]
$\rho_1(u) = \sqrt{(1 + 2u)^2} = 1 + 2u > 1$이므로 오른쪽이 $1$보다 큽니다. $|f(x_i)| \le 1$이므로 모든 점의 마진이 $1$ 이하이고 왼쪽은 $1$입니다.
:::
