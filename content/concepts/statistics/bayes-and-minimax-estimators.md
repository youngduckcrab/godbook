---
title: 베이즈 추정량과 최소최대 추정량
title_en: Bayes and Minimax Estimators
aliases: [베이즈 추정량, 베이즈 위험, 최소최대 추정량, 사후평균, 최대 위험, 미니맥스 추정량, Bayes estimator, Bayes risk, minimax estimator, posterior mean, maximum risk]
kind: theorem
field: statistics
msc: ["62C10", "62C20", "62F10"]
level: undergrad
summary: 평균제곱오차는 모수의 함수여서 두 추정량을 바로 견줄 수 없다. 사전밀도로 평균 낸 값을 가장 작게 하는 베이즈 추정량과, 가장 나쁜 모수에서의 값을 가장 작게 하는 최소최대 추정량을 정한다. 제곱오차에서 베이즈 추정량이 사후평균임을 증명하고, 베이즈 위험이 최대 위험의 하한이 됨을 써서 이항분포의 성공 확률의 최소최대 추정량을 구하고 분산을 아는 정규분포에서 표본평균이 최소최대 추정량임을 보인다.
requires: [conjugate-priors, statistical-model, estimator-bias-and-mean-squared-error, integral-on-an-open-set, decreasing-limits-of-integrals, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, probability-density-on-an-open-set, expectation-with-respect-to-a-density, independence-and-samples-with-densities, gamma-and-beta-densities, normal-distribution, binomial-distribution, variances-of-standard-distributions, expectations-of-standard-distributions, poisson-distribution, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "19.1절, Definition 19.4 (p.161); 19.2절, Theorem 19.10 (p.162); 20.1절, Definition 20.3 (p.175), Definition 20.4 (p.175–176); 20.2절, Theorem 20.6, Corollary 20.7, Theorem 20.8, Remark 20.10 (p.176); 20.3절, Example 20.13 (p.177), Example 20.14 (p.177–178); 20.4절, 20.4.1 (p.178–179)"
    checked: original
    note: "Definition 19.4 가 베이즈 위험과 베이즈 추정량을, Definition 20.3 이 최소최대를 정한다. Theorem 19.10 의 1 이 (2)의 사후평균이다. Theorem 20.6 과 Corollary 20.7 이 (3)의 (iii), Theorem 20.8 이 (3)의 (ii)에 해당한다. 출처는 사전밀도의 열과 상극한으로 적고, 이 항목은 사전밀도의 집합과 상한으로 적는다. (4)는 Example 20.14, (5)는 Example 20.13 의 앞부분이다. 출처는 적분의 순서를 푸비니 정리로 바꾸고, 이 항목은 위험 조건을 두고 상자마다 적분가능한 함수의 반복적분으로 바꾼다. 20.4.1 은 n = 16 에서 앞면의 비율, 균등한 사전밀도의 베이즈 추정량, 최소최대 추정량의 위험을 견준다. 예시 '동전을 아홉 번 던질 때' 와 반례 '균등한 사전밀도의 베이즈 추정량' 은 같은 추정량들을 n = 9 에서 견준다. Remark 20.10 이 제곱오차에서 베이즈 추정량이 하나로 정해지는 까닭을 적는다."
  - ref: statproofbook
    loc: "P/post-meansqr (Posterior mean is optimal under squared error loss)"
    checked: original
    note: "사후밀도에 관한 제곱오차의 평균을 사후분산과 사후평균에서 떨어진 거리의 제곱의 합으로 나눈다. (2)의 증명에서 x 마다 쓰는 식이 이것이다. 모수의 제곱의 평균이 유한할 때 사후평균이 베이즈 위험도 가장 작게 한다고 적는다."
  - ref: guney-theory-of-statistics
    loc: "19.2절 Theorem 19.10 의 2 (p.162); 20.1절 Definition 20.5 (p.176); 20.7절 Exercise 20.1–20.3 (p.182, 풀이 p.235)"
    checked: original
    note: "Theorem 19.10 의 2 는 절댓값 오차에서 사후밀도의 중앙값이 베이즈 추정량이라는 것으로, 확인 질문 '사후평균이 베이즈 추정량인 것은 제곱오차를 쓰기 때문일까요?'가 이와 이어진다. Exercise 20.2 는 n = 100 에서 최소최대 추정량의 위험이 비율의 위험보다 작은 성공 확률의 범위를 묻고, 예시 '동전을 아홉 번 던질 때'가 n = 9 에서 같은 비교를 한다. Exercise 20.3 은 제곱오차에서 베이즈 위험이 유한한 베이즈 추정량은 위험이 0 인 경우를 빼면 불편추정량일 수 없음을 보이게 하며, 확인 질문 '앞면의 비율 $x/n$은 $(0, 1)$ 위의 어떤 사전밀도에 관한 베이즈 추정량일까요?'의 답을 다른 길로 준다. Exercise 20.1 은 제곱오차를 모수로 나눈 손실에서 포아송 표본평균이 최소최대임을 묻는다. 예시 '포아송분포의 평균에서는 최대 위험이 모두 무한대이다'는 나누지 않은 제곱오차를 쓴다. Definition 20.5 는 위험이 상수인 추정량에 이름을 붙인다."
  - ref: kolesar-eco517-lecture-notes
    loc: "3강 (p.5–7), Example 5 (p.5, 7); 7강 3절 Bayesian decisions (p.6), 4절 (p.7), Remark 2 (p.7–8), Theorem 3 과 그 증명 (p.11)"
    checked: original
    note: "3강 p.5–6 이 위험의 평균과 최대 위험으로 추정량을 고르는 두 기준을 정한다. 7강 p.6 은 제곱오차에서 사후평균이, 절댓값 오차에서 사후밀도의 중앙값이 답임을 적고, p.7 은 관측값마다 가장 작게 하는 결정이 위험의 평균도 가장 작게 함을 적분의 순서를 바꾸어 보인다. (2)와 같은 방법이다. Theorem 3 은 관측이 하나이고 분산이 1 인 정규평균에서 관측값이 최소최대임을, 정규 사전밀도의 베이즈 위험을 하한으로 쓰고 분산을 키워 증명한다. (5)와 (3)의 (ii)가 이 방법이다. Remark 2 는 베이즈 추정량이 대개 불편추정량이 아니며, 정규평균의 사후평균은 최대 위험이 무한대라고 적는다."
  - ref: statproofbook
    loc: "D/risk-fct (Risk function and Bayes risk)"
    checked: original
    note: "위험함수와, 그것을 사전분포로 평균한 베이즈 위험의 정의이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$와 모형의 합 $\int_{\mathcal{X}} f$(이산형에서는 합, 연속형에서는 적분)는 [[statistical-model|통계모형과 통계량]]의 것이다. 추정량과 평균제곱오차 $\operatorname{MSE}_\theta(W)$는 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. 사전밀도 $\rho$, 적분 조건, $m(x)$, 사후밀도 $\rho_x$, 연속형의 함수 $j$는 [[conjugate-priors|사후분포와 켤레 사전밀도]]의 것이다. 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 단면 조건과 $x \frown \theta$는 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 것이며, 밀도에 관한 기댓값 $\mathbb{E}_\rho$와 분산 $\operatorname{Var}_\rho$는 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. $[0, \infty]$와 상한은 [[extended-nonnegative-reals]]의 것이다. $\beta_{a,b}$는 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것, $b_{n,\theta}$는 [[binomial-distribution|베르누이 분포와 이항분포]]의 것, $\varphi_{\mu,\sigma^2}$는 [[normal-distribution|정규분포]]의 것이고, 표본평균 $\overline{X}_n$은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이다.

$d$는 자연수, $\Theta$는 $\mathbb{R}^d$의 공집합이 아닌 열린집합이고, $(p_\theta)$는 모수 집합이 $\Theta$인 통계모형이다. $u : \Theta \to \mathbb{R}$는 상자마다 적분가능한 함수이다. 추정량은 모두 $u$의 추정량이다.

**베이즈 위험과 베이즈 추정량.** $\rho$가 적분 조건을 만족하는 사전밀도이고 $W$가 추정량이라 하자. $x$와 $\theta$에서의 값이 $(W(x) - u(\theta))^2p_\theta(x)\rho(\theta)$인 식을 $f_W(x, \theta)$로 쓰고
$$
\begin{aligned}
&\text{이산형:} \\
&\quad r(\rho, W) = \sum_{x \in \mathcal{X}} \int_\Theta f_W(x, \theta)\,d\theta, \\
&\text{연속형:} \\
&\quad r(\rho, W) = \int_{\mathcal{X} \frown \Theta} f_W
\end{aligned}
$$
로 두자. 연속형에서는 $x \frown \theta$에서의 값이 $f_W(x, \theta)$인 함수를 적분한다. $r(\rho, W) \in [0, \infty]$를 $\rho$에 관한 $W$의 **베이즈 위험**(Bayes risk)이라 한다. 모든 추정량 $W'$에서 $r(\rho, W) \le r(\rho, W')$일 때 $W$를 $\rho$에 관한 **베이즈 추정량**(Bayes estimator)이라 한다.

