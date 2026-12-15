---
title: 부분순서집합의 상계와 최대·극대 원소
title_en: Bounds, Greatest and Maximal Elements in a Partially Ordered Set
aliases: [상계, 하계, 엄격한 상계, 엄격한 하계, 최대 원소, 최소 원소, 극대 원소, 극소 원소, 상한, 하한, 위로 유계, 아래로 유계, upper bound, lower bound, strict upper bound, greatest element, least element, maximal element, minimal element, supremum, infimum, least upper bound]
kind: definition
field: logic-foundations
msc: ["06A06"]
level: intro
summary: 부분순서집합의 부분집합의 상계·하계, 엄격한 상계, 최대·최소 원소, 극대·극소 원소, 상한·하한을 정의하고, 유일성, 최대 원소와 극대 원소의 관계, 엄격한 상계가 없는 집합의 상계는 극대 원소라는 것, 공집합, 그리고 정수·실수에서 이미 쓰던 같은 낱말과 뜻이 같다는 것을 증명한다.
requires: [set, subset, power-set, family-of-sets, partial-order, well-ordering-principle, upper-bound-and-supremum, real-order-axioms]
sources:
  - ref: sep-axiom-of-choice
    loc: "3. Maximal Principles and Zorn’s Lemma, sep-ac.txt:451–457 (upper bound, maximal element)"
    checked: original
    note: "출처는 부분순서집합 (P, ≤) 의 부분집합 X 의 상계를 'x ≤ a for every x ∈ X 인 a ∈ P' 로 정의하고, 극대 원소를 '{a} 의 상계 전체의 집합이 {a} 와 같은 a' 로 정의한 뒤 '본질적으로 a 보다 엄격하게 큰 원소가 없다는 뜻'이라고 덧붙인다(sep-ac.txt:451–457). 이 항목은 극대 원소를 'E 의 원소이고 그보다 엄격하게 큰 E 의 원소가 없는 것' 으로 정의한다. E = P 일 때 출처의 정의와 같다: {a} 의 상계는 a ⪯ b 인 b 이고, 그 집합이 {a} 이면 a ≺ b 인 b 가 없으며, 거꾸로 a ≺ b 인 b 가 없으면 a ⪯ b 인 b 는 a 뿐이다. 출처는 E ⊆ P 의 극대 원소를 따로 정의하지 않고 P 의 극대 원소만 정의한다."
  - ref: incatasciato-sanchez-terraf-chain-bounding
    loc: "2. The greatest good chain, p.2 (strict upper bound); 3절 Corollary 7, p.3 (상계와 극대 원소); Corollary 10, p.4 (least upper bound)"
    checked: original
    note: "출처는 부분순서집합 P 와 C ⊆ P 에 대해 '모든 c ∈ C 에서 c < s' 인 s ∈ P 를 엄격한 상계(strict upper bound)라 부른다(p.2). (6)은 출처 Corollary 7 의 증명(p.3)의 'C 에 엄격한 상계가 없으면 C 의 상계는 모두 P 의 극대 원소이다' 를 명제로 올린 것이고, 출처는 이 단계를 한 문장으로 적고 근거를 따로 쓰지 않는다. 출처 Corollary 10(p.4)은 least upper bound 와 sup C 를 정의 없이 쓴다."
  - ref: open-logic-project-text
    loc: "Trees 절, content/sets-functions-relations/relations/trees.tex:44–46 (least element); From ℚ to ℝ 절, content/sets-functions-relations/arithmetization/cuts.tex:47–52, 58–78 (upper bound, least upper bound of a set of cuts); Successor and Limit Ordinals 절, content/set-theory/ordinals/opps.tex:65–76 (least strict upper bound)"
    checked: original
    note: "출처는 부분순서 ≤ 를 가진 집합 A 의 최소 원소(least element)를 '모든 y ∈ A 에서 x ≤ y 인 x ∈ A' 로 정의한다. 이 항목의 최소 원소에서 E = P 인 경우와 같다. 최대 원소, 극소 원소, 하계, 하한은 출처의 sets-functions-relations 부분에서 정의로 찾지 못했고, 상계와 상한은 아래의 절단의 집합에서만 풀어 적혀 있다(검색어 maximal, greatest, upper bound, supremum, least upper, minimal, relations 폴더 전체와 content/ 전체). 출처의 cauchy.tex:177 은 실수를 구성하는 자리에서 upper bound 와 least upper bound 를 정의 없이 쓴다. 출처 cuts.tex:47–52 는 ⊆ 로 순서를 준 절단의 집합 S 에 대해 상계를 '(∀α ∈ S) α ⊆ λ' 인 절단 λ 로, 가장 작은 상계를 '모든 상계 β 에서 λ ⊆ β' 인 것으로 풀어 적는다. 이것은 이 항목의 상계와 상한을 (절단의 집합, ⊆) 에서 쓴 것이다. 출처 Theorem realcompleteness 의 증명(cuts.tex:58–78)은 λ = ⋃S 가 S 의 상계이고 모든 상계에 포함된다는 것을 보이는데, 이것은 (10)의 (ii)의 합집합 쪽과 같은 논법이다. 출처 opps.tex:65–76 은 서수의 집합 X 에 대해 ⋃{α + 1 : α ∈ X} 를 'least strict upper bound'(lsub)라 부르고, 각주에서 X 에 최대 원소 α 가 있으면 가장 작은 엄격한 상계(α + 1)와 가장 작은 비엄격 상계(α)가 갈라진다고 적는다. 이 항목이 상계와 엄격한 상계를 나누는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
