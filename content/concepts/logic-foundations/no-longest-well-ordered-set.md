---
title: 가장 긴 정렬집합은 없다
title_en: "There Is No Longest Well-Ordered Set"
aliases: [부랄리포르티 역설, Burali-Forti paradox, no longest well-order]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "모든 정렬집합 W 가 H(W) 보다 짧다는 것에서 모든 정렬집합을 시작 마디로 담는 정렬집합이 없음을 보이고, 집합 X 의 서수가 모자랄 때 더 큰 집합 Y 로 옮기면 X 의 서수 전체 바로 뒤에 새 서수가 하나 생긴다는 것을 증명한다."
requires: [well-orders-on-subsets, hartogs-theorem, order-type-in-a-hartogs-set, comparison-of-well-ordered-sets, nested-hartogs-sets, order-preserving-map, initial-segments-of-well-ordered-sets, finite-ordinals-and-omega]
sources:
  - ref: open-logic-project-text
    loc: "Basic Properties of the Ordinals 절, Theorem buraliforti 와 그 증명, 뒤따르는 역사 서술, content/set-theory/ordinals/basic.tex:146–167"
    checked: original
    note: "출처는 'There is no set of all the ordinals' 를 진술하고, 그런 집합이 있으면 그것도 서수여서 자기 자신의 원소가 된다는 모순으로 증명한다. (2)는 서수의 집합 대신 가장 긴 정렬집합으로 말한 꼴이고, 증명은 H(L) 이 L 보다 길다는 것을 쓴다. 역사와 맥락 절의 근거도 이 자리이다."
  - ref: stacks-project-sets
    loc: "Ordinals 절(태그 05N1), sets.tex:106"
    checked: original
    note: "출처는 모든 서수의 모임이 집합이 아니라 진모임(proper class)이라고 적는다."
  - ref: mathlib4-set-theory
    loc: "not_small_ordinal, SetTheory/Ordinal/Family.lean:213–216"
    checked: original
    note: "출처는 한 우주의 서수 전체가 그 우주에 견주어 작지 않다는 정리를 부랄리포르티 역설의 유형론적 대응으로 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$H(X)$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]와 [[hartogs-theorem|하르톡스 정리]]의 정렬집합이고, $\operatorname{ot}_X$는 [[order-type-in-a-hartogs-set|순서형과 서수]], "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. 정렬집합의 부분집합에는 제한한 순서를 준다. 다음이 성립한다.

