---
title: p값
title_en: p-Values
aliases: [p 값, 유의확률, p-값, p-value, observed significance level]
kind: theorem
field: statistics
msc: ["62F03"]
level: undergrad
summary: 통계량이 클 때 기각하기로 했을 때, 관측한 값 이상이 나올 귀무가설 아래의 확률을 p값이라 한다. p값이 유의수준 이하일 때 기각하면 유의수준이 지켜지고, p값은 관측값으로 귀무가설을 기각하는 가장 작은 유의수준이다. 귀무가설이 단순하고 통계량의 값이 한 점일 확률이 모두 0 이면 p값이 α 이하일 확률은 정확히 α 이고, 이산형에서는 그보다 작은 때가 있다.
requires: [statistical-test, statistical-model, karlin-rubin-theorem, likelihood-ratio-test, upper-bound-and-supremum, infimum-exists, properties-of-probability, probability-density-on-an-open-set, density-of-a-statistic, binomial-distribution, exponential-family, normal-distribution, standard-normal-cumulative-function, upper-normal-quantile, quantiles-and-exact-confidence-intervals, normal-sample-theorem]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "13.1절 Definition 13.6 (p.106), 13.2절 Theorem 13.10 (p.107)"
    checked: original
    note: "Definition 13.6 은 겹친 기각역의 족에서 관측값을 기각하는 가장 작은 유의수준으로 p값을 정하고, 통계량이 클 때 기각하는 검정에서는 꼬리 확률의 상한이라고 적는다. 이 항목은 뒤의 것을 정의로 삼고 앞의 것을 (3)과 (4)에 둔다. Theorem 13.10 이 (2)와 (5)에 대응하고, 출처는 연속인 경우를 누적분포함수로 보이고, 이산인 경우의 부등식은 진술에만 적는다. 이 항목은 (2)를 값의 순서로 증명한다."
  - ref: guney-theory-of-statistics
    loc: "14.7절 Exercise 14.4 (p.121), 13.6절 Remark 13.24 (p.114)"
    checked: original
    note: "Exercise 14.4 는 단조 우도비를 가질 때 복합 귀무가설의 상한이 끝점에서 나온다는 것을 묻고, 이 항목의 (7)이 이것이다. Remark 13.24 는 p값이 귀무가설이 맞을 확률이 아니라고 적고, 확인 질문 'p값이 1/50 이면 귀무가설이 맞을 확률이 1/50 인가요?'가 이와 같은 내용이다."
  - ref: guney-theory-of-statistics
    loc: "13.5.3절과 Figure 13.3 (p.112); 14.5절 Remark 14.13 (p.120)"
    checked: original
    note: "13.5.3절은 귀무가설 아래 p값이 고르게 퍼지는 것을 모의실험으로 보이며, (5)의 (ii)의 경우이다. Remark 14.13 은 자료를 본 뒤 방향을 고르면 제1종 오류의 확률이 유의수준의 두 배로 커진다고 적고, 반례 '자료를 보고 유리한 방향을 고르면 유의수준이 지켜지지 않을 수 있다'가 이와 같은 내용이다."
  - ref: kolesar-eco517-lecture-notes
    loc: "8강 2.1절 p-value (p.4–6)"
    checked: original
    note: "p값을 기각하는 가장 작은 유의수준으로 정하고, 이것이 (3)과 (4)에 해당한다. Remark 3 은 겹친 기각역에서 얻은 p값이 u 이하일 확률이 u 이하라고 적는다. (5)와 이어진다. Example 1 의 이어지는 부분은 정규평균의 한쪽 검정의 p값을 셈한다. p.5 의 목록의 2 는 p값이 귀무가설이 맞을 확률이 아니라고 적고, 확인 질문 'p값이 1/50 이면 귀무가설이 맞을 확률이 1/50 인가요?'가 이와 같은 내용이다."
  - ref: statproofbook
    loc: "D/pval (p-value); P/pval-h0 (The p-value follows a uniform distribution under the null hypothesis); P/ugkv-ztest1 (One-sample z-test for independent observations); P/ug-ttest1 (One-sample t-test for independent observations)"
    checked: original
    note: "D/pval 은 관측값만큼 또는 그보다 극단인 값이 나올 확률로 p값을 정한다. P/pval-h0 은 누적분포함수의 역함수를 써서 귀무가설 아래 p값의 분포가 균등분포임을 보이고, (5)의 (ii)가 이것이다. 예 '양쪽 z검정과 t검정의 p값'은 P/ugkv-ztest1 과 P/ug-ttest1 의 두 통계량을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
