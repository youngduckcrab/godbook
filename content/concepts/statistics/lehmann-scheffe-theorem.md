---
title: 레만–셰페 정리
title_en: Lehmann–Scheffé Theorem
aliases: [최소분산 불편추정량, 균등최소분산 불편추정량, 레만-셰페 정리, Lehmann-Scheffé theorem, uniformly minimum variance unbiased estimator, UMVU estimator, UMVUE]
kind: theorem
field: statistics
msc: ["62F10", "62B05"]
level: undergrad
summary: 완비 충분통계량의 함수인 불편추정량은 모든 모수에서 분산이 가장 작은 불편추정량이고, 확률 0 인 곳을 빼면 하나뿐이다. 밀도가 있는 지수족에서는 자연통계량의 연속함수인 불편추정량이, 통계량의 밀도나 충분함을 따지지 않아도 모든 불편추정량 가운데 분산이 가장 작다.
requires: [estimator-bias-and-mean-squared-error, statistical-model, complete-statistic, sufficient-statistic, sufficiency-with-densities, rao-blackwell-theorem, exponential-family, completeness-of-exponential-families, exponential-integrals-determine-a-function, integral-on-an-open-set, decreasing-limits-of-integrals, probability-density-on-an-open-set, iterated-integrals-on-open-sets, expectation, linearity-of-expectation, variance, cauchy-schwarz-inequality-for-expectations, expectation-with-respect-to-a-density, distance-to-a-set, extreme-value-theorem-for-compact-spaces, continuous-image-of-compact, extended-nonnegative-reals, uniform-distribution, binomial-distribution, normal-distribution]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "10.1절 Definitions, Definition 10.4 (p.77); 10.2절 Main Theorems and Proofs, Theorem 10.5 와 증명 (p.77–78), Remark 10.6 (p.78)"
    checked: original
    note: "Definition 10.4 는 불편추정량이고 모든 불편추정량과 모든 모수에서 분산이 크지 않은 것을 uniformly minimum variance unbiased estimator 로 정의한다. Theorem 10.5 는 완비 충분통계량의 함수인 불편추정량이 하나뿐이고 그것이 최소분산이라는 것이며, 라오–블랙웰 정리와 완비를 이어 증명한다. (2)와 (3)의 증명은 이 길을 따른다. 이 항목의 정의는 분산이 없는 불편추정량이 있는 경우를 나누어 적는다. (4)는 라오–블랙웰을 거치지 않고 '지수함수를 곱한 적분이 함수를 정한다' 로 따로 증명한 것이다. Remark 10.6 은 평균이 맞는 T 의 함수를 찾는 길과 아무 불편추정량이나 T 로 고치는 길을 견준다. 직관에서 말한 두 길이 이것이다."
  - ref: guney-theory-of-statistics
    loc: "10.2절 Main Theorems and Proofs, Theorem 10.9 와 증명 (p.78–79)"
    checked: original
    note: "Theorem 10.9 는 분산이 유한한 불편추정량이 최소분산인 것이 분산이 유한한 0 의 모든 불편추정량과 상관없는 것과 같다는 것이다. 그 증명의 (⇐)는 다른 불편추정량과의 차가 상관없으므로 분산이 더해진다는 계산이고, (4)의 (ii)의 증명이 (i)에서 분산의 등식을 얻는 계산과 같다."
  - ref: guney-theory-of-statistics
    loc: "10.3절 Worked Examples, Example 10.15 (p.80)"
    checked: original
    note: "길이가 1 인 구간 위의 균등분포에서 모수의 최소분산 불편추정량이 없고 모수의 값마다 다른 추정량이 가장 작은 분산을 가진다는 것을 증명 없이 적는다. 반례 '최소분산 불편추정량이 없는 모형' 은 같은 현상을 이웃한 두 정수 위의 균등 분포에서 계산한 것이다."
  - ref: guney-theory-of-statistics
    loc: "9.4.1 Bernoulli (p.73)"
    checked: original
    note: "베르누이 표본에서 첫 관측값을 합으로 고치면 표본평균이 되고 분산이 n 분의 1 로 준다는 것을 모의실험과 함께 적으며, 조건부 기댓값은 대칭으로 얻는다. 예시 '첫 번째 던지기에서 출발하기' 와 같은 대상이고, 이 항목은 기록의 개수를 세어 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 표본공간, 통계량, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이다. 추정량, 불편추정량, $\operatorname{MSE}_\theta$는 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이고, 연속형의 추정량은 상자마다 적분가능하다. 완비와 완비 충분통계량은 [[complete-statistic|완비 통계량]]의 것이다. "상자마다 영집합"은 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 것이고, $[0, \infty]$는 [[extended-nonnegative-reals]]의 것이다. $(p_\theta)$는 모수 집합이 $\Theta$이고 표본공간이 $\mathcal{X}$인 통계모형이고, $u : \Theta \to \mathbb{R}$는 추정할 양이다.