$(P, \preceq)$를 [[partial-order|부분순서집합]]이라 하고 $\prec$를 그 엄격한 부분이라 하자. $E \subseteq P$일 때 다음을 정의한다. 아래의 원소는 모두 $P$의 원소이다.

- $u \in P$가 $E$의 **상계**(upper bound)인 것은 정확히 모든 $x \in E$에 대하여 $x \preceq u$일 때이다. $E$가 **위로 유계**(bounded above)인 것은 정확히 $E$의 상계인 $P$의 원소가 있을 때이다.
- $u \in P$가 $E$의 **하계**(lower bound)인 것은 정확히 모든 $x \in E$에 대하여 $u \preceq x$일 때이다. $E$가 **아래로 유계**(bounded below)인 것은 정확히 $E$의 하계인 $P$의 원소가 있을 때이다.
- $s \in P$가 $E$의 **엄격한 상계**(strict upper bound)인 것은 정확히 모든 $x \in E$에 대하여 $x \prec s$일 때이다. $s \in P$가 $E$의 **엄격한 하계**(strict lower bound)인 것은 정확히 모든 $x \in E$에 대하여 $s \prec x$일 때이다.
- $M$이 $E$의 **최대 원소**(greatest element)인 것은 정확히 $M \in E$이고 $M$이 $E$의 상계일 때이다. $m$이 $E$의 **최소 원소**(least element)인 것은 정확히 $m \in E$이고 $m$이 $E$의 하계일 때이다.
- $m$이 $E$의 **극대 원소**(maximal element)인 것은 정확히 $m \in E$이고 $m \prec x$인 $x \in E$가 없을 때이다. $m$이 $E$의 **극소 원소**(minimal element)인 것은 정확히 $m \in E$이고 $x \prec m$인 $x \in E$가 없을 때이다.
- $s \in P$가 $E$의 **상한**(supremum, least upper bound)인 것은 정확히 $s$가 $E$의 상계이고 $E$의 모든 상계 $b$에 대하여 $s \preceq b$일 때이다. $t \in P$가 $E$의 **하한**(infimum, greatest lower bound)인 것은 정확히 $t$가 $E$의 하계이고 $E$의 모든 하계 $b$에 대하여 $b \preceq t$일 때이다.

$E = P$일 때 "$P$의 최대 원소", "$P$의 극대 원소"처럼 말한다. 다음이 성립한다.

1. (거꾸로 된 순서) $E$의 하계, 엄격한 하계, 최소 원소, 극소 원소, 하한은 각각 거꾸로 된 순서 $(P, \succeq)$([[partial-order|부분순서와 전순서]]의 (5))에서의 $E$의 상계, 엄격한 상계, 최대 원소, 극대 원소, 상한과 같다. $E$가 아래로 유계인 것은 정확히 $(P, \succeq)$에서 위로 유계일 때이다.
2. (유일성) $E$의 최대 원소, 최소 원소, 상한, 하한은 각각 있으면 하나뿐이다. 그래서 있을 때 각각 $\max E$, $\min E$, $\sup E$, $\inf E$로 쓴다.
3. (최대 원소와 극대 원소)
   - (i) $M$이 $E$의 최대 원소이면 $M$은 $E$의 극대 원소이고, $E$의 극대 원소는 $M$ 하나뿐이다. $m$이 $E$의 최소 원소이면 $m$은 $E$의 극소 원소이고, $E$의 극소 원소는 $m$ 하나뿐이다.
   - (ii) $E$의 어느 두 원소도 비교 가능하면(특히 $\preceq$가 전순서이면) $E$의 극대 원소는 $E$의 최대 원소이고, $E$의 극소 원소는 $E$의 최소 원소이다.
4. (최대 원소와 상한) $E$의 최대 원소는 $E$의 상한이다. 곧 $\max E$가 있으면 $\sup E = \max E$이다. 거꾸로 $E$의 상한이 $E$에 속하면 그것은 $E$의 최대 원소이다. 최소 원소와 하한에 대해서도 같다. 곧 $\min E$가 있으면 $\inf E = \min E$이고, $E$의 하한이 $E$에 속하면 그것은 $E$의 최소 원소이다.
5. (상계와 엄격한 상계)
   - (i) $u$가 $E$의 상계이고 $u \preceq v$이면 $v$도 $E$의 상계이다.
   - (ii) $u$가 $E$의 상계이고 $u \prec v$이면 $v$는 $E$의 엄격한 상계이다.
   - (iii) $E$의 엄격한 상계는 $E$의 상계이고 $E$에 속하지 않는다.
   - (iv) $F \subseteq E$이면 $E$의 상계는 $F$의 상계이고 $E$의 엄격한 상계는 $F$의 엄격한 상계이다.

   하계와 엄격한 하계에 대해서도 $\preceq$, $\prec$를 $\succeq$, $\succ$로 바꾼 같은 문장이 성립한다.