검정, 기각역, 크기, 유의수준은 [[statistical-test|가설과 검정]]의 것이고, 통계모형, 이산형, 연속형, 통계량은 [[statistical-model|통계모형과 통계량]]의 것이다. 상한은 [[upper-bound-and-supremum]]의 것이다. 연속형의 사건은 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 것이다.

$(p_\theta)$는 모수 집합이 $\Theta$, 표본공간이 $\mathcal{X}$인 통계모형이고, $\Theta_0$은 $\Theta$의 공집합이 아닌 부분집합이며, $T : \mathcal{X} \to \mathbb{R}$는 통계량이다. 연속형에서는 모든 실수 $t$에서 $\{T \ge t\}$와 $\{T = t\}$가 사건이라고 둔다.

**p값.** 실수 $t$에 대하여
$$
G(t) = \sup\{P_\theta(T \ge t) : \theta \in \Theta_0\}
$$
로 두고, $x \in \mathcal{X}$에서
$$
\operatorname{pv}(x) = G(T(x))
$$
로 정한다. $\operatorname{pv}(x)$를 $T$가 클 때 기각하기로 한, $\Theta_0$에 대한 $x$의 **p값**(p-value)이라 한다. p값은 $x$와 $T$, $\Theta_0$에 따라 정해지고 유의수준에는 따르지 않는다.

다음이 성립한다. $\alpha$는 $0 \le \alpha \le 1$인 실수이고 $R_\alpha = \{\operatorname{pv} \le \alpha\}$이다.

1. (순서) 모든 $x$에서 $0 \le \operatorname{pv}(x) \le 1$이고, $T(x) \le T(y)$이면 $\operatorname{pv}(y) \le \operatorname{pv}(x)$이다.
2. (유의수준이 지켜진다) $R_\alpha$는 사건이고, 모든 $\theta \in \Theta_0$에서 $P_\theta(\operatorname{pv} \le \alpha) \le \alpha$이다. 곧 p값이 $\alpha$ 이하일 때 기각하는 검정은 $\Theta_0$에 대한 유의수준 $\alpha$인 검정이다.
3. (기각하는 가장 작은 유의수준) $\alpha \le \alpha' \le 1$이면 $R_\alpha \subseteq R_{\alpha'}$이고, $\operatorname{pv}(x)$는 $x \in R_\alpha$인 $\alpha \in [0, 1]$ 가운데 가장 작은 수이다.
4. (겹친 기각역에서 만드는 p값) $0 < \alpha < 1$인 $\alpha$마다 사건 $Q_\alpha$가 정해져 있고, $\alpha < \alpha'$이면 $Q_\alpha \subseteq Q_{\alpha'}$이며, 모든 $\theta \in \Theta_0$에서 $P_\theta(Q_\alpha) \le \alpha$라 하자. $\hat{p}(x)$를 $1$과, $x \in Q_\alpha$인 $\alpha$ 전체로 이루어진 집합의 하한이라 하자. $0 \le \alpha < 1$이고 $\{\hat{p} \le \alpha\}$가 사건이면 모든 $\theta \in \Theta_0$에서 $P_\theta(\hat{p} \le \alpha) \le \alpha$이다.
5. (단순한 귀무가설에서 등호) $\Theta_0 = \{\theta_0\}$이라 하자.
   - (i) 모든 $x_0 \in \mathcal{X}$에서 $P_{\theta_0}\bigl(\operatorname{pv} \le \operatorname{pv}(x_0)\bigr) = \operatorname{pv}(x_0)$이다.
   - (ii) 연속형이고 모든 실수 $t$에서 $P_{\theta_0}(T = t) = 0$이면, $0 \le \alpha \le 1$인 모든 $\alpha$에서 $P_{\theta_0}(\operatorname{pv} \le \alpha) = \alpha$이다. $T$가 열린구간 $J$로 가는 연속함수이고 $p_{\theta_0}$에 관해 $J$ 위의 밀도를 가지면([[density-of-a-statistic|연속인 통계량의 밀도]]) 이 가정과 첫머리의 사건에 관한 가정이 성립한다.
