---
title: 결합 기약원
title_en: Join-Irreducible Elements
aliases: [결합 기약원, 상한 기약원, Ji(L), join-irreducible element, sup-irreducible element, join-prime element]
kind: definition
field: combinatorics
msc: ["06B05", "06D05"]
level: undergrad
summary: 유한한 순서격자의 원소 가운데 최소 원소가 아니면서 자기보다 작은 두 원소의 상한으로 쓸 수 없는 것을 결합 기약원이라 한다. 바로 아래에 있는 원소가 정확히 하나라는 것과 같다. 모든 원소는 자기 이하인 결합 기약원들의 상한이고, 시작 마디의 순서격자의 결합 기약원은 원래 부분순서집합과 순서동형이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, mathematical-induction, strong-induction, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, order-preserving-map, covering-relation-and-hasse-diagram, order-lattice, order-lattice-examples, distributive-order-lattice, lattice-of-down-sets]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "4.2 Lattices, Theorem 4.2.3 의 증명 줄거리, Example 4.2.4, p. 65"
    checked: original
    note: "최소 원소보다 크고 자기보다 작은 q, r 로 p = q ∨ r 로 쓸 수 없는 원소 p 를 join-irreducible 이라 한다. 이 항목의 정의와 같은 조건이다. 이어서 이것이 정확히 원소 하나를 덮는 원소와 같다고 증명 없이 적는다. (1)의 (i)이 그것이다. 이 책은 분배인 경우에 정의하지만 이 항목의 정의와 (1), (2)는 분배를 쓰지 않는다. Example 4.2.4 는 원소 n 개인 사슬의 결합 기약원이 원소 n − 1 개인 사슬을, 부분집합 전체의 결합 기약원이 반사슬을 이룬다고 적는다. 예시 '전순서집합', '부분집합 전체에서는 원소 하나짜리 집합'과 같은 예이다."
  - ref: afp-posets-and-matroids
    loc: "Birkhoff_Finite_Distributive_Lattices.thy:29, 72, 263, 366"
    checked: original
    note: "join_irreducible 을 최소 원소가 아니고 x = y ⊔ z 이면 x = y 또는 x = z 인 것과 같은 조건으로 두고(29행), 분배이면 join_prime, 곧 x ≤ y ⊔ z 이면 x ≤ y 또는 x ≤ z 인 것과 같음을 보인다(72행). (3)은 이것을 유한 개의 상한으로 넓힌 것이다. 유한 분배 격자에서 x ≤ y 가 아니면 x 이하이고 y 이하가 아닌 결합 기약원이 있고(263행), 모든 원소가 자기 이하인 결합 기약원들의 상한이라고(366행) 진술한다. (2)는 분배를 가정하지 않고 같은 것을 진술한다."
  - ref: mathlib4-matroids-and-order
    loc: "LowerSet.supIrred_Iic, LowerSet.supIrred_iff_of_finite, OrderIso.supIrredLowerSet (Order/Birkhoff.lean:69, 79, 120)"
    checked: original
    note: "유한 부분순서집합의 시작 마디의 격자에서 상한 기약인 것이 정확히 원소 하나 이하의 원소 전체 꼴이라는 것과, 그래서 부분순서집합이 그 격자의 상한 기약원의 부분순서집합과 순서동형이라는 것을 증명한다. (4)와 같은 진술이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한집합은 [[finite-set]]의 것이다. 부분순서집합과 제한한 순서는 [[partial-order|부분순서와 전순서]], 상한 $\sup E$는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], $L_{\prec p}$와 $P_{\preceq a}$는 [[chain-and-initial-segment|사슬과 시작 마디]], 순서동형사상은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다. $\lessdot$는 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]], 순서격자와 $\vee$, $0_L$은 [[order-lattice|순서격자]], 분배는 [[distributive-order-lattice|분배 순서격자]], $J(P)$는 [[lattice-of-down-sets|시작 마디의 순서격자]]의 것이다. 유한한 순서격자에는 $0_L$과 $1_L$이 있고 모든 부분집합에 상한이 있으며 $\sup \emptyset = 0_L$이다(순서격자의 (4)의 (ii)).