6. (엄격한 상계가 없는 집합) $E$의 엄격한 상계인 $P$의 원소가 없으면 $E$의 상계는 모두 $P$의 극대 원소이다. $E$의 엄격한 하계인 $P$의 원소가 없으면 $E$의 하계는 모두 $P$의 극소 원소이다.
7. (공집합) $P$의 모든 원소는 $\emptyset$의 상계이자 하계이고, 엄격한 상계이자 엄격한 하계이다. $\emptyset$은 최대 원소, 최소 원소, 극대 원소, 극소 원소를 갖지 않는다. $\emptyset$의 상한이 있는 것은 정확히 $P$의 최소 원소가 있을 때이고 그때 $\sup \emptyset = \min P$이다. $\emptyset$의 하한이 있는 것은 정확히 $P$의 최대 원소가 있을 때이고 그때 $\inf \emptyset = \max P$이다.
8. (부분순서집합의 부분집합) $Q \subseteq P$이고 $(Q, \preceq)$가 [[partial-order|부분순서와 전순서]]의 (4)의 제한한 순서이며 $E \subseteq Q$라 하자.
   - (i) $E$의 최대 원소, 최소 원소, 극대 원소, 극소 원소는 $(Q, \preceq)$에서 정하나 $(P, \preceq)$에서 정하나 같다.
   - (ii) $Q$의 원소 $u$가 $(Q, \preceq)$에서 $E$의 상계(하계, 엄격한 상계, 엄격한 하계)인 것은 정확히 $(P, \preceq)$에서 그러할 때이다.
   - (iii) $(P, \preceq)$에서의 $E$의 상한 $s$가 $Q$에 속하면 $s$는 $(Q, \preceq)$에서도 $E$의 상한이다. $(P, \preceq)$에서의 $E$의 하한이 $Q$에 속하면 그것은 $(Q, \preceq)$에서도 $E$의 하한이다.
9. (이미 있는 낱말과의 일치)
   - (i) $(P, \preceq) = (\mathbb{Z}, \le)$([[partial-order|부분순서와 전순서]]의 (6)의 (i))이고 $A \subseteq \mathbb{Z}$이면, 이 항목의 뜻으로 $A$의 최소 원소, 최대 원소, $A$가 아래로 유계, 위로 유계인 것은 각각 [[well-ordering-principle|정렬 원리]]의 같은 이름의 것과 같다. $A \subseteq \mathbb{N}$이면 (8)의 (i)에 의해 $(\mathbb{N}, \le)$에서 정한 $A$의 최소 원소도 같다. 따라서 정렬 원리의 2번 명제는 "$(\mathbb{N}, \le)$의 공집합이 아닌 부분집합은 이 항목의 뜻으로 최소 원소를 갖는다"와 같다.
   - (ii) $(P, \preceq) = (\mathbb{R}, \le)$([[partial-order|부분순서와 전순서]]의 (6)의 (ii))이고 $E \subseteq \mathbb{R}$이면, 이 항목의 뜻으로 $E$의 상계, 하계, 위로 유계, 아래로 유계, 상한, 하한, 최대 원소, 최소 원소는 각각 [[upper-bound-and-supremum]]의 상계, 하계, 위로 유계, 아래로 유계, 상한, 하한, 최댓값, 최솟값과 같다. 따라서 $\sup E$, $\inf E$, $\max E$, $\min E$는 두 항목에서 같은 뜻이다.
10. (멱집합) $X$가 집합이고 $(\mathscr{P}(X), \subseteq)$가 [[partial-order|부분순서와 전순서]]의 (6)의 (iii)의 부분순서집합이라 하자.
    - (i) $X$는 $\mathscr{P}(X)$의 최대 원소이고 $\emptyset$은 최소 원소이다.
    - (ii) $\mathcal{A} \subseteq \mathscr{P}(X)$이면 [[family-of-sets|집합족]] $\mathcal{A}$의 합집합 $\bigcup \mathcal{A}$는 $(\mathscr{P}(X), \subseteq)$에서 $\mathcal{A}$의 상한이고, $X$의 집합족으로 본 교집합 $\bigcap \mathcal{A}$는 $\mathcal{A}$의 하한이다. $\mathcal{A} = \emptyset$이면 각각 $\emptyset$과 $X$이다.
:::

:::english
Let $(P, \preceq)$ be a partially ordered set with strict part $\prec$. For $E \subseteq P$ we define the following; all elements mentioned are elements of $P$.

