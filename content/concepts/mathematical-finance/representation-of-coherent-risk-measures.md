---
title: 정합 위험측도의 표현 정리
title_en: Representation Theorem for Coherent Risk Measures
aliases: [정합 위험측도의 표현 정리, 정합 위험측도의 표현, 최악의 기댓값, representation of coherent risk measures, robust representation]
kind: theorem
field: mathematical-finance
msc: ["91G70", "52A41"]
level: undergrad
summary: 상태가 유한 개일 때 정합 위험측도는 정확히, 확률벡터들의 공집합이 아닌 닫힌 볼록집합에서 기댓값의 최댓값을 취하는 함수이다. 그 집합은 함수로 하나만 정해지며, 모든 손실에서 함숫값을 넘지 않는 기댓값을 주는 확률벡터 전체이다.
requires: [coherent-risk-measure, matrix-game, standard-inner-product, standard-basis, euclidean-metric-on-rn, norm-in-inner-product-space, cauchy-schwarz-inequality, convex-set, convex-function, subgradient, existence-of-subgradients, interior-and-closure, strict-separation-theorem, half-space, open-set-in-metric-space, closed-subset-of-compact, compact-space, lipschitz-map, extreme-value-theorem-for-compact-spaces, componentwise-order-on-rn, maximum-of-finite-set]
proof: full
sources:
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Risk/AcceptanceSet.lean, representingSet 98–99행, coherentRisk_isLUB 107–152행, coherentRisk_of_isLUB_probabilityVectors 156행; MathFinLib/Risk/ScenarioGradient.lean, worstScenarios_nonempty 208행; MathFinLib/Risk/WorstCaseRisk.lean, representingSet_worstCase 91행"
    checked: original
    note: "유한 상태에서 정합 위험측도가 확률벡터들의 기댓값의 상한이라는 것과 거꾸로 그런 상한이 정합 위험측도라는 것을 형식 증명으로 둔다. 출처의 집합은 수용 집합의 모든 손실에서 기댓값이 0 이하인 확률벡터 전체이고, 평행이동에 의해 이 항목의 𝒬_ϱ 와 같은 집합이다. 출처는 수용 집합과 거기 들지 않는 점을 분리하여 상한임을 보이고, 이 항목은 볼록함수의 부분기울기가 있다는 것에서 최댓값임을 보인다. 208행은 상한을 주는 확률벡터가 있다는 것이다. 예시 '최대 손실의 집합'은 91행과 같은 대상이다. 156행의 정리는 모든 상태의 확률이 양수인 기준 확률을 두고 확률 1 로 적은 단조를 얻는다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "RiskMeasures.pdf, 1 Coherent Measures of Risk, Definition 1, Remark 1, p.2"
    checked: original
    note: "Definition 1 은 정합 위험측도의 정의이고 Remark 1 은 볼록 위험측도의 정의이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수라 하자. 손실, $\mathbb{E}_q(L) = \langle q, L \rangle$, [[coherent-risk-measure|정합 위험측도]]와 그 네 조건의 이름은 정합 위험측도 항목의 것이고, $\operatorname{Mix}_n$과 $\mathbf{1}_n$은 [[matrix-game|행렬 게임과 혼합 전략]]의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, 닫힌집합은 [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 것이다.

함수 $\varrho : \mathbb{R}^n \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&\mathcal{Q}_\varrho = \{q \in \mathbb{R}^n : \\
&\quad \text{모든 } L \in \mathbb{R}^n \text{에서 } \langle q, L \rangle \le \varrho(L)\}
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (집합에서 함수로) $\mathcal{Q}$가 $\mathbb{R}^n$의 공집합이 아닌 닫힌집합이고 $\mathcal{Q} \subseteq \operatorname{Mix}_n$이라 하자. 모든 $L \in \mathbb{R}^n$에서 최댓값
   $$
   \varrho_{\mathcal{Q}}(L) = \max_{q \in \mathcal{Q}} \mathbb{E}_q(L)
   $$
   이 있고, $\varrho_{\mathcal{Q}}$는 정합 위험측도이다.
