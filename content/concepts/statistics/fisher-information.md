---
title: 점수와 피셔 정보량
title_en: The Score and Fisher Information
aliases: [점수함수, 점수, 피셔 정보, 피셔 정보량, 정칙 통계모형, 합 안에서 미분하기, score function, Fisher information, regular statistical model, differentiation under the integral sign]
kind: definition
field: statistics
msc: ["62F10", "62B10"]
level: undergrad
summary: 모수가 실수의 열린구간을 움직이는 통계모형에서 확률을 모수로 미분한 것을 확률로 나눈 함수를 점수라 하고, 점수의 제곱의 기댓값을 피셔 정보량이라 한다. 점수의 평균이 0 이라는 가정을 분명히 적고, 모수에 관한 미분과 합이나 적분의 순서를 바꾸어도 되는 충분조건을 증명한다. 표본의 정보량이 관측의 수에 비례하는 것과 모수를 바꿀 때의 식을 보이고, 이항분포, 포아송분포, 정규분포, 지수분포의 정보량을 셈한다.
requires: [statistical-model, estimator-bias-and-mean-squared-error, interval, derivative, derivative-rules, derivative-of-power, chain-rule, mean-value-theorem, interior-extremum, differentiable-implies-continuous, continuous-function, natural-logarithm, exponential-function, finite-product-of-reals, sum-of-nonnegative-terms-over-a-set, integral-on-an-open-set, probability-density-on-an-open-set, expectation-with-respect-to-a-density, independence-and-samples-with-densities, metric-space-examples, max-metric-and-product-topology, product-of-compact-spaces, continuous-on-compact-is-uniformly-continuous, expectation, variance, binomial-distribution, poisson-distribution, expectations-of-standard-distributions, variances-of-standard-distributions, normal-distribution, gamma-and-beta-densities, integral-of-inverse-powers-of-one-plus-square, wallis-integrals]
sources:
  - ref: guney-theory-of-statistics
    loc: "8.1절 Definitions, Definition 8.1–8.3 (p.63); 8.2절 Main Theorems and Proofs, Lemma 8.6 (p.64), Proposition 8.9 (p.65); 8.3절, Example 8.11, 8.12 (p.65), Example 8.14–8.16 (p.66); 8.5절, Remark 8.18 (p.68)"
    checked: original
    note: "Definition 8.1 은 모수 집합을 열린구간으로 두고 네 가지 정칙 조건 (R1)–(R4)를 적는다. 확률이 양수인 점의 집합이 모수에 따르지 않을 것, 두 번 미분가능할 것, 적분 기호 아래에서 두 번 미분할 수 있을 것, 정보량이 양수이고 유한할 것이다. 이 항목은 한 번의 미분만 쓰고, 정보량이 0 인 것을 허락하며, 순서를 바꾸는 조건을 점수의 평균이 0 이라는 식 하나로 적는다. Definition 8.2 와 8.3 이 점수와 정보량이다. Lemma 8.6 은 점수의 평균이 0 인 것과, 정보량이 로그의 두 번째 미분계수의 기댓값에 음의 부호를 붙인 것과 같다는 식을 증명한다. 뒤의 식은 두 번 미분하는 가정이 더 필요하고 이 항목에서 쓰지 않으므로 진술하지 않는다. Proposition 8.9 가 (4)이고, 출처는 일대일이라는 가정을 둔다. Remark 8.18 이 (3)을 말한다. Example 8.11, 8.12, 8.14 가 (5)의 포아송분포, 베르누이 분포, 정규분포, 지수분포이고, Example 8.15, 8.16 이 균등분포와 코시 밀도의 예이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "5강 2절 Fisher information, Assumption 1 (p.3), Theorem 1 (p.4), 순서를 바꾸는 충분조건의 문단과 Remark 4, Example 4 (p.5), Example 5 (p.5–6); 3절, Example 7 (p.7)"
    checked: original
    note: "Assumption 1 은 확률이 양수인 점의 집합이 모수에 따르지 않고 로그밀도가 두 번 연속미분가능하다고 두고, Theorem 1 은 점수의 평균이 0 인 것과 두 번째 미분계수로 적은 정보량의 식을 증명한다. p.5 의 문단은 적분 기호 아래에서 미분해도 되는 충분조건을 다른 문헌의 이름과 함께 증명 없이 적는다. 미분계수가 연속이고, 모수의 한 근방에서 잡은 미분계수의 절댓값의 상한이 적분가능하다는 것이다. (2)의 (i)은 이런 꼴의 조건을 이 사이트의 합과 적분으로 적고 증명한다. Remark 4 가 (3), Example 4 와 5 가 (5)의 정규분포와 베르누이 분포이다. Example 7 은 균등분포에서 점수의 평균이 0 이 아님을 본다."
  - ref: guney-theory-of-statistics
    loc: "8.1절 Definition 8.3 (p.63); 8.4.2절 (p.67); 8.7절 Exercise 8.2 (p.68, 풀이 p.226); 11.7절 Exercise 11.3 (p.89, 풀이 p.227)"
    checked: original
    note: "Definition 8.3 은 크기 n 인 표본의 정보량이 관측 하나의 정보량의 n 배라고 적고, 이것이 (3)이다. Example 8.12 는 베르누이 분포의 정보량이 성공 확률 1/2 에서 가장 작다고 적으며, 예시 '동전 하나의 정보량'이 같은 분포를 다룬다. Exercise 8.2 는 정규분포에서 분산의 정보량을 표준편차의 정보량으로 옮기게 한다. (4)와 예시 '눈금을 바꾸면 정보량이 바뀝니다'가 같은 방법이다. Exercise 11.3 은 하디–바인베르크 비율의 세 유전자형의 표본에서 정보량이 2n/(θ(1−θ)) 임을 셈하게 하고, 이것은 시행 횟수가 2n 인 이항분포의 정보량과 같다. 8.4.2절은 코시 밀도의 정보량 1/2 을 모의실험으로 확인하고, 균등분포에서는 점수의 평균이 0 이 아니라고 적는다. 예시 '평균이 없는 분포의 정보량'과 반례 '확률이 양수인 곳이 모수를 따라 움직이는 균등분포'가 같은 대상이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "6강 1절, Example 2 (p.3)"
    checked: original
    note: "지수분포의 비율에 관한 정보량을 셈한다. (5)의 (iv)와 같은 식이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, 표본의 모형 $\mathcal{X}^n$, $p_\theta^{(n)}$, $x(i)$, 모형의 합 $\int_{\mathcal{X}} f$(이산형에서는 합, 연속형에서는 적분)는 [[statistical-model|통계모형과 통계량]]의 것이다. 상자마다 적분가능과 $\mathcal{K}(\mathcal{X})$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 추정량은 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이며, 미분가능과 미분계수는 [[derivative|미분계수와 도함수]]의 것이다. 이 항목에서 $\Theta$는 $\mathbb{R}$의 유계이거나 유계가 아닌 열린구간이고, $(p_\theta)$는 모수 집합이 $\Theta$인 통계모형이다.

