---
title: 추정량의 편향과 평균제곱오차
title_en: Bias and Mean Squared Error of Estimators
aliases: [추정량, 편향, 불편추정량, 비편향추정량, 평균제곱오차, 일치추정량, 일치성, estimator, bias, unbiased estimator, mean squared error, consistent estimator]
kind: theorem
field: statistics
msc: ["62F10", "62F12"]
level: undergrad
summary: 모수에 따라 정해지는 수를 자료로 어림하는 통계량을 추정량이라 하고, 그 편향과 평균제곱오차와 일치성을 정한다. 평균제곱오차가 분산과 편향의 제곱의 합임을 보이고, 불편추정량에 상수를 곱해 평균제곱오차를 가장 작게 하는 상수를 구한다. 표본평균과 표본분산이 불편추정량임을 이산형과 연속형에서 함께 증명하고, 불편추정량이 없는 양의 예를 든다.
requires: [statistical-model, expectation, variance, linearity-of-expectation, markov-inequality-for-random-variables, convergence-in-probability, sample-variance, variance-of-a-sum, independent-random-variables, integral-on-an-open-set, probability-density-on-an-open-set, expectation-with-respect-to-a-density, independence-and-samples-with-densities, normal-sample-theorem, expectation-from-distribution, binomial-distribution, extended-nonnegative-reals, gamma-function, gamma-functional-equation, change-of-variables-on-open-sets]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "7.1절, Definition 7.1–7.3 (p.54); 7.2절, Theorem 7.6, Theorem 7.8, Theorem 7.9 (p.55–56); 7.3절, Example 7.15, Example 7.18, Example 7.19 (p.58), Remark 7.20 (p.60); 10.3절, Example 10.12 (p.79)"
    checked: original
    note: "Definition 7.1–7.3 이 추정량, 편향, 평균제곱오차, 일치성을 정한다. 이 항목의 일치성은 사건이 아닌 집합의 확률을 쓰지 않도록 포함되는 사건의 확률로 적는다. Theorem 7.6 이 (1), Theorem 7.8 이 (4)의 (ii)이다. Theorem 7.9 는 표본분산의 불편성과 n 으로 나눈 것의 편향을 적고, (3)의 (ii)가 이것이다. Example 7.15 는 정규표본에서 표본분산에 곱할 가장 좋은 상수를 구한다. (2)는 그 계산에서 분포에 매이지 않는 부분을 적은 것이다. 예시 '정규표본의 분산을 추정할 때 나누는 수'는 Example 7.15 와 같은 대상이다. Example 7.18 이 (5)의 이항분포의 경우이다. 출처는 기댓값이 p 의 다항식이어서 p 가 0 으로 갈 때 유계인데 1/p 는 그렇지 않다고 하고, (5)도 유계라는 것을 쓴다. 반례 '불편추정량이지만 일치하지 않는 경우'는 Example 7.19 와, 반례 '자료를 보지 않는 추정량'은 Remark 7.20 의 상수인 추정량과 같은 대상이다. Remark 7.20 의 (ii)는 불편성이 함수를 씌우면 보존되지 않는다는 것으로 첫 확인 질문과 같은 내용이다. 셋째 확인 질문은 Theorem 7.8 의 조건이 필요조건이 아니라고 출처가 적는 것과 같다. Example 10.12(p.79)는 0 과 1 로 된 자료의 표본분산이 p(1 − p) 의 불편추정량이라는 것이고, 예시 '동전 던지기의 표본분산'과 같은 대상이다."
  - ref: statproofbook
    loc: "Definition: D/est-bias, D/mse; Proof: mse-bnv (Partition of the mean squared error into bias and variance), resvar-bias, resvar-unb"
    checked: original
    note: "평균제곱오차가 분산과 편향의 제곱의 합이라는 (1)의 식을 증명한다. 이 항목은 평균제곱오차가 유한한 것과 분산이 있는 것이 같다는 말을 더한다. resvar-bias 와 resvar-unb 는 정규표본에서 제곱의 합을 n 으로 나눈 것의 기댓값이 (n − 1)σ²/n 이고 n − 1 로 나누면 불편이라는 것으로, (3)의 (ii)에 해당한다."
  - ref: kolesar-eco517-lecture-notes
    loc: "3강 1절, Example 2 (p.3), Example 5 (p.5); 2절, Example 7 (p.8–9), Example 8 과 편향·분산에 관한 문단 (p.10)"
    checked: original
    note: "Example 2 는 평균제곱오차를 편향의 제곱과 분산으로 나누며 (1)과 같다. Example 7 은 표본평균과 표본분산이 불편이라는 것이고, Example 8 은 베르누이 표본에서 1/p 의 불편추정량이 없다는 것으로 (5)와 같은 종류의 사실이다. 출처는 1/p 가 다항식이 아니라는 것을 쓴다. Example 5 는 자료를 보지 않고 늘 1 이라 하는 추정량을 다루며, 반례 '자료를 보지 않는 추정량'과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2026-12-29
