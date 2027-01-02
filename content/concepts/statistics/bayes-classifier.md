---
title: 베이즈 분류기
title_en: The Bayes Classifier
aliases: [베이즈 분류 규칙, 베이즈 오차, Bayes classifier, Bayes error]
kind: theorem
field: statistics
msc: ["62H30", "68Q32"]
level: undergrad
summary: "라벨이 영과 일일 때 입력마다 확률이 더 큰 라벨을 붙이는 분류기의 위험이 모든 가설 가운데 가장 작다. 다른 가설의 위험이 그보다 얼마나 큰지를 두 가설이 다른 입력 위의 합으로 쓰고, 가장 작은 위험이 이분의 일을 넘지 않음을 보인다."
requires: [supervised-learning-problem, sum-of-nonnegative-terms-over-a-set]
proof: full
sources:
  - ref: shashua-introduction-to-machine-learning
    loc: "1장 Bayesian Decision Theory, p. 4; 1.3절 Bayes Classifier for 2-class Normal Distributions, p. 10–11"
    checked: original
    note: "출처는 입력 하나를 정해 두고 0/1 손실의 기대값을 가장 작게 하는 부류가 사후확률이 가장 큰 부류임을 보인다. 이 항목은 라벨이 둘일 때 그것을 입력마다 하고 모두 더해 위험의 차를 (2)의 식으로 얻는다. 1.3절은 부류가 둘일 때 사후확률이 더 큰 쪽을 고르는 규칙을 적고, 두 부류가 공분산이 같은 정규분포를 따를 때 그 경계가 초평면임을 보인다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
입력의 집합 $X$, 자료분포 $\mu$와 그 표본공간 $T$, 가설 $h$의 위험 $\operatorname{risk}_\mu(h)$, $P_\mu$, $T$ 밖에서 $\mu(z) = 0$으로 쓰는 약속은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, $0$ 이상인 항의 합은 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 것이다. 라벨의 집합은 $Y = \{0, 1\}$이고 $\mu$는 $X \times Y$ 위의 자료분포이다.

$x \in X$에 대하여 $m(x) = \mu(x, 0) + \mu(x, 1)$로 두고, $m(x) > 0$이면 $\eta(x) = \mu(x, 1)/m(x)$로 둔다. $0 \le \eta(x) \le 1$이다. $S = \{x \in X : m(x) > 0\}$이라 하자. 가설 $h^* : X \to \{0, 1\}$을 $x \in S$이고 $\eta(x) \ge \tfrac12$이면 $h^*(x) = 1$, 그 밖에서는 $h^*(x) = 0$으로 정하고 $\mu$의 **베이즈 분류기**(Bayes classifier)라 한다.

다음이 성립한다. $h : X \to \{0, 1\}$은 가설이다.

1. (입력마다 나눈 위험) $\sum_{x \in S} m(x) = 1$이고
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h) \\
   &\quad = \sum_{x \in S,\, h(x) = 1} m(x)(1 - \eta(x)) \\
   &\qquad + \sum_{x \in S,\, h(x) = 0} m(x)\,\eta(x)
   \end{aligned}
   $$
   이다.
2. (위험의 차)
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h) - \operatorname{risk}_\mu(h^*) \\
   &\quad = \sum_{x \in S,\, h(x) \ne h^*(x)} m(x)\,|2\eta(x) - 1|
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{risk}_\mu(h^*) \le \operatorname{risk}_\mu(h)$이다.
3. (가장 작은 위험)
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h^*) \\
   &\quad = \sum_{x \in S} m(x) \min\{\eta(x), 1 - \eta(x)\} \\
   &\quad \le \frac12
   \end{aligned}
   $$
   이다. $\operatorname{risk}_\mu(h^*) = 0$인 것은 정확히 모든 $x \in S$에서 $\eta(x) \in \{0, 1\}$일 때이고, $\operatorname{risk}_\mu(h^*) = \tfrac12$인 것은 정확히 모든 $x \in S$에서 $\eta(x) = \tfrac12$일 때이다.
