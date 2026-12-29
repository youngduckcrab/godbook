---
title: 라오–블랙웰 정리
title_en: Rao–Blackwell Theorem
aliases: [라오-블랙웰 정리, 라오–블랙웰, Rao-Blackwell theorem, Rao–Blackwellization]
kind: theorem
field: statistics
msc: ["62B05", "62F10"]
level: undergrad
summary: 추정량을 충분통계량의 값이 주어졌을 때의 조건부 기댓값으로 바꾸면 모수를 쓰지 않는 새 추정량이 되고, 기댓값은 그대로이며 평균제곱오차는 커지지 않는다. 줄어드는 양이 두 추정량의 차의 제곱의 기댓값임을 증명하고 등호가 성립하는 경우를 정한다. 보충 좌표가 있는 연속형에서도 같은 결론을 증명한다.
requires: [statistical-model, estimator-bias-and-mean-squared-error, sufficient-statistic, sufficiency-with-densities, conditional-expectation, expectation, variance, linearity-of-expectation, cauchy-schwarz-inequality-for-expectations, absolutely-summable-function, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, decreasing-limits-of-integrals, density-of-a-statistic, expectation-with-respect-to-a-density, binomial-coefficient]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "9.2절, Theorem 9.8 과 그 증명 (p.71), Remark 9.9 (p.72); 9.4.1절 (p.73)"
    checked: original
    note: "Theorem 9.8 은 불편추정량을 충분통계량이 주어졌을 때의 조건부 기댓값으로 바꾸면 추정량이 되고, 불편이며, 분산이 커지지 않는다고 적는다. (1)–(3)이 이것이다. 출처의 증명은 전기댓값과 전분산 공식을 쓰고, 이 항목은 줄어드는 양을 차의 제곱의 기댓값으로 적고 코시–슈바르츠 부등식을 쓴다. 9.4.1절은 베르누이 표본의 첫 관측에서 시작해 표본평균을 얻는다. 예시 '첫 관측에서 표본평균으로'와 같은 대상이다. 출처의 증명의 (1)은 충분하지 않은 T 로 조건을 걸면 θ 에 따르는, 쓸 수 없는 추정량이 나온다고 적으며, 반례 '충분하지 않은 통계량으로 고치기'와 같은 내용이다. Remark 9.9(p.72)는 (4)의 (ii)와 첫 확인 질문에 해당한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "4강 4절 Sufficiency and admissibility, 4.2절, Theorem 3 과 그 뒤의 번호 붙은 세 언급 (p.6)"
    checked: original
    note: "Theorem 3 은 볼록 손실에 대한 라오–블랙웰 정리이고, 뒤의 세 언급은 차례로 충분하다는 가정이 새 함수가 추정량이 되게 한다는 것, 손실이 'strictly convex' 이면 두 추정량이 확률 1 로 같을 때만 등호가 성립한다는 것, 불편추정량의 분산에 관한 꼴이다. 이 항목은 제곱 손실만 다루고, 둘째 언급은 (3)의 등호 조건과 같은 종류이다. 반례 '충분하지 않은 통계량으로 고치기'가 첫째 언급의 내용을 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 통계량, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이다. 추정량, 추정할 양 $u$, 불편추정량, 평균제곱오차 $\operatorname{MSE}_\theta$는 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. $\Theta_t$, 이산형의 충분통계량과 공통 조건부 확률 $q_T(x \mid t)$는 [[sufficient-statistic|충분통계량]]의 것이고, 조건부 기댓값 $\mathbb{E}_\theta(W \mid T = t)$는 [[conditional-expectation|조건부 기댓값]]의 것이다. 이산형에서 분산이 있다는 것은 [[variance|분산]]의 것이다.

**충분통계량으로 고친 추정량.** (1)–(4)에서 $(p_\theta)$는 이산형 통계모형이고 $T : \mathcal{X} \to S$는 충분통계량이며, $W : \mathcal{X} \to \mathbb{R}$는 모든 $\theta \in \Theta$에서 $\mathbb{E}_\theta(|W|) < \infty$인 추정량이다. $t \in S$에서
$$
\delta(t) = \sum_{x \in \mathcal{X}} W(x)\,q_T(x \mid t)
$$
로 둔다. 충분통계량의 (3)의 (ii)에 의해 $\Theta_t \ne \emptyset$이면 이 합은 [[absolutely-summable-function|절대합가능한 함수의 합]]이다. $\Theta_t = \emptyset$이면 $q_T(x \mid t) = 0$이므로 $\delta(t) = 0$이다. $x$에서의 값이 $\delta(T(x))$인 통계량을 $\delta(T)$로 쓴다.