**최소분산 불편추정량.** $W_0$이 $u$의 불편추정량이고, 모든 $\theta \in \Theta$에서 $W_0$의 분산이 있으며, $u$의 모든 불편추정량 $W$와 $W$의 분산이 있는 모든 $\theta \in \Theta$에서
$$
\operatorname{Var}_\theta(W_0) \le \operatorname{Var}_\theta(W)
$$
일 때, $W_0$을 $u$의 **최소분산 불편추정량**(uniformly minimum variance unbiased estimator, UMVU)이라 한다. $W_0$은 $\theta$에 따라 바뀌지 않는 추정량 하나이다.

**거의 같다.** 두 추정량 $W$, $W'$과 $\theta \in \Theta$에 대하여, 이산형에서 $P_\theta(W = W') = 1$일 때, 연속형에서 $\{x \in \mathcal{X} : (W(x) - W'(x))\,p_\theta(x) \ne 0\}$이 $\mathcal{X}$의 상자마다 영집합일 때 $W$와 $W'$이 $\theta$에서 **거의 같다**고 하자. 이 말은 이 항목에서 쓰려고 정한 것이다. 연속형에서 $W$와 $W'$이 $\theta$에서 거의 같으면, $W$, $W'$, $p_\theta$가 모두 연속이고 $p_\theta(x) > 0$인 모든 점 $x$에서 $W(x) = W'(x)$이다.

다음이 성립한다.

1. (하나뿐이다) $W_0$이 $u$의 최소분산 불편추정량이고 $W$가 $u$의 불편추정량이며, $\theta \in \Theta$에서 $W$의 분산이 있고 $\operatorname{Var}_\theta(W) = \operatorname{Var}_\theta(W_0)$이라 하자. 그러면 $W$와 $W_0$은 $\theta$에서 거의 같다. 특히 $u$의 두 최소분산 불편추정량은 모든 $\theta$에서 거의 같다.
2. (이산형) $(p_\theta)$가 이산형이고 $T : \mathcal{X} \to S$가 완비 충분통계량이며, $\delta : S \to \mathbb{R}$이고 $\delta(T)$가 $u$의 불편추정량이라 하자. $W$가 $u$의 불편추정량이라 하자.
   - (i) $W$가 $T$의 함수이면 모든 $\theta$에서 $W$와 $\delta(T)$는 거의 같다. [[rao-blackwell-theorem|라오–블랙웰 정리]]로 $W$를 $T$로 고친 추정량도 모든 $\theta$에서 $\delta(T)$와 거의 같다.
   - (ii) $\theta$에서 $W$의 분산이 있으면 $\delta(T)$의 분산도 있고
     $$
     \begin{aligned}
     &\operatorname{Var}_\theta(W) \\
     &\quad = \operatorname{Var}_\theta(\delta(T)) \\
     &\qquad + \mathbb{E}_\theta\bigl((W - \delta(T))^2\bigr)
     \end{aligned}
     $$
     이다. 따라서 $\operatorname{Var}_\theta(\delta(T)) \le \operatorname{Var}_\theta(W)$이고, 등호가 성립하는 것은 정확히 $W$와 $\delta(T)$가 $\theta$에서 거의 같을 때이다.
   - (iii) 모든 $\theta$에서 $[0, \infty]$의 부등식 $\operatorname{MSE}_\theta(\delta(T)) \le \operatorname{MSE}_\theta(W)$가 성립한다. 모든 $\theta$에서 $\delta(T)$의 분산이 있으면 $\delta(T)$는 $u$의 최소분산 불편추정량이다.
3. (연속형) $(p_\theta)$가 연속형이고 $T : \mathcal{X} \to V_1$이 완비 충분통계량이며, $Y$가 $T$의 보충 좌표이고 $\kappa$가 [[sufficiency-with-densities|연속형의 충분통계량]]의 공통 조건부 밀도라 하자. $\delta : V_1 \to \mathbb{R}$가 상자마다 적분가능하고 $\delta(T)$가 $u$의 불편추정량이라 하자. $W$가 $u$의 불편추정량이고, $z$에서의 값이 $W(G^{-1}(z))\,\kappa(z)$인 함수가 [[iterated-integrals-on-open-sets|단면 조건]]을 만족한다고 하자. 여기서 $G = (T, Y)$이다. 그러면 라오–블랙웰 정리의 (5)로 $W$를 $T$로 고친 추정량은 모든 $\theta$에서 $\delta(T)$와 거의 같다. 또 (2)의 (ii)의 결론과 $\operatorname{MSE}_\theta(\delta(T)) \le \operatorname{MSE}_\theta(W)$가 성립한다. 이 결론은 단면 조건을 만족하는 $W$에 대한 것이다.
4. (연속형 지수족) $(p_\theta)$가 $(h, T, \eta)$로 표현되는 연속형 $k$모수 [[exponential-family|지수족]]이고 $\{\eta(\theta) : \theta \in \Theta\}$가 $\mathbb{R}^k$의 공집합이 아닌 열린집합을 포함하며, $S \subseteq \mathbb{R}^k$는 $T(\mathcal{X}) \subseteq S$인 열린집합이라 하자. $T$가 밀도를 가지거나 충분하다고 가정하지 않는다.
   - (i) ($0$의 불편추정량과의 곱) $D$가 상수 $0$의 불편추정량이고 $b : S \to \mathbb{R}$가 연속이며 $\theta \in \Theta$에서 $\mathbb{E}_\theta(|D\,b(T)|) < \infty$이면 $\mathbb{E}_\theta(D\,b(T)) = 0$이다.
   - (ii) $\delta : S \to \mathbb{R}$가 연속이고 $\delta(T)$가 $u$의 불편추정량이라 하자. $u$의 모든 불편추정량 $W$에 대하여 (2)의 (ii)와 (iii)의 결론이 성립한다. 특히 모든 $\theta$에서 $\delta(T)$의 분산이 있으면 $\delta(T)$는 $u$의 최소분산 불편추정량이다.
   - (iii) $\delta, \delta' : S \to \mathbb{R}$가 연속이고 $\delta(T)$와 $\delta'(T)$가 모두 $u$의 불편추정량이면, 두 추정량은 모든 $\theta$에서 거의 같다. $h$가 $x$에서 연속이고 $h(x) > 0$이면 $\delta(T(x)) = \delta'(T(x))$이다.
:::

:::english
Statistical models and their two types, statistics, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, estimators, unbiased estimators, $\operatorname{MSE}_\theta$, complete statistics and complete sufficient statistics are those of the corresponding entries. In the continuous type estimators are integrable on every box, and "null on every box" is meant as in the entry on integrals of functions decreasing to zero. Let $(p_\theta)$ be a statistical model with parameter space $\Theta$ and sample space $\mathcal{X}$, and let $u : \Theta \to \mathbb{R}$ be the quantity to be estimated.

**Minimum variance unbiased estimators.** Let $W_0$ be an unbiased estimator of $u$ which has a variance for every $\theta \in \Theta$ and satisfies
$$
\operatorname{Var}_\theta(W_0) \le \operatorname{Var}_\theta(W)
$$
for every unbiased estimator $W$ of $u$ and every $\theta \in \Theta$ at which $W$ has a variance. Then $W_0$ is called a **uniformly minimum variance unbiased estimator** (UMVU) of $u$. It is a single estimator, not depending on $\theta$.

**Almost equal.** Let $W$, $W'$ be estimators and $\theta \in \Theta$. We say that $W$ and $W'$ are **almost equal** at $\theta$ if $P_\theta(W = W') = 1$ in the discrete type, and if $\{x \in \mathcal{X} : (W(x) - W'(x))\,p_\theta(x) \ne 0\}$ is null on every box of $\mathcal{X}$ in the continuous type. This phrase is introduced for use in this entry. In the continuous type, if $W$ and $W'$ are almost equal at $\theta$, then $W(x) = W'(x)$ at every point $x$ at which $W$, $W'$, $p_\theta$ are all continuous and $p_\theta(x) > 0$.

The following hold.

1. (Uniqueness) Let $W_0$ be a UMVU estimator of $u$ and $W$ an unbiased estimator of $u$, and suppose that at $\theta \in \Theta$ the variance of $W$ exists and $\operatorname{Var}_\theta(W) = \operatorname{Var}_\theta(W_0)$. Then $W$ and $W_0$ are almost equal at $\theta$. In particular, two UMVU estimators of $u$ are almost equal at every $\theta$.
2. (Discrete type) Let $(p_\theta)$ be of discrete type, let $T : \mathcal{X} \to S$ be a complete sufficient statistic, and let $\delta : S \to \mathbb{R}$ be such that $\delta(T)$ is an unbiased estimator of $u$. Let $W$ be an unbiased estimator of $u$.
   - (i) If $W$ is a function of $T$, then $W$ and $\delta(T)$ are almost equal at every $\theta$. The estimator obtained from $W$ and $T$ by the Rao–Blackwell theorem is also almost equal to $\delta(T)$ at every $\theta$.
   - (ii) If $W$ has a variance at $\theta$, then so does $\delta(T)$, and
     $$
     \begin{aligned}
     &\operatorname{Var}_\theta(W) \\
     &\quad = \operatorname{Var}_\theta(\delta(T)) \\
     &\qquad + \mathbb{E}_\theta\bigl((W - \delta(T))^2\bigr).
     \end{aligned}
     $$
     Hence $\operatorname{Var}_\theta(\delta(T)) \le \operatorname{Var}_\theta(W)$, with equality if and only if $W$ and $\delta(T)$ are almost equal at $\theta$.
   - (iii) For every $\theta$ the inequality $\operatorname{MSE}_\theta(\delta(T)) \le \operatorname{MSE}_\theta(W)$ holds in $[0, \infty]$. If $\delta(T)$ has a variance for every $\theta$, then $\delta(T)$ is a UMVU estimator of $u$.
3. (Continuous type) Let $(p_\theta)$ be of continuous type, let $T : \mathcal{X} \to V_1$ be a complete sufficient statistic, let $Y$ be complementary coordinates for $T$, and let $\kappa$ be a common conditional density as in the entry on sufficiency with densities. Let $\delta : V_1 \to \mathbb{R}$ be integrable on every box and such that $\delta(T)$ is an unbiased estimator of $u$. Let $W$ be an unbiased estimator of $u$ such that the function with value $W(G^{-1}(z))\,\kappa(z)$ at $z$ satisfies the section condition, where $G = (T, Y)$. Then the estimator obtained from $W$ and $T$ by (5) of the Rao–Blackwell theorem is almost equal to $\delta(T)$ at every $\theta$. Moreover, the conclusions of (2)(ii) and $\operatorname{MSE}_\theta(\delta(T)) \le \operatorname{MSE}_\theta(W)$ hold. These conclusions concern the $W$ which satisfy the section condition.
4. (Exponential families of continuous type) Let $(p_\theta)$ be a $k$-parameter exponential family of continuous type represented by $(h, T, \eta)$, suppose that $\{\eta(\theta) : \theta \in \Theta\}$ contains a nonempty open subset of $\mathbb{R}^k$, and let $S \subseteq \mathbb{R}^k$ be an open set with $T(\mathcal{X}) \subseteq S$. We do not assume that $T$ has a density or that $T$ is sufficient.
   - (i) (Products with unbiased estimators of $0$) If $D$ is an unbiased estimator of the constant $0$, $b : S \to \mathbb{R}$ is continuous, and $\mathbb{E}_\theta(|D\,b(T)|) < \infty$ at $\theta \in \Theta$, then $\mathbb{E}_\theta(D\,b(T)) = 0$.
   - (ii) Let $\delta : S \to \mathbb{R}$ be continuous and such that $\delta(T)$ is an unbiased estimator of $u$. Then the conclusions of (2)(ii) and (iii) hold for every unbiased estimator $W$ of $u$. In particular, if $\delta(T)$ has a variance for every $\theta$, then $\delta(T)$ is a UMVU estimator of $u$.
   - (iii) If $\delta, \delta' : S \to \mathbb{R}$ are continuous and $\delta(T)$ and $\delta'(T)$ are both unbiased estimators of $u$, then the two estimators are almost equal at every $\theta$. If $h$ is continuous at $x$ and $h(x) > 0$, then $\delta(T(x)) = \delta'(T(x))$.
:::

## 직관

불편추정량은 대개 아주 많습니다. 어느 것이 가장 좋을까요? 라오–블랙웰 정리는 아무 불편추정량이나 충분통계량으로 고치면 나빠지지 않는다고 알려 줍니다. 그런데 출발한 추정량이 다르면 고친 결과도 다를지 모릅니다. 그러면 고친 것끼리 다시 견주어야 합니다.

충분통계량이 완비이면 그럴 일이 없습니다. 고친 결과는 모두 $T$의 함수이고 평균이 같은데, 완비라는 말은 바로 그런 함수가 하나뿐이라는 뜻입니다. 어디서 출발해도 같은 곳에 닿으므로 그곳이 가장 낮은 곳입니다. 그래서 최소분산 불편추정량을 찾는 길은 둘입니다. 아무 불편추정량이나 잡아 $T$로 고치거나, 평균이 $u$가 되는 $T$의 함수를 곧바로 찾습니다.

연속형에서 (3)이 단면 조건을 만족하는 $W$만 다루는 것은 조건부 기댓값을 리만 적분으로 쓰기 때문입니다. 지수족에서는 조건부 기댓값을 아예 쓰지 않는 길이 있습니다. $W - \delta(T)$의 평균이 모든 모수에서 $0$이라는 것만으로, 이 차가 $T$의 연속함수와 직교한다는 것을 얻습니다. 직교하는 두 부분의 제곱의 평균은 더해지므로 $\delta(T)$에서 벗어난 만큼 분산이 늘어납니다. (4)에는 $W$에 관한 제한이 없습니다.

"가장 작다"는 불편추정량끼리 견준 말입니다. 편향을 조금 허락하면 평균제곱오차가 더 작은 추정량이 있을 수 있습니다.

## 증명

:::idea
(2)와 (3)은 라오–블랙웰 정리로 얻은 $T$의 함수가 완비에 의해 $\delta(T)$와 거의 같다는 것입니다. (4)는 $W - \delta(T)$에 지수족의 $h$를 곱한 함수에 유일성 정리를 써서, $W - \delta(T)$와 $\delta(T)$의 곱의 평균이 $0$임을 보입니다.
:::

:::hint[힌트 1]
(1)에서는 두 추정량의 평균 $(W + W_0)/2$도 불편추정량이라는 것을 쓰세요.
:::

:::hint[힌트 2]
(4)의 (i)에서 $b(t)e^{\langle \eta(\theta), t \rangle}$은 $S$에서만 정해져 있습니다. $S$의 경계 가까이에서 $0$이 되도록 깎아 $\mathbb{R}^k$ 전체의 연속함수로 만드세요.
:::

:::hint[힌트 3]
(4)의 (ii)에서는 $\delta(T)$의 분산이 있다는 것부터 보여야 합니다. $\delta$를 $-c$와 $c$에서 자른 함수로 시작하세요.
:::

:::proof
이산형의 기댓값과 분산의 성질은 [[linearity-of-expectation|기댓값의 선형성]], [[variance|분산]], [[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 것이고, 연속형의 것은 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. 다음 사실을 먼저 적는다.

(가) 두 추정량 $W$, $W'$이 $\theta$에서 거의 같은 것은 정확히 $\mathbb{E}_\theta((W - W')^2) = 0$일 때이다. 이산형에서는 [[expectation|기댓값]]의 (1)의 (ii)와 (5)이고, 연속형에서는 밀도에 관한 기댓값과 분산의 (4)이다. 같은 (4)에서, 연속형에 관해 정의 끝에 적은 연속점에서의 값도 나온다.

(나) $W$와 $W'$이 $\theta$에서 거의 같고 $W$의 분산이 있으면, $W'$의 분산도 있고 두 분산은 같으며, 모든 추정량 $Z$에서 $[0, \infty]$의 등식 $\mathbb{E}_\theta((Z - W)^2) = \mathbb{E}_\theta((Z - W')^2)$이 성립한다. 두 제곱에 $p_\theta$를 곱한 함수가 이산형에서는 모든 점에서 같고, 연속형에서는 상자마다 영집합인 집합 밖에서 같기 때문이다(밀도에 관한 기댓값과 분산의 (2)의 (i)).

**1의 증명.** $v = \operatorname{Var}_\theta(W_0)$, $A = W - u(\theta)$, $B = W_0 - u(\theta)$로 두자. $W' = (W + W_0)/2$는 $u$의 불편추정량이고 $\theta$에서 분산이 있으므로 $\mathbb{E}_\theta\bigl(((A + B)/2)^2\bigr) = \operatorname{Var}_\theta(W') \ge v$이다. $(A - B)^2 = 2A^2 + 2B^2 - 4((A + B)/2)^2$이므로
$$
\begin{aligned}
&\mathbb{E}_\theta\bigl((W - W_0)^2\bigr) \\
&\quad = 2v + 2v - 4\operatorname{Var}_\theta(W') \le 0
\end{aligned}
$$
이다. (가)에 의해 $W$와 $W_0$은 $\theta$에서 거의 같다. 두 최소분산 불편추정량은 서로의 분산보다 크지 않으므로 모든 $\theta$에서 분산이 같다.

**2의 증명.** (i) $W = g(T)$이면 $g(T)$와 $\delta(T)$의 기댓값이 모든 $\theta$에서 같으므로, [[complete-statistic|완비 통계량]]의 (2)에 의해 모든 $\theta$에서 $P_\theta(g(T) = \delta(T)) = 1$이다. $W$를 [[sufficient-statistic|충분통계량]] $T$로 고친 추정량을 $\delta_W(T)$라 하면, [[rao-blackwell-theorem|라오–블랙웰 정리]]의 (2)에 의해 이것은 $u$의 불편추정량이고 $T$의 함수이므로 앞 문장이 적용된다.

(ii) 라오–블랙웰 정리의 (3)에 의해 $\delta_W(T)$의 분산이 있고 $\operatorname{Var}_\theta(W) = \operatorname{Var}_\theta(\delta_W(T)) + \mathbb{E}_\theta((W - \delta_W(T))^2)$이다. (i)과 (나)에 의해 $\delta_W(T)$를 $\delta(T)$로 바꾸어도 된다. 등호가 성립하는 것은 정확히 $\mathbb{E}_\theta((W - \delta(T))^2) = 0$일 때이고, (가)를 쓴다.

(iii) $\operatorname{MSE}_\theta(W) = \infty$이면 분명하다. 아니면 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (1)에 의해 $W$의 분산이 있고, 두 평균제곱오차는 분산과 같으므로 (ii)에서 나온다. 끝 문장은 (ii)와 정의이다.

**3의 증명.** 라오–블랙웰 정리의 (5)의 (i)에 의해 $\delta_W$는 $V_1$에서, $\delta_W(T)$는 $\mathcal{X}$에서 상자마다 적분가능하고, $\delta_W(T)$는 $u$의 불편추정량이다. 완비 통계량의 (2)에 의해 모든 $\theta$에서 $\int_{\mathcal{X}} |\delta_W(T) - \delta(T)|\,p_\theta = 0$이다. 이 피적분함수를 $f$라 하면 $f$는 상자마다 적분가능하고 $0$ 이상이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 $f$가 연속인 모든 점에서 $0$이고, [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (1)에 의해 $f$의 불연속점 전체의 집합은 상자마다 영집합이다. 따라서 $\delta_W(T)$와 $\delta(T)$는 거의 같다. 라오–블랙웰 정리의 (5)의 (ii)가 (2)의 증명에서 쓴 등식을 주므로, 나머지는 (2)의 (ii), (iii)의 증명과 같다.

**4의 증명.** (i) $a(t) = b(t)\,e^{\langle \eta(\theta), t \rangle}$으로 정한 $a : S \to \mathbb{R}$는 연속이다. $f = Dh$로 두면 $f$는 상자마다 적분가능하고, 모든 $\theta' \in \Theta$에서
$$
D\,p_{\theta'} = e^{-K(\eta(\theta'))}\,f\,e^{\langle \eta(\theta'), T \rangle}
$$
이다. $D$가 $0$의 불편추정량이므로, $\eta$의 값 전체에 포함되는 공집합이 아닌 열린집합의 모든 점 $\eta'$에서 $\int_{\mathcal{X}} |f|\,e^{\langle \eta', T \rangle} < \infty$이고 $\int_{\mathcal{X}} f\,e^{\langle \eta', T \rangle} = 0$이다. 곧 [[exponential-integrals-determine-a-function|지수함수를 곱한 적분이 함수를 정한다]]의 (3)의 가정이 성립한다. 또 $|f\,a(T)|$는 $|D\,b(T)|\,p_\theta$에 $e^{K(\eta(\theta))}$을 곱한 것이므로 $\int_{\mathcal{X}} |f\,a(T)| < \infty$이다.

$S = \mathbb{R}^k$이면 그 (3)을 $\kappa = a$로 써서 $\int_{\mathcal{X}} f\,a(T) = 0$을 얻는다. $S \ne \mathbb{R}^k$이면 $F = \mathbb{R}^k - S$는 공집합이 아닌 닫힌집합이다. $\operatorname{dist}(t, F)$를 [[distance-to-a-set|점과 집합 사이의 거리]]라 하고, 자연수 $m$마다
$$
\begin{aligned}
&\psi_m(t) = \min\bigl(1, \\
&\quad \max(0,\ m\operatorname{dist}(t, F) - 1)\bigr)
\end{aligned}
$$
으로 두자. $\psi_m$은 $\mathbb{R}^k$에서 연속이고 $0 \le \psi_m \le 1$이다. $\kappa_m$을 $S$에서 $\psi_m a$, $F$에서 $0$인 함수라 하자. $t \in F$이면 $t$를 중심으로 하고 반지름이 $1/m$인 열린 공에서 $\operatorname{dist}(\cdot, F) < 1/m$이므로 $\kappa_m = 0$이다. 따라서 $\kappa_m$은 $\mathbb{R}^k$에서 연속이다. $|f\,\kappa_m(T)| \le |f\,a(T)|$이므로 (3)에 의해 모든 $m$에서 $\int_{\mathcal{X}} f\,\kappa_m(T) = 0$이다.

$K_0 \subseteq \mathcal{X}$가 공집합이 아닌 콤팩트 집합이면 $T(K_0)$은 $S$의 [[continuous-image-of-compact|콤팩트 부분집합]]이고, 연속함수 $\operatorname{dist}(\cdot, F)$는 $T(K_0)$에서 양수인 [[extreme-value-theorem-for-compact-spaces|최솟값]] $r$를 가진다. $mr \ge 2$이면 $K_0$의 모든 점에서 $\kappa_m(T) = a(T)$이다. 따라서 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (4)를 $g = |f\,a(T)|$로 쓰면 $\int_{\mathcal{X}} f\,a(T) = \lim_{m \to \infty} \int_{\mathcal{X}} f\,\kappa_m(T) = 0$이다.

두 경우 모두 $\mathbb{E}_\theta(D\,b(T)) = e^{-K(\eta(\theta))} \int_{\mathcal{X}} f\,a(T) = 0$이다.

(ii) $\theta$에서 $W$의 분산이 있다고 하고 $D = W - \delta(T)$로 두자. $D$는 $0$의 불편추정량이다. 자연수 $c$에 대하여 $\delta_c(t) = \max(-c, \min(\delta(t), c))$로 정한 $\delta_c$는 연속이고 $|\delta_c| \le c$이므로 $\mathbb{E}_\theta(|D\,\delta_c(T)|) < \infty$이다. (i)에 의해 $\mathbb{E}_\theta(W\,\delta_c(T)) = \mathbb{E}_\theta(\delta(T)\,\delta_c(T))$이다. 모든 $t$에서 $\delta(t)\,\delta_c(t) \ge \delta_c(t)^2$이므로 $e_c = \mathbb{E}_\theta(\delta_c(T)^2)$으로 두면 $0 \le e_c \le \mathbb{E}_\theta(W\,\delta_c(T))$이다. 코시–슈바르츠 부등식에 의해
$$
e_c^2 \le \mathbb{E}_\theta(W^2)\,e_c
$$
이고, 따라서 $e_c \le \mathbb{E}_\theta(W^2)$이다. $c$가 커지면 $\delta_c(T)^2\,p_\theta$는 각 점에서 커지며 $\delta(T)^2\,p_\theta$로 수렴하므로, 0 으로 줄어드는 함수열의 적분의 (3)의 (i)에 의해 $\mathbb{E}_\theta(\delta(T)^2) \le \mathbb{E}_\theta(W^2) < \infty$이다. 곧 $\delta(T)$의 분산이 있다.

이제 $D$와 $\delta(T)$의 분산이 있으므로 $D\,\delta(T)$의 기댓값이 있고, (i)을 $b = \delta$로 쓰면 $\mathbb{E}_\theta(D\,\delta(T)) = 0$이다. $W^2 = \delta(T)^2 + 2D\,\delta(T) + D^2$의 기댓값에서 $u(\theta)^2$을 빼면 (2)의 (ii)의 등식을 얻는다. 등호 조건은 (가)이고, 나머지는 (2)의 (iii)의 증명과 같다.

(iii) $D = \delta(T) - \delta'(T)$는 $0$의 불편추정량이다. $b(t) = \max(-1, \min(\delta(t) - \delta'(t), 1))$은 연속이고 $|b| \le 1$이므로 (i)에 의해 $\mathbb{E}_\theta(D\,b(T)) = 0$이다. $D\,b(T)$는 $0$ 이상이고, $0$인 것은 정확히 $D = 0$인 점에서이다. (3)의 증명에서처럼 $D\,b(T)\,p_\theta$가 $0$이 아닌 점 전체의 집합은 상자마다 영집합이므로 두 추정량은 $\theta$에서 거의 같다. $h$가 $x$에서 연속이면 $p_\theta$도 그렇고, $h(x) > 0$이면 $p_\theta(x) > 0$이므로 끝 문장은 정의 끝에 적은 것에서 나온다.
:::

## 예시와 반례

:::example[첫 번째 던지기에서 출발하기]
앞면 확률 $p \in (0, 1)$을 모르는 동전을 $n$번 던진 [[binomial-distribution|베르누이]] 표본에서 $W = x(1)$은 $p$의 불편추정량이지만 자료를 하나만 씁니다. 합 $T$는 완비 충분통계량입니다([[completeness-of-exponential-families|지수족의 완비성]]의 (3)). $T = t$일 때 합이 $t$인 $C(n, t)$개의 기록은 조건부 확률이 모두 같고, 그 가운데 $x(1) = 1$인 것은 $t \ge 1$일 때 $C(n - 1, t - 1)$개입니다. 그래서 $W$를 $T$로 고친 추정량은
$$
\delta(T) = \frac{C(n - 1, T - 1)}{C(n, T)} = \frac{T}{n}
$$
이고, $T = 0$일 때의 값도 $0 = T/n$입니다. 표본평균은 $p$의 최소분산 불편추정량입니다. $T/n$의 평균이 $p$라는 것을 이미 안다면 고치는 계산도 필요 없습니다.
:::

:::example[분산을 아는 정규표본]
$\sigma > 0$을 알고 $\mu \in \mathbb{R}$만 모르는 정규표본을 생각합시다. [[normal-distribution|정규분포]] $N(\mu, \sigma^2)$의 족은 자연통계량이 $x$이고 자연모수의 값 전체가 $\mathbb{R}$인 지수족이므로, 표본에서는 합 $T_n$이 자연통계량입니다. 표본평균 $T_n/n$은 $T_n$의 연속함수이고 분산이 $\sigma^2/n$입니다. (4)에 의해 $\mu$의 어떤 불편추정량도 어느 $\mu$에서도 분산이 $\sigma^2/n$보다 작을 수 없습니다. $T_n$의 밀도도, $T_n$이 충분하다는 것도 확인하지 않았습니다. $n = 1$이어도 됩니다.
:::

:::counterexample[완비이지만 충분하지 않은 통계량]
베르누이 표본에서 $n = 2$이고 $T = x(1)$이라 합시다. $T$는 베르누이 분포를 따르므로 완비이고, $T$ 자신은 $p$의 불편추정량입니다. $T$의 함수인 불편추정량은 이것뿐이지만 분산은 $p(1 - p)$이고, 표본평균의 분산 $p(1 - p)/2$보다 큽니다. 완비이기만 해서는 $T$로 고칠 수가 없습니다. 자료의 절반을 버린 통계량이기 때문입니다.
:::

:::counterexample[최소분산 불편추정량이 없는 모형]
$\mathcal{X} = \Theta = \mathbb{Z}$이고 $p_\theta$가 $\{\theta, \theta + 1\}$ 위의 [[uniform-distribution|균등 분포]]라 합시다. 실수 $c$마다
$$
W_c(x) = x - \frac{1}{2} + c\,(-1)^x
$$
은 $\theta$의 불편추정량입니다. 이웃한 두 정수에서 $(-1)^x$의 부호가 반대이기 때문입니다. $c = 1/2$이면 짝수인 $\theta$에서 $W_c$의 두 값이 모두 $\theta$이므로 분산이 $0$이고, $c = -1/2$이면 홀수인 $\theta$에서 그렇습니다. 최소분산 불편추정량 $W_0$이 있다면 모든 $\theta$에서 분산이 $0$이고, 따라서 모든 $\theta$에서 $W_0(\theta) = W_0(\theta + 1) = \theta$입니다. $\theta = 0$에서 $W_0(1) = 0$이고 $\theta = 1$에서 $W_0(1) = 1$이므로 모순입니다. 모수마다 가장 좋은 추정량이 달라서 하나로 모두를 이길 수 없습니다.
:::

## 확인 질문

:::check[불편추정량이 하나라도 있으면 최소분산 불편추정량이 있나요?]
아닙니다. 위의 정수 모형에는 불편추정량이 무한히 많지만 최소분산 불편추정량이 없습니다. 완비 충분통계량이 있는 이산형 모형에서는, 불편추정량이 있으면 그것을 고친 $\delta(T)$가 후보입니다. 이때도 모든 $\theta$에서 $\delta(T)$의 분산이 있어야 최소분산 불편추정량이라 부릅니다.
:::

:::check[(3)이 있는데 왜 (4)를 따로 증명했나요?]
(3)은 단면 조건을 만족하는 $W$하고만 견줍니다. 그래서 (3)만으로는 $\delta(T)$가 최소분산 불편추정량이라고 말할 수 없습니다. 정의는 모든 불편추정량과 견주라고 하기 때문입니다. (4)는 지수족이라는 가정을 더하고 $\delta$를 연속함수로 제한하는 대신 $W$에 아무 조건도 두지 않습니다.
:::