- $u \in P$ is an **upper bound** of $E$ exactly when $x \preceq u$ for every $x \in E$. $E$ is **bounded above** exactly when some element of $P$ is an upper bound of $E$.
- $u \in P$ is a **lower bound** of $E$ exactly when $u \preceq x$ for every $x \in E$. $E$ is **bounded below** exactly when some element of $P$ is a lower bound of $E$.
- $s \in P$ is a **strict upper bound** of $E$ exactly when $x \prec s$ for every $x \in E$. $s \in P$ is a **strict lower bound** of $E$ exactly when $s \prec x$ for every $x \in E$.
- $M$ is a **greatest element** of $E$ exactly when $M \in E$ and $M$ is an upper bound of $E$. $m$ is a **least element** of $E$ exactly when $m \in E$ and $m$ is a lower bound of $E$.
- $m$ is a **maximal element** of $E$ exactly when $m \in E$ and there is no $x \in E$ with $m \prec x$. $m$ is a **minimal element** of $E$ exactly when $m \in E$ and there is no $x \in E$ with $x \prec m$.
- $s \in P$ is a **supremum** (least upper bound) of $E$ exactly when $s$ is an upper bound of $E$ and $s \preceq b$ for every upper bound $b$ of $E$. $t \in P$ is an **infimum** (greatest lower bound) of $E$ exactly when $t$ is a lower bound of $E$ and $b \preceq t$ for every lower bound $b$ of $E$.

When $E = P$ we speak of "a greatest element of $P$", "a maximal element of $P$", and so on. The following hold.

1. (Reverse order) The lower bounds, strict lower bounds, least elements, minimal elements, and infima of $E$ are, respectively, the upper bounds, strict upper bounds, greatest elements, maximal elements, and suprema of $E$ in the reverse order $(P, \succeq)$. $E$ is bounded below exactly when it is bounded above in $(P, \succeq)$.
2. (Uniqueness) A greatest element, a least element, a supremum, and an infimum of $E$ are each unique if they exist. When they exist we write them $\max E$, $\min E$, $\sup E$, $\inf E$.
3. (Greatest and maximal elements)
   - (i) If $M$ is a greatest element of $E$, then $M$ is a maximal element of $E$ and is the only maximal element of $E$. If $m$ is a least element of $E$, then $m$ is a minimal element of $E$ and is the only minimal element of $E$.
   - (ii) If any two elements of $E$ are comparable (in particular, if $\preceq$ is a total order), then a maximal element of $E$ is the greatest element of $E$, and a minimal element of $E$ is the least element of $E$.
4. (Greatest element and supremum) A greatest element of $E$ is a supremum of $E$; that is, if $\max E$ exists then $\sup E = \max E$. Conversely, if a supremum of $E$ belongs to $E$, it is the greatest element of $E$. The same holds for least elements and infima: if $\min E$ exists then $\inf E = \min E$, and an infimum of $E$ that belongs to $E$ is the least element of $E$.
5. (Upper bounds and strict upper bounds)
   - (i) If $u$ is an upper bound of $E$ and $u \preceq v$, then $v$ is an upper bound of $E$.
   - (ii) If $u$ is an upper bound of $E$ and $u \prec v$, then $v$ is a strict upper bound of $E$.
   - (iii) A strict upper bound of $E$ is an upper bound of $E$ and does not belong to $E$.
   - (iv) If $F \subseteq E$, then every upper bound of $E$ is an upper bound of $F$, and every strict upper bound of $E$ is a strict upper bound of $F$.

   The same statements with $\preceq$, $\prec$ replaced by $\succeq$, $\succ$ hold for lower bounds and strict lower bounds.
6. (Sets without strict upper bounds) If no element of $P$ is a strict upper bound of $E$, then every upper bound of $E$ is a maximal element of $P$. If no element of $P$ is a strict lower bound of $E$, then every lower bound of $E$ is a minimal element of $P$.
7. (The empty set) Every element of $P$ is an upper bound and a lower bound of $\emptyset$, and a strict upper bound and a strict lower bound of $\emptyset$. The set $\emptyset$ has no greatest, least, maximal, or minimal element. $\emptyset$ has a supremum exactly when $P$ has a least element, and then $\sup \emptyset = \min P$. $\emptyset$ has an infimum exactly when $P$ has a greatest element, and then $\inf \emptyset = \max P$.
8. (Subsets of a partially ordered set) Let $Q \subseteq P$, let $(Q, \preceq)$ carry the restricted order, and let $E \subseteq Q$.
   - (i) The greatest, least, maximal, and minimal elements of $E$ are the same whether determined in $(Q, \preceq)$ or in $(P, \preceq)$.
   - (ii) An element $u$ of $Q$ is an upper bound (lower bound, strict upper bound, strict lower bound) of $E$ in $(Q, \preceq)$ exactly when it is one in $(P, \preceq)$.
   - (iii) If the supremum $s$ of $E$ in $(P, \preceq)$ belongs to $Q$, then $s$ is also the supremum of $E$ in $(Q, \preceq)$. If the infimum of $E$ in $(P, \preceq)$ belongs to $Q$, it is also the infimum of $E$ in $(Q, \preceq)$.