2. (함수에서 집합으로) $\varrho$가 정합 위험측도이면 $\mathcal{Q}_\varrho$는 $\operatorname{Mix}_n$에 포함되는 공집합이 아닌 닫힌 볼록집합이고, 모든 $L \in \mathbb{R}^n$에서
   $$
   \varrho(L) = \max_{q \in \mathcal{Q}_\varrho} \mathbb{E}_q(L)
   $$
   이다.
3. (유일성) $\mathcal{Q}$가 (1)의 집합이고 볼록이기도 하면 $\mathcal{Q}_{\varrho_{\mathcal{Q}}} = \mathcal{Q}$이다. 따라서 정합 위험측도 $\varrho$에 대하여, $\operatorname{Mix}_n$에 포함되는 공집합이 아닌 닫힌 볼록집합 가운데 $\varrho = \varrho_{\mathcal{Q}}$인 $\mathcal{Q}$는 $\mathcal{Q}_\varrho$ 하나뿐이다.
4. (대소와 포함) $\varrho$와 $\varrho'$이 정합 위험측도이면, 모든 $L$에서 $\varrho(L) \le \varrho'(L)$인 것은 정확히 $\mathcal{Q}_\varrho \subseteq \mathcal{Q}_{\varrho'}$일 때이다.
5. (기댓값 하나인 경우) $\varrho$가 정합 위험측도이면, $\mathcal{Q}_\varrho$의 원소가 하나인 것은 정확히 모든 $L$에서 $\varrho(-L) = -\varrho(L)$일 때이다.
:::

:::english
Let $n$ be a natural number. Losses, $\mathbb{E}_q(L) = \langle q, L \rangle$, coherent risk measures and the names of their four conditions are those of the item on coherent risk measures, and $\operatorname{Mix}_n$ and $\mathbf{1}_n$ are those of the item on matrix games. $\langle \cdot, \cdot \rangle$ is the standard inner product, and $\mathbb{R}^n$ carries the Euclidean metric and its metric topology. Convex sets and closed sets are as in their own items.

For a function $\varrho : \mathbb{R}^n \to \mathbb{R}$ write
$$
\begin{aligned}
&\mathcal{Q}_\varrho = \{q \in \mathbb{R}^n : \\
&\quad \langle q, L \rangle \le \varrho(L) \text{ for all } L \in \mathbb{R}^n\}.
\end{aligned}
$$
The following hold.

1. (From sets to functions) Let $\mathcal{Q}$ be a nonempty closed set of $\mathbb{R}^n$ with $\mathcal{Q} \subseteq \operatorname{Mix}_n$. For every $L \in \mathbb{R}^n$ the maximum
   $$
   \varrho_{\mathcal{Q}}(L) = \max_{q \in \mathcal{Q}} \mathbb{E}_q(L)
   $$
   exists, and $\varrho_{\mathcal{Q}}$ is a coherent risk measure.
2. (From functions to sets) If $\varrho$ is a coherent risk measure, then $\mathcal{Q}_\varrho$ is a nonempty closed convex set contained in $\operatorname{Mix}_n$, and
   $$
   \varrho(L) = \max_{q \in \mathcal{Q}_\varrho} \mathbb{E}_q(L)
   $$
   for every $L \in \mathbb{R}^n$.
3. (Uniqueness) If $\mathcal{Q}$ is a set as in (1) which is also convex, then $\mathcal{Q}_{\varrho_{\mathcal{Q}}} = \mathcal{Q}$. Hence, for a coherent risk measure $\varrho$, the set $\mathcal{Q}_\varrho$ is the only nonempty closed convex set $\mathcal{Q}$ contained in $\operatorname{Mix}_n$ with $\varrho = \varrho_{\mathcal{Q}}$.
4. (Order and inclusion) If $\varrho$ and $\varrho'$ are coherent risk measures, then $\varrho(L) \le \varrho'(L)$ for all $L$ if and only if $\mathcal{Q}_\varrho \subseteq \mathcal{Q}_{\varrho'}$.
5. (The case of a single expectation) If $\varrho$ is a coherent risk measure, then $\mathcal{Q}_\varrho$ has exactly one element if and only if $\varrho(-L) = -\varrho(L)$ for all $L$.
:::

## 직관

[[coherent-risk-measure|정합 위험측도]]의 네 조건에는 확률이 나오지 않습니다. 그런데 이 정리는 그 네 조건을 만족하는 함수가 모두 확률로 적힌다고 말합니다. 확률벡터를 여러 개 놓고, 그 각각으로 손실의 평균을 구한 뒤 가장 큰 것을 취하는 꼴입니다.

여러 사람에게 같은 상황을 보여 주고 저마다의 확률로 평균 손실을 계산하게 한 다음, 가장 큰 답을 적는 일을 떠올리면 됩니다. 사람 하나가 $q \in \mathcal{Q}$ 하나에 해당합니다. 사람이 한 명이면 그 사람의 기댓값이고, 모든 확률벡터가 모이면 가장 큰 손실 $\max L$이 됩니다. 사람이 많아지면 값은 커지거나 같습니다. 이것이 (4)입니다.

증명의 중심은 (2)입니다. 정합 위험측도는 볼록함수이므로 그래프의 어느 점에서도 아래에서 받치는 일차함수가 있습니다. 그 기울기가 부분기울기 $g$입니다. 양의 동차가 이 일차함수를 원점을 지나게 만들어 $\langle g, L \rangle \le \varrho(L)$이 모든 $L$에서 성립하게 하고, 단조가 $g \ge 0$을, 평행이동이 성분의 합이 $1$인 것을 줍니다. 그래서 $g$는 확률벡터입니다.

$\mathcal{Q}$에 드는 확률벡터는 계산에 쓰는 것이며, 실제로 그 상태가 일어날 확률이라는 주장은 들어 있지 않습니다.

## 증명

:::idea
볼록함수 $\varrho$의 한 점 $L_0$에서의 부분기울기 $g$를 잡고, 부분기울기의 부등식에 $2L_0$과 $0$을 넣어 $\varrho(L_0) = \langle g, L_0 \rangle$을 얻습니다. 유일성은 $\mathcal{Q}$에 들지 않는 점을 $\mathcal{Q}$와 엄격하게 분리하는 벡터의 부호를 바꾸어 손실로 쓰면 나옵니다.
:::

:::hint
(2)에서 $q \in \mathcal{Q}_\varrho$가 확률벡터임을 보이려면 $L$에 $-e_k$, $\mathbf{1}_n$, $-\mathbf{1}_n$을 넣어 보세요.
:::

:::hint
$\varrho$의 $L_0$에서의 부분기울기 $g$는 모든 $L$에서 $\varrho(L) \ge \varrho(L_0) + \langle g, L - L_0 \rangle$을 만족합니다. $L = 2L_0$과 $L = 0$에서 양의 동차와 $\varrho(0) = 0$을 쓰면 무엇이 나오나요?
:::

:::proof
**(1)의 증명.** [[matrix-game|행렬 게임과 혼합 전략]]의 (1)의 (ii)에 의해 $\operatorname{Mix}_n$은 $\mathbb{R}^n$의 콤팩트 부분집합이고, $\mathcal{Q} \subseteq \operatorname{Mix}_n$은 닫힌집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이다. $L \in \mathbb{R}^n$이라 하자. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|\langle q, L \rangle - \langle q', L \rangle| \le \lVert L \rVert\,\lVert q - q' \rVert$이므로 $q$에서의 값이 $\langle q, L \rangle$인 함수는 립시츠이고 [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)에 의해 연속이다. 따라서 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 최댓값 $\varrho_{\mathcal{Q}}(L)$이 있다.

네 조건을 확인하자. $q \in \mathcal{Q}$이면 [[coherent-risk-measure|정합 위험측도]]의 (5)의 (i)에 의해 $\mathbb{E}_q$는 네 조건을 만족한다. $L \le L'$이면 모든 $q \in \mathcal{Q}$에서 $\mathbb{E}_q(L) \le \mathbb{E}_q(L') \le \varrho_{\mathcal{Q}}(L')$이므로 $\varrho_{\mathcal{Q}}(L) \le \varrho_{\mathcal{Q}}(L')$이다. 실수 $c$와 양수 $\lambda$에 대하여 모든 $q$에서 $\mathbb{E}_q(L + c\mathbf{1}_n) = \mathbb{E}_q(L) + c$, $\mathbb{E}_q(\lambda L) = \lambda\mathbb{E}_q(L)$이므로 최댓값을 취하면 $\varrho_{\mathcal{Q}}(L + c\mathbf{1}_n) = \varrho_{\mathcal{Q}}(L) + c$, $\varrho_{\mathcal{Q}}(\lambda L) = \lambda\varrho_{\mathcal{Q}}(L)$이다. 끝으로 모든 $q$에서
$$
\begin{aligned}
\mathbb{E}_q(L + L') &= \mathbb{E}_q(L) + \mathbb{E}_q(L') \\
&\le \varrho_{\mathcal{Q}}(L) + \varrho_{\mathcal{Q}}(L')
\end{aligned}
$$
이므로 준가법이 성립한다.

**(2)의 증명.** *확률벡터이다.* $q \in \mathcal{Q}_\varrho$라 하자. $k \in \{1, \dots, n\}$에서 $-e_k \le 0$이므로 단조와 정합 위험측도의 (1)의 (i)에 의해 $-q_k = \langle q, -e_k \rangle \le \varrho(-e_k) \le \varrho(0) = 0$이다. 곧 $q \ge 0$이다. 또 같은 (i)에 의해
$$
\begin{aligned}
\langle q, \mathbf{1}_n \rangle &\le \varrho(\mathbf{1}_n) = 1, \\
-\langle q, \mathbf{1}_n \rangle &\le \varrho(-\mathbf{1}_n) = -1
\end{aligned}
$$
이므로 $\langle q, \mathbf{1}_n \rangle = 1$이다. 따라서 $q \in \operatorname{Mix}_n$이다.

*닫힌 볼록집합이다.* $L \ne 0$이면 집합 $\{q \in \mathbb{R}^n : \langle L, q \rangle \le \varrho(L)\}$은 닫힌 반공간이므로 [[half-space|초평면과 반공간]]의 (1)에 의해 닫힌 볼록집합이다. $L = 0$이면 $\varrho(0) = 0$이므로 이 집합은 $\mathbb{R}^n$이다. $\mathcal{Q}_\varrho$는 이 집합들 전체의 교집합이므로 [[convex-set|볼록집합]]의 (2)의 (ii)에 의해 볼록이다. 또 $q \notin \mathcal{Q}_\varrho$이면 $q$가 들지 않는 닫힌 반공간이 이 가운데 있고, 그 여집합에 포함되는 $q$ 중심의 열린 공은 $\mathcal{Q}_\varrho$와 만나지 않는다. [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 (3)에 의해 $\mathcal{Q}_\varrho$는 닫힌집합이다.

*최댓값이다.* $L_0 \in \mathbb{R}^n$이라 하자. 정합 위험측도의 (2)에 의해 $\varrho$는 볼록함수이고 $\mathbb{R}^n$의 내부는 $\mathbb{R}^n$이므로, [[existence-of-subgradients|부분기울기의 존재와 크기]]의 (1)에 의해 $\varrho$의 $L_0$에서의 [[subgradient|부분기울기]] $g$가 있다. 곧 모든 $L \in \mathbb{R}^n$에서
$$
\varrho(L) \ge \varrho(L_0) + \langle g, L - L_0 \rangle
$$
이다. $L = 2L_0$이면 양의 동차에 의해 $2\varrho(L_0) \ge \varrho(L_0) + \langle g, L_0 \rangle$이므로 $\varrho(L_0) \ge \langle g, L_0 \rangle$이다. $L = 0$이면 $0 \ge \varrho(L_0) - \langle g, L_0 \rangle$이다. 따라서 $\varrho(L_0) = \langle g, L_0 \rangle$이고, 이것을 위의 부등식에 넣으면 모든 $L$에서 $\varrho(L) \ge \langle g, L \rangle$이다. 곧 $g \in \mathcal{Q}_\varrho$이다.

그러므로 $\mathcal{Q}_\varrho$는 공집합이 아니고, $\mathcal{Q}_\varrho$의 정의에 의해 모든 $q \in \mathcal{Q}_\varrho$에서 $\mathbb{E}_q(L_0) \le \varrho(L_0)$이며, $q = g$에서 등호가 성립한다.

**(3)의 증명.** $\varrho = \varrho_{\mathcal{Q}}$로 쓰자. $q \in \mathcal{Q}$이면 모든 $L$에서 $\langle q, L \rangle \le \varrho(L)$이므로 $\mathcal{Q} \subseteq \mathcal{Q}_\varrho$이다.

$q_0 \in \mathcal{Q}_\varrho$인데 $q_0 \notin \mathcal{Q}$라고 가정하자. $\{q_0\}$은 공집합이 아닌 콤팩트 볼록집합이고 $\mathcal{Q}$는 공집합이 아닌 닫힌 볼록집합이며 둘은 서로소이다. [[strict-separation-theorem|콤팩트 볼록집합과 닫힌 볼록집합의 엄격한 분리]]의 (1)에 의해 $a \in \mathbb{R}^n$이 있어 모든 $q \in \mathcal{Q}$에서 $\langle a, q_0 \rangle < \langle a, q \rangle$이다. $L = -a$로 두면 모든 $q \in \mathcal{Q}$에서 $\langle q, L \rangle < \langle q_0, L \rangle$이다. $\varrho(L)$은 어떤 $q \in \mathcal{Q}$에서의 $\langle q, L \rangle$이므로 $\varrho(L) < \langle q_0, L \rangle$이다. 이것은 $q_0 \in \mathcal{Q}_\varrho$에 어긋난다. 따라서 $\mathcal{Q}_\varrho = \mathcal{Q}$이다.

이제 $\varrho$가 정합 위험측도라 하자. (2)에 의해 $\mathcal{Q}_\varrho$는 뒤 문장의 조건을 만족한다. $\mathcal{Q}$도 그 조건을 만족하면 앞 문장에 의해 $\mathcal{Q} = \mathcal{Q}_{\varrho_{\mathcal{Q}}} = \mathcal{Q}_\varrho$이다.

**(4)의 증명.** 모든 $L$에서 $\varrho(L) \le \varrho'(L)$이고 $q \in \mathcal{Q}_\varrho$이면 모든 $L$에서 $\langle q, L \rangle \le \varrho(L) \le \varrho'(L)$이므로 $q \in \mathcal{Q}_{\varrho'}$이다. 거꾸로 $\mathcal{Q}_\varrho \subseteq \mathcal{Q}_{\varrho'}$이면 더 큰 집합에서의 최댓값이 작지 않으므로 (2)에 의해 모든 $L$에서 $\varrho(L) \le \varrho'(L)$이다.

**(5)의 증명.** $\mathcal{Q}_\varrho = \{q\}$이면 (2)에 의해 $\varrho(L) = \langle q, L \rangle$이므로 $\varrho(-L) = -\varrho(L)$이다. 거꾸로 모든 $L$에서 $\varrho(-L) = -\varrho(L)$이라 하고 $q, q' \in \mathcal{Q}_\varrho$라 하자. 모든 $L$에서 $\langle q, L \rangle \le \varrho(L)$이고 $-\langle q, L \rangle = \langle q, -L \rangle \le \varrho(-L) = -\varrho(L)$이므로 $\langle q, L \rangle = \varrho(L)$이다. $q'$도 $\mathcal{Q}_\varrho$의 원소이므로 이 두 부등식은 $q$를 $q'$으로 바꾸어도 성립하고, $\langle q', L \rangle = \varrho(L)$이다. $L = e_k$로 두면 모든 $k$에서 $q_k = q'_k$이므로 $q = q'$이다. (2)에 의해 $\mathcal{Q}_\varrho$는 공집합이 아니므로 원소가 하나이다.
:::

## 예시와 반례

:::example[상태가 둘일 때의 모든 정합 위험측도]
$n = 2$이면 $\operatorname{Mix}_2$의 원소는 $0 \le t \le 1$인 실수 $t$로 $(t, 1 - t)$라 적힙니다. $\operatorname{Mix}_2$의 공집합이 아닌 닫힌 볼록집합은 $0 \le a \le b \le 1$인 $a$, $b$에 대하여 $a \le t \le b$인 점 전체입니다. 기댓값 $tL_1 + (1 - t)L_2 = L_2 + t(L_1 - L_2)$는 $t$의 일차식이므로 끝점에서 가장 큽니다. 따라서 $\mathbb{R}^2$ 위의 정합 위험측도는 정확히
$$
\begin{aligned}
&\varrho(L) = L_2 \\
&\quad + \max\{a(L_1 - L_2),\ b(L_1 - L_2)\}
\end{aligned}
$$
꼴의 함수입니다. $a = b$이면 기댓값이고, $a = 0$, $b = 1$이면 $\max\{L_1, L_2\}$입니다.
:::

:::example[최대 손실의 집합]
$\varrho(L) = \max L$이면 모든 $q \in \operatorname{Mix}_n$과 모든 $L$에서 $\langle q, L \rangle \le \max L$이므로 $\operatorname{Mix}_n \subseteq \mathcal{Q}_\varrho$이고, (2)에 의해 $\mathcal{Q}_\varrho \subseteq \operatorname{Mix}_n$입니다. 곧 $\mathcal{Q}_\varrho = \operatorname{Mix}_n$입니다. (4)로 읽으면 모든 정합 위험측도가 $\max L$을 넘지 않는다는 것과 모든 $\mathcal{Q}_\varrho$가 $\operatorname{Mix}_n$에 포함된다는 것은 같은 말입니다.
:::

:::counterexample[볼록이 아니면 집합이 하나로 정해지지 않는다]
$n = 2$, $q = \left(\frac{1}{2}, \frac{1}{2}\right)$, $q' = \left(\frac{1}{4}, \frac{3}{4}\right)$이라 합시다. 두 점의 집합 $\{q, q'\}$은 닫힌집합이지만 볼록이 아닙니다. 일차식의 최댓값은 선분의 끝점에서 나오므로, $\{q, q'\}$과 두 점을 잇는 선분은 (1)에서 같은 함수를 줍니다. $\mathcal{Q}_\varrho$는 그 가운데 볼록인 쪽, 곧 선분입니다.
:::

:::counterexample[닫혀 있지 않으면 최댓값이 없을 수 있다]
$n = 2$이고 $\mathcal{Q}$가 $\frac{1}{4} \le t < \frac{1}{2}$인 $(t, 1 - t)$ 전체라 합시다. $L = (4, 0)$의 기댓값은 $4t$이고 $\mathcal{Q}$에서 $2$에 얼마든지 가까워지지만 $2$가 되지는 않습니다. 그래서 최댓값이 없습니다.
:::

## 확인 질문

:::check[$n = 2$이고 $\varrho(L) = \max\left\{\frac{1}{3}L_1 + \frac{2}{3}L_2,\ L_1\right\}$일 때 $\mathcal{Q}_\varrho$는 무엇인가요?]
두 식은 $t = \frac{1}{3}$과 $t = 1$에서의 기댓값입니다. 일차식의 최댓값은 끝점에서 나오므로 $\varrho$는 $\frac{1}{3} \le t \le 1$인 $(t, 1 - t)$ 전체에서의 최댓값과 같습니다. 이 집합은 닫힌 볼록집합이므로 (3)에 의해 $\mathcal{Q}_\varrho$입니다.
:::

:::check[증명의 (2)에서 평행이동은 어디에 쓰였나요?]
$q \in \mathcal{Q}_\varrho$의 성분의 합이 $1$이라는 것에 쓰였습니다. $\varrho(\mathbf{1}_n) = 1$과 $\varrho(-\mathbf{1}_n) = -1$이 평행이동에서 나옵니다. 평행이동을 빼면 예컨대 $\varrho(L) = 2\mathbb{E}_q(L)$이 나머지 세 조건을 만족하는데, 이 함수를 받치는 벡터 $2q$는 성분의 합이 $2$입니다.
:::