6. (이산형에서는 언제나 등호일 수 없다) 이산형이고 $\Theta_0 = \{\theta_0\}$이며 $p_{\theta_0}(x_0) > 0$이라 하자. $\beta = \operatorname{pv}(x_0)$로 두면 $p_{\theta_0}(x_0) \le \beta$이고, $\beta - p_{\theta_0}(x_0) < \alpha < \beta$인 모든 $\alpha$에서 $P_{\theta_0}(\operatorname{pv} \le \alpha) < \alpha$이다.
7. (한쪽 가설) $\Theta \subseteq \mathbb{R}$이고 $(p_\theta)$가 $T$에 관한 [[karlin-rubin-theorem|단조 우도비]]를 가지며, $\theta_0 \in \Theta_0$이고 $\Theta_0$의 모든 원소가 $\theta_0$ 이하이면, 모든 $x$에서 $\operatorname{pv}(x) = P_{\theta_0}(T \ge T(x))$이다.
:::

:::english
Tests, rejection regions, size, level, statistical models and statistics are those of the corresponding entries. Let $(p_\theta)$ be a statistical model with parameter space $\Theta$ and sample space $\mathcal{X}$, let $\Theta_0$ be a nonempty subset of $\Theta$, and let $T : \mathcal{X} \to \mathbb{R}$ be a statistic. In the continuous type, assume that $\{T \ge t\}$ and $\{T = t\}$ are events for every real $t$.

**p-value.** For real $t$ let $G(t) = \sup\{P_\theta(T \ge t) : \theta \in \Theta_0\}$, and for $x \in \mathcal{X}$ let $\operatorname{pv}(x) = G(T(x))$. This is the **p-value** of $x$ for $\Theta_0$ when large values of $T$ lead to rejection. It depends on $x$, $T$ and $\Theta_0$, but not on a significance level.

The following hold, where $0 \le \alpha \le 1$ and $R_\alpha = \{\operatorname{pv} \le \alpha\}$.

