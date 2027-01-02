---
title: 표본을 모두 맞힌 가설의 VC 한계
title_en: VC Bound for Consistent Hypotheses
aliases: [표본을 두 번 뽑는 논법, 이중 표본 정리, double sampling theorem, realizable VC bound]
kind: theorem
field: statistics
msc: ["68Q32", "60E15"]
level: undergrad
summary: "라벨이 둘인 가설류에서 표본을 모두 맞히면서 위험이 큰 가설이 있을 확률을, 길이가 두 배인 표본에서의 성장함수와 표본의 길이에 지수적으로 줄어드는 인수의 곱으로 누른다. VC 차원이 유한하고 실현가능하면 위험의 한계가 표본의 길이에 거의 반비례해 줄어든다."
requires: [supervised-learning-problem, empirical-risk-minimization, shattering-and-growth-function, vc-dimension, real-power, variance, variance-of-a-sum, chebyshev-inequality, sauer-shelah-lemma]
proof: full
sources:
  - ref: shashua-introduction-to-machine-learning
    loc: "9장 The Double-Sampling Theorem, 9.1절 A Polynomial Bound on the Sample Size m for PAC Learning, Theorem 11 (Double Sampling), p. 89–94"
    checked: original
    note: "표본을 하나 더 뽑아 유한 개의 오류의 무늬만 세는 길이 같다. 출처는 둘째 표본의 오류의 수를 체르노프 한계로, 나누는 방법을 모든 분할에서 세어 어림한다. 이 항목은 체비쇼프 부등식과, 같은 자리의 짝을 맞바꾸는 2ⁿ 가지를 쓴다. 출처는 표본의 길이를 정해지지 않은 상수로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
자료분포 $\mu$와 그 표본공간 $T$, 위험 $\operatorname{risk}_\mu$, 실현가능, 이어 붙인 표본, $P_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s$와 $\operatorname{ERM}_{\mathcal{H}}(s)$는 [[empirical-risk-minimization|경험위험 최소화]]의 것이다. 성장함수 $\operatorname{growth}_{\mathcal{H}}$는 [[shattering-and-growth-function|부서지는 집합과 성장함수]], VC 차원은 [[vc-dimension|VC 차원]], 양수의 실수 거듭제곱과 수 $e$는 [[real-power|양수의 실수 거듭제곱]]의 것이다. 양수 $t$에 대하여 $\log_2 t = \ln t/\ln 2$이다.

$X$는 공집합이 아닌 집합, 라벨의 집합은 $\{0, 1\}$, $\mathcal{H} \subseteq \{0, 1\}^X$는 공집합이 아닌 가설류이고, $\mu$는 $X \times \{0, 1\}$ 위의 자료분포, $n$은 자연수이다.

1. (표본을 모두 맞힌 나쁜 가설) $\varepsilon > 0$이고 $n \ge 8/\varepsilon$이면
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{어떤 } h \in \mathcal{H} \text{에서} \\
   &\qquad \operatorname{risk}_s(h) = 0,\ \operatorname{risk}_\mu(h) > \varepsilon\bigr) \\
   &\quad \le 2\operatorname{growth}_{\mathcal{H}}(2n)\,2^{-\varepsilon n/2}
   \end{aligned}
   $$
   이다. $d$가 $1 \le d \le 2n$인 정수이고 $\operatorname{VCdim}\mathcal{H} \le d$이면 오른쪽은 $2(2en/d)^d\,2^{-\varepsilon n/2}$ 이하이다.
2. (위험의 한계) $0 < \delta < 1$이고
   $$
   \begin{aligned}
   \varepsilon_n &= \frac1n \max\{8,\ 2\log_2 \kappa\}, \\
   \kappa &= \frac{2\operatorname{growth}_{\mathcal{H}}(2n)}{\delta}
   \end{aligned}
   $$
   이라 하자. 확률 $1 - \delta$ 이상으로, $\operatorname{risk}_s(h) = 0$인 모든 $h \in \mathcal{H}$에서 $\operatorname{risk}_\mu(h) \le \varepsilon_n$이다.
3. (실현가능한 경우) $\mu$가 $\mathcal{H}$로 실현가능하면, $0 < \delta < 1$일 때 확률 $1 - \delta$ 이상으로 모든 $h \in \operatorname{ERM}_{\mathcal{H}}(s)$에서 $\operatorname{risk}_\mu(h) \le \varepsilon_n$이다.
:::