**모수에 관한 미분계수.** $x \in \mathcal{X}$를 정하고 $\theta$에서의 값이 $p_\theta(x)$인 함수 $\Theta \to \mathbb{R}$가 $\theta$에서 미분가능할 때, 그 미분계수를 $\dot p_\theta(x)$로 쓴다.

**점수.** 모든 $x \in \mathcal{X}$에서 $\theta$에서의 값이 $p_\theta(x)$인 함수가 미분가능하다고 하자. $(\theta, x) \in \Theta \times \mathcal{X}$에 실수 $s_\theta(x)$를 짝짓는 함수가 모든 $\theta$와 $x$에서
$$
\dot p_\theta(x) = s_\theta(x)\,p_\theta(x)
$$
를 만족하고, 연속형에서는 이에 더해 모든 $\theta$에서 $s_\theta$가 상자마다 적분가능할 때, $(s_\theta)$를 $(p_\theta)$의 **점수**(score)라 한다.

**합 안에서 미분하기.** $W : \mathcal{X} \to \mathbb{R}$가 추정량이고 $\theta_0 \in \Theta$라 하자. 다음이 모두 성립할 때 $W$의 기댓값을 $\theta_0$에서 **합 안에서 미분할 수 있다**(differentiable under the sum or integral)고 한다.

- 모든 $x$에서 $\dot p_{\theta_0}(x)$가 있고, 연속형에서는 $\dot p_{\theta_0}$이 상자마다 적분가능하다.
- 양수 $r$이 있어, $|\theta - \theta_0| < r$인 모든 $\theta$는 $\Theta$의 원소이고 그런 $\theta$에서 $W$의 기댓값이 있다.
- $\theta$에서의 값이 $\mathbb{E}_\theta(W)$인 함수 $(\theta_0 - r, \theta_0 + r) \to \mathbb{R}$는 $\theta_0$에서 미분가능하다.
- $\int_{\mathcal{X}} |W\dot p_{\theta_0}| < \infty$이고, 위 함수의 $\theta_0$에서의 미분계수는 $\int_{\mathcal{X}} W\dot p_{\theta_0}$이다.

**정칙 통계모형과 피셔 정보량.** 점수 $(s_\theta)$가 있고 모든 $\theta \in \Theta$에서
$$
\begin{gathered}
\mathbb{E}_\theta(s_\theta^2) < \infty, \\
\mathbb{E}_\theta(s_\theta) = 0
\end{gathered}
$$
일 때 $(p_\theta)$를 **정칙 통계모형**(regular statistical model)이라 하고,
$$
I(\theta) = \mathbb{E}_\theta(s_\theta^2)
$$
를 $\theta$에서의 **피셔 정보량**(Fisher information)이라 한다. $\mathbb{E}_\theta(s_\theta) = 0$은 가정이고, 상수 $1$의 기댓값을 $\theta$에서 합 안에서 미분할 수 있다는 것과 같다. $\mathbb{E}_\theta(1) = 1$은 $\theta$에 따라 변하지 않기 때문이다. 어느 모형의 정보량인지 밝혀야 하면 말로 적는다.

다음이 성립한다.