**결합 기약원.** $L$이 유한한 순서격자라 하자. $p \in L$이 $L$의 **결합 기약원**(join-irreducible element)인 것은 정확히 $p \ne 0_L$이고, $p = x \vee y$인 모든 $x, y \in L$에 대하여 $p = x$이거나 $p = y$일 때이다. $L$의 결합 기약원 전체의 집합을 $\operatorname{Ji}(L)$로 쓰고, $L$의 순서를 제한한 순서를 준다. 정역의 기약원, 기약 다항식과는 다른 뜻이다.

다음이 성립한다. 아래에서 $L$은 유한한 순서격자이다.

1. (판정) $p \in L$이라 하자.
   - (i) $p \in \operatorname{Ji}(L)$인 것은 정확히 $q \lessdot p$인 $q \in L$이 꼭 하나 있을 때이다. 이때 $q = \sup L_{\prec p}$이고, $x \prec p$인 모든 $x \in L$에서 $x \preceq q$이다.
   - (ii) $p \in \operatorname{Ji}(L)$이고 $S \subseteq L$이며 $p = \sup S$이면 $p \in S$이다.
2. (결합 기약원으로 쓰기) $x \in L$이면
   $$
   x = \sup \{p \in \operatorname{Ji}(L) : p \preceq x\}
   $$
   이다. 따라서 $x, y \in L$에 대하여, $x \preceq y$인 것은 정확히 $p \preceq x$인 모든 $p \in \operatorname{Ji}(L)$에서 $p \preceq y$일 때이다.