1. (더 긴 정렬집합) $(W, \preceq_W)$가 정렬집합이면 $W$는 $(H(W), \preceq)$보다 짧다.
2. (가장 긴 정렬집합은 없다) 모든 정렬집합이 $L$의 어떤 시작 마디와 순서동형이 되는 정렬집합 $L$은 없다.
3. (한 집합 위의 정렬로는 모자란다) $Z$가 집합이고 $A \subseteq Z$이며 $\preceq_A$가 $A$ 위의 정렬 순서이면, $(A, \preceq_A)$는 $(H(Z), \preceq)$보다 짧다. 따라서 $H(Z)$는 $Z$의 어떤 부분집합 위의 정렬집합과도 순서동형이 아니다.
4. ($X$의 서수를 넘는 첫 서수) $X$와 $Y$가 $|X| \le |Y|$이고 $|H(X)| \le |Y|$인 집합이라 하고 $\eta = \operatorname{ot}_Y(H(X))$라 하자. [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j_{X,Y}$의 상은 $H(Y)_{\prec \eta}$이고, $\eta$는 이 상에 속하지 않는 $Y$의 서수 가운데 가장 작다. 모든 집합 $X$에 대하여 이런 $Y$가 있다. 실제로 $Y = (X \times \{0\}) \cup (H(X) \times \{1\})$로 둘 수 있다.
:::

:::english
$H(X)$ is the well-ordered set of the entries on well-orders on subsets and on Hartogs' theorem, $\operatorname{ot}_X$ is as in the entry on order types and ordinals, and "shorter" is as in the comparison theorem. Subsets of well-ordered sets carry the restricted order. The following hold.

1. (A longer well-ordered set) If $(W, \preceq_W)$ is a well-ordered set, then $W$ is shorter than $(H(W), \preceq)$.
2. (There is no longest well-ordered set) There is no well-ordered set $L$ such that every well-ordered set is order-isomorphic to an initial segment of $L$.
3. (Well-orders on one set are not enough) If $Z$ is a set, $A \subseteq Z$ and $\preceq_A$ is a well-order on $A$, then $(A, \preceq_A)$ is shorter than $(H(Z), \preceq)$. Hence $H(Z)$ is not order-isomorphic to a well-ordered set on any subset of $Z$.
4. (The first ordinal beyond the ordinals of $X$) Let $X$ and $Y$ be sets with $|X| \le |Y|$ and $|H(X)| \le |Y|$, and let $\eta = \operatorname{ot}_Y(H(X))$. The image of the map $j_{X,Y}$ of the entry on enlarging the set is $H(Y)_{\prec \eta}$, and $\eta$ is the least ordinal of $Y$ not in this image. For every set $X$ there is such a $Y$; indeed one can take $Y = (X \times \{0\}) \cup (H(X) \times \{1\})$.
:::

## 직관

서수를 말할 때마다 "$X$의"를 붙이는 것이 번거로우니, 모든 정렬의 모양이 들어가는 아주 큰 집합 하나를 정해 두고 그 서수만 쓰고 싶어집니다. 이 항목은 그런 집합이 없다는 것입니다. 아무리 긴 정렬집합 $W$를 가져와도 $H(W)$가 그보다 깁니다.

그렇다고 막히는 것은 아닙니다. 지금 쓰는 $X$의 서수가 모자라면 (4)처럼 $Y$로 키우면 됩니다. 그러면 $X$의 서수는 모두 그대로 있고, 그 바로 뒤에 새 서수 $\eta$가 섭니다. $\eta$ 앞의 서수 전체가 $H(X)$이므로 $\eta$는 "$X$의 서수 전체의 모양"입니다. 유한집합에서도 같습니다. 원소가 $n$개인 집합의 서수는 $0$부터 $n$까지이고, 그 다음 서수 $n + 1$은 원소가 $n + 1$개인 집합에서 생깁니다.

## 증명

:::idea
항등함수가 $W$에서 $W$로의 단사이므로 $W$는 $H(W)$보다 짧습니다. 나머지는 이것과 비교 정리에서 나옵니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 번호, "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호이다.

**1의 증명.** $|W| \le |W|$이므로 순서형 (7)에서 $X = W$로 두면 $W$는 $H(W)$보다 짧다.

**2의 증명.** 그런 정렬집합 $L$이 있다고 하자. $H(L)$은 정렬집합이므로 $L$의 어떤 시작 마디와 순서동형이고, 비교 (3)에 의해 $H(L)$은 $L$과 순서동형이거나 $L$보다 짧다. 그런데 (1)에 의해 $L$은 $H(L)$보다 짧다. 이는 비교 (4)의 (iv)에 어긋난다.

**3의 증명.** $A \subseteq Z$이므로 $|A| \le |Z|$이고, 순서형 (7)에 의해 $(A, \preceq_A)$는 $H(Z)$보다 짧다. 비교 (4)의 (iv)에 의해 둘은 순서동형이 아니다.

**4의 증명.** $T$를 $j_{X,Y}$의 상이라 하자. [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (2)에 의해 $T$는 $H(Y)$의 시작 마디이고, $j_{X,Y}$는 엄격하게 순서를 지키므로 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (i)에 의해 $H(X)$와 $T$는 순서동형이다. 따라서 $|T| = |H(X)| \le |Y|$이고 순서형 (1)에 의해 $\operatorname{ot}_Y(T) = \eta$이다. $|H(Y)| \le |Y|$가 아니므로 $T \ne H(Y)$이다. [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 (1)에 의해 $\beta = \min(H(Y) - T)$에 대하여 $T = H(Y)_{\prec \beta}$이고, 순서형 (3)에 의해 $\eta = \operatorname{ot}_Y(H(Y)_{\prec \beta}) = \beta$이다. 따라서 $T = H(Y)_{\prec \eta}$이고 $\eta$는 $T$에 속하지 않는 $Y$의 서수 가운데 가장 작다.

$Y = (X \times \{0\}) \cup (H(X) \times \{1\})$로 두면 $x \in X$를 $(x, 0)$으로, $\alpha \in H(X)$를 $(\alpha, 1)$로 보내는 함수가 각각 $X$와 $H(X)$에서 $Y$로의 단사이므로 $|X| \le |Y|$이고 $|H(X)| \le |Y|$이다.
:::

## 예시와 반례

:::example[자연수에서 시작한 사다리]
$\mathbb{N}$은 $H(\mathbb{N})$보다 짧고, $H(\mathbb{N})$은 $H(H(\mathbb{N}))$보다 짧습니다. 둘째 단계도 (1)에서 $W = H(\mathbb{N})$으로 둔 것입니다. 첫 단계에서 가산인 것을 벗어나 비가산으로 가고, 둘째 단계의 $H(H(\mathbb{N}))$에서는 $H(\mathbb{N})$으로의 단사가 없으므로 크기가 다시 커집니다. 이 과정은 몇 번이든 되풀이할 수 있습니다.
:::

:::example[원소가 셋인 정렬집합]
$W = \{1, 2, 3\}$에 보통의 순서를 주면 $H(W)$는 원소가 넷인 정렬집합이고, $W$는 $H(W)$의 처음 세 원소와 순서동형입니다. 유한집합에서는 $H$를 한 번 취할 때마다 원소가 꼭 하나씩 늘어납니다. (4)에서 $X = W$로 두면 $\eta$는 $Y$의 유한 서수 $4$입니다([[finite-ordinals-and-omega|유한 서수와 ω]]의 표기).
:::

:::counterexample[유한 정렬집합만 생각할 때]
(2)에서 "모든 정렬집합"을 "모든 유한 정렬집합"으로 바꾸면 그런 $L$이 있습니다. 원소를 $n$개 갖는 정렬집합은 $(\{1, \dots, n\}, \le)$와 순서동형이고 이것은 $(\mathbb{N}, \le)$의 시작 마디이므로 $L = (\mathbb{N}, \le)$로 충분합니다. 가산 정렬집합만 생각하면 $L = H(\mathbb{N})$으로 됩니다. 정해진 집합 $X$에 들어가는 정렬집합만 생각하는 한 $H(X)$가 그 구실을 합니다.
:::

## 역사와 맥락

모든 서수의 집합이 없다는 것은 부랄리포르티의 역설로 불립니다. Open Logic 교재는 이것을 귀류로 증명합니다. 모든 서수의 집합이 있으면 그것도 서수가 되어 자기 자신의 원소가 된다는 것입니다. 같은 교재는 이 결과가 부랄리포르티의 이름을 땄지만, 모든 서수의 집합이 있다고 두는 데서 나오는 모순을 처음 분명하게 본 것은 1899년에 데데킨트에게 보낸 편지에서의 칸토어라고 적습니다. (2)는 이 역설을 서수라는 대상 없이 정렬집합의 말로 옮긴 것입니다.

## 확인 질문

:::check[모든 정렬집합에서 $L$로의 엄격하게 순서를 지키는 함수가 있는 정렬집합 $L$은 있는가?]
없습니다. 정렬집합 $W$에서 $L$로의 엄격하게 순서를 지키는 함수가 있으면 $W$는 $L$과 순서동형이거나 $L$보다 짧으므로 $L$의 시작 마디와 순서동형입니다. 그래서 그런 $L$은 (2)가 없다고 한 정렬집합입니다. 시작 마디로 들어간다는 조건을 누그러뜨려도 달라지지 않습니다.
:::

:::check[(4)에서 $X = \emptyset$이면 $Y$와 $\eta$는 무엇인가?]
$H(\emptyset) = \{0\}$이므로 $Y = \{(0, 1)\}$은 원소가 하나인 집합이고 $H(Y) = \{0, 1\}$입니다. $j_{X,Y}$의 상은 $\{0\}$이고 $\eta = \operatorname{ot}_Y(\{0\}) = 1$입니다. 여기서 순서쌍 $(0, 1)$의 $1$은 꼬리표인 정수이고 $H(Y)$의 $1$은 $Y$의 서수입니다.
:::