1. (점수의 값) 모든 $x$에서 $\theta$에서의 값이 $p_\theta(x)$인 함수가 미분가능하다고 하자.
   - (i) $p_\theta(x) = 0$이면 $\dot p_\theta(x) = 0$이다. $p_\theta(x) > 0$이면 $\theta$에 가까운 모든 $\theta'$에서 $p_{\theta'}(x) > 0$이고, $\theta'$에서의 값이 $\ln p_{\theta'}(x)$인 함수의 $\theta$에서의 미분계수는 $\dot p_\theta(x)/p_\theta(x)$이다. 점수가 있으면 이 값이 $s_\theta(x)$이다.
   - (ii) 이산형이면 점수가 있다. 연속형이면, 모든 $\theta$에서 $p_\theta$와 $\dot p_\theta$가 $\mathcal{X}$에서 연속이고 $p_\theta$의 값이 모두 양수일 때 점수가 있다.
   - (iii) $(s_\theta)$와 $(s'_\theta)$가 모두 점수이면 모든 $\theta$에서 $\mathbb{E}_\theta(s_\theta^2) = \mathbb{E}_\theta(s_\theta'^2)$이고, 이 값이 유한하면 $\mathbb{E}_\theta(s_\theta) = \mathbb{E}_\theta(s'_\theta)$이다. 따라서 정칙인지와 $I(\theta)$는 점수를 고르는 방법에 따르지 않는다. 정칙이면 $I(\theta) = \operatorname{Var}_\theta(s_\theta)$이다.
2. (합 안에서 미분하기의 충분조건) 모든 $x$에서 $\theta$에서의 값이 $p_\theta(x)$인 함수가 미분가능하다고 하고, $W$를 추정량, $\theta_0 \in \Theta$라 하자.
   - (i) (지배하는 함수) $W$의 기댓값이 $\theta_0$에서 있고, 양수 $r$과 함수 $g : \mathcal{X} \to [0, \infty)$가 있어 $\int_{\mathcal{X}} g < \infty$이고, $|\theta - \theta_0| < r$인 모든 $\theta$가 $\Theta$의 원소이며 그런 모든 $\theta$와 모든 $x$에서
     $$
     |W(x)\,\dot p_\theta(x)| \le g(x)
     $$
     라 하자. 연속형에서는 이에 더해 $g$가 상자마다 적분가능하고, $(\theta, x)$에서의 값이 $\dot p_\theta(x)$인 함수 $\Theta \times \mathcal{X} \to \mathbb{R}$가 연속이라 하자($\Theta \times \mathcal{X}$에는 [[metric-space-examples|거리공간의 예]]의 최대 거리를 준다). 그러면 $W$의 기댓값을 $\theta_0$에서 합 안에서 미분할 수 있다.
   - (ii) $\mathcal{X}$가 유한집합이면 모든 $W$의 기댓값을 모든 $\theta_0$에서 합 안에서 미분할 수 있고, $(p_\theta)$는 정칙이다.
   - (iii) 점수 $(s_\theta)$가 있고 모든 $\theta$에서 $\mathbb{E}_\theta(s_\theta^2) < \infty$이며, 모든 $\theta_0 \in \Theta$에서 (i)의 가정이 상수 $W = 1$에 대하여 성립하면 $(p_\theta)$는 정칙이다. $r$과 $g$는 $\theta_0$마다 달라도 된다.
3. (표본의 정보량) $(p_\theta)$에 점수 $(s_\theta)$가 있다고 하자. $x \in \mathcal{X}^n$에서
   $$
   \begin{aligned}
   &S_\theta(x) \\
   &\quad = s_\theta(x(1)) + \cdots + s_\theta(x(n))
   \end{aligned}
   $$
   으로 둔다.
   - (i) $(S_\theta)$는 크기 $n$인 표본의 모형의 점수이다.
   - (ii) $(p_\theta)$가 정칙이면 크기 $n$인 표본의 모형도 정칙이고, 그 피셔 정보량은 $nI(\theta)$이다.
4. (모수를 바꾸기) $(p_\theta)$가 정칙이고, $J$가 $\mathbb{R}$의 열린구간이며 $\phi : J \to \Theta$가 미분가능한 함수라 하자. $\tau \in J$마다 $q_\tau = p_{\phi(\tau)}$로 두면 $(q_\tau)$는 모수 집합이 $J$인 정칙 통계모형이고, $\phi'(\tau)\,s_{\phi(\tau)}(x)$가 그 점수이며 $\tau$에서의 피셔 정보량은 $\phi'(\tau)^2\,I(\phi(\tau))$이다. $\phi$는 단사가 아니어도 된다.
5. (값) 다음 네 모형은 정칙이다. $m$은 자연수이고 $\sigma$는 정해진 양수이다.
   - (i) $\Theta = (0, 1)$이고 $p_\theta$가 [[binomial-distribution|이항분포]] $b_{m,\theta}$이면
     $$
     \begin{gathered}
     s_\theta(x) = \frac{x - m\theta}{\theta(1 - \theta)}, \\
     I(\theta) = \frac{m}{\theta(1 - \theta)}
     \end{gathered}
     $$
     이다. $m = 1$이면 베르누이 분포이다.
   - (ii) $\Theta = (0, \infty)$이고 $p_\theta$가 [[poisson-distribution|포아송분포]] $\psi_\theta$이면 $s_\theta(x) = x/\theta - 1$, $I(\theta) = 1/\theta$이다.
   - (iii) $\Theta = \mathbb{R}$이고 $p_\theta$가 [[normal-distribution|정규밀도]] $\varphi_{\theta,\sigma^2}$이면 $s_\theta(x) = (x - \theta)/\sigma^2$, $I(\theta) = 1/\sigma^2$이다.
   - (iv) $\Theta = \mathcal{X} = (0, \infty)$이고 $p_\theta$가 비율이 $\theta$인 [[gamma-and-beta-densities|지수밀도]] $\gamma_{1,\theta}$이면 $s_\theta(x) = 1/\theta - x$, $I(\theta) = 1/\theta^2$이다.
:::

:::english
Statistical models, discrete type, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, the sample model with $\mathcal{X}^n$, $p_\theta^{(n)}$, $x(i)$, and the model sum $\int_{\mathcal{X}} f$ (a sum for discrete type, an integral for continuous type) are those of the entry on statistical models. Integrability on every box and $\mathcal{K}(\mathcal{X})$ are those of the entry on integrals over open sets, estimators are those of the entry on bias and mean squared error, and differentiability and derivatives are those of the entry on derivatives. In this entry $\Theta$ is a bounded or unbounded open interval of $\mathbb{R}$, and $(p_\theta)$ is a statistical model with parameter space $\Theta$.

**Derivative in the parameter.** Fix $x \in \mathcal{X}$. If the function $\Theta \to \mathbb{R}$ with value $p_\theta(x)$ at $\theta$ is differentiable at $\theta$, its derivative there is written $\dot p_\theta(x)$.

**The score.** Suppose that for every $x \in \mathcal{X}$ the function with value $p_\theta(x)$ at $\theta$ is differentiable. If a function assigning a real number $s_\theta(x)$ to each $(\theta, x) \in \Theta \times \mathcal{X}$ satisfies
$$
\dot p_\theta(x) = s_\theta(x)\,p_\theta(x)
$$
for all $\theta$ and $x$, and if moreover, for continuous type, every $s_\theta$ is integrable on every box, then $(s_\theta)$ is called a **score** of $(p_\theta)$.

**Differentiating under the sum.** Let $W : \mathcal{X} \to \mathbb{R}$ be an estimator and $\theta_0 \in \Theta$. We say that the expectation of $W$ is **differentiable under the sum or integral** at $\theta_0$ if all of the following hold.

- For every $x$ the derivative $\dot p_{\theta_0}(x)$ exists, and for continuous type $\dot p_{\theta_0}$ is integrable on every box.
- There is a positive number $r$ such that every $\theta$ with $|\theta - \theta_0| < r$ is an element of $\Theta$ and $W$ has an expectation at every such $\theta$.
- The function $(\theta_0 - r, \theta_0 + r) \to \mathbb{R}$ with value $\mathbb{E}_\theta(W)$ at $\theta$ is differentiable at $\theta_0$.
- $\int_{\mathcal{X}} |W\dot p_{\theta_0}| < \infty$, and the derivative of the function above at $\theta_0$ is $\int_{\mathcal{X}} W\dot p_{\theta_0}$.

**Regular statistical models and Fisher information.** If there is a score $(s_\theta)$ and for every $\theta \in \Theta$
$$
\begin{gathered}
\mathbb{E}_\theta(s_\theta^2) < \infty, \\
\mathbb{E}_\theta(s_\theta) = 0,
\end{gathered}
$$
then $(p_\theta)$ is called a **regular statistical model**, and
$$
I(\theta) = \mathbb{E}_\theta(s_\theta^2)
$$
is called the **Fisher information** at $\theta$. The equation $\mathbb{E}_\theta(s_\theta) = 0$ is an assumption, and it is the same as saying that the expectation of the constant $1$ is differentiable under the sum or integral at $\theta$, because $\mathbb{E}_\theta(1) = 1$ does not change with $\theta$. When it must be made clear which model the information belongs to, this is said in words.

The following hold.

1. (Values of the score) Suppose that for every $x$ the function with value $p_\theta(x)$ at $\theta$ is differentiable.
   - (i) If $p_\theta(x) = 0$, then $\dot p_\theta(x) = 0$. If $p_\theta(x) > 0$, then $p_{\theta'}(x) > 0$ for all $\theta'$ near $\theta$, and the derivative at $\theta$ of the function with value $\ln p_{\theta'}(x)$ at $\theta'$ is $\dot p_\theta(x)/p_\theta(x)$. If there is a score, this value is $s_\theta(x)$.
   - (ii) For discrete type there is a score. For continuous type there is a score if for every $\theta$ the functions $p_\theta$ and $\dot p_\theta$ are continuous on $\mathcal{X}$ and all values of $p_\theta$ are positive.
   - (iii) If $(s_\theta)$ and $(s'_\theta)$ are both scores, then $\mathbb{E}_\theta(s_\theta^2) = \mathbb{E}_\theta(s_\theta'^2)$ for every $\theta$, and if this value is finite, then $\mathbb{E}_\theta(s_\theta) = \mathbb{E}_\theta(s'_\theta)$. Hence neither regularity nor $I(\theta)$ depends on the choice of the score. If the model is regular, then $I(\theta) = \operatorname{Var}_\theta(s_\theta)$.
2. (Sufficient conditions for differentiating under the sum) Suppose that for every $x$ the function with value $p_\theta(x)$ at $\theta$ is differentiable, let $W$ be an estimator and $\theta_0 \in \Theta$.
   - (i) (A dominating function) Suppose $W$ has an expectation at $\theta_0$, and there are a positive number $r$ and a function $g : \mathcal{X} \to [0, \infty)$ with $\int_{\mathcal{X}} g < \infty$ such that every $\theta$ with $|\theta - \theta_0| < r$ is an element of $\Theta$ and, for all such $\theta$ and all $x$,
     $$
     |W(x)\,\dot p_\theta(x)| \le g(x).
     $$
     For continuous type suppose moreover that $g$ is integrable on every box and that the function $\Theta \times \mathcal{X} \to \mathbb{R}$ with value $\dot p_\theta(x)$ at $(\theta, x)$ is continuous (where $\Theta \times \mathcal{X}$ carries the max metric of the entry on examples of metric spaces). Then the expectation of $W$ is differentiable under the sum or integral at $\theta_0$.
   - (ii) If $\mathcal{X}$ is a finite set, then the expectation of every $W$ is differentiable under the sum at every $\theta_0$, and $(p_\theta)$ is regular.
   - (iii) If there is a score $(s_\theta)$ with $\mathbb{E}_\theta(s_\theta^2) < \infty$ for every $\theta$, and the assumption of (i) holds for the constant $W = 1$ at every $\theta_0 \in \Theta$, then $(p_\theta)$ is regular. Here $r$ and $g$ may differ from one $\theta_0$ to another.
3. (Information of a sample) Let $(p_\theta)$ have a score $(s_\theta)$. For $x \in \mathcal{X}^n$ put
   $$
   \begin{aligned}
   &S_\theta(x) \\
   &\quad = s_\theta(x(1)) + \cdots + s_\theta(x(n)).
   \end{aligned}
   $$
   - (i) $(S_\theta)$ is a score of the model of samples of size $n$.
   - (ii) If $(p_\theta)$ is regular, then the model of samples of size $n$ is regular, and its Fisher information is $nI(\theta)$.
4. (Changing the parameter) Let $(p_\theta)$ be regular, $J$ an open interval of $\mathbb{R}$ and $\phi : J \to \Theta$ a differentiable function. Putting $q_\tau = p_{\phi(\tau)}$ for $\tau \in J$, the family $(q_\tau)$ is a regular statistical model with parameter space $J$, with score $\phi'(\tau)\,s_{\phi(\tau)}(x)$ and Fisher information $\phi'(\tau)^2\,I(\phi(\tau))$ at $\tau$. The function $\phi$ need not be injective.
5. (Values) The following four models are regular. Here $m$ is a natural number and $\sigma$ is a fixed positive number.
   - (i) If $\Theta = (0, 1)$ and $p_\theta$ is the binomial distribution $b_{m,\theta}$, then
     $$
     \begin{gathered}
     s_\theta(x) = \frac{x - m\theta}{\theta(1 - \theta)}, \\
     I(\theta) = \frac{m}{\theta(1 - \theta)}.
     \end{gathered}
     $$
     For $m = 1$ this is the Bernoulli distribution.
   - (ii) If $\Theta = (0, \infty)$ and $p_\theta$ is the Poisson distribution $\psi_\theta$, then $s_\theta(x) = x/\theta - 1$ and $I(\theta) = 1/\theta$.
   - (iii) If $\Theta = \mathbb{R}$ and $p_\theta$ is the normal density $\varphi_{\theta,\sigma^2}$, then $s_\theta(x) = (x - \theta)/\sigma^2$ and $I(\theta) = 1/\sigma^2$.
   - (iv) If $\Theta = \mathcal{X} = (0, \infty)$ and $p_\theta$ is the exponential density $\gamma_{1,\theta}$ with rate $\theta$, then $s_\theta(x) = 1/\theta - x$ and $I(\theta) = 1/\theta^2$.
:::

## 직관

동전을 던져 앞면을 보았다고 합시다. 앞면 확률 $\theta$를 조금 올리면 방금 본 결과의 확률은 올라가고, 뒷면을 보았다면 내려갑니다. 점수 $s_\theta(x)$는 자료 $x$를 손에 들고 $\theta$를 조금 키울 때 $x$의 확률이 몇 배의 빠르기로 커지는지를 재는 수입니다. 양수이면 자료는 $\theta$를 키우라고 말하고, 음수이면 줄이라고 말합니다.

자료가 정말로 $\theta$에서 나왔다면 이 두 목소리는 평균해서 서로 지워져야 합니다. 확률을 모두 더하면 $\theta$가 무엇이든 $1$이므로, 어떤 $x$의 확률이 커지면 다른 $x$의 확률은 그만큼 작아지기 때문입니다. 이것이 $\mathbb{E}_\theta(s_\theta) = 0$입니다. 다만 "더한 것의 변화는 변화를 더한 것"이라는 말은 유한 개를 더할 때에만 거저 얻습니다. 그래서 이 항목은 그것을 가정으로 적고, (2)에서 가정이 성립하는 조건을 줍니다. 변화의 크기를 한꺼번에 누르는, 합이 유한한 함수 $g$가 있으면 됩니다.

평균이 $0$이어도 목소리의 크기는 다를 수 있습니다. 피셔 정보량은 점수의 분산입니다. 자료가 $\theta$를 움직이라고 크게 말하는 일이 잦을수록, 곧 $\theta$를 조금만 바꾸어도 자료의 확률이 크게 달라질수록 정보량이 큽니다. $\theta$를 바꾸어도 자료의 확률이 그대로라면 점수는 $0$이고 정보량도 $0$이며, 자료를 보아도 $\theta$에 대해 알 수 있는 것이 없습니다.

독립인 관측이 $n$개이면 목소리도 $n$개이고, 독립인 것들의 분산은 더해지므로 정보량은 $n$배입니다. 이름이 비슷한 [[mutual-information|상호정보량]]은 두 확률변수 사이에서 정하는 다른 수입니다. 피셔 정보량은 모수를 재는 눈금에 따라 달라지고, (4)가 그 바뀌는 식입니다.

## 성질의 증명

:::proof
**준비.** 모형의 합의 성질은 [[statistical-model|통계모형과 통계량]]의 (2)이고, "모형 항목의 (n)"으로 인용한다. 점수가 있으면 $\dot p_\theta = s_\theta p_\theta$이므로, 연속형에서 $\dot p_\theta$는 상자마다 적분가능한 함수의 곱이어서 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv)). $\mathbb{E}_\theta(s_\theta^2) < \infty$이면 $s_\theta$의 기댓값이 있고 $\mathbb{E}_\theta(s_\theta) = \int_{\mathcal{X}} s_\theta p_\theta = \int_{\mathcal{X}} \dot p_\theta$이다. 상수 $1$의 기댓값은 모든 $\theta$에서 $1$이므로 그 미분계수는 $0$이고, 따라서 상수 $1$의 기댓값을 $\theta$에서 합 안에서 미분할 수 있다는 것은 $\int_{\mathcal{X}} \dot p_\theta = 0$, 곧 $\mathbb{E}_\theta(s_\theta) = 0$이라는 것이다.

**1의 증명.** (i): $p_\theta(x) = 0$이라 하자. 모든 $\theta'$에서 $p_{\theta'}(x) \ge 0$이므로 $\theta'$에서의 값이 $p_{\theta'}(x)$인 함수는 $\theta$에서 최솟값을 갖는다. $\Theta$는 열린구간이므로 $\theta$의 양쪽에 $\Theta$의 원소가 있고, [[interior-extremum|극값에서 미분계수는 0 이다]]의 (1), (3)에 의해 $\dot p_\theta(x) = 0$이다.