9. (Agreement with existing terms)
   - (i) If $(P, \preceq) = (\mathbb{Z}, \le)$ and $A \subseteq \mathbb{Z}$, then a least element and a greatest element of $A$, and $A$ being bounded below or bounded above, in the sense of this entry are the same as the notions of the same names in the well-ordering principle entry. If $A \subseteq \mathbb{N}$, then by (8)(i) the least element of $A$ determined in $(\mathbb{N}, \le)$ is the same as well. Hence statement 2 of the well-ordering principle says exactly that every nonempty subset of $(\mathbb{N}, \le)$ has a least element in the sense of this entry.
   - (ii) If $(P, \preceq) = (\mathbb{R}, \le)$ and $E \subseteq \mathbb{R}$, then the upper bounds, lower bounds, being bounded above or below, suprema, infima, greatest elements, and least elements of $E$ in the sense of this entry are the same as the upper bounds, lower bounds, being bounded above or below, suprema, infima, maxima, and minima in the entry on upper bounds and suprema. Hence $\sup E$, $\inf E$, $\max E$, $\min E$ mean the same in both entries.
10. (Power sets) Let $X$ be a set and $(\mathscr{P}(X), \subseteq)$ the partially ordered set of (6)(iii) of the entry on partial orders.
    - (i) $X$ is the greatest element of $\mathscr{P}(X)$ and $\emptyset$ is its least element.
    - (ii) If $\mathcal{A} \subseteq \mathscr{P}(X)$, then the union $\bigcup \mathcal{A}$ of the family $\mathcal{A}$ is the supremum of $\mathcal{A}$ in $(\mathscr{P}(X), \subseteq)$, and the intersection $\bigcap \mathcal{A}$, taken with $\mathcal{A}$ regarded as a family of subsets of $X$, is the infimum of $\mathcal{A}$. If $\mathcal{A} = \emptyset$, these are $\emptyset$ and $X$ respectively.
:::

## 직관

정수나 실수에서는 어느 두 수나 크기를 비교할 수 있어서 "가장 큰 것"과 "더 큰 것이 없는 것"이 같은 말입니다. 부분순서에서는 이 둘이 갈라질 수 있습니다. 극대 원소는 "나보다 위에 있는 것이 없다"는 뜻이고, 최대 원소는 "모두가 나 아래에 있다"는 뜻입니다. 비교할 수 없는 원소가 있으면 앞의 것은 성립해도 뒤의 것은 성립하지 않을 수 있습니다.

회사의 결재 관계를 생각해 봅시다. 두 부서의 부서장은 각자 위에 아무도 없으면 둘 다 "극대 원소"이지만, 서로를 결재하지 않으므로 어느 쪽도 "최대 원소"는 아닙니다. 비유에서 "위에 아무도 없다"가 극대 원소의 정의의 "$m \prec x$인 $x$가 없다"에, "모두를 결재한다"가 최대 원소의 정의의 "$E$의 상계"에 해당합니다.

상계와 엄격한 상계의 차이는 등호입니다. 엄격한 상계는 $E$ 바깥에 있어야 하므로((5)의 (iii)), "$E$를 넘어서는 원소"를 가리킵니다. (6)은 넘어설 원소가 하나도 없는 집합의 상계는 그 위에 아무것도 없다는 것을 말합니다.

이 사이트는 정수와 실수에서 "최소 원소", "상한", "최댓값"을 이미 정의했습니다. (9)는 이 항목의 정의가 그 경우에 같은 뜻이라는 것을 보여서, 같은 낱말에 두 정의가 생기지 않게 합니다. 실수에서 이미 "최댓값"이라 부르던 것을 일반 부분순서집합에서는 "최대 원소"라고 부릅니다.

## 증명

:::idea
모든 진술은 정의를 펼쳐 반대칭성, 추이성, [[partial-order|부분순서와 전순서]]의 (1)의 (iii)(iv)를 쓰는 것으로 나옵니다. 하계 쪽은 거꾸로 된 순서에 위쪽 진술을 쓴 것입니다.
:::

:::hint
(6)에서 상계 $u$보다 엄격하게 큰 원소 $v$가 있다고 해 보세요. (5)의 (ii)가 무엇을 말해 주나요?
:::

:::proof
아래에서 "순서 (n)"은 [[partial-order|부분순서와 전순서]]의 번호이다.

**1의 증명.** 순서 (5)에 의해 $(P, \succeq)$는 부분순서집합이고 그 엄격한 부분은 $\succ$이다. $u \in P$에 대하여, $(P, \succeq)$에서 $u$가 $E$의 상계인 것은 모든 $x \in E$에서 $x \succeq u$, 곧 $u \preceq x$인 것이므로 $(P, \preceq)$에서 $E$의 하계인 것과 같다. 엄격한 상계도 같은 방법으로 "모든 $x \in E$에서 $x \succ u$", 곧 $u \prec x$이므로 엄격한 하계와 같다. 최대 원소는 $E$에 속하는 상계이므로 $E$에 속하는 하계, 곧 최소 원소와 같다. $(P, \succeq)$에서 $m$이 극대 원소인 것은 $m \in E$이고 $m \succ x$인 $x \in E$가 없는 것, 곧 $x \prec m$인 $x \in E$가 없는 것이므로 극소 원소와 같다. $(P, \succeq)$에서 $t$가 상한인 것은 $t$가 ($\succeq$의) 상계, 곧 $E$의 하계이고 $E$의 모든 하계 $b$에서 $t \succeq b$, 곧 $b \preceq t$인 것이므로 하한과 같다. 위로 유계는 상계가 있는 것이므로 아래로 유계와 같다.