4. (위험이 가장 작은 가설) $\operatorname{risk}_\mu(h) = \operatorname{risk}_\mu(h^*)$인 것은 정확히 $x \in S$이고 $\eta(x) \ne \tfrac12$인 모든 $x$에서 $h(x) = h^*(x)$일 때이다.
:::

:::english
The input set $X$, data distributions $\mu$ with sample space $T$, the risk $\operatorname{risk}_\mu(h)$ of a hypothesis $h$, $P_\mu$ and the convention $\mu(z) = 0$ outside $T$ are as in the definition of the supervised learning problem; sums of nonnegative terms over a set are as defined earlier. The label set is $Y = \{0, 1\}$ and $\mu$ is a data distribution on $X \times Y$.

For $x \in X$ put $m(x) = \mu(x, 0) + \mu(x, 1)$, and if $m(x) > 0$ put $\eta(x) = \mu(x, 1)/m(x)$. Then $0 \le \eta(x) \le 1$. Let $S = \{x \in X : m(x) > 0\}$. The hypothesis $h^* : X \to \{0, 1\}$ with $h^*(x) = 1$ if $x \in S$ and $\eta(x) \ge \tfrac12$, and $h^*(x) = 0$ otherwise, is the **Bayes classifier** of $\mu$.

The following hold. Here $h : X \to \{0, 1\}$ is a hypothesis.

1. (Risk split over the inputs) $\sum_{x \in S} m(x) = 1$ and
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h) \\
   &\quad = \sum_{x \in S,\, h(x) = 1} m(x)(1 - \eta(x)) \\
   &\qquad + \sum_{x \in S,\, h(x) = 0} m(x)\,\eta(x) .
   \end{aligned}
   $$
2. (Difference of risks)
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h) - \operatorname{risk}_\mu(h^*) \\
   &\quad = \sum_{x \in S,\, h(x) \ne h^*(x)} m(x)\,|2\eta(x) - 1| .
   \end{aligned}
   $$
   Hence $\operatorname{risk}_\mu(h^*) \le \operatorname{risk}_\mu(h)$.
3. (The smallest risk)
   $$
   \begin{aligned}
   &\operatorname{risk}_\mu(h^*) \\
   &\quad = \sum_{x \in S} m(x) \min\{\eta(x), 1 - \eta(x)\} \\
   &\quad \le \frac12 .
   \end{aligned}
   $$
   $\operatorname{risk}_\mu(h^*) = 0$ if and only if $\eta(x) \in \{0, 1\}$ for all $x \in S$, and $\operatorname{risk}_\mu(h^*) = \tfrac12$ if and only if $\eta(x) = \tfrac12$ for all $x \in S$.
4. (Hypotheses of smallest risk) $\operatorname{risk}_\mu(h) = \operatorname{risk}_\mu(h^*)$ if and only if $h(x) = h^*(x)$ for every $x \in S$ with $\eta(x) \ne \tfrac12$.
:::

## 직관

아침마다 하늘을 보고 우산을 가져갈지 정한다고 합시다. 구름의 모양이 입력이고 비가 오는지가 라벨입니다. 구름의 모양마다 비가 올 확률을 안다면, 그 확률이 반을 넘는 날에만 우산을 가져가는 것이 가장 덜 틀리는 방법입니다. 이것이 베이즈 분류기입니다.

이 분류기도 틀립니다. 비가 올 확률이 $0.7$인 구름 아래에서는 우산을 가져가도 열 번에 세 번은 비가 오지 않습니다. (3)의 $\min\{\eta, 1 - \eta\}$가 그 몫입니다. 이 위험은 입력만으로는 라벨이 정해지지 않아서 생기므로, 더 좋은 방법을 찾는다고 줄지 않습니다.

베이즈 분류기를 만들려면 $\mu$를 알아야 합니다. 배우는 사람은 $\mu$를 모르므로 이것은 쓸 수 있는 방법이 아니라 견주는 기준입니다. (2)는 다른 가설이 이 기준보다 얼마나 나쁜지를 말해 줍니다. $\eta(x)$가 $\tfrac12$에 가까운 입력에서는 다르게 답해도 손해가 적고, $0$이나 $1$에 가까운 입력에서는 손해가 큽니다.