**최대 위험과 최소최대 추정량.** 추정량 $W$에 대하여
$$
M(W) = \sup_{\theta \in \Theta} \operatorname{MSE}_\theta(W) \in [0, \infty]
$$
를 $W$의 **최대 위험**이라 하고, 모든 추정량 $W'$에서 $M(W) \le M(W')$일 때 $W$를 **최소최대 추정량**(minimax estimator)이라 한다.

**위험 조건.** $\rho$가 적분 조건을 만족하고 $\int_\Theta u^2\rho < \infty$이며, 연속형에서는 다음도 성립할 때 $\rho$가 **위험 조건**을 만족한다고 하자. $x \frown \theta$에서의 값이 $u(\theta)^2j(x \frown \theta)$인 함수가 단면 조건을 만족하고, $m$은 연속이며 값이 모두 양수이다. 이 이름은 이 항목에서 쓰려고 정한 것이다.

다음이 성립한다. $\rho$는 (1)에서는 적분 조건을, (2)와 (3)에서는 위험 조건을 만족하는 사전밀도이다.

1. (베이즈 위험과 평균제곱오차) $W$는 추정량이다.
   - (i) 모든 $\theta$에서 $\operatorname{MSE}_\theta(W) < \infty$이고 이것이 $\theta$의 함수로 상자마다 적분가능하면, $[0, \infty]$에서
     $$
     \begin{aligned}
     &r(\rho, W) \\
     &\quad = \int_\Theta \operatorname{MSE}_\theta(W)\,\rho(\theta)\,d\theta
     \end{aligned}
     $$
     이다. $\mathcal{X}$가 유한집합인 이산형이면 이 가정은 저절로 성립한다.
   - (ii) $r(\rho, W) \le M(W)$이다.