**2의 증명.** $M$, $M'$이 $E$의 최대 원소이면 $M' \in E$이고 $M$이 상계이므로 $M' \preceq M$이고, 같은 까닭으로 $M \preceq M'$이다. 반대칭성에 의해 $M = M'$이다. $s$, $s'$이 $E$의 상한이면 $s'$이 상계이고 $s$가 상한이므로 $s \preceq s'$이고, 같은 까닭으로 $s' \preceq s$이다. 반대칭성에 의해 $s = s'$이다. 최소 원소와 하한은 (1)에 의해 $(P, \succeq)$의 최대 원소와 상한이므로 방금 보인 것을 $(P, \succeq)$에 쓰면 하나뿐이다.

**3의 증명.** (i) $M$이 $E$의 최대 원소라 하자. $M \prec x$인 $x \in E$가 있다고 하면 $M$이 상계이므로 $x \preceq M$인데, 이는 순서 (1)의 (iii)에 어긋난다. 따라서 $M$은 극대 원소이다. $m$이 $E$의 극대 원소이면 $m \in E$이므로 $m \preceq M$이다. $m \ne M$이면 $m \prec M$이고 $M \in E$이므로 $m$이 극대 원소라는 것에 어긋난다. 따라서 $m = M$이다. 최소 원소에 대한 문장은 (1)에 의해 $(P, \succeq)$에서 방금 보인 문장이다.

(ii) $E$의 어느 두 원소도 비교 가능하고 $m$이 $E$의 극대 원소라 하자. $x \in E$이면 $x \preceq m$이거나 $m \preceq x$이다. 뒤의 경우에 $m \ne x$이면 $m \prec x$가 되어 극대 원소라는 것에 어긋나므로 $m = x$이고, 이때도 반사성에 의해 $x \preceq m$이다. 따라서 $m$은 $E$의 상계이고 $m \in E$이므로 최대 원소이다. 두 원소가 $\succeq$로 비교 가능한 것은 순서 (5)에 의해 $\preceq$로 비교 가능한 것과 같으므로, 극소 원소에 대한 문장은 (1)에 의해 $(P, \succeq)$에서 방금 보인 문장이다. $\preceq$가 전순서이면 $P$의 어느 두 원소도 비교 가능하므로 $E$의 두 원소도 그렇다.

**4의 증명.** $M$이 $E$의 최대 원소이고 $b$가 $E$의 상계이면 $M \in E$이므로 $M \preceq b$이다. $M$은 상계이기도 하므로 상한이다. 거꾸로 상한 $s$가 $E$에 속하면 $s$는 $E$에 속하는 상계이므로 최대 원소이다. 최소 원소와 하한에 대한 문장은 (1)에 의해 $(P, \succeq)$에서 방금 보인 문장이다.

**5의 증명.** (i) $x \in E$이면 $x \preceq u$이고 $u \preceq v$이므로 추이성에 의해 $x \preceq v$이다. (ii) $x \in E$이면 $x \preceq u$이고 $u \prec v$이므로 순서 (1)의 (iv)에 의해 $x \prec v$이다. (iii) $s$가 엄격한 상계이면 모든 $x \in E$에서 $x \prec s$이므로 $x \preceq s$이다. $s \in E$라고 하면 $s \prec s$가 되는데 이는 순서 (1)의 (ii)에 어긋난다. (iv) $F$의 원소는 $E$의 원소이므로 정의에서 바로 나온다. 하계 쪽 문장은 (1)에 의해 $(P, \succeq)$에서 (i)–(iv)를 쓴 것이다.

**6의 증명.** $E$의 엄격한 상계가 없다고 하고 $u$를 $E$의 상계라 하자. $u \in P$이다. $u \prec v$인 $v \in P$가 있다고 하면 (5)의 (ii)에 의해 $v$는 $E$의 엄격한 상계인데, 이는 가정에 어긋난다. 따라서 $u$는 $P$의 극대 원소이다. 하계 쪽 문장은 (1)에 의해 $(P, \succeq)$에서 방금 보인 문장이다.

**7의 증명.** $\emptyset$에는 원소가 없으므로 "모든 $x \in \emptyset$에 대하여 …"는 어떤 $u \in P$에서도 참이다. 따라서 $P$의 모든 원소는 $\emptyset$의 상계, 하계, 엄격한 상계, 엄격한 하계이다. 최대·최소·극대·극소 원소는 $\emptyset$의 원소여야 하므로 없다. $s \in P$가 $\emptyset$의 상한인 것은 (상계라는 조건은 늘 참이므로) 모든 $b \in P$에서 $s \preceq b$인 것, 곧 $s$가 $P$의 하계인 것이고, $s \in P$이므로 $s$가 $P$의 최소 원소인 것과 같다. 하한에 대한 문장은 (1)에 의해 $(P, \succeq)$에서 방금 보인 문장이다.