다음이 성립한다.

1. (모수가 없는 함수) 모든 $t \in S$와 모든 $\theta \in \Theta_t$에서 $\delta(t) = \mathbb{E}_\theta(W \mid T = t)$이다. $\delta$는 $\theta$와 상관없는 함수 하나이고, 따라서 $\delta(T)$는 추정량이다.
2. (기댓값은 그대로) 모든 $\theta \in \Theta$에서 $\delta(T)$의 기댓값이 있고 $\mathbb{E}_\theta(\delta(T)) = \mathbb{E}_\theta(W)$이다. 특히 $W$가 $u$의 불편추정량이면 $\delta(T)$도 그렇다.
3. (분산은 커지지 않는다) $\theta \in \Theta$에서 $W$의 분산이 있으면 $\delta(T)$와 $W - \delta(T)$의 분산도 있고
   $$
   \begin{aligned}
   &\operatorname{Var}_\theta(W) \\
   &\quad = \operatorname{Var}_\theta(\delta(T)) \\
   &\qquad + \mathbb{E}_\theta\bigl((W - \delta(T))^2\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Var}_\theta(\delta(T)) \le \operatorname{Var}_\theta(W)$이고, 등호가 성립하는 것은 정확히 $P_\theta(W = \delta(T)) = 1$일 때이다.
4. (직교와 평균제곱오차) $\theta \in \Theta$에서 $W$의 분산이 있다고 하자.
   - (i) $f : S \to \mathbb{R}$이고 $\mathbb{E}_\theta(f(T)^2) < \infty$이면 $Wf(T)$와 $\delta(T)f(T)$의 기댓값이 있고 $\mathbb{E}_\theta(Wf(T)) = \mathbb{E}_\theta(\delta(T)f(T))$이다.
   - (ii) 추정할 양 $u$가 무엇이든
     $$
     \begin{aligned}
     &\operatorname{MSE}_\theta(W) \\
     &\quad = \operatorname{MSE}_\theta(\delta(T)) \\
     &\qquad + \mathbb{E}_\theta\bigl((W - \delta(T))^2\bigr)
     \end{aligned}
     $$
     이다. 따라서 $\operatorname{MSE}_\theta(\delta(T)) \le \operatorname{MSE}_\theta(W)$이다.

(5)에서는 $(p_\theta)$가 연속형이고 $V_1$, $V_2$, $T : \mathcal{X} \to V_1$, 보충 좌표 $Y$, $G$, 공통 조건부 밀도 $\kappa$는 [[sufficiency-with-densities|연속형의 충분통계량]]의 것이다. $W : \mathcal{X} \to \mathbb{R}$는 추정량이고(따라서 [[integral-on-an-open-set|상자마다 적분가능]]하다) 모든 $\theta$에서 $\mathbb{E}_\theta(|W|) < \infty$이며, $z$에서의 값이 $W(G^{-1}(z))\,\kappa(z)$인 함수가 $V_1 \frown V_2$에서 [[iterated-integrals-on-open-sets|단면 조건]]을 만족한다고 하자. $W$가 유계인 연속함수이면 단면 조건은 저절로 성립한다.