---

:::statement
통계모형, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 통계량, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, 표본의 모형 $\mathcal{X}^n$, $p_\theta^{(n)}$, $X_i$는 [[statistical-model|통계모형과 통계량]]의 것이다. 기댓값과 분산이 있다는 것은 이산형에서 [[expectation|기댓값]]과 [[variance|분산]]의 것이고, 연속형에서 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 연속형의 사건은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이다. $[0, \infty]$는 [[extended-nonnegative-reals]]의 것이다. $(p_\theta)$는 통계모형이고, $u : \Theta \to \mathbb{R}$는 함수이다. $u(\theta)$를 **추정할 양**이라 한다.

**추정량.** 실숫값 통계량 $W : \mathcal{X} \to \mathbb{R}$를 $u$의 **추정량**(estimator)이라 한다. 연속형에서는 상자마다 적분가능한 $W$만 추정량이라 한다. $W$는 $\theta$와 $u$를 쓰지 않고 정한 함수 하나이다.

**편향과 불편추정량.** $\theta \in \Theta$에서 $W$의 기댓값이 있을 때
$$
\operatorname{Bias}_\theta(W) = \mathbb{E}_\theta(W) - u(\theta)
$$
를 $\theta$에서 $W$의 **편향**(bias)이라 한다. 모든 $\theta \in \Theta$에서 $W$의 기댓값이 있고 $\operatorname{Bias}_\theta(W) = 0$일 때 $W$를 $u$의 **불편추정량**(unbiased estimator)이라 한다.

**평균제곱오차.** $\theta \in \Theta$마다
$$
\begin{aligned}
&\operatorname{MSE}_\theta(W) \\
&\quad = \mathbb{E}_\theta\bigl((W - u(\theta))^2\bigr) \in [0, \infty]
\end{aligned}
$$
를 $\theta$에서 $W$의 **평균제곱오차**(mean squared error)라 한다. 두 기호는 $u$에도 따르지만, $u$를 정해 두고 쓰므로 적지 않는다.

**일치성.** $n_0$이 자연수이고, $n \ge n_0$인 자연수 $n$마다 모수 집합이 같은 $\Theta$인 통계모형과 거기에서의 $u$의 추정량 $W_n$이 정해져 있다고 하자. $n$번째 모형의 확률을 $P_{n,\theta}$로 쓴다. 모든 $\theta \in \Theta$와 모든 양수 $\varepsilon$, $\delta$에 대하여 $n_0$ 이상의 자연수 $N$이 있어, $n \ge N$인 모든 $n$과 $\{|W_n - u(\theta)| \ge \varepsilon\}$에 포함되는 모든 사건 $A$에서 $P_{n,\theta}(A) \le \delta$일 때, $(W_n)$이 $u$에 **일치한다**(consistent)고 한다. $N$은 $A$에 따르지 않는다. 모형이 모두 이산형이면 이것은 모든 $\theta$에서 $W_n$이 $u(\theta)$로 [[convergence-in-probability|확률수렴]]한다는 것과 같다.

다음이 성립한다.

1. (분산과 편향) $W$가 $u$의 추정량이고 $\theta \in \Theta$라 하자. $\operatorname{MSE}_\theta(W) < \infty$인 것은 정확히 $\theta$에서 $W$의 분산이 있을 때이고, 그때
   $$
   \begin{aligned}
   &\operatorname{MSE}_\theta(W) \\
   &\quad = \operatorname{Var}_\theta(W) + \operatorname{Bias}_\theta(W)^2
   \end{aligned}
   $$
   이다. 특히 분산이 있는 불편추정량의 평균제곱오차는 분산이다.
2. (상수를 곱하기) $W$가 $u$의 불편추정량이고 모든 $\theta$에서 $W$의 분산이 있다고 하자.
   - (i) $\theta \in \Theta$이고 $v = \operatorname{Var}_\theta(W)$, $a = u(\theta)$라 하면, 모든 실수 $c$에서 $\operatorname{MSE}_\theta(cW) = c^2v + (c - 1)^2a^2$이다. $a^2 + v > 0$이면 이 값은 정확히
     $$
     c = \frac{a^2}{a^2 + v}
     $$
     에서 가장 작고, 그 가장 작은 값은 $a^2v/(a^2 + v)$이다. $a^2 + v = 0$이면 모든 $c$에서 $0$이다. $a^2/(a^2 + v)$는 $\theta$에 따라 다를 수 있다.
   - (ii) $\theta$에 따르지 않는 실수 $r \ge 0$이 있어 모든 $\theta$에서 $\operatorname{Var}_\theta(W) = r\,u(\theta)^2$이라 하자. 그러면 모든 $\theta$와 모든 실수 $c$에서
     $$
     \begin{aligned}
     &\operatorname{MSE}_\theta\Bigl(\frac{1}{1 + r}W\Bigr) \\
     &\quad = \frac{r}{1 + r}\,u(\theta)^2 \\
     &\quad \le \operatorname{MSE}_\theta(cW)
     \end{aligned}
     $$
     이다.