**8의 증명.** 순서 (4)에 의해 $Q$의 원소 $x$, $y$에서 $x \preceq_Q y$인 것은 $x \preceq y$인 것과, $x \prec_Q y$인 것은 $x \prec y$인 것과 같다. (i) 최대·최소·극대·극소 원소의 정의는 $E$의 원소와 $E$의 원소 사이의 $\preceq$, $\prec$만 쓰고 $E \subseteq Q$이므로 두 순서에서 같은 조건이 된다. (ii) $u \in Q$일 때 상계, 하계, 엄격한 상계, 엄격한 하계의 정의는 $u$와 $E$의 원소 사이의 $\preceq$, $\prec$만 쓰므로 같은 조건이 된다. (iii) $s \in Q$는 $(P, \preceq)$에서 $E$의 상계이므로 (ii)에 의해 $(Q, \preceq)$에서도 상계이다. $b \in Q$가 $(Q, \preceq)$에서 $E$의 상계이면 (ii)에 의해 $(P, \preceq)$에서도 상계이고, $s$가 $(P, \preceq)$에서의 상한이므로 $s \preceq b$이다. 따라서 $s$는 $(Q, \preceq)$에서 상한이다. 하한에 대해서는 $(P, \succeq)$와 $(Q, \succeq)$에서 같은 논법을 쓰고 (1)로 옮긴다.

**9의 증명.** (i) 순서 (6)의 (i)에 의해 $(\mathbb{Z}, \le)$는 부분순서집합이다. [[well-ordering-principle|정렬 원리]]에서 $A$의 최소 원소는 "$m \in A$이고 모든 $a \in A$에서 $m \le a$"이고, 이것은 이 항목의 "$m \in A$이고 $m$이 $A$의 하계"와 같은 조건이다. 최대 원소도 같다. 정렬 원리에서 아래로 유계는 "어떤 정수 $c$가 있어 모든 $a \in A$에서 $c \le a$"이고, 이것은 이 항목의 "$A$의 하계인 $\mathbb{Z}$의 원소가 있다"와 같은 조건이다. 위로 유계도 같다. $A \subseteq \mathbb{N} \subseteq \mathbb{Z}$이면 (8)의 (i)에 의해 $(\mathbb{N}, \le)$에서 정한 최소 원소는 $(\mathbb{Z}, \le)$에서 정한 것과 같다. 마지막 문장은 이 두 사실을 정렬 원리의 2번 명제에 넣은 것이다.

(ii) 순서 (6)의 (ii)에 의해 $(\mathbb{R}, \le)$는 부분순서집합이다. [[upper-bound-and-supremum]]의 정의를 하나씩 나란히 놓는다. 상계 "모든 $x \in E$에서 $x \le b$인 실수 $b$", 하계, 위로 유계 "상계인 실수가 있다", 아래로 유계, 상한 "상계이고 모든 상계 $b$에서 $s \le b$", 하한 "하계이고 모든 하계 $b$에서 $b \le t$"는 이 항목의 정의에서 $P = \mathbb{R}$, $\preceq\, = \,\le$로 둔 것과 글자 그대로 같은 조건이다. 최댓값 "$M \in E$이고 $M$이 $E$의 상계"는 이 항목의 최대 원소와, 최솟값은 최소 원소와 같은 조건이다. 따라서 네 기호는 같은 원소를 가리킨다.

**10의 증명.** 아래에서 [[family-of-sets|집합족의 합집합과 교집합]]의 번호를 "집합족 (n)"으로 쓴다. (i) $\mathscr{P}(X)$의 원소 $A$는 $X$의 부분집합이므로 $A \subseteq X$이고, $X \in \mathscr{P}(X)$이다. 따라서 $X$는 최대 원소이다. 공집합은 모든 집합의 부분집합이고(원소가 없으므로 "$x \in \emptyset$이면 $x \in A$"가 늘 참이다) $\emptyset \in \mathscr{P}(X)$이므로 최소 원소이다.

(ii) $\bigcup \mathcal{A}$는 $X$의 부분집합이므로 $\mathscr{P}(X)$의 원소이다. 집합족 (1)에 의해 모든 $A \in \mathcal{A}$에서 $A \subseteq \bigcup \mathcal{A}$이므로 $\bigcup \mathcal{A}$는 $\mathcal{A}$의 상계이다. $S \in \mathscr{P}(X)$가 $\mathcal{A}$의 상계이면 모든 $A \in \mathcal{A}$에서 $A \subseteq S$이므로 집합족 (2)의 (i)에 의해 $\bigcup \mathcal{A} \subseteq S$이다. 따라서 $\bigcup \mathcal{A}$는 상한이다. 교집합도 같은 방법으로, 집합족 (1)에 의해 $\bigcap \mathcal{A}$는 모든 $A \in \mathcal{A}$의 부분집합이므로 하계이고, 하계 $S \in \mathscr{P}(X)$는 모든 $A \in \mathcal{A}$에서 $S \subseteq A$이므로 집합족 (2)의 (ii)에 의해 $S \subseteq \bigcap \mathcal{A}$이다. $\mathcal{A} = \emptyset$일 때의 값은 [[family-of-sets|집합족의 합집합과 교집합]]의 빈 집합족 문단의 $\bigcup \emptyset = \emptyset$, $\bigcap \emptyset = X$이다.
:::