## 증명

:::idea
위험을 입력마다 나누어 쓰면 입력 하나에서 할 일은 라벨 둘 가운데 틀릴 확률이 작은 것을 고르는 것뿐이다. 입력마다 견준 뒤 더한다.
:::

:::hint
입력이 $x$인 자료점은 $(x, 0)$과 $(x, 1)$ 둘뿐이다. $h(x) = 1$이면 어느 쪽에서 틀리는가?
:::

:::hint
$h(x) \ne h^*(x)$인 $x$에서 두 가설이 내는 몫의 차를 $\eta(x) \ge \tfrac12$인 경우와 아닌 경우로 나누어 계산해 본다.
:::

:::proof
합은 모두 $0$ 이상인 실수의 합이다. [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]을 줄여 (합)이라 부른다.

**(1)** $T$ 밖에서는 $\mu = 0$이므로 (합)의 (3)에 의해 $X \times Y$ 위에서 더해도 $T$ 위에서 더한 것과 같다. $(x, y)$를 $x$로 보내는 함수로 조각을 나누면 (합)의 (8)에 의해 $1 = \sum_{x \in X} m(x)$이고, $m(x) = 0$인 $x$를 빼도 합은 그대로이므로 $\sum_{x \in S} m(x) = 1$이다.

$B = \{(x, y) : h(x) \ne y\}$라 하면 $\operatorname{risk}_\mu(h) = \sum_{z \in B} \mu(z)$이다. $B$에서 입력이 $x$인 점은 $(x, 1 - h(x))$ 하나이므로, 같은 방법으로 $\operatorname{risk}_\mu(h) = \sum_{x \in S} \mu(x, 1 - h(x))$이다. $x \in S$이면 $\mu(x, 1) = m(x)\,\eta(x)$이고 $\mu(x, 0) = m(x)(1 - \eta(x))$이다. $S$를 $h(x) = 1$인 것과 $h(x) = 0$인 것으로 나누면 (합)의 (6)에 의해 (1)의 식을 얻는다.

**(2)** $x \in S$에 대하여 $q_h(x) = \mu(x, 1 - h(x))$로 쓰자. $h(x) = h^*(x)$이면 $q_h(x) = q_{h^*}(x)$이다. $h(x) \ne h^*(x)$라 하자. $\eta(x) \ge \tfrac12$이면 $h^*(x) = 1$, $h(x) = 0$이므로
$$
\begin{aligned}
&q_h(x) - q_{h^*}(x) \\
&\quad = m(x)\,\eta(x) - m(x)(1 - \eta(x)) \\
&\quad = m(x)(2\eta(x) - 1)
\end{aligned}
$$
이고, $\eta(x) < \tfrac12$이면 $h^*(x) = 0$, $h(x) = 1$이므로 차는 $m(x)(1 - 2\eta(x))$이다. 두 경우 모두 차는 $m(x)|2\eta(x) - 1|$이다. 곧 모든 $x \in S$에서
$$
q_h(x) = q_{h^*}(x) + d(x)
$$
이고, $d(x)$는 $h(x) \ne h^*(x)$이면 $m(x)|2\eta(x) - 1|$, 아니면 $0$이다. (합)의 (4)와 (3)으로 $S$에서 더하면 $\operatorname{risk}_\mu(h) = \operatorname{risk}_\mu(h^*) + \sum_{x \in S} d(x)$이고 오른쪽의 합은 (2)의 오른쪽이다. 위험이 실수이므로 옮겨 쓸 수 있다.