3. (분배이면 쪼갤 수 없다) $L$이 분배이고 $p \in \operatorname{Ji}(L)$이며 $S \subseteq L$이라 하자. $p \preceq \sup S$이면 $p \preceq s$인 $s \in S$가 있다. 특히 $p \preceq x \vee y$이면 $p \preceq x$이거나 $p \preceq y$이다.
4. (시작 마디의 순서격자의 결합 기약원) $(P, \preceq)$가 유한 부분순서집합이면 $\operatorname{Ji}(J(P)) = \{P_{\preceq a} : a \in P\}$이고, $a$를 $P_{\preceq a}$로 보내는 함수는 $P$에서 $\operatorname{Ji}(J(P))$로의 순서동형사상이다.
5. (순서동형) $f$가 $L$에서 순서격자 $L'$으로의 순서동형사상이면 $f(\operatorname{Ji}(L)) = \operatorname{Ji}(L')$이고, $f$를 제한한 함수는 $\operatorname{Ji}(L)$에서 $\operatorname{Ji}(L')$으로의 순서동형사상이다.
:::

:::english
Finite sets are as in the entry on them. Partially ordered sets and restricted orders are as in the entry on partial orders, suprema $\sup E$ as in the entry on bounds in a partially ordered set, $L_{\prec p}$ and $P_{\preceq a}$ as in the entry on chains and initial segments, and order isomorphisms as in the entry on order-preserving maps. $\lessdot$ is as in the entry on the covering relation, lattices, $\vee$ and $0_L$ as in the entry on lattices, distributivity as in the entry on distributive lattices, and $J(P)$ as in the entry on the lattice of order ideals. A finite lattice has $0_L$ and $1_L$, each of its subsets has a supremum, and $\sup \emptyset = 0_L$ ((ii) of (4) of the entry on lattices).

**Join-irreducible element.** Let $L$ be a finite lattice. An element $p \in L$ is a **join-irreducible element** of $L$ exactly when $p \ne 0_L$ and, for all $x, y \in L$ with $p = x \vee y$, we have $p = x$ or $p = y$. The set of all join-irreducible elements of $L$ is written $\operatorname{Ji}(L)$ and given the restriction of the order of $L$. This is a different notion from irreducible elements of integral domains and irreducible polynomials.

The following hold. Below, $L$ is a finite lattice.

1. (A criterion) Let $p \in L$.
   - (i) $p \in \operatorname{Ji}(L)$ exactly when there is one and only one $q \in L$ with $q \lessdot p$. In this case $q = \sup L_{\prec p}$, and $x \preceq q$ for every $x \in L$ with $x \prec p$.
   - (ii) If $p \in \operatorname{Ji}(L)$, $S \subseteq L$ and $p = \sup S$, then $p \in S$.
2. (Writing elements by join-irreducibles) If $x \in L$, then
   $$
   x = \sup \{p \in \operatorname{Ji}(L) : p \preceq x\}.
   $$
   Hence for $x, y \in L$, $x \preceq y$ exactly when $p \preceq y$ for every $p \in \operatorname{Ji}(L)$ with $p \preceq x$.
3. (In a distributive lattice they cannot be split) Let $L$ be distributive, $p \in \operatorname{Ji}(L)$ and $S \subseteq L$. If $p \preceq \sup S$, then $p \preceq s$ for some $s \in S$. In particular, if $p \preceq x \vee y$, then $p \preceq x$ or $p \preceq y$.
4. (Join-irreducibles of the lattice of order ideals) If $(P, \preceq)$ is a finite partially ordered set, then $\operatorname{Ji}(J(P)) = \{P_{\preceq a} : a \in P\}$, and the function sending $a$ to $P_{\preceq a}$ is an order isomorphism from $P$ to $\operatorname{Ji}(J(P))$.
5. (Order isomorphisms) If $f$ is an order isomorphism from $L$ to a lattice $L'$, then $f(\operatorname{Ji}(L)) = \operatorname{Ji}(L')$, and the restriction of $f$ is an order isomorphism from $\operatorname{Ji}(L)$ to $\operatorname{Ji}(L')$.
:::

## 직관

$1$보다 큰 자연수를 곱으로 쪼개면 더 쪼갤 수 없는 소수에 닿습니다. 유한한 순서격자에서도 원소를 더 작은 두 원소의 상한으로 쪼개 가면 더 쪼갤 수 없는 원소에 닿고, 그것이 결합 기약원입니다. $0_L$은 "아무것도 합치지 않은 것", 곧 공집합의 상한이므로 소수에서 $1$을 빼듯 뺍니다.

그림으로는 아주 쉽게 알아볼 수 있습니다. 하세 도형에서 아래로 내려가는 선이 정확히 하나인 원소가 결합 기약원입니다((1)). 아래로 가는 선이 둘 이상이면 그 두 끝을 합쳐 자기가 되고, 하나도 없으면 $0_L$입니다.

(2)는 소인수분해의 존재에 해당하고 어느 유한한 순서격자에서나 성립합니다. (3)은 "소수가 곱을 나누면 인수 가운데 하나를 나눈다"에 해당합니다. 이것은 분배법칙이 있어야 합니다(반례 '$M_3$에서는 (3)이 깨진다').

## 증명

:::idea
$p$보다 작은 원소를 모두 모아 상한 $q$를 잡는다. $p$가 결합 기약원이면 $q$는 $p$에 닿지 못하고, 그래서 $p$ 바로 아래의 하나뿐인 원소가 된다. (2)는 자기보다 작은 원소의 개수에 대한 귀납법이고, (3)은 $p = p \wedge \sup S$를 분배법칙으로 펼친다.
:::

:::hint
$x$가 $0_L$도 결합 기약원도 아니면 $x = y \vee z$이고 $y \ne x$, $z \ne x$인 $y$, $z$가 있다. $y$와 $z$에 귀납 가정을 쓸 수 있는가?
:::

:::proof
**(1)의 증명.** (ii): $S$의 원소의 개수에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $S = \emptyset$이면 $\sup S = 0_L \ne p$이므로 가정이 성립하지 않는다. $|S| \ge 1$이고 $p = \sup S$라 하자. $a \in S$를 하나 잡고 $T = S - \{a\}$라 하면 [[order-lattice|순서격자]]의 (4)의 (ii)에 의해 $p = \sup T \vee \sup \{a\} = \sup T \vee a$이다. $p$가 결합 기약원이므로 $p = a \in S$이거나 $p = \sup T$이고, 뒤의 경우 귀납 가정에 의해 $p \in T \subseteq S$이다.

(i): $p \in \operatorname{Ji}(L)$이라 하고 $q = \sup L_{\prec p}$라 하자. $p$는 $L_{\prec p}$의 상계이므로 $q \preceq p$이다. $p \notin L_{\prec p}$이므로 (ii)에 의해 $q \ne p$이고 $q \prec p$이다. $x \prec p$이면 $x \in L_{\prec p}$이므로 $x \preceq q$이다. 따라서 $q \prec z$이고 $z \prec p$인 $z$는 없고 $q \lessdot p$이다. $r \lessdot p$이면 $r \preceq q$이고 $q \prec p$인데 $r$과 $p$ 사이에 원소가 없으므로 $r = q$이다.

거꾸로 $q \lessdot p$인 $q$가 정확히 하나라 하자. $q \prec p$이므로 $p \ne 0_L$이다. $p = x \vee y$이고 $x \ne p$, $y \ne p$라 하자. $x \prec p$이므로 [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (2)의 (ii)에 의해 $x \preceq w$이고 $w \lessdot p$인 $w$가 있고, 가정에 의해 $w = q$이므로 $x \preceq q$이다. 마찬가지로 $y \preceq q$이다. 그러면 $p = x \vee y \preceq q \prec p$가 되어 모순이다. 따라서 $p \in \operatorname{Ji}(L)$이고, 앞에서 보인 것에 의해 $q = \sup L_{\prec p}$이다.

**(2)의 증명.** $x \in L$에 대하여 $I_x = \{p \in \operatorname{Ji}(L) : p \preceq x\}$로 쓰고, $|L_{\prec x}|$에 대한 [[strong-induction|강한 귀납법]]으로 $x = \sup I_x$를 보인다. $x$는 $I_x$의 상계이므로 늘 $\sup I_x \preceq x$이다. $x = 0_L$이면 $0_L \preceq \sup I_x \preceq 0_L$이다. $|L_{\prec x}| = 0$이면 $0_L \prec x$가 아니므로 이 경우이다. $x \in \operatorname{Ji}(L)$이면 $x \in I_x$이므로 $x \preceq \sup I_x$이다. 두 경우가 아니면 $x = y \vee z$이고 $y \ne x$, $z \ne x$인 $y, z \in L$이 있다. $y \prec x$이고 $z \prec x$이다. $L_{\prec y} \subseteq L_{\prec x}$이고 $y \in L_{\prec x}$이지만 $y \notin L_{\prec y}$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $|L_{\prec y}| < |L_{\prec x}|$이고, $z$도 그렇다. 귀납 가정에 의해 $y = \sup I_y$이고 $z = \sup I_z$이다. $I_y \cup I_z \subseteq I_x$이므로 순서격자의 (4)의 (ii)에 의해
$$
\begin{aligned}
x &= \sup I_y \vee \sup I_z \\
&= \sup (I_y \cup I_z) \preceq \sup I_x
\end{aligned}
$$
이다. 따라서 $x = \sup I_x$이다.

$x \preceq y$이면 $p \preceq x$인 $p$는 $p \preceq y$를 만족한다. 거꾸로 $I_x \subseteq I_y$이면 $x = \sup I_x \preceq \sup I_y = y$이다.

**(3)의 증명.** $S = \emptyset$이면 $p \preceq 0_L$에서 $p = 0_L$이 되어 $p$가 결합 기약원이라는 것에 어긋나므로 가정이 성립하지 않는다. $S = \{s_1, \dots, s_k\}$($k \ge 1$)라 하자. $p \preceq \sup S$이므로 순서격자의 (2)의 (ii)에 의해 $p = p \wedge (s_1 \vee \cdots \vee s_k)$이고, [[distributive-order-lattice|분배 순서격자]]의 (1)의 (iii)에 의해 $p = (p \wedge s_1) \vee \cdots \vee (p \wedge s_k)$이다. 순서격자의 (3)과 이 항목의 (1)의 (ii)에 의해 $p = p \wedge s_i$인 $i$가 있고, 이때 $p \preceq s_i$이다.

**(4)의 증명.** [[lattice-of-down-sets|시작 마디의 순서격자]]의 (1)에 의해 $J(P)$는 유한한 순서격자이고 최소 원소는 $\emptyset$, 상한은 합집합이다. $a \in P$라 하자. $D \lessdot P_{\preceq a}$이면 그 (3)의 (ii)에 의해 어떤 $x \in P_{\preceq a}$에 대하여 $D = P_{\preceq a} - \{x\}$이다. $x \ne a$이면 $a \in D$이고 $x \preceq a$이므로 $D$가 시작 마디라는 것에서 $x \in D$가 되어 모순이다. 따라서 $x = a$이고 $D = P_{\prec a}$이다. 거꾸로 [[chain-and-initial-segment|사슬과 시작 마디]]의 (3)에 의해 $P_{\prec a}$는 시작 마디이고 $P_{\preceq a} - P_{\prec a} = \{a\}$이므로 같은 (3)의 (ii)에 의해 $P_{\prec a} \lessdot P_{\preceq a}$이다. (1)의 (i)에 의해 $P_{\preceq a} \in \operatorname{Ji}(J(P))$이다.

이제 $D \in \operatorname{Ji}(J(P))$라 하자. $a \in D$이면 $D$가 시작 마디이므로 $P_{\preceq a} \subseteq D$이고 $a \in P_{\preceq a}$이다. 따라서 $D$는 $\{P_{\preceq a} : a \in D\}$의 합집합, 곧 $J(P)$에서의 상한이다. (1)의 (ii)에 의해 $D = P_{\preceq a}$인 $a \in D$가 있다.

$a \preceq b$이면 $P_{\preceq a} \subseteq P_{\preceq b}$이고, $P_{\preceq a} \subseteq P_{\preceq b}$이면 $a \in P_{\preceq b}$이므로 $a \preceq b$이다. $P_{\preceq a} = P_{\preceq b}$이면 $a \preceq b$이고 $b \preceq a$이므로 $a = b$이다. 따라서 $a$를 $P_{\preceq a}$로 보내는 함수는 $P$에서 $\operatorname{Ji}(J(P))$로의 순서동형사상이다.

**(5)의 증명.** $L'$은 $L$과 원소의 개수가 같으므로 유한한 순서격자이다. 순서격자의 (6)의 (ii)에 의해 $f(0_L) = 0_{L'}$이고 $f(x \vee y) = f(x) \vee f(y)$이며 $f$는 전단사이므로, $p$가 정의의 조건을 만족하는 것은 정확히 $f(p)$가 만족할 때이다. 뒤의 문장은 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (i)이다.
:::

## 예시와 반례

:::example[부분집합 전체에서는 원소 하나짜리 집합]
$X$가 유한집합이면 $(\mathscr{P}(X), \subseteq)$의 결합 기약원은 $x \in X$에 대한 $\{x\}$입니다. $\{x\}$ 바로 아래에는 $\emptyset$ 하나뿐이고, 원소가 둘 이상인 집합은 원소를 하나씩 뺀 것이 둘 이상이므로 바로 아래에 있는 것이 둘 이상입니다. (2)는 모든 집합이 원소 하나짜리 부분집합들의 합집합이라는 말이 됩니다.
:::

:::example[전순서집합]
$L$이 원소가 $n + 1$개인 사슬 $x_0 \prec x_1 \prec \cdots \prec x_n$이면 $1 \le i \le n$에서 $x_i$ 바로 아래에는 $x_{i-1}$ 하나뿐이므로 $\operatorname{Ji}(L) = \{x_1, \dots, x_n\}$입니다. $x_0 = 0_L$만 빠집니다. 이때 (2)의 상한은 $x_i$ 자신이 들어 있는 집합의 상한입니다.
:::

:::counterexample[$M_3$에서는 (3)이 깨진다]
[[order-lattice-examples|순서격자의 예]]의 $M_3$에서 $a$, $b$, $c$는 모두 결합 기약원입니다. $a \preceq b \vee c = 1_{M_3}$이지만 $a \preceq b$도 $a \preceq c$도 아닙니다. 또 $1_{M_3} = a \vee b = a \vee c$이므로, 원소를 결합 기약원의 상한으로 쓰는 방법은 하나가 아닐 수 있습니다. (2)는 "모두 모은 것의 상한"이 늘 답이라는 말이지, 꼭 그만큼 필요하다는 말이 아닙니다.
:::

## 확인 질문

:::check[$1_L$이 결합 기약원일 수 있는가?]
있습니다. 원소가 둘 이상인 사슬에서 그렇습니다. 일반적으로 $1_L$이 결합 기약원인 것은 정확히 $1_L$ 바로 아래에 있는 원소가 하나뿐일 때입니다. $\operatorname{Div}(4) = \{1, 2, 4\}$에서 $4$가 그렇습니다. $\operatorname{Div}(12)$에서는 $4 \lessdot 12$이고 $6 \lessdot 12$이므로 $12$는 결합 기약원이 아닙니다.
:::

:::check[원소가 하나인 순서격자의 결합 기약원은 무엇인가?]
없습니다. 그 원소는 $0_L$이므로 $\operatorname{Ji}(L) = \emptyset$입니다. (2)는 $0_L = \sup \emptyset$이라고 말합니다. (4)에서 $P = \emptyset$이면 $J(P) = \{\emptyset\}$이고 $\operatorname{Ji}(J(P)) = \emptyset$이어서 $P$와 순서동형입니다.
:::