## 예시와 반례

:::example[극대 원소가 셋이고 최대 원소가 없는 집합]
[[partial-order|부분순서와 전순서]]의 예시 '성분마다 비교하는 순서'의 $(\mathbb{N} \times \mathbb{N}, \preceq)$에서 $E = \{(1, 3), (2, 2), (3, 1)\}$을 봅시다. $E$의 서로 다른 두 원소는 한쪽의 첫째 성분이 더 크면 둘째 성분은 더 작으므로 비교할 수 없습니다. 그래서 $E$의 세 원소는 모두 극대 원소이고 극소 원소이기도 합니다. (3)의 (i)에 의해 최대 원소가 있었다면 극대 원소는 그것 하나뿐이어야 하므로, $E$에는 최대 원소가 없습니다.

$(a, b)$가 $E$의 상계인 것은 $1 \le a$, $2 \le a$, $3 \le a$이고 $3 \le b$, $2 \le b$, $1 \le b$인 것, 곧 $3 \le a$이고 $3 \le b$인 것입니다. $(3, 3)$은 상계이고 모든 상계 $(a, b)$에서 $(3, 3) \preceq (a, b)$이므로 $\sup E = (3, 3)$입니다. 이 상한은 $E$에 속하지 않습니다.
:::

:::example[멱집합에서 합집합이 상한이 되는 모습]
$X = \{1, 2, 3, 4\}$, $\mathcal{A} = \{\{1\}, \{2, 3\}\}$이면 (10)의 (ii)에 의해 $(\mathscr{P}(X), \subseteq)$에서 $\sup \mathcal{A} = \{1, 2, 3\}$이고 $\inf \mathcal{A} = \{1\} \cap \{2, 3\} = \emptyset$입니다. $\mathcal{A}$의 상계는 $\{1, 2, 3\}$을 포함하는 $X$의 부분집합, 곧 $\{1, 2, 3\}$과 $\{1, 2, 3, 4\}$ 둘이고, 그 가운데 가장 작은 것이 $\{1, 2, 3\}$입니다.
:::

:::counterexample[집합족 안에서 상한이 없는 두 집합]
$X = \{1, 2, 3, 4\}$이고 $Q = \{\{1\}, \{2\}, \{1, 2, 3\}, \{1, 2, 4\}\}$를 $\subseteq$로 제한한 부분순서집합 $(Q, \subseteq)$라 합시다. $E = \{\{1\}, \{2\}\}$의 $Q$ 안의 상계는 $\{1\}$과 $\{2\}$를 모두 포함하는 $Q$의 원소, 곧 $\{1, 2, 3\}$과 $\{1, 2, 4\}$입니다. 두 상계는 어느 쪽도 다른 쪽에 포함되지 않으므로 어느 것도 "모든 상계 이하"가 아니고, $E$는 $(Q, \subseteq)$에서 위로 유계이지만 상한을 갖지 않습니다.

같은 $E$가 $(\mathscr{P}(X), \subseteq)$에서는 상한 $\{1, 2\}$를 갖습니다((10)의 (ii)). (8)은 상계가 어느 순서에서 정하나 같다고 하지만, 상한은 상계들 가운데 가장 작은 것이므로 어느 집합 안에서 찾느냐에 따라 있고 없음이 달라질 수 있습니다.
:::

## 확인 질문

:::check[$(\mathbb{N}, \le)$에서 $\mathbb{N}$의 극대 원소와 상계는 무엇인가?]
둘 다 없습니다. 자연수 $n$에 대하여 $n + 1$은 자연수이고 $n < n + 1$이므로([[well-ordering-principle|정렬 원리]]의 (L3)) $n$은 극대 원소가 아니고 $\mathbb{N}$의 상계도 아닙니다($n + 1 \le n$이 아니므로). 상계가 없으므로 $\mathbb{N}$은 $(\mathbb{N}, \le)$에서 위로 유계가 아닙니다.
:::

:::check[$P = \{1, 2, 3\}$ 위의 부분순서 $\{(1, 1), (2, 2), (3, 3)\}$에서 극대 원소와 최대 원소는 무엇인가?]
같은 원소끼리만 관계가 있으므로 $\prec$인 쌍이 하나도 없습니다. 따라서 $1$, $2$, $3$은 모두 $P$의 극대 원소이자 극소 원소입니다. 극대 원소가 셋이므로 (3)의 (i)에 의해 최대 원소는 없고, 같은 까닭으로 최소 원소도 없습니다.
:::