**(3)** $x \in S$에서 $\eta(x) \ge \tfrac12$이면 $q_{h^*}(x) = m(x)(1 - \eta(x))$이고 $1 - \eta(x) \le \eta(x)$이다. $\eta(x) < \tfrac12$이면 $q_{h^*}(x) = m(x)\,\eta(x)$이고 $\eta(x) < 1 - \eta(x)$이다. 그래서 등식이 성립한다. $\min\{\eta(x), 1 - \eta(x)\} \le \tfrac12$이므로 합은 $\tfrac12 \sum_{x \in S} m(x) = \tfrac12$ 이하이다.

(합)의 (5)에 의해 합이 $0$인 것은 정확히 모든 $x \in S$에서 $\min\{\eta(x), 1 - \eta(x)\} = 0$일 때이다. 또 $\sum_{x \in S} m(x)\bigl(\tfrac12 - \min\{\eta(x), 1 - \eta(x)\}\bigr) = \tfrac12 - \operatorname{risk}_\mu(h^*)$이므로, 이것이 $0$인 것은 정확히 모든 $x \in S$에서 $\min\{\eta(x), 1 - \eta(x)\} = \tfrac12$, 곧 $\eta(x) = \tfrac12$일 때이다.

**(4)** (2)의 합이 $0$인 것은 (합)의 (5)에 의해 정확히 $h(x) \ne h^*(x)$인 모든 $x \in S$에서 $2\eta(x) - 1 = 0$일 때이다.
:::

## 예시와 반례

:::example[입력이 둘인 자료분포의 베이즈 분류기]
$X = \{1, 2\}$이고 $\mu(1, 1) = \tfrac12$, $\mu(2, 0) = \tfrac{3}{10}$, $\mu(2, 1) = \tfrac15$이라 합시다. $m(1) = m(2) = \tfrac12$이고 $\eta(1) = 1$, $\eta(2) = \tfrac25$입니다. 따라서 $h^*(1) = 1$, $h^*(2) = 0$이고 위험은 $\tfrac12 \cdot 0 + \tfrac12 \cdot \tfrac25 = \tfrac15$입니다. $h(1) = h(2) = 1$인 가설은 입력 $2$에서만 다르고, 위험의 차는 $\tfrac12 \cdot |\tfrac45 - 1| = \tfrac{1}{10}$입니다. 그 위험은 $\tfrac{3}{10}$입니다.
:::

:::counterexample[위험이 가장 작은 가설이 여럿인 경우]
$X = \{1\}$이고 $\mu(1, 0) = \mu(1, 1) = \tfrac12$이면 $\eta(1) = \tfrac12$입니다. 베이즈 분류기는 $1$을 내지만 $0$을 내는 가설도 위험이 똑같이 $\tfrac12$입니다. 위험이 가장 작은 가설은 하나가 아니고, 경계인 $\eta(x) = \tfrac12$에서 $1$을 고른 것은 약속일 뿐입니다.
:::

:::counterexample[가설류 안에서 가장 나은 가설은 베이즈 분류기가 아닐 수 있다]
위의 첫 예시에서 $\mathcal{H}$가 두 상수함수로만 되어 있다면 베이즈 분류기는 $\mathcal{H}$에 들지 않습니다. 값이 모두 $1$인 함수의 위험은 $\tfrac{3}{10}$, 모두 $0$인 함수의 위험은 $\tfrac{7}{10}$이므로 $\mathcal{H}$에서 얻을 수 있는 가장 작은 위험은 $\tfrac{3}{10}$이고, 베이즈 분류기의 위험 $\tfrac15$보다 큽니다.
:::

## 확인 질문

:::check[$\mu$가 실현가능한 가설류가 하나라도 있으면 베이즈 분류기의 위험은 얼마인가?]
$0$입니다. 위험이 $0$인 가설이 있다는 말이고, (2)에 의해 베이즈 분류기의 위험은 그보다 크지 않습니다.
:::

:::check[모든 입력에서 베이즈 분류기와 반대로 답하는 가설의 위험은 얼마인가?]
$1 - \operatorname{risk}_\mu(h^*)$입니다. 라벨이 둘뿐이므로 한쪽이 맞힌 자료점에서 다른 쪽은 틀립니다. (3)에 의해 이 위험은 $\tfrac12$ 이상입니다.
:::