:::english
Data distributions $\mu$ with sample space $T$, the risk $\operatorname{risk}_\mu$, realizability, joined samples and $P_{\mu^n}$ are as in the definition of the supervised learning problem; the empirical risk $\operatorname{risk}_s$ and $\operatorname{ERM}_{\mathcal{H}}(s)$ are as in empirical risk minimization; the growth function $\operatorname{growth}_{\mathcal{H}}$, the VC dimension, real powers of positive numbers and the number $e$ are as defined earlier. For positive $t$, $\log_2 t = \ln t/\ln 2$.

Let $X$ be a nonempty set, $\{0, 1\}$ the label set, $\mathcal{H} \subseteq \{0, 1\}^X$ a nonempty hypothesis class, $\mu$ a data distribution on $X \times \{0, 1\}$ and $n$ a natural number.

1. (Bad hypotheses that fit the whole sample) If $\varepsilon > 0$ and $n \ge 8/\varepsilon$, then
   $$
   \begin{aligned}
   &P_{\mu^n}\bigl(\text{for some } h \in \mathcal{H}, \\
   &\qquad \operatorname{risk}_s(h) = 0,\ \operatorname{risk}_\mu(h) > \varepsilon\bigr) \\
   &\quad \le 2\operatorname{growth}_{\mathcal{H}}(2n)\,2^{-\varepsilon n/2} .
   \end{aligned}
   $$
   If $d$ is an integer with $1 \le d \le 2n$ and $\operatorname{VCdim}\mathcal{H} \le d$, the right-hand side is at most $2(2en/d)^d\,2^{-\varepsilon n/2}$.
2. (Bound on the risk) Let $0 < \delta < 1$ and
   $$
   \begin{aligned}
   \varepsilon_n &= \frac1n \max\{8,\ 2\log_2 \kappa\}, \\
   \kappa &= \frac{2\operatorname{growth}_{\mathcal{H}}(2n)}{\delta}
   \end{aligned} .
   $$
   With probability at least $1 - \delta$, every $h \in \mathcal{H}$ with $\operatorname{risk}_s(h) = 0$ satisfies $\operatorname{risk}_\mu(h) \le \varepsilon_n$.
3. (Realizable case) If $\mu$ is realizable by $\mathcal{H}$ and $0 < \delta < 1$, then with probability at least $1 - \delta$ every $h \in \operatorname{ERM}_{\mathcal{H}}(s)$ satisfies $\operatorname{risk}_\mu(h) \le \varepsilon_n$.
:::

## 직관

과일 상자를 사기 전에 몇 개를 꺼내 보았더니 모두 싱싱했다고 합시다. 상자에 상한 과일이 많이 섞여 있다면, 같은 수만큼 더 꺼냈을 때에는 상한 것이 꽤 나올 것입니다. 그런데 꺼낸 과일 전부를 놓고 보면 상한 것이 모두 둘째 묶음에만 들어갔다는 말이 됩니다. 상한 것이 열 개라면 열 개 모두가 둘째 묶음에 들어갈 가망은 $2^{-10}$을 넘지 않습니다. 그러니 나쁜 상자에서 처음에 꺼낸 것이 모두 싱싱한 일은 드뭅니다.

가설이 상자이고 틀린 자료점이 상한 과일입니다. 이 논법의 좋은 점은 나쁜 가설 모두를 한꺼번에 다룬다는 것입니다. 두 묶음을 합친 $2n$개의 점을 정해 놓으면, 가설이 무한히 많아도 어디에서 틀리는지의 무늬는 $\operatorname{growth}_{\mathcal{H}}(2n)$가지를 넘지 않습니다. 무늬마다 확률을 어림해 더하면 됩니다.

[[vc-uniform-convergence|VC 가설류의 균등수렴]]에서는 오차가 $1/\sqrt{n}$ 정도로 줄었습니다. 여기서는 표본을 모두 맞힌 가설만 보므로, VC 차원이 유한하면 $1/n$에 로그를 곱한 정도로 줄어듭니다. 유한한 가설류에서 본 것과 같은 차이입니다.

## 증명

:::idea
표본 $s$에 길이가 같은 표본 $s'$을 이어 붙인다. 위험이 큰 가설은 $s'$에서 많이 틀린다. 그러면 $s$에서는 하나도 틀리지 않고 $s'$에서만 많이 틀리는 무늬가 생기는데, 같은 자리의 짝을 마음대로 맞바꾸어 보면 그런 일은 드물다.
:::