5. (연속형) $t \in V_1$에서
   $$
   \begin{aligned}
   \delta(t) = \int_{V_2} &W(G^{-1}(t \frown y)) \\
   &\cdot \kappa(t \frown y)\,dy
   \end{aligned}
   $$
   로 둔다.
   - (i) $\delta$는 $V_1$에서, $\delta(T)$는 $\mathcal{X}$에서 상자마다 적분가능하고, 모든 $\theta$에서 $\delta(T)$의 기댓값이 있으며 $\mathbb{E}_\theta(\delta(T)) = \mathbb{E}_\theta(W)$이다.
   - (ii) $\theta$에서 $W$의 분산이 있으면 $\delta(T)$의 분산도 있고 (3)과 (4)의 (ii)의 두 등식이 성립한다. $\operatorname{Var}_\theta(\delta(T)) = \operatorname{Var}_\theta(W)$인 것은 정확히 $\{x \in \mathcal{X} : (W(x) - \delta(T(x)))\,p_\theta(x) \ne 0\}$이 $\mathcal{X}$의 [[decreasing-limits-of-integrals|상자마다 영집합]]일 때이다.
   - (iii) $Y'$도 $T$의 보충 좌표이고 $\kappa'$이 연속형의 충분통계량의 (4)에서 $\kappa$로부터 정한 $(T, Y')$의 공통 조건부 밀도이면, $Y'$과 $\kappa'$으로도 단면 조건이 성립하고 같은 $\delta$를 얻는다.
:::

:::english
Statistical models, discrete type, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, statistics, $P_\theta$, $\mathbb{E}_\theta$ and $\operatorname{Var}_\theta$ are those of the entry on statistical models. Estimators, the quantity $u$ to be estimated, unbiased estimators and the mean squared error $\operatorname{MSE}_\theta$ are those of the entry on bias and mean squared error. $\Theta_t$, sufficient statistics for discrete type and the common conditional probability $q_T(x \mid t)$ are those of the entry on sufficient statistics, and the conditional expectation $\mathbb{E}_\theta(W \mid T = t)$ is that of the entry on conditional expectation. Having a variance for discrete type is meant as in the entry on variance.

**The estimator improved by a sufficient statistic.** In (1)–(4), $(p_\theta)$ is a statistical model of discrete type, $T : \mathcal{X} \to S$ is a sufficient statistic, and $W : \mathcal{X} \to \mathbb{R}$ is an estimator with $\mathbb{E}_\theta(|W|) < \infty$ for every $\theta \in \Theta$. For $t \in S$ put
$$
\delta(t) = \sum_{x \in \mathcal{X}} W(x)\,q_T(x \mid t).
$$
By (3)(ii) of the entry on sufficient statistics, this is the sum of an absolutely summable function if $\Theta_t \ne \emptyset$. If $\Theta_t = \emptyset$, then $q_T(x \mid t) = 0$ and so $\delta(t) = 0$. We write $\delta(T)$ for the statistic whose value at $x$ is $\delta(T(x))$.

The following hold.

1. (A function without the parameter) For every $t \in S$ and every $\theta \in \Theta_t$, $\delta(t) = \mathbb{E}_\theta(W \mid T = t)$. Here $\delta$ is one function independent of $\theta$, and therefore $\delta(T)$ is an estimator.
2. (The expectation is unchanged) For every $\theta \in \Theta$, $\delta(T)$ has an expectation and $\mathbb{E}_\theta(\delta(T)) = \mathbb{E}_\theta(W)$. In particular, if $W$ is an unbiased estimator of $u$, so is $\delta(T)$.
3. (The variance does not grow) If $W$ has a variance at $\theta \in \Theta$, then so do $\delta(T)$ and $W - \delta(T)$, and
   $$
   \begin{aligned}
   &\operatorname{Var}_\theta(W) \\
   &\quad = \operatorname{Var}_\theta(\delta(T)) \\
   &\qquad + \mathbb{E}_\theta\bigl((W - \delta(T))^2\bigr).
   \end{aligned}
   $$
   Hence $\operatorname{Var}_\theta(\delta(T)) \le \operatorname{Var}_\theta(W)$, with equality exactly when $P_\theta(W = \delta(T)) = 1$.
4. (Orthogonality and mean squared error) Let $W$ have a variance at $\theta \in \Theta$.
   - (i) If $f : S \to \mathbb{R}$ and $\mathbb{E}_\theta(f(T)^2) < \infty$, then $Wf(T)$ and $\delta(T)f(T)$ have expectations and $\mathbb{E}_\theta(Wf(T)) = \mathbb{E}_\theta(\delta(T)f(T))$.
   - (ii) Whatever the quantity $u$ to be estimated is,
     $$
     \begin{aligned}
     &\operatorname{MSE}_\theta(W) \\
     &\quad = \operatorname{MSE}_\theta(\delta(T)) \\
     &\qquad + \mathbb{E}_\theta\bigl((W - \delta(T))^2\bigr).
     \end{aligned}
     $$
     Hence $\operatorname{MSE}_\theta(\delta(T)) \le \operatorname{MSE}_\theta(W)$.

In (5), $(p_\theta)$ is of continuous type, and $V_1$, $V_2$, $T : \mathcal{X} \to V_1$, the complementary coordinates $Y$, $G$ and the common conditional density $\kappa$ are those of the entry on sufficiency with densities. Let $W : \mathcal{X} \to \mathbb{R}$ be an estimator (hence integrable on every box) with $\mathbb{E}_\theta(|W|) < \infty$ for every $\theta$, and suppose that the function whose value at $z$ is $W(G^{-1}(z))\,\kappa(z)$ satisfies the section condition on $V_1 \frown V_2$. If $W$ is a bounded continuous function, the section condition holds automatically.

5. (Continuous type) For $t \in V_1$ put
   $$
   \begin{aligned}
   \delta(t) = \int_{V_2} &W(G^{-1}(t \frown y)) \\
   &\cdot \kappa(t \frown y)\,dy.
   \end{aligned}
   $$
   - (i) $\delta$ is integrable on every box in $V_1$ and $\delta(T)$ is integrable on every box in $\mathcal{X}$; for every $\theta$, $\delta(T)$ has an expectation and $\mathbb{E}_\theta(\delta(T)) = \mathbb{E}_\theta(W)$.
   - (ii) If $W$ has a variance at $\theta$, so does $\delta(T)$, and the two equations of (3) and (4)(ii) hold. We have $\operatorname{Var}_\theta(\delta(T)) = \operatorname{Var}_\theta(W)$ exactly when $\{x \in \mathcal{X} : (W(x) - \delta(T(x)))\,p_\theta(x) \ne 0\}$ is a null set on every box in $\mathcal{X}$.
   - (iii) If $Y'$ is also complementary coordinates for $T$ and $\kappa'$ is the common conditional density of $(T, Y')$ obtained from $\kappa$ in (4) of the entry on sufficiency with densities, then the section condition also holds with $Y'$ and $\kappa'$, and they give the same $\delta$.
:::

## 직관

시험 답안 묶음을 여러 사람이 채점했는데 점수가 채점한 사람에 따라 조금씩 다르다고 합시다. 같은 답안에 매긴 점수들을 평균해 그 답안의 점수로 삼으면, 채점한 사람 때문에 생긴 흔들림이 사라집니다. 답안이 같다는 것이 $T$의 값이 같다는 것이고, 채점한 사람마다의 차이가 $T$를 알고 난 뒤에 남는 우연입니다. $\delta(T)$는 $T$의 값이 같은 표본들 위에서 $W$를 평균한 값입니다.

평균하면 전체의 평균은 바뀌지 않습니다. 이것이 (2)입니다. 흩어짐은 두 부분으로 갈라집니다. 하나는 답안 사이의 차이이고, 다른 하나는 같은 답안 안에서의 차이입니다. $\delta(T)$에는 앞의 것만 남고, (3)의 둘째 항이 없앤 부분입니다.

여기까지는 $T$가 충분하지 않아도 맞는 말입니다. 충분하다는 가정이 필요한 곳은 (1)입니다. $T$의 값이 같은 표본들 위에서 평균하려면 조건부 확률을 알아야 하는데, 그것이 $\theta$에 따라 다르면 $\theta$를 모르는 사람은 평균을 셈할 수 없습니다. 충분통계량이면 조건부 확률이 하나로 정해지고 $\delta$를 자료만으로 셈할 수 있습니다.

실제로 쓰는 순서는 이렇습니다. 불편추정량을 아무것이나 하나 찾습니다. 관측 하나만 쓰는 엉성한 것이어도 됩니다. 그것을 충분통계량으로 고치면 불편성은 그대로이고 분산은 커지지 않습니다.

## 증명

:::idea
이산형에서는 전기댓값 공식이 두 가지 일을 합니다. $\{T = t\}$ 위에서 $\delta(T)$와 $f(T)$는 상수이므로, $Wf(T)$와 $\delta(T)f(T)$는 조각마다 조건부 기댓값이 같고 따라서 기댓값이 같습니다. 이것이 직교이고, $f = \delta$로 두면 분산이 갈라집니다. 연속형에서는 조각의 자리에 $t$를 고정한 단면이 들어갑니다.
:::

:::hint[힌트 1]
$\{T = t\}$ 위에서 $\delta(T)$의 값은 무엇인가요? $W$와 $\delta(T)$의 $T = t$에서의 조건부 기댓값을 견주어 보세요.
:::

:::hint[힌트 2]
$\mathbb{E}_\theta(W\delta(T)) = \mathbb{E}_\theta(\delta(T)^2)$이면 $\mathbb{E}_\theta((W - \delta(T))^2)$은 어떻게 되나요?
:::

:::hint[힌트 3]
연속형에서는 $\mathbb{E}_\theta(\delta(T)^2) < \infty$부터 보여야 합니다. $\delta$를 콤팩트 집합 밖에서 $0$으로 바꾼 함수 $f$로 $\mathbb{E}_\theta(Wf(T))$를 셈하고 코시–슈바르츠 부등식을 써 보세요.
:::

:::proof
**1의 증명.** [[sufficient-statistic|충분통계량]]의 (3)의 (ii)이다. $q_T$의 정의에 $\theta$를 고르는 일이 없으므로 $\delta$는 $\theta$와 상관없이 정해진 함수이다.

**2의 증명.** $\theta$를 잡고, $t \in S$마다 $F_t = \{T = t\}$로 둔다. $P_\theta(F_t) > 0$이면 (1)에 의해
$$
\begin{aligned}
|\delta(t)| &= |\mathbb{E}_\theta(W \mid F_t)| \\
&\le \mathbb{E}_\theta(|W| \mid F_t)
\end{aligned}
$$
이다([[linearity-of-expectation|기댓값의 선형성]]의 (3)의 (iv)를 조건부 확률공간에 쓴다). $F_t$ 위에서 $\delta(T)$는 상수 $\delta(t)$이므로 [[conditional-expectation|조건부 기댓값]]의 (1)의 (iii)과 (3)에 의해 $\mathbb{E}_\theta(|\delta(T)| \mid F_t) = |\delta(t)|$이다. 조건부 기댓값의 (4)의 (i)을 $|\delta(T)|$와 $|W|$에 쓰고 항마다 견주면 $\mathbb{E}_\theta(|\delta(T)|) \le \mathbb{E}_\theta(|W|) < \infty$이다. 이제 같은 (4)의 (i)을 $\delta(T)$와 $W$에 쓰면, $P_\theta(F_t) > 0$인 $t$에서 두 항은 모두 $P_\theta(F_t)\,\delta(t)$이고 $P_\theta(F_t) = 0$인 $t$에서는 모두 $0$이므로 두 기댓값은 같다.

**4의 증명.** (i): 먼저 $\mathbb{E}_\theta(\delta(T)^2) \le \mathbb{E}_\theta(W^2)$을 보인다. $P_\theta(F_t) > 0$이면 조건부 기댓값의 (1)의 (ii)에 의해 $\mathbb{E}_\theta(W^2 \mid F_t) < \infty$이고, [[variance|분산]]의 (2)를 조건부 확률공간에 쓰면
$$
\delta(t)^2 = \mathbb{E}_\theta(W \mid F_t)^2 \le \mathbb{E}_\theta(W^2 \mid F_t)
$$
이다. (2)의 증명에서와 같이 조건부 기댓값의 (4)의 (i)을 $\delta(T)^2$과 $W^2$에 쓰고 항마다 견준다.

[[cauchy-schwarz-inequality-for-expectations|기댓값의 코시–슈바르츠 부등식]]의 (1)에 의해 $Wf(T)$와 $\delta(T)f(T)$의 기댓값이 있다. $P_\theta(F_t) > 0$이면 $F_t$ 위에서 $f(T)$는 상수 $f(t)$이므로, 조건부 기댓값의 (1)의 (iii)과 (3)에 의해 $F_t$가 주어졌을 때 두 함수의 조건부 기댓값은 모두 $f(t)\,\delta(t)$이다. 조건부 기댓값의 (4)의 (i)에 의해 두 기댓값은 같다.

(ii): $a = u(\theta)$로 두고 $f(t) = \delta(t) - a$라 하면 $\mathbb{E}_\theta(f(T)^2) < \infty$이다. $D = W - \delta(T)$라 하면 $D$의 분산이 있고, (i)에 의해 $\mathbb{E}_\theta(Df(T)) = 0$이다. 점마다 $W - a = D + f(T)$이므로
$$
\begin{aligned}
&\mathbb{E}_\theta\bigl((W - a)^2\bigr) \\
&\quad = \mathbb{E}_\theta(D^2) + 2\,\mathbb{E}_\theta(Df(T)) \\
&\qquad + \mathbb{E}_\theta(f(T)^2) \\
&\quad = \mathbb{E}_\theta(D^2) + \mathbb{E}_\theta\bigl((\delta(T) - a)^2\bigr)
\end{aligned}
$$
이다. $\mathbb{E}_\theta(D^2) \ge 0$이므로 부등식도 얻는다.

**3의 증명.** $a = \mathbb{E}_\theta(W)$로 두면 (2)에 의해 $a = \mathbb{E}_\theta(\delta(T))$이다. (4)의 (ii)의 증명의 등식은 모든 실수 $a$에서 성립하고, 이 $a$에서 분산의 등식이 된다. 등호가 성립하는 것은 정확히 $\mathbb{E}_\theta(D^2) = 0$일 때이고, [[expectation|기댓값]]의 (1)의 (ii)와 (5)에 의해 $P_\theta(W = \delta(T)) = 1$일 때이다.

**5의 증명.** "열린 적분", "반복", "바꾸기", "통계량", "밀도의 기댓값"은 차례로 [[integral-on-an-open-set]], [[iterated-integrals-on-open-sets]], [[change-of-variables-on-open-sets]], [[density-of-a-statistic]], [[expectation-with-respect-to-a-density]]을 가리킨다. $V = V_1 \frown V_2$, $w(z) = W(G^{-1}(z))\,\kappa(z)$로 쓰고, $t \frown y$를 $t$로 보내는 사상을 $\pi$로 쓴다. $\theta$를 잡고 $q_\theta$를 연속형의 충분통계량의 정의의 밀도라 하자. $(q_\theta \circ \pi)\,\kappa$는 $G$의 밀도이고 $q_\theta$는 $T$의 밀도이다.

단면 조건에 관한 말부터 보인다. $W$가 연속이고 $|W| \le L$이면, $W \circ G^{-1}$과 그 단면은 연속이므로 $w$와 그 단면은 상자마다 적분가능하고 $|w| \le L\kappa$이다. $\int_{V_2} \kappa_t = 1$이므로 $\kappa$는 단면 조건을 만족하고, 반복 (2)의 (iii)에 의해 $w$도 그렇다.

(∗) $f : V_1 \to \mathbb{R}$가 상자마다 적분가능하고 $\mathbb{E}_\theta(|Wf(T)|) < \infty$이면 $f\delta q_\theta$는 $V_1$에서 절대적분가능하고
$$
\mathbb{E}_\theta(Wf(T)) = \int_{V_1} f\,\delta\,q_\theta
$$
이다. 이것을 보이자. 반복 (2)의 (i)에 의해 $\delta$는 상자마다 적분가능하다. $W \circ G^{-1}$은 바꾸기 (1)에 의해, $f \circ \pi$는 반복 (4)에 의해 $V$에서 상자마다 적분가능하고, $f \circ \pi \circ G = f(T)$도 바꾸기 (1)에 의해 $\mathcal{X}$에서 그렇다. 통계량 (1)의 (iii)을 $G$와 $h = (W \circ G^{-1})(f \circ \pi)$에 쓰면
$$
\begin{aligned}
&\mathbb{E}_\theta(Wf(T)) \\
&\quad = \int_V \bigl((fq_\theta) \circ \pi\bigr)\,w
\end{aligned}
$$
이고 오른쪽의 피적분함수는 절대적분가능하다. 그 $t$에서의 단면은 $f(t)q_\theta(t)\,w_t$이고, 절댓값의 적분은 $|f(t)|q_\theta(t)\int_{V_2} |w_t|$이며 이것은 상자마다 적분가능한 함수의 곱이다. 따라서 피적분함수는 단면 조건을 만족하고, 반복 (2)의 (ii)에 의해 오른쪽은 $\int_{V_1} f q_\theta \delta$이며 $f q_\theta \delta$는 절대적분가능하다.

(i): $\delta(T) = \delta \circ \pi \circ G$는 위의 $f(T)$와 같은 까닭으로 상자마다 적분가능하다. $f = 1$로 (∗)을 쓰면 $\delta q_\theta$는 절대적분가능하고 $\int_{V_1} \delta q_\theta = \mathbb{E}_\theta(W)$이다. 통계량 (2)의 (ii)에 의해 $\delta(T)$의 기댓값이 있고 그 값은 $\int_{V_1} \delta q_\theta$이다.

(ii): $\theta$에서 $W$의 분산이 있다고 하자. 자연수 $m$에서 $K = E_m(V_1)$을 $V_1$의 정해진 소진열의 항이라 하고 $f = \chi_K\delta$로 둔다. $\delta$는 콤팩트 집합 $K$에서 유계이므로(열린 적분 (2)의 (i)) $f$는 유계이고 상자마다 적분가능하며, $\mathbb{E}_\theta(|Wf(T)|) < \infty$이다. $A_m = \int_K \delta^2 q_\theta$라 하면 (∗)과 통계량 (2)의 (ii)에 의해 $A_m = \mathbb{E}_\theta(Wf(T)) = \mathbb{E}_\theta(f(T)^2)$이고, 밀도의 기댓값 (7)의 (i)에 의해
$$
\begin{aligned}
A_m^2 &\le \mathbb{E}_\theta(W^2)\,\mathbb{E}_\theta(f(T)^2) \\
&= \mathbb{E}_\theta(W^2)\,A_m
\end{aligned}
$$
이다. $A_m$은 $0$ 이상인 실수이므로 $A_m \le \mathbb{E}_\theta(W^2)$이다. 열린 적분 (3)의 (i)에 의해 $\int_{V_1} \delta^2 q_\theta \le \mathbb{E}_\theta(W^2) < \infty$이고, 통계량 (2)의 (ii)에 의해 왼쪽은 $\mathbb{E}_\theta(\delta(T)^2)$이다. 곧 $\delta(T)$의 분산이 있다.

밀도의 기댓값 (5)의 (i)에 의해 $W\delta(T)$의 기댓값이 있으므로 (∗)을 $f = \delta$에 쓸 수 있고, $\mathbb{E}_\theta(W\delta(T)) = \int_{V_1} \delta^2 q_\theta = \mathbb{E}_\theta(\delta(T)^2)$이다. (i)과 함께, 모든 실수 $a$에서 $D = W - \delta(T)$에 대하여 $\mathbb{E}_\theta(D(\delta(T) - a)) = 0$이다. (4)의 (ii)의 증명의 계산이 그대로 두 등식을 준다. 등호가 성립하는 것은 정확히 $\mathbb{E}_\theta(D^2) = 0$일 때이고, 밀도의 기댓값 (4)가 결론이다.

(iii): $G'$과 $\Phi = G \circ (G')^{-1}$을 연속형의 충분통계량의 (4)의 것이라 하고, 그 증명의 $\varphi_t$를 쓰면 $\Phi(t \frown s) = t \frown \varphi_t(s)$이다. $(G')^{-1} = G^{-1} \circ \Phi$이므로
$$
\begin{aligned}
&W((G')^{-1}(t \frown s))\,\kappa'(t \frown s) \\
&\quad = w(\Phi(t \frown s))\,|\det [D\Phi(t \frown s)]|
\end{aligned}
$$
이고, 오른쪽의 행렬식은 $\det [D\varphi_t(s)]$이다. 바꾸기 (1)에 의해 이 함수는 상자마다 적분가능하고, $t$마다 바꾸기 (3)을 $\varphi_t$에 쓰면 단면은 절대적분가능하며 그 적분은 $\int_{V_2} w_t = \delta(t)$, 절댓값의 적분은 $\int_{V_2} |w_t|$이다. 뒤의 것은 $t$의 함수로서 상자마다 적분가능하므로 단면 조건이 성립하고 같은 $\delta$를 얻는다.
:::

## 예시와 반례

:::example[첫 관측에서 표본평균으로]
성공 확률이 $\theta \in \Theta = (0, 1)$인 베르누이 분포의 크기 $n$인 표본에서 $W = X_1$은 $\theta$의 불편추정량이고 분산은 $\theta(1 - \theta)$입니다. 관측 하나만 쓰는 엉성한 추정량입니다. 성공 횟수 $k(x) = x(1) + \cdots + x(n)$은 충분통계량이고, $k(x) = t$인 $x$의 공통 조건부 확률은 모두 $1/C(n, t)$입니다([[sufficient-statistic|충분통계량]]의 (6)).

$t \ge 1$일 때 $k(x) = t$이고 $x(1) = 1$인 $x$는 나머지 $n - 1$자리에서 성공할 $t - 1$자리를 고른 것이므로 $C(n - 1, t - 1)$개입니다. [[binomial-coefficient|이항계수]]의 (4)에 의해 $t\,C(n, t) = n\,C(n - 1, t - 1)$이므로
$$
\delta(t) = \frac{C(n - 1, t - 1)}{C(n, t)} = \frac{t}{n}
$$
이고, $t = 0$에서도 $\delta(0) = 0$입니다. $\delta(k)$는 표본평균이고 분산은 $\theta(1 - \theta)/n$입니다. 분산이 $n$분의 $1$로 줄었습니다.
:::

:::example[이미 충분통계량의 함수인 추정량]
$W = f(T)$이고 모든 $\theta$에서 기댓값이 있으면, $P_\theta(T = t) > 0$인 $t$에서 $\delta(t) = f(t)$입니다. $\{T = t\}$ 위에서 $W$가 상수이기 때문입니다. 따라서 $P_\theta(W = \delta(T)) = 1$이고 (3)의 등호가 성립합니다. 고친 추정량을 같은 $T$로 다시 고쳐도 확률 $1$로 달라지지 않습니다.
:::

:::counterexample[충분하지 않은 통계량으로 고치기]
위의 모형에서 $n = 2$라 하고, 충분하지 않은 통계량 $T = X_2$로 $W = X_1$을 고쳐 봅시다. $X_1$과 $X_2$가 독립이므로 $\mathbb{E}_\theta(X_1 \mid X_2 = t) = \theta$입니다. 분산은 $0$으로 줄었지만, 얻은 것은 모르는 수 $\theta$ 자신입니다. 자료만으로 셈할 수 있는 함수가 아니므로 추정량이 아닙니다. (1)에서 충분하다는 가정이 하는 일이 이것을 막는 것입니다.
:::

:::counterexample[고친 추정량이 가장 좋다는 보장은 없다]
충분통계량으로 $x$ 자신을 쓰면 $\delta(T)$는 확률 $1$로 $W$와 같아서 나아지는 것이 없습니다. 정리는 분산이 커지지 않는다고만 말합니다. 얼마나 나아지는지는 충분통계량이 자료를 얼마나 줄였는지에 달려 있습니다. 위의 첫 예에서 $n = 2$일 때 $x$ 자신으로 고치면 분산은 $\theta(1 - \theta)$ 그대로이고, $k$로 고치면 그 절반입니다.
:::

## 확인 질문

:::check[편향이 있는 추정량에도 쓸 수 있나요?]
그렇습니다. (4)의 (ii)는 $W$가 불편추정량이라고 가정하지 않습니다. 편향은 (2)에 의해 그대로이고, 평균제곱오차는 커지지 않습니다.
:::

:::check[모든 θ 에서 P_θ(T = t) = 0 인 t 에서 δ(t) 를 다른 값으로 정하면 결론이 바뀌나요?]
바뀌지 않습니다. 그런 $t$ 전체를 어떻게 바꾸어도 기댓값과 분산에 쓰이는 값은 확률이 $0$이 아닌 점의 값뿐이기 때문입니다. $0$으로 정한 것은 $\delta$를 하나의 식으로 적기 위해서입니다.
:::

:::check[(3)에서 W 의 분산이 없는 θ 는 어떻게 되나요?]
(2)까지는 그대로입니다. 분산이 없는 $\theta$에서는 $\operatorname{MSE}_\theta(W) = \infty$이므로 $\operatorname{MSE}_\theta(\delta(T)) \le \operatorname{MSE}_\theta(W)$는 그때에도 맞습니다. 등식으로 줄어드는 양을 말할 수 없을 뿐입니다.
:::