2. (사후평균) $m(x) > 0$인 $x$에서
   $$
   \begin{aligned}
   &W_\rho(x) = \mathbb{E}_{\rho_x}(u) \\
   &= \frac{1}{m(x)}\int_\Theta u(\theta)p_\theta(x)\rho(\theta)d\theta
   \end{aligned}
   $$
   로 두고, 이산형에서 $m(x) = 0$인 $x$에서는 $W_\rho(x) = 0$으로 둔다. $W_\rho$는 추정량이고, 모든 추정량 $W$에 대하여 $[0, \infty]$에서
   $$
   \begin{aligned}
   &r(\rho, W) = r(\rho, W_\rho) \\
   &\quad + \int_{\mathcal{X}} (W - W_\rho)^2\,m
   \end{aligned}
   $$
   이다. 여기서
   $$
   \begin{aligned}
   r(\rho, W_\rho) &= \int_{\mathcal{X}} V \\
   &\le \operatorname{Var}_\rho(u) < \infty
   \end{aligned}
   $$
   이고, $V(x)$는 $m(x) > 0$이면 $m(x)\operatorname{Var}_{\rho_x}(u)$, $m(x) = 0$이면 $0$이다. 따라서 $W_\rho$는 베이즈 추정량이다. 추정량 $W$가 베이즈 추정량인 것은, 이산형에서는 정확히 $m(x) > 0$인 모든 $x$에서 $W(x) = W_\rho(x)$일 때이고, 연속형에서는 정확히 $W - W_\rho$가 연속인 모든 $x$에서 $W(x) = W_\rho(x)$일 때이다.
3. (최대 위험의 하한)
   - (i) 모든 추정량 $W$에서 $r(\rho, W_\rho) \le M(W)$이다.
   - (ii) $\mathcal{Q}$가 위험 조건을 만족하는 사전밀도들의 공집합이 아닌 집합이고 $c = \sup_{q \in \mathcal{Q}} r(q, W_q) \in [0, \infty]$라 하자. 모든 추정량 $W$에서 $c \le M(W)$이다. 따라서 $M(W^*) \le c$인 추정량 $W^*$는 최소최대 추정량이고 $M(W^*) = c$이다.
   - (iii) $W^*$가 $\rho$에 관한 베이즈 추정량이고 $M(W^*) \le r(\rho, W^*)$이면 $W^*$는 최소최대 추정량이다. 특히 $\operatorname{MSE}_\theta(W^*)$가 $\theta$에 따르지 않는 실수이면 그렇다. 이에 더해 이산형이고 $m$의 값이 모두 양수이면 최소최대 추정량은 $W^*$ 하나뿐이다.
4. (이항분포의 성공 확률) $n$이 자연수, $\Theta = (0, 1)$, $p_\theta = b_{n,\theta}$, $u(\theta) = \theta$라 하자.
   - (i) 양의 실수 $a$, $b$에 대하여 $\beta_{a,b}$에 관한 베이즈 추정량은 $x$에서의 값이 $(a + x)/(a + b + n)$인 함수 하나뿐이고, 그 평균제곱오차는
     $$
     \frac{n\theta(1-\theta) + (a - (a+b)\theta)^2}{(a + b + n)^2}
     $$
     이다.
   - (ii) 최소최대 추정량은
     $$
     W^*(x) = \frac{x + \sqrt{n}/2}{n + \sqrt{n}}
     $$
     하나뿐이다. 모든 $\theta$에서
     $$
     \operatorname{MSE}_\theta(W^*) = \frac{1}{4(1 + \sqrt{n})^2}
     $$
     이다. 값이 $x/n$인 추정량의 최대 위험은 $1/(4n)$이고 이보다 크다.
5. (분산을 아는 정규분포의 평균) $\sigma$가 양의 실수이고 $\Theta = \mathbb{R}$, $u(\theta) = \theta$라 하자. 정규밀도 $\varphi_{\theta,\sigma^2}$의 크기 $n$인 표본의 모형에서 표본평균 $\overline{X}_n$은 최소최대 추정량이고, 모든 $\theta$에서 $\operatorname{MSE}_\theta(\overline{X}_n) = \sigma^2/n$이다. 정규밀도인 사전밀도는 모두 위험 조건을 만족하고, $\overline{X}_n$은 그 어느 것에 관해서도 베이즈 추정량이 아니다.
:::

:::english
Statistical models, discrete type, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$ and the model sum $\int_{\mathcal{X}} f$ (a sum for discrete type, an integral for continuous type) are those of the entry on statistical models. Estimators and the mean squared error $\operatorname{MSE}_\theta(W)$ are those of the entry on bias and mean squared error. Prior densities $\rho$, the integrability condition, $m(x)$, posterior densities $\rho_x$, and the function $j$ for continuous type are those of the entry on posterior densities and conjugate priors. Integrable on every box is that of the entry on the integral on an open set, the section condition and $x \frown \theta$ are those of the entry on iterated integrals on open sets, and the expectation $\mathbb{E}_\rho$ and variance $\operatorname{Var}_\rho$ with respect to a density are those of the entry on expectation with respect to a density. The set $[0, \infty]$ and suprema in it are those of the entry on extended nonnegative reals. The symbols $\beta_{a,b}$, $b_{n,\theta}$ and $\varphi_{\mu,\sigma^2}$ are those of the entries on gamma and beta densities, the binomial distribution and the normal distribution, and the sample mean $\overline{X}_n$ is that of the entry on independence and samples with densities.

Let $d$ be a natural number, $\Theta$ a nonempty open subset of $\mathbb{R}^d$, and $(p_\theta)$ a statistical model with parameter space $\Theta$. Let $u : \Theta \to \mathbb{R}$ be integrable on every box. All estimators are estimators of $u$.