3. (표본평균과 표본분산) $h : \mathcal{X} \to \mathbb{R}$가 추정량이고 모든 $\theta$에서 $h$의 분산이 있다고 하자. $\mu(\theta) = \mathbb{E}_\theta(h)$, $v(\theta) = \operatorname{Var}_\theta(h)$로 두고, 크기 $n$인 표본의 모형에서 $Y_i = h \circ X_i$, $\bar{h}_n = \tfrac1n(Y_1 + \cdots + Y_n)$이라 하자.
   - (i) $\bar{h}_n$은 $\mu$의 불편추정량이고, 그 평균제곱오차는 $v(\theta)/n$이다.
   - (ii) $n \ge 2$이면
     $$
     V_n = \frac{1}{n - 1}\sum_{i=1}^{n} (Y_i - \bar{h}_n)^2
     $$
     은 $v$의 불편추정량이다. $n - 1$ 대신 $n$으로 나눈 $\tfrac{n-1}{n}V_n$의 기댓값은 $\tfrac{n-1}{n}v(\theta)$이고, $v$의 추정량으로서 편향은 $-v(\theta)/n$이다.
4. (평균제곱오차와 일치성)
   - (i) $W$가 $u$의 추정량이고 $\varepsilon > 0$이며 $A$가 $\{|W - u(\theta)| \ge \varepsilon\}$에 포함되는 사건이면, $[0, \infty]$에서 $\varepsilon^2P_\theta(A) \le \operatorname{MSE}_\theta(W)$이다.
   - (ii) 일치성의 정의의 $W_n$에 대하여, 모든 $\theta$에서 $n$번째 모형에서의 평균제곱오차 $\operatorname{MSE}_{n,\theta}(W_n)$이 $n$이 커질 때 $0$으로 수렴하면 $(W_n)$은 $u$에 일치한다. 모든 $n$과 $\theta$에서 $W_n$의 분산이 있으면, 이 가정은 모든 $\theta$에서 $W_n$의 편향과 분산이 모두 $0$으로 수렴한다는 것과 같다.
   - (iii) (3)의 $(\bar{h}_n)$은 $\mu$에 일치한다.
5. (불편추정량이 없는 양) $W$가 $u$의 불편추정량이고 실수 $L$이 있어 모든 $x \in \mathcal{X}$에서 $|W(x)| \le L$이면, 모든 $\theta$에서 $|u(\theta)| \le L$이다. 따라서 $\mathcal{X}$가 유한집합인 이산형 통계모형에서 $u$가 $\Theta$ 위에서 유계가 아니면 $u$의 불편추정량은 없다. 특히 $\Theta = (0, 1)$이고 $p_\theta$가 성공 확률이 $\theta$인 [[binomial-distribution|베르누이 분포]]일 때, 크기 $n$인 표본의 모형에는 $n$이 무엇이든 $u(\theta) = 1/\theta$의 불편추정량이 없다.
:::

:::english
Statistical models, discrete type, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, statistics, $P_\theta$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$, and the sample model with $\mathcal{X}^n$, $p_\theta^{(n)}$, $X_i$ are those of the entry on statistical models. Having an expectation or a variance is meant as in the entries on expectation and variance for discrete type, and as in the entry on expectation with respect to a density for continuous type. Integrability on every box is that of the entry on integrals over open sets, and events for continuous type are those of the entry on probability densities on open sets. $[0, \infty]$ is that of the entry on the extended nonnegative reals. Let $(p_\theta)$ be a statistical model and $u : \Theta \to \mathbb{R}$ a function. We call $u(\theta)$ the **quantity to be estimated**.

**Estimators.** A real-valued statistic $W : \mathcal{X} \to \mathbb{R}$ is called an **estimator** of $u$. For continuous type only those $W$ that are integrable on every box are called estimators. $W$ is one function, defined without using $\theta$ or $u$.

**Bias and unbiased estimators.** If $W$ has an expectation at $\theta \in \Theta$, then
$$
\operatorname{Bias}_\theta(W) = \mathbb{E}_\theta(W) - u(\theta)
$$
is called the **bias** of $W$ at $\theta$. If for every $\theta \in \Theta$ the expectation of $W$ exists and $\operatorname{Bias}_\theta(W) = 0$, then $W$ is called an **unbiased estimator** of $u$.

**Mean squared error.** For each $\theta \in \Theta$,
$$
\begin{aligned}
&\operatorname{MSE}_\theta(W) \\
&\quad = \mathbb{E}_\theta\bigl((W - u(\theta))^2\bigr) \in [0, \infty]
\end{aligned}
$$
is called the **mean squared error** of $W$ at $\theta$. Both symbols also depend on $u$, which is fixed in advance and therefore not written.