$p_\theta(x) > 0$이라 하자. 이 함수는 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속]]이고, [[continuous-function|연속함수]]의 (7)에 의해 $\theta$를 포함하고 $\Theta$에 포함되는 열린구간 $J$가 있어 모든 $\theta' \in J$에서 $p_{\theta'}(x) > 0$이다. $J$에서 [[chain-rule|연쇄 법칙]]의 (1), (3)과 [[natural-logarithm|자연로그]]의 (2)에 의해 $\ln p_{\theta'}(x)$의 $\theta$에서의 미분계수는 $\dot p_\theta(x)/p_\theta(x)$이다. 점수의 식을 $p_\theta(x)$로 나누면 이것은 $s_\theta(x)$이다.

(ii): $p_\theta(x) > 0$이면 $s_\theta(x) = \dot p_\theta(x)/p_\theta(x)$, $p_\theta(x) = 0$이면 $s_\theta(x) = 0$으로 정한다. (i)에 의해 모든 $\theta$와 $x$에서 $\dot p_\theta(x) = s_\theta(x)\,p_\theta(x)$이다. 이산형에서는 이것으로 끝난다. 연속형에서 적은 가정이 있으면 $s_\theta$는 연속함수를 값이 $0$이 아닌 연속함수로 나눈 것이므로 연속이고, 열린집합 위의 적분의 (2)의 (ii)에 의해 상자마다 적분가능하다.

(iii): 모든 $x$에서 $s_\theta p_\theta = \dot p_\theta = s'_\theta p_\theta$이다. $p_\theta(x) > 0$이면 $s_\theta(x) = s'_\theta(x)$이고 $p_\theta(x) = 0$이면 두 곱이 모두 $0$이므로, $s_\theta^2p_\theta = s_\theta'^2p_\theta$도 모든 점에서 성립한다. 같은 함수의 모형의 합이므로 기댓값이 같다. 정칙이면 $\mathbb{E}_\theta(s_\theta) = 0$이므로 $\operatorname{Var}_\theta(s_\theta) = \mathbb{E}_\theta\bigl((s_\theta - 0)^2\bigr) = I(\theta)$이다.

**2의 증명.** (i): $J = (\theta_0 - r, \theta_0 + r)$로 두고, $\theta \in J$, $\theta \ne \theta_0$일 때
$$
D_\theta(x) = \frac{p_\theta(x) - p_{\theta_0}(x)}{\theta - \theta_0}
$$
로 둔다. $x$를 정하면 [[mean-value-theorem|평균값 정리]]에 의해 $\theta_0$과 $\theta$ 사이의 $\xi$가 있어 $D_\theta(x) = \dot p_\xi(x)$이다. $\xi \in J$이므로 $|W(x)D_\theta(x)| \le g(x)$이다. 이것은 모든 $x$에서 성립한다.

$|W p_\theta| \le |W p_{\theta_0}| + |\theta - \theta_0|\,g$이고 오른쪽의 모형의 합은 유한하므로, 모형 항목의 (2)의 (ii)에 의해 모든 $\theta \in J$에서 $W$의 기댓값이 있다. $m(\theta) = \mathbb{E}_\theta(W)$로 쓰자. 가정에서 $|W\dot p_{\theta_0}| \le g$이므로 $\int_{\mathcal{X}} |W\dot p_{\theta_0}| < \infty$이다. 연속형에서 $\dot p_{\theta_0}$은 가정에 의해 $\mathcal{X}$에서 연속이므로 상자마다 적분가능하다. 모형 항목의 (2)의 (iii)에 의해 $\theta \in J$, $\theta \ne \theta_0$이면
$$
\begin{aligned}
&\frac{m(\theta) - m(\theta_0)}{\theta - \theta_0} - \int_{\mathcal{X}} W\dot p_{\theta_0} \\
&\quad = \int_{\mathcal{X}} W\,(D_\theta - \dot p_{\theta_0})
\end{aligned}
$$
이다. 이 값이 $\theta$가 $\theta_0$에 가까워질 때 $0$으로 가는 것을 보이면 된다. 양수 $\varepsilon$을 잡자.

*작은 집합 $K$.* 다음을 만족하는 $K \subseteq \mathcal{X}$를 고른다. 이산형에서는 $K$가 유한집합이고, 연속형에서는 $K \in \mathcal{K}(\mathcal{X})$이며,
$$
\int_{\mathcal{X}} (g - \chi_K g) \le \varepsilon
$$
이다. 이런 $K$가 있다. $\int_{\mathcal{X}} g$는 이산형에서 유한 부분집합 위의 합의 상한이고([[sum-of-nonnegative-terms-over-a-set|0 이상인 항의 합]]의 정의와 (3)), 연속형에서 $K \in \mathcal{K}(\mathcal{X})$ 위의 적분 $\int_K g = \int_{\mathcal{X}} \chi_K g$의 상한이기 때문이다(열린집합 위의 적분의 정의와 (5)의 (ii)). $W$는 $K$ 위에서 유계이다. 이산형에서는 $K$가 유한집합이어서 그렇고, 연속형에서는 $W$가 상자마다 적분가능하여 그렇다(같은 항목의 (2)의 (i)). $K$ 위에서 $|W| \le B$인 실수 $B \ge 0$을 잡고, $c = \int_{\mathcal{X}} \chi_K$로 둔다. $c$는 이산형에서 $K$의 원소의 개수이고 연속형에서 $\int_K 1$이므로 실수이다. $\eta Bc \le \varepsilon$인 양수 $\eta$를 잡는다.

*$K$ 위에서.* 양수 $\delta \le r$가 있어, $0 < |\theta - \theta_0| < \delta$이면 모든 $x \in K$에서 $|D_\theta(x) - \dot p_{\theta_0}(x)| \le \eta$임을 보이자. 이산형에서는 $x$마다 미분계수의 정의가 그런 $\delta$를 주고, $K$가 유한집합이므로 가장 작은 것을 쓴다. 연속형에서는 $\{\theta_0\} \times K$가 $\Theta \times \mathcal{X}$의 콤팩트 부분집합이다([[product-of-compact-spaces|두 콤팩트 공간의 곱]]의 (4), [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)). $(\theta, x)$에서의 값이 $\dot p_\theta(x)$인 함수는 연속이므로, [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해 양수 $\delta \le r$가 있어, $x \in K$이고 $|\xi - \theta_0| < \delta$이면 $|\dot p_\xi(x) - \dot p_{\theta_0}(x)| < \eta$이다. $(\theta_0, x)$와 $(\xi, x)$의 최대 거리가 $|\xi - \theta_0|$이기 때문이다. $D_\theta(x) = \dot p_\xi(x)$인 $\xi$는 $\theta_0$과 $\theta$ 사이에 있으므로 얻을 것을 얻는다.

*합치기.* $0 < |\theta - \theta_0| < \delta$라 하자. $K$ 위에서 $|W(D_\theta - \dot p_{\theta_0})| \le B\eta$이고, $K$ 밖에서 $|W(D_\theta - \dot p_{\theta_0})| \le 2g$이다. 따라서 모든 점에서
$$
\begin{aligned}
&|W(D_\theta - \dot p_{\theta_0})| \\
&\quad \le B\eta\,\chi_K + 2(g - \chi_K g)
\end{aligned}
$$
이고, 모형 항목의 (2)의 (i), (iii)에 의해
$$
\begin{aligned}
&\Bigl|\int_{\mathcal{X}} W\,(D_\theta - \dot p_{\theta_0})\Bigr| \\
&\quad \le B\eta c + 2\varepsilon \le 3\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $m$은 $\theta_0$에서 미분가능하고 $m'(\theta_0) = \int_{\mathcal{X}} W\dot p_{\theta_0}$이다.

(ii): $\mathcal{X}$가 유한집합이면 $\mathbb{E}_\theta(W) = \sum_{x \in \mathcal{X}} W(x)\,p_\theta(x)$는 미분가능한 함수의 상수배를 유한 번 더한 것이므로, [[derivative-rules|미분의 선형성]]의 (6)에 의해 미분가능하고 $\theta_0$에서의 미분계수는 $\sum_{x \in \mathcal{X}} W(x)\,\dot p_{\theta_0}(x)$이다. 유한 합이므로 절댓값의 합은 유한하다. (1)의 (ii)에 의해 점수가 있고, 유한집합 위의 함수이므로 $\mathbb{E}_\theta(s_\theta^2) < \infty$이다. $W = 1$에 쓰면 $\mathbb{E}_\theta(s_\theta) = 0$이다.

(iii): (i)에 의해 상수 $1$의 기댓값을 모든 $\theta_0$에서 합 안에서 미분할 수 있다. 준비에서 본 것처럼 이것은 $\mathbb{E}_{\theta_0}(s_{\theta_0}) = 0$이라는 것이다.

**3의 증명.** (i): $x \in \mathcal{X}^n$을 정하고, $j \le n$에 대하여 $a_j(\theta) = p_\theta(x(1)) \cdots p_\theta(x(j))$라 하자. $a_j$가 미분가능하고
$$
\begin{aligned}
&a_j'(\theta) \\
&\quad = \bigl(s_\theta(x(1)) + \cdots \\
&\qquad\quad + s_\theta(x(j))\bigr)\,a_j(\theta)
\end{aligned}
$$
임을 $j$에 관한 귀납법으로 보인다. $j = 1$이면 점수의 정의이다. $j$에서 성립하고 $j < n$이면 $a_{j+1}(\theta) = a_j(\theta)\,p_\theta(x(j+1))$이고([[finite-product-of-reals|실수의 유한 곱]]의 (1)), 미분의 선형성의 (4)에 의해 미분계수는 $a_j(\theta)\,s_\theta(x(j+1))\,p_\theta(x(j+1)) + a_j'(\theta)\,p_\theta(x(j+1))$이다. 여기에 귀납법 가정을 넣으면 $j + 1$에서의 식이다. $j = n$이 얻을 식이다. 연속형에서 $x$에서의 값이 $s_\theta(x(i))$인 함수는 상자마다 적분가능하므로([[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (5)의 (ii)) $S_\theta$도 그렇다.

(ii): $\theta$를 정하고, 모수 집합이 $\{\theta\}$이고 확률이 $p_\theta$ 하나뿐인 통계모형에 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (3)의 (i)을 $h = s_\theta$로 쓴다. $\tfrac1n S_\theta$의 기댓값은 $\mathbb{E}_\theta(s_\theta) = 0$이고, 평균제곱오차 $\mathbb{E}\bigl((\tfrac1n S_\theta)^2\bigr)$은 $\operatorname{Var}_\theta(s_\theta)/n = I(\theta)/n$이다. 따라서 표본의 모형에서 $S_\theta$의 기댓값은 $0$이고 $S_\theta^2$의 기댓값은 $n^2 \cdot I(\theta)/n = nI(\theta)$로 유한하다.

**4의 증명.** 모든 $\tau$에서 $q_\tau$는 모형의 확률 하나이므로 $(q_\tau)$는 통계모형이다. 연쇄 법칙의 (2)에 의해, $x$를 정할 때 $q_\tau(x)$는 $\tau$에 관해 미분가능하고 미분계수는
$$
\begin{aligned}
&\dot p_{\phi(\tau)}(x)\,\phi'(\tau) \\
&\quad = \phi'(\tau)\,s_{\phi(\tau)}(x)\,q_\tau(x)
\end{aligned}
$$
이다. $\phi'(\tau)$는 $x$와 상관없는 실수이므로 $\phi'(\tau)\,s_{\phi(\tau)}$는 연속형에서 상자마다 적분가능하고, $q_\tau$에 관한 기댓값은 $\phi'(\tau) \cdot 0 = 0$, 그 제곱의 기댓값은 $\phi'(\tau)^2\,I(\phi(\tau))$이다.

**5의 증명.** 네 경우 모두 점수의 식을 확인하고, 점수가 $a(x - \mathbb{E}_\theta(X))$ 꼴임을 본다($a$는 $x$와 상관없는 실수이고 $X(x) = x$이다). 그러면 $\mathbb{E}_\theta(s_\theta) = 0$이고 $\mathbb{E}_\theta(s_\theta^2) = a^2\operatorname{Var}_\theta(X)$이다. 거듭제곱의 미분은 [[derivative-of-power|거듭제곱 함수의 미분]]이고, 지수함수의 미분은 [[exponential-function|지수함수]]의 (3)과 연쇄 법칙이다.

(i): $0 \le x \le m$이라 하자. $0 < \theta < 1$에서 $\theta^x$의 미분계수는 $(x/\theta)\,\theta^x$이고($x = 0$이면 둘 다 $0$이다) $(1 - \theta)^{m-x}$의 미분계수는 $-\tfrac{m-x}{1-\theta}(1 - \theta)^{m-x}$이다. 곱의 법칙에 의해
$$
\begin{aligned}
\dot p_\theta(x) &= \Bigl(\frac{x}{\theta} - \frac{m - x}{1 - \theta}\Bigr)\,b_{m,\theta}(x) \\
&= \frac{x - m\theta}{\theta(1 - \theta)}\,b_{m,\theta}(x)
\end{aligned}
$$
이다. 평균은 $m\theta$이고([[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)의 (i)) 분산은 $m\theta(1 - \theta)$이므로([[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)) $I(\theta) = m\theta(1 - \theta)/(\theta(1 - \theta))^2$이다.

(ii): $p_\theta(x) = \exp(-\theta)\,\theta^x/x!$의 미분계수는 $(x/\theta - 1)\,p_\theta(x)$이고, $x/\theta - 1 = (x - \theta)/\theta$이다. 평균과 분산은 모두 $\theta$이므로(표준 분포의 기댓값의 (3), 여러 분포의 분산의 (3)) $I(\theta) = \theta/\theta^2$이다.

(iii): $\theta$에 관해 $-(x - \theta)^2/(2\sigma^2)$의 미분계수는 $(x - \theta)/\sigma^2$이므로 $\dot p_\theta(x) = \tfrac{x - \theta}{\sigma^2}\,\varphi_{\theta,\sigma^2}(x)$이다. 점수는 $x$에 관해 연속이므로 상자마다 적분가능하다. 평균은 $\theta$, 분산은 $\sigma^2$이므로([[normal-distribution|정규분포]]의 (1)) $I(\theta) = \sigma^2/\sigma^4$이다.

(iv): $\theta\exp(-\theta x)$의 미분계수는 $\exp(-\theta x) - x\theta\exp(-\theta x) = (1/\theta - x)\,p_\theta(x)$이다. 점수는 연속이다. 평균은 $1/\theta$, 분산은 $1/\theta^2$이므로([[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (4)) $s_\theta(x) = -(x - 1/\theta)$에서 $I(\theta) = 1/\theta^2$이다.
:::

## 예시와 반례

:::example[동전 하나의 정보량]
베르누이 분포에서 $\theta = 1/2$이면 앞면의 점수는 $2$, 뒷면의 점수는 $-2$입니다. 평균은 $0$이고 정보량은 $4$입니다. $\theta = 1/10$이면 앞면의 점수는 $10$, 뒷면의 점수는 $-10/9$이고, 평균은 $\tfrac{1}{10} \cdot 10 - \tfrac{9}{10} \cdot \tfrac{10}{9} = 0$, 정보량은 $\tfrac{1}{10} \cdot 100 + \tfrac{9}{10} \cdot \tfrac{100}{81} = \tfrac{100}{9}$입니다. 드물게 일어나는 앞면을 보면 $\theta$를 키우라는 목소리가 큽니다. $\theta(1 - \theta)$는 $\theta = 1/2$에서 가장 크므로 정보량은 그곳에서 가장 작습니다.
:::

:::example[눈금을 바꾸면 정보량이 바뀝니다]
지수분포를 비율 $\lambda$ 대신 평균 $\tau = 1/\lambda$로 적어 봅시다. $\phi(\tau) = 1/\tau$이고 $\phi'(\tau) = -1/\tau^2$이므로 (4)에 의해 $\tau$에서의 정보량은
$$
\frac{1}{\tau^4} \cdot \frac{1}{(1/\tau)^2} = \frac{1}{\tau^2}
$$
입니다. 정규밀도 $\varphi_{\theta,1}$에서 $\theta = \tau^3$으로 적으면 정보량은 $9\tau^4$이고 $\tau = 0$에서 $0$입니다. $\tau$를 $0$ 둘레에서 조금 움직이면 $\theta$는 훨씬 더 조금 움직이기 때문입니다. 정칙 통계모형이라고 해서 정보량이 늘 양수인 것은 아닙니다.
:::

:::example[평균이 없는 분포의 정보량]
$\Theta = \mathcal{X} = \mathbb{R}$이고
$$
p_\theta(x) = \frac{1}{\pi\bigl(1 + (x - \theta)^2\bigr)}
$$
이라 합시다. [[integral-of-inverse-powers-of-one-plus-square|1 + t² 의 음의 거듭제곱의 이상적분]]의 (1)에 의해 이것은 밀도입니다(코시 밀도라 부릅니다). $u = x - \theta$로 쓰면 점수는 $s_\theta(x) = 2u/(1 + u^2)$이고 $|s_\theta| \le 1$이므로 $\mathbb{E}_\theta(s_\theta^2) \le 1$입니다.

(2)의 (iii)으로 정칙임을 확인합시다. $|\theta - \theta_0| < 1$이고 $v = x - \theta_0$, $h = \theta - \theta_0$이면
$$
\begin{aligned}
1 + v^2 &\le 1 + 2(v - h)^2 + 2h^2 \\
&\le 3\bigl(1 + (v - h)^2\bigr)
\end{aligned}
$$
이므로 $|\dot p_\theta(x)| \le p_\theta(x) \le 3p_{\theta_0}(x)$입니다. $g = 3p_{\theta_0}$의 적분은 $3$이고, $\dot p_\theta(x)$는 $(\theta, x)$의 연속함수입니다. 같은 부등식은 유계인 모든 추정량 $W$의 기댓값도 합 안에서 미분할 수 있음을 보여 줍니다.

정보량은 $4u^2/(1 + u^2)^3 = 4/(1 + u^2)^2 - 4/(1 + u^2)^3$임을 쓰고 같은 항목의 (1)로 셈합니다. 거기에 나오는 월리스 적분은 $W_2 = \pi/4$, $W_4 = 3\pi/16$입니다([[wallis-integrals|월리스 적분]]의 (1), (4)).
$$
\begin{aligned}
I(\theta) &= \frac{2}{\pi}\Bigl(4 \cdot \frac{\pi}{4} - 4 \cdot \frac{3\pi}{16}\Bigr) \\
&= \frac12
\end{aligned}
$$
이 분포에는 평균이 없지만 정보량은 있습니다.
:::

:::counterexample[확률이 양수인 곳이 모수를 따라 움직이는 균등분포]
$\Theta = \mathcal{X} = (0, \infty)$이고 $x \le \theta$이면 $p_\theta(x) = 1/\theta$, $x > \theta$이면 $p_\theta(x) = 0$이라 합시다. $x$를 정하고 $\theta$를 움직이면 $p_\theta(x)$는 $\theta < x$에서 $0$이다가 $\theta = x$에서 $1/x$로 뜁니다. $\theta = x$에서 연속이 아니므로 미분가능하지 않고, 이 모형에는 점수가 없습니다.

확률이 양수인 곳에서만 로그를 미분해 $-1/\theta$를 점수처럼 쓰면 어떻게 될까요? 그 평균은 $-1/\theta$이고 $0$이 아닙니다. $\theta$를 키울 때 있던 곳의 밀도가 낮아지는 것만 세고, 새로 생긴 자리의 확률은 세지 않았기 때문입니다.
:::

## 확인 질문

:::check[표본의 크기를 네 배로 늘리면 피셔 정보량은 몇 배가 되나요?]
(3)의 (ii)에 의해 네 배입니다. 크기 $n$인 표본의 정보량은 $nI(\theta)$이고 크기 $4n$이면 $4nI(\theta)$입니다.
:::

:::check[확률이 0 인 점에서 점수를 아무렇게나 정해도 되는 까닭은 무엇인가요?]
$p_\theta(x) = 0$이면 (1)의 (i)에 의해 $\dot p_\theta(x) = 0$이므로 점수의 식은 $0 = s_\theta(x) \cdot 0$이고 $s_\theta(x)$가 무엇이든 성립합니다. 기댓값을 셈할 때도 $s_\theta(x)$에 $p_\theta(x) = 0$이 곱해져 나타나지 않습니다. 다만 연속형에서는 $s_\theta$ 전체가 상자마다 적분가능하도록 정해야 합니다.
:::

:::check[포아송분포에서 X 의 기댓값을 합 안에서 미분하면 무엇이 나오나요?]
$\mathbb{E}_\theta(X) = \theta$이므로 미분계수는 $1$입니다. 합 안에서 미분하면 $\mathbb{E}_\theta(X s_\theta) = \mathbb{E}_\theta(X^2)/\theta - \mathbb{E}_\theta(X)$이고, $\mathbb{E}_\theta(X^2) = \theta^2 + \theta$이므로 $\theta + 1 - \theta = 1$입니다. 두 값이 같으므로 $X$의 기댓값은 합 안에서 미분할 수 있습니다.
:::