1. $0 \le \operatorname{pv}(x) \le 1$, and $T(x) \le T(y)$ implies $\operatorname{pv}(y) \le \operatorname{pv}(x)$.
2. $R_\alpha$ is an event and $P_\theta(\operatorname{pv} \le \alpha) \le \alpha$ for all $\theta \in \Theta_0$; that is, rejecting when the p-value is at most $\alpha$ is a test of level $\alpha$ for $\Theta_0$.
3. If $\alpha \le \alpha' \le 1$, then $R_\alpha \subseteq R_{\alpha'}$, and $\operatorname{pv}(x)$ is the least $\alpha \in [0, 1]$ with $x \in R_\alpha$.
4. For each $\alpha$ with $0 < \alpha < 1$ let an event $Q_\alpha$ be given such that $Q_\alpha \subseteq Q_{\alpha'}$ for $\alpha < \alpha'$ and $P_\theta(Q_\alpha) \le \alpha$ for all $\theta \in \Theta_0$. Let $\hat{p}(x)$ be the infimum of the set consisting of $1$ and all $\alpha$ with $x \in Q_\alpha$. If $0 \le \alpha < 1$ and $\{\hat{p} \le \alpha\}$ is an event, then $P_\theta(\hat{p} \le \alpha) \le \alpha$ for all $\theta \in \Theta_0$.
5. Let $\Theta_0 = \{\theta_0\}$. (i) $P_{\theta_0}(\operatorname{pv} \le \operatorname{pv}(x_0)) = \operatorname{pv}(x_0)$ for all $x_0 \in \mathcal{X}$. (ii) In the continuous type, if $P_{\theta_0}(T = t) = 0$ for every real $t$, then $P_{\theta_0}(\operatorname{pv} \le \alpha) = \alpha$ for all $\alpha \in [0, 1]$. If $T$ is a continuous function into an open interval $J$ and has a density on $J$ with respect to $p_{\theta_0}$, then this assumption and the assumption on events made at the beginning hold.
6. In the discrete type let $\Theta_0 = \{\theta_0\}$, $p_{\theta_0}(x_0) > 0$ and $\beta = \operatorname{pv}(x_0)$. Then $p_{\theta_0}(x_0) \le \beta$, and $P_{\theta_0}(\operatorname{pv} \le \alpha) < \alpha$ for every $\alpha$ with $\beta - p_{\theta_0}(x_0) < \alpha < \beta$.
7. If $\Theta \subseteq \mathbb{R}$, $(p_\theta)$ has monotone likelihood ratio in $T$, $\theta_0 \in \Theta_0$, and every element of $\Theta_0$ is at most $\theta_0$, then $\operatorname{pv}(x) = P_{\theta_0}(T \ge T(x))$ for all $x$.
:::

## 직관

검정의 결과를 "기각"과 "기각하지 않음" 둘로만 적으면, 문턱을 겨우 넘은 자료와 멀리 넘은 자료가 같아 보입니다. p값은 관측한 자료가 귀무가설 아래에서 얼마나 드문 쪽에 있는지를 수로 적습니다. 관측값만큼, 또는 그보다 더 귀무가설에 불리한 자료가 나올 확률입니다.

이 수를 유의수준과 견주기만 하면 검정이 됩니다. 유의수준이 다른 사람들이 같은 p값을 보고 저마다 판단할 수 있습니다. (3)은 p값을 "여기까지 낮추어도 기각한다"는 유의수준의 끝으로 읽습니다.

(2)가 성립하는 까닭은 순위로 생각하면 보입니다. p값이 $\alpha$ 이하인 점들은 $T$가 큰 쪽에서부터 모은 것이고, 그 가운데 어느 점의 값부터 위를 모두 모아도 확률이 $\alpha$를 넘지 않습니다. 그러니 다 모아도 넘지 않습니다. 이산형에서는 확률이 덩어리로 붙어 있어서 $\alpha$를 꼭 채우지 못하고 남기는 때가 있습니다.

## 증명

:::idea
$\{t : G(t) \le \alpha\}$는 $t$를 담으면 $t$보다 큰 수도 모두 담는 집합입니다. 그래서 $R_\alpha$는 $\{T \ge c\}$나 $\{T > c\}$ 꼴이고, 뒤의 경우는 $\{T \ge c + 1/m\}$의 합집합으로 확률을 셈합니다. 등호에 관한 말은 문턱을 하나 찾아 $\{T \ge c\} \subseteq R_\alpha$를 쓰면 나옵니다.
:::

:::hint[힌트 1]
$A = \{t \in \mathbb{R} : G(t) \le \alpha\}$가 공집합일 때, 아래로 유계가 아닐 때, 하한을 원소로 가질 때, 갖지 않을 때로 나누어 보세요.
:::

:::hint[힌트 2]
(6)에서 $\alpha < \beta$이면 $x_0$은 $\{\operatorname{pv} \le \beta\}$에는 들고 $\{\operatorname{pv} \le \alpha\}$에는 들지 않습니다.
:::

:::proof
**1의 증명.** $\Theta_0$은 공집합이 아니고 확률은 $0$ 이상 $1$ 이하이므로 $0 \le G(t) \le 1$이다. $t \le t'$이면 $\{T \ge t'\} \subseteq \{T \ge t\}$이므로 $G(t') \le G(t)$이다.

**2의 증명.** $A = \{t \in \mathbb{R} : G(t) \le \alpha\}$로 두면 $R_\alpha = \{x : T(x) \in A\}$이다. (1)의 증명에 의해 $t \in A$이고 $t \le t'$이면 $t' \in A$이다. $\theta \in \Theta_0$이라 하자.

- $A = \emptyset$이면 $R_\alpha = \emptyset$이고 확률은 $0$이다.
- $A$가 아래로 유계가 아니면 $A = \mathbb{R}$이고 $R_\alpha = \mathcal{X}$이다. 모든 자연수 $m$에서 $P_\theta(T \ge -m) \le G(-m) \le \alpha$이고, 사건 $\{T \ge -m\}$은 증가하며 합집합이 $\mathcal{X}$이므로 $P_\theta(\mathcal{X}) \le \alpha$이다.
- $A$가 공집합이 아니고 아래로 유계이면 하한 $c$를 갖는다([[infimum-exists|하한의 존재]]의 (4)). $c \in A$이면 $R_\alpha = \{T \ge c\}$이고 $P_\theta(T \ge c) \le G(c) \le \alpha$이다. $c \notin A$이면 $R_\alpha = \{T > c\}$이다. 이것은 $\{T \ge c\}$에서 $\{T = c\}$를 뺀 것이므로 사건이다. 모든 자연수 $m$에서 $c + 1/m \in A$이므로 $P_\theta(T \ge c + 1/m) \le \alpha$이고, 이 사건들은 증가하며 합집합이 $\{T > c\}$이므로 $P_\theta(T > c) \le \alpha$이다.

증가하는 사건열의 확률이 합집합의 확률로 수렴한다는 것은 이산형에서는 [[properties-of-probability|확률의 기본 성질]]의 (8), 연속형에서는 [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (6)의 (i)이고, 사건의 차가 사건이라는 것은 뒤 항목의 (3)의 (i)이다. 유의수준에 관한 말은 [[statistical-test|가설과 검정]]의 (2)를 쓰면 나온다.

**3의 증명.** $R_\alpha$의 정의에 의해 $x \in R_\alpha$는 $\operatorname{pv}(x) \le \alpha$와 같은 말이고, (1)에 의해 $\operatorname{pv}(x) \in [0, 1]$이다.

**4의 증명.** $\hat{p}(x) \le \alpha$이고 $\alpha < \alpha' < 1$이라 하자. 하한이 $\alpha'$보다 작으므로 $\alpha'$보다 작은 원소가 집합에 있고, $1$은 그런 원소가 아니므로 $x \in Q_{\alpha''}$인 $\alpha'' < \alpha'$이 있다. 따라서 $x \in Q_{\alpha'}$이다. 곧 $\{\hat{p} \le \alpha\} \subseteq Q_{\alpha'}$이고 $P_\theta(\hat{p} \le \alpha) \le \alpha'$이다. 이것이 $\alpha < \alpha' < 1$인 모든 $\alpha'$에서 성립하므로 $P_\theta(\hat{p} \le \alpha) \le \alpha$이다.

**5의 증명.** (i): $\beta = \operatorname{pv}(x_0) = P_{\theta_0}(T \ge T(x_0))$으로 두자. $T(x) \ge T(x_0)$이면 (1)에 의해 $\operatorname{pv}(x) \le \beta$이다. 따라서 $\beta \le P_{\theta_0}(\operatorname{pv} \le \beta)$이고, 반대 부등식은 (2)이다.

(ii): $\alpha = 0$이면 (2)에 의해, $\alpha = 1$이면 $R_1 = \mathcal{X}$이므로 성립한다. $0 < \alpha < 1$이라 하자. $\{T > t\}$는 $\{T \ge t\}$에서 $\{T = t\}$를 뺀 사건이므로 [[karlin-rubin-theorem|카를린–루빈 정리]]의 (4)의 (i)을 쓸 수 있고, $P_{\theta_0}(T = c) = 0$이므로 $P_{\theta_0}(T > c) = \alpha$인 실수 $c$가 있다. $G(c) = P_{\theta_0}(T \ge c) = \alpha$이므로 $T(x) \ge c$이면 $\operatorname{pv}(x) \le \alpha$이다. 따라서 $\alpha = P_{\theta_0}(T \ge c) \le P_{\theta_0}(\operatorname{pv} \le \alpha) \le \alpha$이다. 마지막 말은 같은 정리의 (4)의 (ii)이다. $\{T \ge t\}$는 거기서 사건이라고 한 $\{T > t\}$와 $\{T = t\}$의 합집합이다.

**6의 증명.** $\{T \ge T(x_0)\}$은 $x_0$을 원소로 가지므로 $p_{\theta_0}(x_0) \le \beta$이다. $\alpha < \beta$이면 $\{\operatorname{pv} \le \alpha\}$와 $\{x_0\}$은 서로소이고 둘 다 $\{\operatorname{pv} \le \beta\}$에 포함된다. (5)의 (i)에 의해
$$
\begin{aligned}
&P_{\theta_0}(\operatorname{pv} \le \alpha) \\
&\quad \le P_{\theta_0}(\operatorname{pv} \le \beta) - p_{\theta_0}(x_0) \\
&\quad = \beta - p_{\theta_0}(x_0)
\end{aligned}
$$
이고, $\alpha > \beta - p_{\theta_0}(x_0)$이면 이 값은 $\alpha$보다 작다.

**7의 증명.** 실수 $t$에서 $\{T \ge t\}$의 지시함수는 카를린–루빈 정리의 문턱 꼴 검정 $\tau_{t,1}$이고, 그 정리의 (2)의 (ii)에 의해 $P_\theta(T \ge t)$는 $\theta$에 관해 단조증가이다. 따라서 $\Theta_0$에서의 상한은 가장 큰 원소 $\theta_0$에서의 값이다. $t = T(x)$로 둔다.
:::

## 예시와 반례

:::example[동전 열 번에서 앞면이 여덟 번 나왔을 때]
$p_\theta$가 시행 횟수 $10$, 성공 확률 $\theta \in (0, 1)$인 [[binomial-distribution|이항분포]]이고 $H_0 : \theta \le 1/2$, $T(x) = x$라 합시다. [[exponential-family|지수족]]의 (5)와 카를린–루빈 정리의 (1)의 (ii)에 의해 이항분포는 $T$에 관한 단조 우도비를 가지므로 (7)에 의해
$$
\begin{aligned}
\operatorname{pv}(8) &= P_{1/2}(\{8, 9, 10\}) \\
&= \frac{45 + 10 + 1}{1024} = \frac{7}{128}
\end{aligned}
$$
이고 약 $0.055$입니다. 유의수준 $1/20$에서는 기각하지 않고 $1/10$에서는 기각합니다. 앞면이 아홉 번이면 p값은 $11/1024$로 유의수준 $1/20$에서 기각하지만, $1/100$에서는 기각하지 않습니다.
:::

:::example[양쪽 z검정과 t검정의 p값]
[[likelihood-ratio-test|우도비 검정과 t검정]]의 양쪽 z검정에서 $Z = \sqrt{n}(\overline{X}_n - \mu_0)/\sigma$로 두고 $T = |Z|$라 합시다. $\mu_0$에서 $Z$는 표준정규분포를 따르므로([[normal-distribution|정규분포]]), $T(x) = z$이면 p값은
$$
2\bigl(1 - \Phi(z)\bigr)
$$
입니다([[standard-normal-cumulative-function|표준정규 누적함수]]). $\Phi$가 순증가이므로 이것이 $\alpha$ 이하인 것은 정확히 $z \ge z_{\alpha/2}$일 때입니다([[upper-normal-quantile|표준정규의 상위 α 분위수]]). $z = z_{\alpha/2}$인 확률 $0$의 점을 빼면 z검정과 같은 검정입니다.

[[normal-sample-theorem|스튜던트의 비]] $t$를 쓰는 양쪽 t검정에서도 $|t|$ 이상이 나올 확률을 자유도 $n - 1$의 t분포로 셈하면 됩니다. $\sigma$를 몰라도 이 확률은 귀무가설의 모든 모수에서 같습니다. p값이 $\alpha$ 이하인 것은 $|t| \ge t_{n-1,\alpha/2}$일 때입니다([[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]).
:::

:::counterexample[이산형에서는 p값이 α 이하일 확률이 α 보다 작을 수 있다]
동전을 한 번 던져 앞면이면 $1$, 뒷면이면 $0$이라 하고 $\Theta_0 = \{1/2\}$, $T(x) = x$라 합시다. $\operatorname{pv}(1) = 1/2$이고 $\operatorname{pv}(0) = 1$입니다. $\alpha = 3/4$이면 p값이 $\alpha$ 이하일 확률은 $1/2$입니다. $\alpha = 1/4$이면 그 확률은 $0$이어서, 이 자료로는 어떤 결과가 나와도 유의수준 $1/4$에서 기각하지 못합니다.
:::

:::counterexample[자료를 보고 유리한 방향을 고르면 유의수준이 지켜지지 않을 수 있다]
$\mu_0$에서 표준정규분포를 따르는 $Z$에 대하여, $Z$가 클 때 기각하기로 한 p값은 $1 - \Phi(Z)$이고 $Z$가 작을 때 기각하기로 한(곧 $T = -Z$인) p값은 $\Phi(Z)$입니다. 둘 가운데 작은 쪽을 골라 적는다고 합시다. $0 < \alpha < 1/2$일 때 작은 쪽이 $\alpha$ 이하인 것은 $Z \ge z_\alpha$이거나 $Z \le -z_\alpha$일 때이고, 그 확률은 $2\alpha$입니다. $T$는 자료를 보기 전에 정해 두어야 합니다. 양쪽을 다 보고 싶으면 $T = |Z|$로 정하면 되고, 그때의 p값은 작은 쪽의 두 배입니다.
:::

## 확인 질문

:::check[p값이 1/50 이면 귀무가설이 맞을 확률이 1/50 인가요?]
아닙니다. p값은 $\theta \in \Theta_0$인 $\theta$를 놓고 셈한, 관측한 값 이상이 나올 확률의 상한입니다. 이 항목에는 귀무가설이 맞을 확률이라는 것이 정해져 있지 않습니다.
:::

:::check[T 를 2T + 3 으로 바꾸면 p값이 달라지나요?]
달라지지 않습니다. $2T + 3 \ge 2T(x) + 3$인 점은 $T \ge T(x)$인 점과 같으므로 같은 사건의 확률입니다. p값에는 $T$의 크기가 아니라 $T$가 점들을 늘어놓는 순서만 쓰입니다.
:::

:::check[T 가 상수이면 p값은 무엇인가요?]
모든 점에서 $1$입니다. $\{T \ge T(x)\} = \mathcal{X}$이기 때문입니다. 점들을 가려 내지 못하는 통계량으로는 $1$보다 작은 유의수준에서 기각할 수 없습니다.
:::