**Consistency.** Let $n_0$ be a natural number, and for each natural number $n \ge n_0$ let a statistical model with the same parameter space $\Theta$ and an estimator $W_n$ of $u$ in it be given. Write $P_{n,\theta}$ for the probability of the $n$-th model. If for every $\theta \in \Theta$ and all positive numbers $\varepsilon$, $\delta$ there is a natural number $N \ge n_0$ such that $P_{n,\theta}(A) \le \delta$ for every $n \ge N$ and every event $A$ contained in $\{|W_n - u(\theta)| \ge \varepsilon\}$, then $(W_n)$ is said to be **consistent** for $u$. Here $N$ does not depend on $A$. If all the models are of discrete type, this is the same as saying that for every $\theta$ the $W_n$ converge in probability to $u(\theta)$.

The following hold.

1. (Variance and bias) Let $W$ be an estimator of $u$ and $\theta \in \Theta$. Then $\operatorname{MSE}_\theta(W) < \infty$ exactly when $W$ has a variance at $\theta$, and in that case
   $$
   \begin{aligned}
   &\operatorname{MSE}_\theta(W) \\
   &\quad = \operatorname{Var}_\theta(W) + \operatorname{Bias}_\theta(W)^2.
   \end{aligned}
   $$
   In particular, the mean squared error of an unbiased estimator with a variance is its variance.
2. (Multiplying by a constant) Let $W$ be an unbiased estimator of $u$ having a variance at every $\theta$.
   - (i) Let $\theta \in \Theta$, $v = \operatorname{Var}_\theta(W)$ and $a = u(\theta)$. Then $\operatorname{MSE}_\theta(cW) = c^2v + (c - 1)^2a^2$ for every real $c$. If $a^2 + v > 0$, this value is smallest exactly at
     $$
     c = \frac{a^2}{a^2 + v},
     $$
     and the smallest value is $a^2v/(a^2 + v)$. If $a^2 + v = 0$, it is $0$ for every $c$. The number $a^2/(a^2 + v)$ may depend on $\theta$.
   - (ii) Suppose there is a real number $r \ge 0$ independent of $\theta$ with $\operatorname{Var}_\theta(W) = r\,u(\theta)^2$ for every $\theta$. Then for every $\theta$ and every real $c$
     $$
     \begin{aligned}
     &\operatorname{MSE}_\theta\Bigl(\frac{1}{1 + r}W\Bigr) \\
     &\quad = \frac{r}{1 + r}\,u(\theta)^2 \\
     &\quad \le \operatorname{MSE}_\theta(cW).
     \end{aligned}
     $$
3. (Sample mean and sample variance) Let $h : \mathcal{X} \to \mathbb{R}$ be an estimator having a variance at every $\theta$. Put $\mu(\theta) = \mathbb{E}_\theta(h)$ and $v(\theta) = \operatorname{Var}_\theta(h)$, and in the model of samples of size $n$ let $Y_i = h \circ X_i$ and $\bar{h}_n = \tfrac1n(Y_1 + \cdots + Y_n)$.
   - (i) $\bar{h}_n$ is an unbiased estimator of $\mu$, and its mean squared error is $v(\theta)/n$.
   - (ii) If $n \ge 2$, then
     $$
     V_n = \frac{1}{n - 1}\sum_{i=1}^{n} (Y_i - \bar{h}_n)^2
     $$
     is an unbiased estimator of $v$. The expectation of $\tfrac{n-1}{n}V_n$, obtained by dividing by $n$ instead of $n - 1$, is $\tfrac{n-1}{n}v(\theta)$, and its bias as an estimator of $v$ is $-v(\theta)/n$.
4. (Mean squared error and consistency)
   - (i) If $W$ is an estimator of $u$, $\varepsilon > 0$, and $A$ is an event contained in $\{|W - u(\theta)| \ge \varepsilon\}$, then $\varepsilon^2P_\theta(A) \le \operatorname{MSE}_\theta(W)$ in $[0, \infty]$.
   - (ii) For $W_n$ as in the definition of consistency, if for every $\theta$ the mean squared error $\operatorname{MSE}_{n,\theta}(W_n)$ in the $n$-th model converges to $0$ as $n$ grows, then $(W_n)$ is consistent for $u$. If $W_n$ has a variance for all $n$ and $\theta$, this assumption is the same as saying that for every $\theta$ both the bias and the variance of $W_n$ converge to $0$.
   - (iii) The $(\bar{h}_n)$ of (3) is consistent for $\mu$.
5. (Quantities without unbiased estimators) If $W$ is an unbiased estimator of $u$ and there is a real number $L$ with $|W(x)| \le L$ for all $x \in \mathcal{X}$, then $|u(\theta)| \le L$ for all $\theta$. Hence, in a statistical model of discrete type with $\mathcal{X}$ finite, if $u$ is not bounded on $\Theta$ then $u$ has no unbiased estimator. In particular, if $\Theta = (0, 1)$ and $p_\theta$ is the Bernoulli distribution with success probability $\theta$, then in the model of samples of size $n$, whatever $n$ is, there is no unbiased estimator of $u(\theta) = 1/\theta$.
:::

## 직관