:::hint
위험이 $p > \varepsilon$인 가설 하나를 정하면 $s'$에서 틀린 횟수의 평균은 $np$, 분산은 $np(1 - p)$이다. 횟수가 $\varepsilon n/2$보다 작을 확률을 체비쇼프 부등식으로 누른다.
:::

:::hint
$2n$개의 점과 무늬 하나를 정하자. $z_i$와 $z'_i$를 맞바꿀지를 자리마다 정하는 $2^n$가지 가운데, 틀린 점이 모두 뒤쪽으로 가는 것은 몇 가지인가?
:::

:::proof
**(1)** $T^n$의 원소 $s$ 가운데 $\operatorname{risk}_s(h) = 0$이고 $\operatorname{risk}_\mu(h) > \varepsilon$인 $h \in \mathcal{H}$가 있는 것 전체의 집합을 $B$라 하고, $(s, s') \in T^{2n}$ 가운데 $\operatorname{risk}_s(h) = 0$이고 $\operatorname{risk}_{s'}(h) \ge \varepsilon/2$인 $h \in \mathcal{H}$가 있는 것 전체의 집합을 $B'$이라 하자.

*첫째 단계.* $P_{\mu^n}(B) \le 2P_{\mu^{2n}}(B')$이다. $s \in B$를 정하고, $\operatorname{risk}_s(h) = 0$이고 $p = \operatorname{risk}_\mu(h) > \varepsilon$인 $h$를 하나 잡는다. $s' = (z'_1, \dots, z'_n) \in T^n$에서 $h$가 $z'_i$를 틀리면 $1$, 맞히면 $0$인 확률변수를 $L_i$라 하면 $L_1, \dots, L_n$은 서로 독립이고 평균이 $p$이며, $L_i^2 = L_i$이므로 [[variance|분산]]의 (2)에 의해 분산이 $p - p^2$이다. $K = L_1 + \cdots + L_n = n\operatorname{risk}_{s'}(h)$의 평균은 $np$이고 [[variance-of-a-sum|합의 분산]]의 (4)의 (iii)에 의해 분산은 $np(1 - p)$이다. $K < \varepsilon n/2$이면 $|K - np| > np/2$이므로 [[chebyshev-inequality|체비쇼프 부등식]]의 (1)에 의해
$$
\begin{aligned}
P_{\mu^n}\Bigl(K < \frac{\varepsilon n}{2}\Bigr) &\le \frac{4np(1 - p)}{n^2p^2} \\
&\le \frac{4}{np} < \frac{4}{n\varepsilon} \le \frac12
\end{aligned}
$$
이다. 따라서 $(s, s') \in B'$인 $s' \in T^n$ 전체의 집합의 확률은 $\tfrac12$ 이상이다. 이것이 모든 $s \in B$에서 성립한다. $B'$의 지시함수에 학습 문제와 위험의 (5)의 (iii)을 쓰면 $P_{\mu^{2n}}(B') \ge \tfrac12 P_{\mu^n}(B)$이다.

*둘째 단계.* $\sigma \in \{-1, 1\}^n$에 대하여 $\pi_\sigma$를, $\sigma_i = -1$이면 $i$와 $n + i$를 맞바꾸고 $\sigma_i = 1$이면 둘을 그대로 두는 $\{1, \dots, 2n\}$에서 자신으로의 전단사라 하자. 학습 문제와 위험의 (5)의 (iv)에 의해 $w \circ \pi_\sigma \in B'$인 $w \in T^{2n}$ 전체의 집합의 확률은 $\sigma$마다 $P_{\mu^{2n}}(B')$과 같다. $2^n$개의 $\sigma$에서 평균하면
$$
P_{\mu^{2n}}(B') = \mathbb{E}_{\mu^{2n}}\Bigl(\frac{q(w)}{2^n}\Bigr)
$$
이고, $q(w)$는 $w \circ \pi_\sigma \in B'$인 $\sigma$의 개수이다.

*셋째 단계.* 모든 $w \in T^{2n}$에서 $q(w) \le \operatorname{growth}_{\mathcal{H}}(2n)\,2^{n - \varepsilon n/2}$이다. 가설 $h$에 대하여 $w$의 $j$번째 자료점을 $h$가 틀리면 $1$, 맞히면 $0$을 $j$번째 항으로 하는 길이 $2n$인 열을 $h$의 오류의 무늬라 하자. $\mathcal{H}$의 가설의 오류의 무늬는 부서지는 집합과 성장함수의 (7)의 (ii)에 의해 $\operatorname{growth}_{\mathcal{H}}(2n)$개 이하이다. $w \circ \pi_\sigma \in B'$인 것은 정확히 어떤 무늬 $c$에서 $c \circ \pi_\sigma$의 처음 $n$개의 항이 모두 $0$이고 나머지 $n$개의 항 가운데 $1$이 $\varepsilon n/2$개 이상일 때이다. 무늬 $c$ 하나에 대하여 그런 $\sigma$의 개수를 센다. 그런 $\sigma$가 하나라도 있다고 하자. 맞바꾸는 것은 $1$의 개수를 바꾸지 않으므로 $c$에서 $1$의 개수 $k$는 $\varepsilon n/2$ 이상이다. 또 짝 $(c_i, c_{n+i})$가 둘 다 $1$인 $i$는 없으므로, 둘 가운데 꼭 하나가 $1$인 $i$가 $k$개이다. 그런 $i$에서는 $1$이 뒤로 가야 하므로 $\sigma_i$가 하나로 정해진다. 따라서 그런 $\sigma$는 $2^{n - k} \le 2^{n - \varepsilon n/2}$개 이하이다. 무늬마다 더하면 주장이 나온다.

세 단계를 합치면 $P_{\mu^n}(B) \le 2\operatorname{growth}_{\mathcal{H}}(2n)\,2^{-\varepsilon n/2}$이다. 둘째 문장은 [[sauer-shelah-lemma|사우어–셸라흐 보조정리]]의 (2)를 길이 $2n$에 쓴 것이다.

**(2)** (1)을 $\varepsilon = \varepsilon_n$으로 쓴다. $\varepsilon_n \ge 8/n$이므로 $n \ge 8/\varepsilon_n$이고, $\varepsilon_nn/2 \ge \log_2 \kappa$이므로 (1)의 오른쪽은 $\delta$ 이하이다.

**(3)** 경험위험 최소화의 (1)의 (ii)에 의해, 확률이 $0$인 집합을 뺀 모든 $s$에서 $\operatorname{ERM}_{\mathcal{H}}(s)$는 $\operatorname{risk}_s(h) = 0$인 $h \in \mathcal{H}$ 전체의 집합이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[반평면에서 필요한 표본의 길이]
평면의 반평면으로 된 가설류의 VC 차원은 $3$입니다. $\varepsilon = 0.1$, $\delta = 0.05$이고 자료분포가 이 가설류로 실현가능하다고 합시다. (1)의 오른쪽 $2(2en/3)^3\,2^{-n/20}$은 $n = 729$일 때 약 $0.0491$이므로 길이가 $729$인 표본이면 충분합니다. 실현가능하다는 것을 모르고 VC 가설류의 균등수렴의 (3)으로 초과위험 $0.1$을 보장하려면 길이가 삼만 사천을 넘어야 합니다.
:::

:::counterexample[성장함수를 뺄 수는 없다]
(1)의 오른쪽에서 $\operatorname{growth}_{\mathcal{H}}(2n)$을 빼면 부등식이 거짓이 됩니다. $X$가 무한집합이고 $\mathcal{H} = \{0, 1\}^X$라 합시다. $\varepsilon = \tfrac12$, $n = 16$이면 남는 수는 $2 \cdot 2^{-4} = \tfrac18$입니다. 그러나 라벨이 모두 $1$인 서로 다른 점 $48$개 위의 균등 분포에서는, 표본에 나온 점에서만 $1$인 가설이 표본을 모두 맞히고 위험은 $\tfrac{32}{48} = \tfrac23$ 이상입니다. 그런 가설이 표본마다 있으므로 왼쪽은 $1$입니다. 실제로는 $\operatorname{growth}_{\mathcal{H}}(32) = 2^{32}$이 곱해져 있어 (1)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[(1)에서 $\varepsilon \ge 1$이면 왼쪽은 얼마인가?]
$0$입니다. 위험은 $1$ 이하이므로 위험이 $\varepsilon$보다 큰 가설이 없습니다. 그래서 (2)에서 $\varepsilon_n$이 $1$을 넘어도 문장은 참이고 다만 내용이 없습니다.
:::

:::check[증명의 첫째 단계에서 $s$마다 가설 $h$를 고르는 데에 선택 공리가 필요한가?]
필요하지 않습니다. $s$ 하나를 정해 놓고 가설이 있다는 것만 써서 확률이 $\tfrac12$ 이상이라는 부등식을 얻습니다. 이 부등식에는 $h$가 남아 있지 않으므로, 모든 $s$에서 한꺼번에 $h$를 고른 함수를 만들 일이 없습니다.
:::