**Bayes risk and Bayes estimators.** Let $\rho$ be a prior density satisfying the integrability condition and $W$ an estimator. Write $f_W(x, \theta)$ for $(W(x) - u(\theta))^2p_\theta(x)\rho(\theta)$ and put
$$
\begin{aligned}
&\text{discrete type:} \\
&\quad r(\rho, W) = \sum_{x \in \mathcal{X}} \int_\Theta f_W(x, \theta)\,d\theta, \\
&\text{continuous type:} \\
&\quad r(\rho, W) = \int_{\mathcal{X} \frown \Theta} f_W.
\end{aligned}
$$
For continuous type the integrand is the function whose value at $x \frown \theta$ is $f_W(x, \theta)$. We call $r(\rho, W) \in [0, \infty]$ the **Bayes risk** of $W$ with respect to $\rho$. If $r(\rho, W) \le r(\rho, W')$ for every estimator $W'$, then $W$ is a **Bayes estimator** with respect to $\rho$.

**Maximum risk and minimax estimators.** For an estimator $W$,
$$
M(W) = \sup_{\theta \in \Theta} \operatorname{MSE}_\theta(W) \in [0, \infty]
$$
is the **maximum risk** of $W$. If $M(W) \le M(W')$ for every estimator $W'$, then $W$ is a **minimax estimator**.

**The risk condition.** We say that $\rho$ satisfies the **risk condition** if it satisfies the integrability condition, $\int_\Theta u^2\rho < \infty$, and, for continuous type, the function whose value at $x \frown \theta$ is $u(\theta)^2j(x \frown \theta)$ satisfies the section condition and $m$ is continuous with all values positive. The name is chosen for use in this entry.

The following hold. The prior density $\rho$ satisfies the integrability condition in (1) and the risk condition in (2) and (3).

1. (Bayes risk and mean squared error) Let $W$ be an estimator.
   - (i) If $\operatorname{MSE}_\theta(W) < \infty$ for every $\theta$ and this is integrable on every box as a function of $\theta$, then in $[0, \infty]$
     $$
     \begin{aligned}
     &r(\rho, W) \\
     &\quad = \int_\Theta \operatorname{MSE}_\theta(W)\,\rho(\theta)\,d\theta.
     \end{aligned}
     $$
     For discrete type with $\mathcal{X}$ finite this assumption always holds.
   - (ii) $r(\rho, W) \le M(W)$.
2. (Posterior mean) For $x$ with $m(x) > 0$ put
   $$
   \begin{aligned}
   &W_\rho(x) = \mathbb{E}_{\rho_x}(u) \\
   &= \frac{1}{m(x)}\int_\Theta u(\theta)p_\theta(x)\rho(\theta)d\theta,
   \end{aligned}
   $$
   and, for discrete type, $W_\rho(x) = 0$ when $m(x) = 0$. Then $W_\rho$ is an estimator, and for every estimator $W$, in $[0, \infty]$,
   $$
   \begin{aligned}
   &r(\rho, W) = r(\rho, W_\rho) \\
   &\quad + \int_{\mathcal{X}} (W - W_\rho)^2\,m.
   \end{aligned}
   $$
   Here
   $$
   \begin{aligned}
   r(\rho, W_\rho) &= \int_{\mathcal{X}} V \\
   &\le \operatorname{Var}_\rho(u) < \infty,
   \end{aligned}
   $$
   where $V(x)$ is $m(x)\operatorname{Var}_{\rho_x}(u)$ if $m(x) > 0$ and $0$ if $m(x) = 0$. Hence $W_\rho$ is a Bayes estimator. An estimator $W$ is a Bayes estimator exactly when $W(x) = W_\rho(x)$ for every $x$ with $m(x) > 0$ (discrete type), respectively for every $x$ at which $W - W_\rho$ is continuous (continuous type).
3. (Lower bounds for the maximum risk)
   - (i) $r(\rho, W_\rho) \le M(W)$ for every estimator $W$.
   - (ii) Let $\mathcal{Q}$ be a nonempty set of prior densities satisfying the risk condition and let $c = \sup_{q \in \mathcal{Q}} r(q, W_q) \in [0, \infty]$. Then $c \le M(W)$ for every estimator $W$. Hence an estimator $W^*$ with $M(W^*) \le c$ is a minimax estimator, and $M(W^*) = c$.
   - (iii) If $W^*$ is a Bayes estimator with respect to $\rho$ and $M(W^*) \le r(\rho, W^*)$, then $W^*$ is a minimax estimator. In particular this is so if $\operatorname{MSE}_\theta(W^*)$ is a real number not depending on $\theta$. If in addition the model is of discrete type and all values of $m$ are positive, then $W^*$ is the only minimax estimator.
4. (Success probability of the binomial distribution) Let $n$ be a natural number, $\Theta = (0, 1)$, $p_\theta = b_{n,\theta}$ and $u(\theta) = \theta$.
   - (i) For positive real numbers $a$, $b$ the only Bayes estimator with respect to $\beta_{a,b}$ is the function whose value at $x$ is $(a + x)/(a + b + n)$, and its mean squared error is
     $$
     \frac{n\theta(1-\theta) + (a - (a+b)\theta)^2}{(a + b + n)^2}.
     $$
   - (ii) The only minimax estimator is
     $$
     W^*(x) = \frac{x + \sqrt{n}/2}{n + \sqrt{n}}.
     $$
     For every $\theta$
     $$
     \operatorname{MSE}_\theta(W^*) = \frac{1}{4(1 + \sqrt{n})^2}.
     $$
     The maximum risk of the estimator with value $x/n$ is $1/(4n)$, which is larger.
5. (Mean of the normal distribution with known variance) Let $\sigma$ be a positive real number, $\Theta = \mathbb{R}$ and $u(\theta) = \theta$. In the sample model of size $n$ of the normal density $\varphi_{\theta,\sigma^2}$ the sample mean $\overline{X}_n$ is a minimax estimator, and $\operatorname{MSE}_\theta(\overline{X}_n) = \sigma^2/n$ for every $\theta$. Every normal prior density satisfies the risk condition, and $\overline{X}_n$ is not a Bayes estimator with respect to any of them.
:::

## 직관

추정량의 평균제곱오차는 모수마다 다릅니다. 어떤 추정량은 $\theta$가 작을 때 좋고 다른 추정량은 $\theta$가 $1/2$ 근처일 때 좋습니다. 그래서 "가장 좋은 추정량"을 말하려면 곡선 하나를 수 하나로 줄이는 방법을 정해야 합니다. 여기서는 두 가지를 봅니다. 하나는 사전밀도를 무게로 삼아 평균을 내는 것이고, 다른 하나는 가장 나쁜 값을 보는 것입니다. 앞의 수를 가장 작게 하는 것이 베이즈 추정량이고 뒤의 수를 가장 작게 하는 것이 최소최대 추정량입니다.

베이즈 추정량은 자료 하나마다 따로 구할 수 있습니다. 적분의 순서를 바꾸면 베이즈 위험은 $x$마다의 손실을 더한 것이 되고, $x$를 정하면 "사후밀도를 따르는 수를 상수 하나로 어림할 때 제곱오차의 평균을 가장 작게 하라"는 문제가 됩니다. 답은 평균입니다.

두 기준은 부등식 하나로 이어집니다. 평균은 최댓값을 넘지 못하므로, 어떤 사전밀도를 골라도 그 베이즈 위험의 최솟값은 모든 추정량의 최대 위험의 하한입니다. 모든 추정량에 관한 말을 사전밀도 하나로 증명하는 셈입니다. 이 하한에 닿는 추정량을 찾으면 그것이 최소최대 추정량입니다. 정규분포의 표본평균처럼 사전밀도 하나로는 닿지 않고, 점점 넓게 퍼진 사전밀도들로 하한을 밀어 올려야 하는 때도 있습니다.

## 증명

:::idea
(1)의 (ii)는 표본공간을 유한집합이나 콤팩트 집합으로 잘라 순서를 바꾼 뒤 단조인 열의 극한을 잡는다. (2)는 $x$마다 분산과 편향의 제곱으로 나누는 식을 사후밀도에 쓰고 $x$에 관해 더한다. (3)은 두 부등식을 잇는다. (4)는 평균제곱오차가 상수가 되도록 베타밀도를 고르고, (5)는 분산이 커지는 정규밀도들을 쓴다.
:::

:::hint[힌트 1]
확률변수 $Z$의 분산이 있으면 모든 실수 $c$에서 $\mathbb{E}((Z - c)^2) = \operatorname{Var}(Z) + (\mathbb{E}(Z) - c)^2$이다. $Z = u$, $c = W(x)$로 두고 사후밀도에 관한 기댓값을 생각한다.
:::

:::hint[힌트 2]
(1)의 (ii)의 연속형에서 $K = E_l(\mathcal{X})$ 위로 자르면 $W$가 유계이므로 $f_W$를 $(C + 2u^2)$과 $j$의 곱으로 누를 수 있다. $\theta$를 먼저 정하고 $x$로 적분한다.
:::

:::hint[힌트 3]
(4)에서는 $n\theta(1-\theta) + (a - 2a\theta)^2$이 상수가 되는 $a$를 찾는다.
:::

:::proof
연속형에서 $\mathcal{X}$나 $\Theta$ 위의 상자마다 적분가능한 함수는 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 $\mathcal{X} \frown \Theta$ 위의 함수로 보아도 상자마다 적분가능하다. $f_W$는 이런 함수들과 $j$의 합과 곱이므로 상자마다 적분가능하다. $x$나 $\theta$를 정한 단면도 그렇다. 이산형에서도 $x$마다 $f_W(x, \theta)$는 $\theta$의 함수로 상자마다 적분가능하다. $\mathcal{X} \frown \Theta$ 위의 함수 $f$에 대하여 $\theta \frown x$에서의 값이 $f(x \frown \theta)$인 함수를 $f^\sigma$로 쓴다.

**1의 증명.** (i) $\theta$를 정하고 $x$에 관해 더하거나 적분하면
$$
\int_{\mathcal{X}} f_W(x, \theta) = \operatorname{MSE}_\theta(W)\,\rho(\theta)
$$
이고, 가정에 의해 이것은 $\theta$의 함수로 상자마다 적분가능하다. 이산형에서는 [[conjugate-priors|사후분포와 켤레 사전밀도]]의 (2)의 (i)이 진술의 식이다. $\mathcal{X}$가 유한집합이면 $\operatorname{MSE}_\theta(W)$는 상자마다 적분가능한 함수 $(W(x) - u(\theta))^2p_\theta(x)$의 유한 합이다. 연속형에서는 $f_W^\sigma$가 단면 조건을 만족하므로 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)의 (ii)에 의해 $\int f_W^\sigma = \int_\Theta \operatorname{MSE}_\theta(W)\rho(\theta)\,d\theta$이고, [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)의 (i)에 의해 왼쪽은 $r(\rho, W)$이다.

(ii) $c = M(W)$가 실수인 경우만 보면 된다. 이산형에서 $F$가 $\mathcal{X}$의 유한 부분집합이면
$$
\begin{aligned}
&\sum_{x \in F} \int_\Theta f_W(x, \theta)\,d\theta \\
&\quad = \int_\Theta \sum_{x \in F} f_W(x, \theta)\,d\theta \\
&\quad \le \int_\Theta c\,\rho = c
\end{aligned}
$$
이다. [[sum-of-nonnegative-terms-over-a-set]]의 (2)의 (iii)에 의해 $r(\rho, W) \le c$이다.

연속형이라 하자. 자연수 $l$에 대하여 $K = E_l(\mathcal{X})$를 $\mathcal{X}$의 정해진 소진열의 $l$번째 집합이라 하고, $x \frown \theta$에서의 값이 $\chi_K(x)f_W(x, \theta)$인 함수를 $h_l$이라 하자. $K$는 $\mathcal{X}$의 사건이므로 $h_l$은 상자마다 적분가능하고 단면도 그렇다. $W$는 콤팩트 집합 $K$ 위에서 유계이므로 $K$에서 $2W^2 \le C$인 실수 $C \ge 0$이 있고
$$
\begin{aligned}
0 &\le h_l(x \frown \theta) \\
&\le \bigl(C + 2u(\theta)^2\bigr)\,j(x \frown \theta)
\end{aligned}
$$
이다. 오른쪽의 함수를 $g$라 하면 $g^\sigma$의 $\theta$에서의 단면의 적분은 $(C + 2u(\theta)^2)\rho(\theta)$이고 이것은 상자마다 적분가능하므로, $g^\sigma$는 단면 조건을 만족한다. 열린집합 위의 반복적분의 (2)의 (iii)에 의해 $h_l^\sigma$도 그렇고, (2)의 (ii)와 변수 바꾸기의 (6)의 (i)에 의해
$$
\begin{aligned}
&\int_{\mathcal{X} \frown \Theta} h_l \\
&\quad = \int_\Theta \Bigl(\int_{\mathcal{X}} \chi_K(x)f_W(x, \theta)\,dx\Bigr)d\theta \\
&\quad \le \int_\Theta c\,\rho = c
\end{aligned}
$$
이다. [[integral-on-an-open-set|열린집합 위의 적분]]의 (1)에 의해 $E_l(\mathcal{X})$는 $l$에 관해 커지고 합집합이 $\mathcal{X}$이므로, $h_l \le h_{l+1}$이고 모든 점에서 $h_l$은 $f_W$로 수렴한다. [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (3)의 (i)에 의해 $\int h_l$은 $r(\rho, W)$로 가므로 $r(\rho, W) \le c$이다.

**2의 증명.** 먼저 적분들이 정해지는지 본다. $x$마다
$$
\begin{aligned}
N(x) &= \int_\Theta u(\theta)\,p_\theta(x)\rho(\theta)\,d\theta, \\
L(x) &= \int_\Theta u(\theta)^2p_\theta(x)\rho(\theta)\,d\theta
\end{aligned}
$$
로 두자. 이산형에서는 $p_\theta(x) \le 1$이고 $|u| \le 1 + u^2$이므로 $(1 + u^2)\rho$로 눌러 둘 다 실수이다. 연속형에서는 $j$와 $u^2j$가 단면 조건을 만족하므로 그 합 $(1 + u^2)j$도 그렇고, $uj$는 이것으로 눌리므로 열린집합 위의 반복적분의 (2)의 (iii)에 의해 단면 조건을 만족한다. (2)의 (i)에 의해 $N$과 $L$은 $\mathcal{X}$에서 상자마다 적분가능하다. $m$이 연속이고 값이 모두 양수이므로 $1/m$은 연속이고, $W_\rho = N/m$은 상자마다 적분가능하다. 따라서 두 형에서 모두 $W_\rho$는 추정량이다.

$W$가 추정량이라 하자. $m(x) > 0$이면 $\mathbb{E}_{\rho_x}(u^2) = L(x)/m(x) < \infty$이므로 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (3)의 (iii)에 의해
$$
\begin{aligned}
&\int_\Theta f_W(x, \theta)\,d\theta \\
&= m(x)\,\mathbb{E}_{\rho_x}\bigl((u - W(x))^2\bigr) \\
&= V(x) + (W(x) - W_\rho(x))^2\,m(x)
\end{aligned}
$$
이다. 이산형에서 $m(x) = 0$이면 이 식의 양쪽이 모두 $0$이다. 실제로 $p_\theta(x)\rho(\theta)$는 $0$ 이상이고 적분이 $0$이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)과 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (1)에 의해 $\Theta$의 상자마다 영집합 밖에서 $0$이고, $f_W(x, \theta)$도 거기에서 $0$이므로 열린집합 위의 적분의 (6)의 (iv)에 의해 적분이 $0$이다.

이산형에서는 이 식을 $x$에 관해 더하면
$$
r(\rho, W) = \int_{\mathcal{X}} V + \int_{\mathcal{X}} (W - W_\rho)^2\,m
$$
이다. 연속형에서는 $V = L - N^2/m$이므로 $V$가 상자마다 적분가능하다. 또 $f_W \le 2W^2j + 2u^2j$이고, $W^2j$의 $x$에서의 단면의 적분은 $W(x)^2m(x)$로 상자마다 적분가능하므로 오른쪽은 단면 조건을 만족한다. 따라서 $f_W$도 단면 조건을 만족하고, 열린집합 위의 반복적분의 (2)의 (ii)에 의해 $r(\rho, W)$는 $x$에서의 값이 $\int_\Theta f_W(x, \theta)\,d\theta$인 함수의 적분이다. 같은 식이 나온다.

$W = W_\rho$로 두면 $r(\rho, W_\rho) = \int_{\mathcal{X}} V$이고, 진술의 등식이 나온다. 상수 $c = \mathbb{E}_\rho(u)$를 추정량으로 보면 $\operatorname{MSE}_\theta(c) = (c - u(\theta))^2$은 상자마다 적분가능하므로 (1)의 (i)에 의해 $r(\rho, c) = \operatorname{Var}_\rho(u) < \infty$이다. 등식에 의해 $r(\rho, W_\rho) \le r(\rho, c)$이다.

$r(\rho, W_\rho)$가 실수이므로 $W$가 베이즈 추정량인 것은 정확히 $\int_{\mathcal{X}} (W - W_\rho)^2m = 0$일 때이다. 이산형에서 이것은 모든 항이 $0$이라는 것이다. 연속형에서 적분이 $0$이면 $m$이 연속이고 양수이므로, 열린집합 위의 적분의 (7)의 (i)에 의해 $W - W_\rho$가 연속인 모든 점에서 $W = W_\rho$이다. 거꾸로 그런 모든 점에서 $W = W_\rho$이면, $W - W_\rho$가 불연속인 점 전체가 $\mathcal{X}$의 상자마다 영집합이므로 열린집합 위의 적분의 (6)의 (iv)에 의해 적분은 $0$이다.

**3의 증명.** (i) (2)와 (1)의 (ii)에 의해 $r(\rho, W_\rho) \le r(\rho, W) \le M(W)$이다.

(ii) (i)을 $\mathcal{Q}$의 모든 원소에 쓰고 상한을 잡으면 $c \le M(W)$이다. $M(W^*) \le c$이면 모든 $W$에서 $M(W^*) \le c \le M(W)$이고, $W = W^*$로 두면 $M(W^*) = c$이다.

(iii) $W^*$가 베이즈 추정량이므로 $r(\rho, W^*) = r(\rho, W_\rho)$이고, $\mathcal{Q} = \{\rho\}$로 두어 (ii)를 쓰면 된다. $\operatorname{MSE}_\theta(W^*)$가 실수 $c$로 일정하면 (1)의 (i)에 의해 $r(\rho, W^*) = \int_\Theta c\,\rho = c = M(W^*)$이다. 이산형이고 $m$의 값이 모두 양수라 하고, $W$도 최소최대 추정량이라 하자. 그러면
$$
\begin{aligned}
r(\rho, W) &\le M(W) = M(W^*) \\
&\le r(\rho, W^*)
\end{aligned}
$$
이므로 $W$도 베이즈 추정량이고, (2)에 의해 모든 $x$에서 $W(x) = W_\rho(x) = W^*(x)$이다.

**4의 증명.** (i) $b_{n,\theta}(x)$는 $\theta$에 관해 연속이고 $u$는 유계이므로 사후분포와 켤레 사전밀도의 (3)의 (i)에 의해 $\beta_{a,b}$는 위험 조건을 만족한다. 그 항목의 (6)에 의해 $m$의 값은 모두 양수이고 사후평균은 $(a + x)/(a + b + n)$이다. (2)에 의해 베이즈 추정량은 이것 하나이다. $x$에서의 값이 $x$인 확률변수는 [[binomial-distribution|이항분포]]를 따르므로 [[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (1)과 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)에 의해 평균이 $n\theta$, 분산이 $n\theta(1-\theta)$이다. 따라서 이 추정량의 분산은 $n\theta(1-\theta)/(a+b+n)^2$이고 편향은
$$
\frac{a + n\theta}{a + b + n} - \theta = \frac{a - (a + b)\theta}{a + b + n}
$$
이다. [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (1)을 쓴다.

(ii) $a = b = \sqrt{n}/2$로 두면 (i)의 추정량은 $W^*$이고
$$
\begin{aligned}
&n\theta(1-\theta) + \Bigl(\frac{\sqrt{n}}{2} - \sqrt{n}\,\theta\Bigr)^2 \\
&\quad = n\theta - n\theta^2 + \frac{n}{4} - n\theta + n\theta^2 \\
&\quad = \frac{n}{4}
\end{aligned}
$$
이다. $(n + \sqrt{n})^2 = n(1 + \sqrt{n})^2$이므로 평균제곱오차는 진술의 상수이다. (3)의 (iii)에 의해 $W^*$는 하나뿐인 최소최대 추정량이다. 값이 $x/n$인 추정량은 불편추정량이고 평균제곱오차가 $\theta(1-\theta)/n$이며, 이것은 $\theta = 1/2$에서 가장 큰 값 $1/(4n)$을 갖는다. $\sqrt{n} < 1 + \sqrt{n}$이므로 이 값이 더 크다.

**5의 증명.** $\varphi_{\theta,\sigma^2}$의 평균은 $\theta$, 분산은 $\sigma^2$이므로([[normal-distribution|정규분포]]의 (1)) 추정량의 편향과 평균제곱오차의 (3)의 (i)에 의해 모든 $\theta$에서 $\operatorname{MSE}_\theta(\overline{X}_n) = \sigma^2/n$이다.

$\mu_0$이 실수, $\tau$가 양수이고 $\rho = \varphi_{\mu_0,\tau^2}$라 하자. 사후분포와 켤레 사전밀도의 (8)에 의해 $\rho$는 적분 조건을 만족하고 $m$은 연속이며 값이 모두 양수이다. 정규분포의 (1)에 의해 $\int_{\mathbb{R}} \theta^2\rho(\theta)\,d\theta < \infty$이다. $p_\theta^{(n)}(x) \le C$인 실수 $C$가 있으므로
$$
0 \le \theta^2j(x \frown \theta) \le C\theta^2\rho(\theta)
$$
이고, 열린집합 위의 반복적분의 (3)에 의해 $u^2j$는 단면 조건을 만족한다. 따라서 $\rho$는 위험 조건을 만족한다. 모든 $x$에서 사후밀도의 분산은
$$
\kappa^2 = \Bigl(\frac{1}{\tau^2} + \frac{n}{\sigma^2}\Bigr)^{-1}
$$
이므로 (2)에 의해 $r(\rho, W_\rho) = \int_{\mathcal{X}} \kappa^2m = \kappa^2$이다.

$\kappa^2 < \sigma^2/n$이고, (1)의 (i)에 의해 $r(\rho, \overline{X}_n) = \sigma^2/n$이므로 $\overline{X}_n$은 $\rho$에 관한 베이즈 추정량이 아니다. $\mathcal{Q}$를 모든 양수 $\tau$에 대한 $\varphi_{0,\tau^2}$ 전체의 집합이라 하자. $\tau$를 크게 하면 $\kappa^2$이 $\sigma^2/n$에 얼마든지 가까워지므로 $\sup_{q \in \mathcal{Q}} r(q, W_q) = \sigma^2/n = M(\overline{X}_n)$이다. (3)의 (ii)에 의해 $\overline{X}_n$은 최소최대 추정량이다.
:::

## 예시와 반례

:::example[동전을 아홉 번 던질 때]
$n = 9$이면 최소최대 추정량은 $W^*(x) = (x + 3/2)/12$이고 평균제곱오차는 늘 $1/64$입니다. 앞면의 비율 $x/9$의 평균제곱오차는 $\theta(1-\theta)/9$이고 $\theta = 1/2$에서 $1/36$입니다. 가장 나쁜 경우만 보면 $W^*$가 낫습니다.

그러나 $\theta = 1/10$이면 $x/9$의 평균제곱오차는 $1/100$으로 $1/64$보다 작습니다. $\theta(1-\theta)/9 < 1/64$인 것은 정확히 $|\theta - 1/2| > \sqrt{7}/8$일 때입니다. 성공 확률이 $0$이나 $1$에 가깝다고 볼 까닭이 있으면 최소최대 추정량은 좋은 선택이 아닐 수 있습니다.
:::

:::example[포아송분포의 평균에서는 최대 위험이 모두 무한대이다]
$\Theta = (0, \infty)$이고 $u(\theta) = \theta$이며 [[poisson-distribution|포아송분포]] $\psi_\theta$의 크기 $n$인 표본을 본다고 합시다. 사전밀도 $\gamma_{a,\lambda}$에 관한 사후밀도는 $s = x(1) + \cdots + x(n)$일 때 $\gamma_{a+s,\,\lambda+n}$이고 그 분산은 $(a + s)/(\lambda + n)^2$입니다. [[conjugate-priors|사후분포와 켤레 사전밀도]]의 (2)의 (i)에 의해 $\sum_x s\,m(x) = \int_\Theta n\theta\,\gamma_{a,\lambda}(\theta)\,d\theta = na/\lambda$이므로 가장 작은 베이즈 위험은
$$
\frac{a + na/\lambda}{(\lambda + n)^2} = \frac{a}{\lambda(\lambda + n)}
$$
입니다. $a = 1$로 두고 $\lambda$를 $0$에 가깝게 하면 이 값은 얼마든지 커집니다. (3)의 (ii)에 의해 모든 추정량의 최대 위험이 $\infty$이고, 정의에 따라 모든 추정량이 최소최대 추정량입니다. 이 문제에서는 최소최대라는 기준이 아무것도 가려내지 못합니다.
:::

:::counterexample[평균제곱오차가 상수인 추정량]
(3)의 (iii)에서 베이즈 추정량이라는 가정을 빼고 평균제곱오차가 상수라는 것만 남기면 결론이 성립하지 않습니다. (5)의 모형에서 $n \ge 2$일 때 첫 관측값 $X_1$의 평균제곱오차는 $\theta$가 무엇이든 $\sigma^2$입니다. 이것은 표본평균의 최대 위험 $\sigma^2/n$보다 크므로 $X_1$은 최소최대 추정량이 아닙니다.
:::

:::counterexample[균등한 사전밀도의 베이즈 추정량]
(4)에서 $n = 9$이고 사전밀도가 $\beta_{1,1}$, 곧 $(0, 1)$에서 값이 $1$인 상수함수라 합시다. 베이즈 추정량은 $(1 + x)/11$이고, $\theta = 1/2$에서 평균제곱오차는 $(9/4)/121 = 9/484$입니다. 이것은 $1/64$보다 크므로 이 추정량은 최소최대 추정량이 아닙니다. 모든 모수에 같은 무게를 두는 것과 가장 나쁜 모수에 대비하는 것은 다른 일입니다.
:::

## 확인 질문

:::check[앞면의 비율 $x/n$은 $(0, 1)$ 위의 어떤 사전밀도에 관한 베이즈 추정량일까요?]
아닙니다. $x = 0$일 때를 봅시다. 모든 $\theta \in (0, 1)$에서 $b_{n,\theta}(0) = (1-\theta)^n > 0$이므로 $m(0) > 0$이고, 사후평균 $W_\rho(0)$은 $(0, 1)$ 위의 밀도의 평균이므로 $0$보다 큽니다. (2)에 의해 베이즈 추정량은 $x = 0$에서 이 양수를 값으로 가져야 하는데 $x/n$의 값은 $0$입니다.
:::

:::check[(4)에서 모수 집합을 $[0, 1]$로 넓히면 최소최대 추정량이 달라질까요?]
달라지지 않습니다. $\theta = 0$과 $\theta = 1$에서도 (4)의 계산은 그대로이므로 $W^*$의 평균제곱오차는 같은 상수입니다. 다른 추정량 $W$의 최대 위험은 모수 집합을 넓히면 그대로이거나 커집니다. $W \ne W^*$이면 $(0, 1)$에서 이미 최대 위험이 그 상수보다 큽니다.
:::

:::check[사후평균이 베이즈 추정량인 것은 제곱오차를 쓰기 때문일까요?]
네. (2)의 증명은 제곱의 평균을 분산과 편향의 제곱으로 나누는 식에 기댑니다. 오차를 재는 방법을 바꾸면 $x$마다 풀어야 하는 문제가 바뀝니다. 예를 들어 오차의 절댓값의 평균을 가장 작게 하는 문제라면, 사후밀도가 대칭이 아닐 때 평균이 답이 아닐 수 있습니다.
:::