저울 하나로 같은 물건의 무게를 여러 번 잰다고 합시다. 영점이 맞지 않으면 눈금은 평균해서 진짜 무게보다 늘 얼마쯤 크거나 작습니다. 이 치우침이 편향입니다. 영점이 맞아도 잴 때마다 눈금은 조금씩 흔들립니다. 이 흔들림이 분산입니다. 평균제곱오차는 진짜 무게와 눈금의 차이를 제곱해 평균 낸 것이고, (1)은 그것이 흔들림과 치우침의 제곱을 더한 것과 같다고 말합니다. 눈금 하나가 추정량의 값 하나에, 진짜 무게가 $u(\theta)$에 해당합니다. 자료를 가진 사람은 눈금만 보고 진짜 무게는 보지 못합니다.

치우치지 않은 것이 언제나 가장 좋지는 않습니다. 분산이 양수인 불편추정량에 $1$보다 조금 작은 수를 곱하면 치우침이 생길 수 있지만 흩어짐이 줄어듭니다. 편향은 제곱해서 더하므로 처음에는 늘어나는 양이 아주 작고, 줄어드는 분산이 더 큽니다. (2)가 그 균형점을 정확히 찾습니다. 문제는 균형점이 모르는 수 $\theta$에 따라 달라질 수 있다는 것입니다. (2)의 (ii)는 다행히 그렇지 않은 경우입니다.

표본분산에서 $n - 1$로 나누는 까닭은 $\bar{h}_n$이 자료에 맞추어 움직이기 때문입니다. 자료의 흩어짐을 진짜 평균 대신 자료의 평균에서 재면 조금 작게 나옵니다. 모자라는 양은 평균해서 정확히 $v(\theta)$ 하나만큼이고, $n$ 대신 $n - 1$로 나누면 그것이 메워집니다.

일치성은 관측을 늘리면 추정이 맞아 간다는 말입니다. 연속형에서는 $\{|W_n - u(\theta)| \ge \varepsilon\}$이 사건이 아닐 수 있어서, 그 안에 드는 사건의 확률이 모두 작다고 적었습니다. 이 항목의 일치성은 확률수렴의 꼴입니다. 확률 $1$로 수렴한다는 더 강한 꼴은 하나의 공간 위의 무한 독립열에 관한 말인데, 여기서는 $n$마다 모형이 따로 있으므로 진술하지 않습니다. 그런 무한 독립열은 뒤의 강의의 [[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]]이 σ-대수 위의 확률공간에서, 그 항목의 조건 (L)을 가정하여 만듭니다.

## 증명

:::idea
$W - u(\theta)$를 하나의 확률변수로 보면 (1)은 "제곱의 기댓값 = 분산 + 기댓값의 제곱"입니다. (2)는 $c$에 관한 이차식의 최솟값이고, (3)의 (ii)는 편차의 제곱합을 $\sum Y_i^2 - n\bar{h}_n^2$으로 고쳐 항마다 기댓값을 셈합니다. (4)는 마르코프 부등식입니다.
:::

:::hint[힌트 1]
$\mathbb{E}(Z^2) = \operatorname{Var}(Z) + \mathbb{E}(Z)^2$에 $Z = W - u(\theta)$를 넣어 보세요. $\operatorname{Var}(Z)$와 $\operatorname{Var}(W)$는 어떤 관계인가요?
:::

:::hint[힌트 2]
$\bar{h}_n^2$의 기댓값은 $\bar{h}_n$의 분산과 기댓값을 알면 나옵니다. $\bar{h}_n$의 분산은 얼마인가요?
:::

:::hint[힌트 3]
(5)에서는 유한집합 위의 함수가 유계라는 것만 쓰면 됩니다. $\theta$를 $0$에 가깝게 보내면 $1/\theta$는 어떻게 되나요?
:::

:::proof
일치성의 정의의 마지막 말을 먼저 보자. 이산형에서는 $B = \{|W_n - u(\theta)| \ge \varepsilon\}$ 자신이 사건이고, $B$에 포함되는 모든 $A$에서 $P_{n,\theta}(A) \le P_{n,\theta}(B)$이다. 따라서 정의의 조건은 $n \ge N$에서 $P_{n,\theta}(B) \le \delta$라는 것이고, 이것이 모든 $\delta$에서 성립한다는 것은 $P_{n,\theta}(B)$가 $0$으로 수렴한다는 것이다.

**1의 증명.** $a = u(\theta)$로 둔다. 연속형이면 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (3)의 (iii)을 $c = a$에 쓴 것이다.

