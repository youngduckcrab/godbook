---
title: 크기 비교 가능성과 정렬
title_en: Comparability of Cardinalities and Well-Orderability
aliases: [크기 비교 가능성, 비교 가능성과 정렬 가능성, 크기를 비교할 수 없는 집합, comparability implies well-orderability, trichotomy of cardinals, cardinal comparability]
kind: theorem
field: logic-foundations
msc: ["03E25", "03E10"]
level: intro
proof: full
summary: "집합 X 를 정렬할 수 있는 것은 정확히 X 와 하르톡스 정렬집합 H(X) 의 크기를 비교할 수 있을 때이고, 이때 |X| < |H(X)| 이며, 정렬할 수 없는 X 는 H(X) 와 크기를 비교할 수 없다는 것을 증명한다. 따름으로 \"모든 두 집합의 크기를 비교할 수 있다\"와 \"모든 집합을 정렬할 수 있다\"가 서로 같은 문장임을 보인다."
requires: [set, subset, cartesian-product, function, injective-surjective-bijective, comparing-cardinalities, equal-cardinality, well-ordered-set, comparison-of-well-ordered-sets, comparability-of-well-orderable-sets, well-orders-on-subsets, hartogs-theorem]
sources:
  - ref: open-logic-project-text
    loc: "Comparability and Hartogs' Lemma 절, 정리와 그 증명, content/set-theory/choice/hartogs.tex:47–84"
    checked: original
    note: "출처는 ZF 에서 '정렬 공리(Axiom of Well-Ordering)'와 '모든 집합 A, B 에 대하여 A ≼ B 이거나 B ≼ A'가 서로 같다는 정리를 진술하고(hartogs.tex:49–56), 앞 방향은 두 정렬과 순서동형인 서수를 잡아 서수끼리의 포함으로(59–65), 뒤 방향은 하르톡스 보조정리의 서수 β 에 대해 β ≼ A 가 아니므로 A ≼ β 이고 그 단사로 A 의 정렬을 당겨 온다는 것으로 증명한다(67–73). 이어서 정렬 공리가 성립하지 않으면 크기를 비교할 수 없는 집합들이 있다고 적는다(75–78). 이 항목의 (3)이 이 정리이고, 뒤 방향은 서수 β 대신 정렬집합 H(X) 를 써서 같은 길로, 앞 방향은 서수 대신 정렬집합의 비교 정리로 얻는 정렬할 수 있는 두 집합의 크기 비교로 증명한다. (1)과 (2)는 출처의 뒤 방향 증명을 집합 X 하나에 대해 적은 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. OL 오식 세 곳 원문 대조, 짝수 꺼내기 예와 |𝒲(X)|·|H(X)| 재계산."
added: 2026-12-15
---

:::statement
$|A| \le |B|$, $|A| < |B|$는 [[comparing-cardinalities|크기의 비교]], $|A| = |B|$는 [[equal-cardinality|크기가 같다는 정의]]의 표기이고, 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이다. $H(X)$와 그 위의 정렬 $\preceq_H$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]와 [[hartogs-theorem|하르톡스 정리]]의 것이다. 다음이 성립한다.

1. (집합 하나에서) $X$가 집합이면 다음 셋은 서로 같다.
   - (가) $X$를 정렬할 수 있다.
   - (나) $|X| \le |H(X)|$이다.
   - (다) $|X| \le |H(X)|$이거나 $|H(X)| \le |X|$이다.

   이 셋이 성립하면 $|X| < |H(X)|$이다.
2. (비교할 수 없는 두 집합) $X$를 정렬할 수 없으면 $|X| \le |H(X)|$도 $|H(X)| \le |X|$도 성립하지 않는다.
3. (전역 꼴) 다음 두 문장은 서로 같다. 곧 한쪽을 받아들이면 다른 쪽을 증명할 수 있다.
   - (가) 모든 집합 $A$, $B$에 대하여 $|A| \le |B|$이거나 $|B| \le |A|$이다.
   - (나) 모든 집합을 정렬할 수 있다.

   이 사이트는 두 문장 가운데 어느 것도 받아들이지 않는다.
:::

:::english
$|A| \le |B|$, $|A| < |B|$ and $|A| = |B|$ are as defined earlier, "well-orderable" is as for well-ordered sets, and $H(X)$ with its well-order $\preceq_H$ is as in Hartogs' theorem. The following hold.

1. (For one set) For a set $X$ the following are equivalent: (a) $X$ is well-orderable; (b) $|X| \le |H(X)|$; (c) $|X| \le |H(X)|$ or $|H(X)| \le |X|$. When they hold, $|X| < |H(X)|$.
2. (Two incomparable sets) If $X$ is not well-orderable, then neither $|X| \le |H(X)|$ nor $|H(X)| \le |X|$ holds.
3. (Global form) The following two statements are equivalent, that is, either one can be proved from the other: (a) for all sets $A$ and $B$, $|A| \le |B|$ or $|B| \le |A|$; (b) every set is well-orderable. This site accepts neither of them.
:::