이산형이면 $Z = W - a$로 둔다. $\operatorname{MSE}_\theta(W) = \mathbb{E}_\theta(Z^2) < \infty$라는 것은 $Z$의 분산이 있다는 것이고, $W = Z + a$이므로 [[variance|분산]]의 (1)의 (iii)에 의해 $W$의 분산이 있다는 것과 같다. 그때 분산의 (3)에 의해 $\operatorname{Var}_\theta(Z) = \operatorname{Var}_\theta(W)$이고, [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해 $\mathbb{E}_\theta(Z) = \mathbb{E}_\theta(W) - a = \operatorname{Bias}_\theta(W)$이다. 분산의 (2)를 $Z$에 쓰면 $\mathbb{E}_\theta(Z^2) = \operatorname{Var}_\theta(Z) + \mathbb{E}_\theta(Z)^2$이고, 이것이 얻을 식이다.

**2의 증명.** (i): $cW$의 분산은 $c^2v$이고(분산의 (3), 연속형에서는 밀도에 관한 기댓값의 (3)의 (ii)) 기댓값은 $ca$이므로 편향은 $(c - 1)a$이다. (1)에 의해 $\operatorname{MSE}_\theta(cW) = c^2v + (c - 1)^2a^2$이다. $s = a^2 + v > 0$이면
$$
\begin{aligned}
&c^2v + (c - 1)^2a^2 \\
&\quad = sc^2 - 2a^2c + a^2 \\
&\quad = s\Bigl(c - \frac{a^2}{s}\Bigr)^2 + a^2 - \frac{a^4}{s}
\end{aligned}
$$
이고 $a^2 - a^4/s = a^2(s - a^2)/s = a^2v/s$이다. 제곱은 $c = a^2/s$에서만 $0$이므로 결론을 얻는다. $s = 0$이면 $a^2 \ge 0$이고 $v \ge 0$이므로 $a = 0$, $v = 0$이고 식의 값은 $0$이다.

(ii): $\theta$를 잡고 (i)의 기호를 쓰면 $v = ra^2$이다. $a \ne 0$이면 $s = (1 + r)a^2 > 0$이고 $a^2/s = 1/(1 + r)$, $a^2v/s = ra^2/(1 + r)$이므로 (i)이 결론이다. $a = 0$이면 $v = 0$이고 모든 $c$에서 평균제곱오차가 $0$이므로 결론의 두 쪽이 모두 $0$이다.

**3의 증명.** $\theta$를 잡고 $\mu = \mu(\theta)$, $v = v(\theta)$로 쓴다. 표본의 모형에서의 기댓값과 분산을 $\mathbb{E}$, $\operatorname{Var}$로 쓴다.

이산형이면 [[statistical-model|통계모형과 통계량]]의 (5)의 (i)에 의해 $X_1, \dots, X_n$은 서로 독립이고 모두 $(\mathcal{X}, p_\theta)$를 따른다. [[independent-random-variables|독립인 확률변수]]의 (4)에 의해 $Y_1, \dots, Y_n$은 서로 독립이고 쌍마다 독립이다. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)에 의해 모든 $i$에서 $\mathbb{E}(Y_i^2) = \mathbb{E}_\theta(h^2) < \infty$, $\mathbb{E}(Y_i) = \mu$이고, 따라서 $\operatorname{Var}(Y_i) = v$이다. [[variance-of-a-sum|합의 분산]]의 (4)의 (iii)에 의해 $\mathbb{E}(\bar{h}_n) = \mu$, $\operatorname{Var}(\bar{h}_n) = v/n$이다. $n \ge 2$이면 [[sample-variance|표본분산]]의 (2)에 의해 $\mathbb{E}(V_n) = v$이다.

연속형이면 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (5)의 (ii)에 의해 $Y_i$와 $Y_i^2 = h^2 \circ X_i$는 상자마다 적분가능하고 $\mathbb{E}(Y_i) = \mu$, $\mathbb{E}(Y_i^2) = \mathbb{E}_\theta(h^2) = v + \mu^2$이다. 그 항목의 (6)의 (i)에 의해 $\mathbb{E}(\bar{h}_n) = \mu$, $\operatorname{Var}(\bar{h}_n) = v/n$이고, 따라서 $\mathbb{E}(\bar{h}_n^2) = v/n + \mu^2$이다. $n \ge 2$라 하자. $V_n$은 상자마다 적분가능한 함수의 합과 곱으로 만들어졌으므로 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv)). 점마다 $Y_1 + \cdots + Y_n = n\bar{h}_n$이므로
$$
\begin{aligned}
(n - 1)V_n &= \sum_{i=1}^{n} \bigl(Y_i^2 - 2\bar{h}_nY_i + \bar{h}_n^2\bigr) \\
&= \sum_{i=1}^{n} Y_i^2 - n\bar{h}_n^2
\end{aligned}
$$
이다. 오른쪽의 모든 항은 기댓값이 있으므로 밀도에 관한 기댓값의 (1)의 (iii)에 의해
$$
\begin{aligned}
&(n - 1)\,\mathbb{E}(V_n) \\
&\quad = n(v + \mu^2) - n\Bigl(\frac{v}{n} + \mu^2\Bigr) \\
&\quad = (n - 1)v
\end{aligned}
$$
이고 $\mathbb{E}(V_n) = v$이다.

$\theta$는 아무 모수이므로 두 형 모두에서 $\bar{h}_n$은 $\mu$의, $V_n$은 $v$의 불편추정량이다. (1)에 의해 $\bar{h}_n$의 평균제곱오차는 $v/n$이다. $\tfrac{n-1}{n}V_n$의 기댓값은 $\tfrac{n-1}{n}v$이고 편향은 $\tfrac{n-1}{n}v - v = -v/n$이다.

**4의 증명.** (i): $A$의 점에서 $(W - u(\theta))^2 \ge \varepsilon^2$이다. 이산형이면 $P_\theta(A) \le P_\theta(|W - u(\theta)| \ge \varepsilon)$이고, [[markov-inequality-for-random-variables|확률변수의 마르코프 부등식]]의 (3)을 $W - u(\theta)$와 $k = 2$에 쓴다. 연속형이면 밀도에 관한 기댓값의 (8)의 (i)을 $(W - u(\theta))^2$과 $c = \varepsilon^2$에 쓴다.

(ii): $\theta$와 양수 $\varepsilon$, $\delta$를 잡자. $N$을 $n \ge N$인 모든 $n$에서 $\operatorname{MSE}_{n,\theta}(W_n) \le \delta\varepsilon^2$이도록 잡으면, (i)에 의해 $\{|W_n - u(\theta)| \ge \varepsilon\}$에 포함되는 모든 사건 $A$에서 $P_{n,\theta}(A) \le \delta$이다. 뒤의 말은 (1)에서 나온다. 평균제곱오차는 $0$ 이상인 두 수, 분산과 편향의 제곱의 합이므로, $0$으로 수렴하는 것은 정확히 두 수가 모두 $0$으로 수렴할 때이다.

(iii): (3)의 (i)에 의해 $\bar{h}_n$의 평균제곱오차는 $v(\theta)/n$이고 $n$이 커질 때 $0$으로 수렴한다. (ii)를 쓴다.

**5의 증명.** $|W| \le L$이면 모든 $\theta$에서 $|u(\theta)| = |\mathbb{E}_\theta(W)| \le L$이다. 이산형에서는 기댓값의 선형성의 (4)이고, 연속형에서는 밀도에 관한 기댓값의 (1)의 (i)과 (iii)에서 $|\mathbb{E}_\theta(W)| \le \mathbb{E}_\theta(|W|) \le \mathbb{E}_\theta(L) = L$이다. $\mathcal{X}$가 유한집합이면 모든 추정량 $W$는 유계이므로, 불편추정량이 있으면 $u$는 유계이다. 베르누이 분포의 표본공간은 $\{0, 1\}$이고 크기 $n$인 표본의 표본공간 $\{0, 1\}^n$도 유한집합이다. $\theta = 1/m$($m \ge 2$인 자연수)에서 $1/\theta = m$이므로 $1/\theta$는 $(0, 1)$에서 유계가 아니다.
:::

## 예시와 반례