## 직관

정렬할 수 있는 두 집합은 늘 크기를 비교할 수 있습니다([[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]). 이 항목은 그 거꾸로를 말합니다. 비교할 상대로 정렬집합 $H(X)$를 고르면, $X$가 $H(X)$와 비교되기만 해도 $X$를 정렬할 수 있습니다. $H(X)$가 $X$로 들어가는 쪽은 하르톡스 정리가 막으므로 남는 것은 $X$가 $H(X)$로 들어가는 쪽뿐이고, 그 단사로 $H(X)$의 정렬을 $X$로 당겨 오면 되기 때문입니다.

그래서 정렬할 수 없는 집합 $X$가 있다면, $X$와 $H(X)$는 어느 쪽도 다른 쪽으로 단사가 없는 두 집합입니다. 유한집합이나 자연수의 부분집합에서 보던 "두 집합 가운데 하나는 다른 하나에 들어간다"는 그림이, 정렬할 수 없는 집합 앞에서는 깨집니다.

(3)은 이것을 모든 집합에 대한 문장으로 옮긴 것입니다. "모든 집합을 정렬할 수 있다"는 이 사이트에서 증명하지도 받아들이지도 않는 문장이고, (3)은 그것이 "모든 두 집합의 크기를 비교할 수 있다"와 같은 힘을 가진다는 것만 말합니다.

## 증명

:::proof
아래에서 "하르톡스 (n)"은 [[hartogs-theorem|하르톡스 정리]]의 번호이고, 하르톡스 (1)에 의해 $(H(X), \preceq_H)$는 정렬집합이다.

**1의 증명.** *(가)에서 (나).* $\preceq$가 $X$ 위의 정렬 순서이면 항등함수는 $X$에서 $X$로의 단사이므로, 하르톡스 (4)의 (i)에 의해 $(X, \preceq)$는 $(H(X), \preceq_H)$보다 짧고, [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (1)의 (ii)에 의해 $|X| \le |H(X)|$이다.

*(나)에서 (다).* 바로 나온다.

*(다)에서 (가).* 하르톡스 (3)에 의해 $|H(X)| \le |X|$는 성립하지 않으므로 $|X| \le |H(X)|$이다. $H(X)$를 정렬할 수 있으므로 [[well-ordered-set|정렬집합]]의 (5)의 (iv)에 의해 $X$를 정렬할 수 있다.

*$|X| < |H(X)|$.* 셋이 성립하면 $|X| \le |H(X)|$이다. $X$에서 $H(X)$로의 전단사 $u$가 있다면 그 역함수는 $H(X)$에서 $X$로의 단사여서 하르톡스 (3)에 어긋나므로 $|X| \ne |H(X)|$이다. 따라서 $|X| < |H(X)|$이다.

**2의 증명.** (1)에서 (다)가 성립하면 (가)가 성립하므로, (가)가 성립하지 않으면 (다)도 성립하지 않는다.

**3의 증명.** (가)를 받아들이면, 집합 $X$마다 $A = X$, $B = H(X)$로 두어 (1)의 (다)가 성립하므로 (1)에 의해 $X$를 정렬할 수 있다. (나)를 받아들이면, 집합 $A$, $B$를 둘 다 정렬할 수 있으므로 [[comparability-of-well-orderable-sets|정렬할 수 있는 두 집합의 크기 비교]]의 (2)에 의해 $|A| \le |B|$이거나 $|B| \le |A|$이다.
:::

## 예시와 반례

:::example[유한집합과 그 하르톡스 정렬집합]
$X = \{x, y, z\}$이면 [[hartogs-theorem|하르톡스 정리]]의 예처럼 $H(X)$는 원소 넷인 정렬집합입니다. $X$는 정렬할 수 있고, $X$에서 $H(X)$로의 단사는 있지만 전단사는 없으므로 $|X| < |H(X)|$이며 (1)과 맞습니다.
:::

## 확인 질문

:::check[$|X| \le |H(X)|$만 알면 $X$ 위의 정렬 순서를 실제로 적을 수 있는가?]
단사 $g : X \to H(X)$를 하나 잡으면 적을 수 있습니다. [[well-ordered-set|정렬집합]]의 (5)의 (ii)에 의해 $\{(x, y) \in X \times X : g(x) \preceq_H g(y)\}$가 $X$ 위의 정렬 순서입니다. 이 순서는 $g$에 따라 달라질 수 있습니다.
:::