:::example[지수분포의 평균을 추정하고 조금 줄이기]
$\Theta = (0, \infty)$, $\mathcal{X} = (0, \infty)$이고 $p_\lambda(x) = \lambda\exp(-\lambda x)$라 합시다. 자연수 또는 $0$인 $m$에서, $s = \lambda x$로 변수를 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)) [[gamma-function|감마함수]]의 값이 나옵니다.
$$
\begin{aligned}
\int_0^\infty x^m \lambda\exp(-\lambda x)\,dx &= \frac{\Gamma(m + 1)}{\lambda^m} \\
&= \frac{m!}{\lambda^m}
\end{aligned}
$$
마지막 등호는 [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (2)입니다. $m = 0$이면 $p_\lambda$가 밀도라는 것이고, $m = 1, 2$에서 평균은 $1/\lambda$, 분산은 $2/\lambda^2 - 1/\lambda^2 = 1/\lambda^2$입니다.

$u(\lambda) = 1/\lambda$라 하면 표본평균 $\overline{X}_n$은 불편추정량이고 분산은 $u(\lambda)^2/n$입니다. (2)의 (ii)에서 $r = 1/n$이므로 $\tfrac{n}{n+1}\overline{X}_n$은 모든 $\lambda$에서 $\overline{X}_n$의 어떤 상수배보다도 평균제곱오차가 크지 않습니다. 그 값은 $u(\lambda)^2/(n + 1)$이고 $\overline{X}_n$의 값 $u(\lambda)^2/n$보다 작습니다. $n = 1$이면 관측값을 반으로 줄이는 것이 낫습니다.
:::

:::example[정규표본의 분산을 추정할 때 나누는 수]
$n \ge 2$이고 정규밀도 $\varphi_{\mu,\sigma^2}$에서 크기 $n$인 표본을 뽑는다고 합시다. 모수는 $\mu \in \mathbb{R}$과 $\sigma > 0$의 짝이고 $u = \sigma^2$입니다. $h(x) = x$일 때 (3)의 $V_n$은 $u$의 불편추정량이고, [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (5)의 (i)에 의해 분산은 $2\sigma^4/(n-1)$입니다. 따라서 (2)의 (ii)를 $r = 2/(n-1)$로 쓸 수 있습니다. $1/(1 + r) = (n-1)/(n+1)$이므로
$$
\frac{n-1}{n+1}V_n = \frac{1}{n+1}\sum_{i=1}^{n} (X_i - \overline{X}_n)^2
$$
이 모든 $\mu$, $\sigma$에서 $V_n$의 상수배 가운데 평균제곱오차가 가장 작고, 그 값은 $2\sigma^4/(n+1)$입니다. $n - 1$로 나눈 $V_n$의 평균제곱오차는 $2\sigma^4/(n-1)$이고, $n$으로 나누면 (2)의 (i)에 $c = (n-1)/n$을 넣어 $(2n-1)\sigma^4/n^2$입니다. $n = 2$이면 세 값은 차례로 $\tfrac{2}{3}\sigma^4$, $2\sigma^4$, $\tfrac{3}{4}\sigma^4$입니다.
:::

:::example[동전 던지기의 표본분산]
성공 확률이 $\theta$인 베르누이 분포에서 크기 $2$인 표본을 뽑고 $h(x) = x$라 합시다. 두 관측이 같으면 $V_2 = 0$이고, 다르면 평균이 $1/2$이므로 $V_2 = 1/4 + 1/4 = 1/2$입니다. 두 관측이 다를 확률은 $2\theta(1 - \theta)$이므로 $V_2$의 기댓값은 $\theta(1 - \theta)$이고, 이것은 베르누이 분포의 분산입니다. $n = 2$로 나누면 기댓값이 그 절반이 됩니다.
:::

:::counterexample[자료를 보지 않는 추정량]
$\theta_0 \in \Theta$를 하나 정하고 $W$의 값을 늘 $u(\theta_0)$이라 합시다. $\operatorname{MSE}_{\theta_0}(W) = 0$이므로 $\theta_0$에서는 어떤 추정량도 이보다 낫지 않습니다. 물론 다른 $\theta$에서는 $\operatorname{MSE}_\theta(W) = (u(\theta) - u(\theta_0))^2$이어서 나쁠 수 있습니다. 모든 $\theta$에서 한꺼번에 평균제곱오차가 가장 작은 추정량을 찾으려 하면 이런 추정량들을 모두 이겨야 합니다. 그런 추정량 $W^*$는 모든 $\theta$에서 $\operatorname{MSE}_\theta(W^*) = 0$이어야 하므로, 자료가 $u(\theta)$를 확률 $1$로 알려 주는 특별한 모형에서만 있습니다.
:::

:::counterexample[불편추정량이지만 일치하지 않는 경우]
성공 확률이 $\theta \in (0, 1)$인 베르누이 분포에서 크기 $n$인 표본을 뽑고 $W_n = X_1$이라 합시다. 모든 $n$에서 $W_n$은 $\theta$의 불편추정량입니다. $\theta = 1/2$이면 $X_1$의 값이 $0$이든 $1$이든 $|X_1 - 1/2| = 1/2$이므로 $P(|W_n - 1/2| \ge 1/2) = 1$이고, 이것은 $0$으로 수렴하지 않습니다. 뒤의 관측을 버렸기 때문입니다.

거꾸로 $\tfrac{1}{n} + \overline{X}_n$은 편향이 $1/n$이어서 불편추정량이 아니지만, 편향과 분산이 모두 $0$으로 수렴하므로 (4)의 (ii)에 의해 $\theta$에 일치합니다.
:::

## 확인 질문

:::check[W 가 θ 의 불편추정량이면 W 의 제곱은 θ 의 제곱의 불편추정량인가요?]
분산이 있을 때 $\mathbb{E}_\theta(W^2) = \theta^2 + \operatorname{Var}_\theta(W)$입니다. 따라서 $W^2$이 $\theta^2$의 불편추정량인 것은 모든 $\theta$에서 $W$의 분산이 $0$일 때뿐입니다. 불편성은 일차식으로 고칠 때만 그대로 옮겨집니다.
:::

:::check[(2)의 (i)에서 가장 좋은 c 를 그냥 쓰면 안 되나요?]
$c = a^2/(a^2 + v)$에는 모르는 수 $a = u(\theta)$가 들어 있습니다. $c$가 $\theta$에 따라 다르면 $cW$는 자료만으로 셈할 수 있는 함수 하나가 아니므로 추정량이 아닙니다. (ii)의 조건은 이 $c$가 $\theta$와 상관없게 되는 경우입니다.
:::

:::check[평균제곱오차가 0 으로 수렴하지 않으면 일치하지 않나요?]
그렇지 않습니다. (4)의 (ii)는 한 방향입니다. $W_n$의 값이 확률 $1/n$으로 $n$이고 나머지에서 $0$이면 $W_n$은 $0$으로 확률수렴하지만, $\mathbb{E}(W_n^2) = n^2 \cdot \tfrac1n = n$은 점점 커집니다.
:::
