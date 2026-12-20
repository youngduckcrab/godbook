---
title: 시작 대상과 끝 대상
title_en: Initial and Terminal Objects
aliases: [시작 대상, 끝 대상, 시작대상, 끝대상, initial object, terminal object]
kind: definition
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 모든 대상으로 가는 사상이 정확히 하나인 대상을 시작 대상, 모든 대상에서 오는 사상이 정확히 하나인 대상을 끝 대상이라 한다. 시작 대상은 동형사상 하나로 하나뿐이고, 끝 대상은 반대 범주의 시작 대상이다. 준순서와 모노이드의 범주, 집합·모노이드·군·가군·환의 범주에서 시작 대상과 끝 대상을 모두 찾는다.
requires: [function, injective-surjective-bijective, number-of-functions, binary-operation, power-in-a-group, laws-of-exponents, group, group-homomorphism, ring, ring-examples, ring-basic-properties, ring-homomorphism, module, module-homomorphism, category, isomorphism-in-a-category, monoid, preorder, small-categories-as-structures, categories-of-structures, isomorphisms-of-structures, opposite-and-product-category]
sources:
  - ref: leinster-basic-category-theory
    loc: "2.1절 Definition and examples, Definition 2.1.7 과 Lemma 2.1.8, pp.48–49, Remark 2.1.10, p.49, Exercise 2.1.12, p.49. Introduction, Example 0.2, p.2, Lemma 0.3, pp.2–3. 3.1절 Constructions with sets, 소제목 The empty set 과 The one-element set, p.67. 5.1절 Limits: definition and examples, Example 5.1.9, pp.111–112. 5.2절 Colimits: definition and examples, Example 5.2.6, p.128. 5.3절 Interactions between functors and limits, p.136. 6.3절 Interactions between adjoint functors and limits, Example 6.3.18, p.165"
    checked: original
    note: "정의는 출처 Definition 2.1.7(initial, terminal)의 것이다. 출처는 같은 자리에서 Set 의 공집합이 시작 대상, 원소 하나인 집합이 끝 대상, Grp 의 자명군이 시작 대상이자 끝 대상, Ring 의 Z 가 시작 대상(Example 0.2), 원소 하나인 환이 끝 대상이라고 예를 든다. 이 항목의 (5), (6), (8)이 그 예들을 𝔘 안의 범주에서 진술하고, 그 대상들이 시작 대상이나 끝 대상의 전부임을 덧붙인 것이다. 출처 3.1절의 소제목 'The empty set' 과 'The one-element set'(p.67)은 ∅ 이 Set 의 시작 대상이고, 공집합이 아닌 집합에서 ∅ 으로 가는 함수가 없으며, 원소 하나인 집합이 Set 의 끝 대상이라 적는다. 이 항목의 (5)의 (i)과 (ii)의 첫 문장이 그것이다. 출처 5.3절(p.136)은 Grp 의 시작 대상의 바탕 집합이 원소 하나라 하고, 출처 Example 6.3.18(p.165)은 Vect_k 의 끝 대상 {0} 이 시작 대상이기도 하다고 적는다. 이 항목의 (6)과 (7)이 같은 대상을 다룬다. 출처 Exercise 2.1.12 는 시작 대상과 끝 대상의 예를 셋 찾으라고 한다. 출처 Example 0.2 는 Z 에서 환 R 로 가는 환 준동형이 정확히 하나라는 것을 보이며(존재 쪽은 'A series of elementary checks confirms that ϕ is a homomorphism' 이라고만 적는다), 출처의 환은 곱셈의 항등원을 갖고 환 준동형은 그것을 지킨다(같은 예의 첫 문장). 이 항목의 (8)의 (i)의 증명은 같은 길이고, 존재 쪽의 계산을 적었으며, 영환도 대상으로 둔다. 출처 Lemma 0.3 은 그런 성질을 가진 환이 Z 와 동형이라는 것을 이 항목의 (1)과 같은 논증으로 보이며, (8)의 (i)의 마지막 문장이 그것이다. (1)은 출처 Lemma 2.1.8(두 시작 대상 사이에 동형사상이 정확히 하나 있다)과 그 증명이다. 출처 Remark 2.1.10 은 끝 대상이 시작 대상의 쌍대 개념이라 하고 끝 대상에 대한 같은 결과를 쌍대 원리로 얻는다. 이 항목의 (3)은 그것을 반대 범주의 정리로 진술한 것이다. 출처 Example 5.1.9 는 빈 족의 곱이 정확히 끝 대상이라 하고(이 사이트에서는 product-in-a-category 의 (6)), 같은 예의 끝 문단(p.112)에서 Set, Top, Ring, Grp 의 끝 대상은 원소가 하나라고 적는다. 이 항목의 (5)의 (ii), (6), (8)의 (ii)가 같은 대상을 다룬다. 출처 Example 5.2.6 은 빈 족의 join 이 시작 대상, 곧 가장 작은 원소라 하고, (R, ≤) 에는 가장 작은 원소가 없으며 나누어떨어짐으로 순서를 준 N 에서 1 이 가장 작은 원소, 0 이 가장 큰 원소라 한다. 이 항목의 (4)의 (ii)의 첫 문장이 그것이고, 예시 '나누어떨어짐이 정하는 범주'는 같은 관계를 Z 위의 준순서로 본 것이다. 반례 '두 대상의 이산 범주'의 범주는 출처 Remarks 5.1.2(a) 가 곱이 없는 예로 쓰는 범주와 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$, 빈 범주는 [[category|범주]]의 것이고, 동형사상, 역사상, $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 반대 범주 $\mathscr{A}^{\mathrm{op}}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 준순서와 모노이드가 정하는 범주 $\mathscr{C}_{\preceq}$, $\mathscr{C}_M$, 이산 범주는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 것이고, $\mathbf{Set}_{\mathfrak{U}}$ 등의 범주와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 아래에서 $\mathscr{A}$는 범주이다.

$I \in \operatorname{Ob}\mathscr{A}$가 $\mathscr{A}$의 **시작 대상**(initial object)인 것은 정확히 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\mathscr{A}(I, A)$의 원소가 정확히 하나일 때이다. $T \in \operatorname{Ob}\mathscr{A}$가 $\mathscr{A}$의 **끝 대상**(terminal object)인 것은 정확히 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $\mathscr{A}(A, T)$의 원소가 정확히 하나일 때이다.

다음이 성립한다.

1. (시작 대상의 유일성) $I$와 $I'$이 $\mathscr{A}$의 시작 대상이라 하자. $\mathscr{A}(I, I')$의 하나뿐인 원소 $f$는 동형사상이고, 그 역사상은 $\mathscr{A}(I', I)$의 하나뿐인 원소이다. 따라서 $I \cong I'$이고, $I$에서 $I'$으로의 동형사상은 $f$ 하나뿐이다. 특히 $\mathscr{A}(I, I) = \{1_I\}$이다.
2. (동형인 대상) $I$가 $\mathscr{A}$의 시작 대상이고 $J \in \operatorname{Ob}\mathscr{A}$이면, $J$가 시작 대상인 것은 정확히 $J \cong I$일 때이다.
3. (끝 대상과 반대 범주)
   - (i) $T \in \operatorname{Ob}\mathscr{A}$가 $\mathscr{A}$의 끝 대상인 것은 정확히 $T$가 $\mathscr{A}^{\mathrm{op}}$의 시작 대상일 때이다. 또 $I$가 $\mathscr{A}$의 시작 대상인 것은 정확히 $I$가 $\mathscr{A}^{\mathrm{op}}$의 끝 대상일 때이다.
   - (ii) (끝 대상의 유일성) $T$와 $T'$이 $\mathscr{A}$의 끝 대상이면 $\mathscr{A}(T, T')$의 하나뿐인 원소는 동형사상이고, 그 역사상은 $\mathscr{A}(T', T)$의 하나뿐인 원소이다. 따라서 $T \cong T'$이고, $\mathscr{A}(T, T) = \{1_T\}$이다.
   - (iii) $T$가 $\mathscr{A}$의 끝 대상이고 $J \in \operatorname{Ob}\mathscr{A}$이면, $J$가 끝 대상인 것은 정확히 $J \cong T$일 때이다.
4. (작은 범주)
   - (i) 빈 범주에는 시작 대상도 끝 대상도 없다.
   - (ii) $(S, \preceq)$가 준순서집합이고 $x \in S$이면, $x$가 $\mathscr{C}_{\preceq}$의 시작 대상인 것은 정확히 모든 $y \in S$에서 $x \preceq y$일 때이고, 끝 대상인 것은 정확히 모든 $y \in S$에서 $y \preceq x$일 때이다. 특히 집합 $S$ 위의 이산 범주에 시작 대상이 있는 것은 정확히 $S$의 원소가 하나일 때이고, 끝 대상도 같다.
   - (iii) $(M, \ast)$가 항등원이 $e$인 모노이드이면, $\mathscr{C}_M$의 하나뿐인 대상 $e$가 시작 대상인 것은 정확히 $M = \{e\}$일 때이고, 끝 대상인 것도 정확히 $M = \{e\}$일 때이다.
5. (집합) $\mathfrak{U}$가 집합이라 하자.
   - (i) $\emptyset$은 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상이고, $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상은 $\emptyset$뿐이다.
   - (ii) $A \subseteq \mathfrak{U}$이고 $A$의 원소가 하나이면 $A$는 $\mathbf{Set}_{\mathfrak{U}}$의 끝 대상이다. $\mathfrak{U} \ne \emptyset$이면 $\mathbf{Set}_{\mathfrak{U}}$의 끝 대상은 정확히 원소가 하나인 $\mathfrak{U}$의 부분집합이다.
   - (iii) $\mathfrak{U} = \emptyset$이면 $\emptyset$은 $\mathbf{Set}_{\emptyset}$의 시작 대상이자 끝 대상이다.
6. (모노이드와 군) $\mathscr{A}$가 $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$ 가운데 하나라 하자. $\mathscr{A}$의 대상 $(M, \ast)$에 대하여 다음 세 조건은 서로 동치이다: $(M, \ast)$가 시작 대상이다, $(M, \ast)$가 끝 대상이다, $M$의 원소가 하나이다. $\mathfrak{U} \ne \emptyset$이면 $u \in \mathfrak{U}$마다 $(\{u\}, \ast)$($u \ast u = u$)는 $\mathscr{A}$의 대상이다.
7. (가군) $R$가 단위원을 갖는 가환환이고 $\mathfrak{U}$가 집합이면, $\mathbf{Mod}_{R, \mathfrak{U}}$의 대상 $M$에 대하여 다음 세 조건은 서로 동치이다: $M$이 시작 대상이다, $M$이 끝 대상이다, $M$이 영가군이다.
8. (환) $\mathscr{A}$가 $\mathbf{Ring}_{\mathfrak{U}}$나 $\mathbf{CRing}_{\mathfrak{U}}$라 하자.
   - (i) $\mathbb{Z} \subseteq \mathfrak{U}$이면 환 $(\mathbb{Z}, +, \cdot)$는 $\mathscr{A}$의 시작 대상이다. $\mathscr{A}$의 대상 $R$로 가는 하나뿐인 사상은 $(\mathbb{Z}, R, \varphi_R)$이고, $\varphi_R(n) = n \cdot 1_R$이다. 여기서 $1_R$는 $R$의 곱셈의 항등원이고 $n \cdot 1_R$는 덧셈군 $(R, +)$에서의 $n$배이다. 따라서 $\mathscr{A}$의 시작 대상은 정확히 환으로서 $\mathbb{Z}$와 동형인 대상이다.
   - (ii) 원소가 하나인 $\mathscr{A}$의 대상, 곧 영환은 $\mathscr{A}$의 끝 대상이다. $\mathfrak{U} \ne \emptyset$이면 $\mathscr{A}$의 끝 대상은 정확히 영환이다.
:::

:::english
Categories, hom-sets, the empty category, isomorphisms, inverses, $\cong$ and $\mathscr{A}^{\mathrm{op}}$ are those of the items on categories, isomorphisms and opposite categories; $\mathscr{C}_{\preceq}$, $\mathscr{C}_M$ and discrete categories are those of the item on categories from preorders and monoids; $\mathbf{Set}_{\mathfrak{U}}$ etc. are those of the item on categories of sets, groups and spaces. Let $\mathscr{A}$ be a category.

An object $I$ of $\mathscr{A}$ is **initial** if for every object $A$ the hom-set $\mathscr{A}(I, A)$ has exactly one element. An object $T$ is **terminal** if for every object $A$ the hom-set $\mathscr{A}(A, T)$ has exactly one element.

The following hold.

1. (Uniqueness of initial objects) If $I$ and $I'$ are initial, the unique element $f$ of $\mathscr{A}(I, I')$ is an isomorphism whose inverse is the unique element of $\mathscr{A}(I', I)$. Hence $I \cong I'$, $f$ is the only isomorphism $I \to I'$, and $\mathscr{A}(I, I) = \{1_I\}$.
2. (Isomorphic objects) If $I$ is initial, an object $J$ is initial if and only if $J \cong I$.
3. (Terminal objects and the opposite category)
   - (i) $T$ is terminal in $\mathscr{A}$ if and only if it is initial in $\mathscr{A}^{\mathrm{op}}$, and $I$ is initial in $\mathscr{A}$ if and only if it is terminal in $\mathscr{A}^{\mathrm{op}}$.
   - (ii) (Uniqueness of terminal objects) If $T$ and $T'$ are terminal, the unique element of $\mathscr{A}(T, T')$ is an isomorphism whose inverse is the unique element of $\mathscr{A}(T', T)$. Hence $T \cong T'$ and $\mathscr{A}(T, T) = \{1_T\}$.
   - (iii) If $T$ is terminal, an object $J$ is terminal if and only if $J \cong T$.
4. (Small categories)
   - (i) The empty category has no initial and no terminal object.
   - (ii) For a preordered set $(S, \preceq)$ and $x \in S$, $x$ is initial in $\mathscr{C}_{\preceq}$ if and only if $x \preceq y$ for all $y \in S$, and terminal if and only if $y \preceq x$ for all $y \in S$. In particular the discrete category on a set $S$ has an initial object if and only if $S$ has exactly one element, and likewise for terminal objects.
   - (iii) For a monoid $(M, \ast)$ with identity $e$, the unique object $e$ of $\mathscr{C}_M$ is initial if and only if $M = \{e\}$, and terminal if and only if $M = \{e\}$.
5. (Sets) Let $\mathfrak{U}$ be a set.
   - (i) $\emptyset$ is initial in $\mathbf{Set}_{\mathfrak{U}}$, and it is the only initial object.
   - (ii) A one-element subset of $\mathfrak{U}$ is terminal in $\mathbf{Set}_{\mathfrak{U}}$. If $\mathfrak{U} \ne \emptyset$, the terminal objects are exactly the one-element subsets of $\mathfrak{U}$.
   - (iii) If $\mathfrak{U} = \emptyset$, then $\emptyset$ is both initial and terminal in $\mathbf{Set}_{\emptyset}$.
6. (Monoids and groups) Let $\mathscr{A}$ be one of $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$. For an object $(M, \ast)$ the following are equivalent: it is initial; it is terminal; $M$ has exactly one element. If $\mathfrak{U} \ne \emptyset$, then $(\{u\}, \ast)$ with $u \ast u = u$ is an object of $\mathscr{A}$ for every $u \in \mathfrak{U}$.
7. (Modules) For a commutative ring $R$ with identity and a set $\mathfrak{U}$, an object $M$ of $\mathbf{Mod}_{R, \mathfrak{U}}$ is initial if and only if it is terminal, if and only if it is a zero module.
8. (Rings) Let $\mathscr{A}$ be $\mathbf{Ring}_{\mathfrak{U}}$ or $\mathbf{CRing}_{\mathfrak{U}}$.
   - (i) If $\mathbb{Z} \subseteq \mathfrak{U}$, the ring $(\mathbb{Z}, +, \cdot)$ is initial in $\mathscr{A}$; the unique morphism to an object $R$ is $(\mathbb{Z}, R, \varphi_R)$ with $\varphi_R(n) = n \cdot 1_R$, the $n$th multiple of the multiplicative identity in the additive group of $R$. Hence the initial objects of $\mathscr{A}$ are exactly the objects isomorphic to $\mathbb{Z}$ as rings.
   - (ii) A one-element object, that is a zero ring, is terminal in $\mathscr{A}$. If $\mathfrak{U} \ne \emptyset$, the terminal objects of $\mathscr{A}$ are exactly the zero rings.
:::

## 직관

시작 대상은 "모든 대상으로 가는 길이 정확히 하나씩 있는" 대상이고, 끝 대상은 "모든 대상에서 오는 길이 정확히 하나씩 있는" 대상입니다. 정의는 대상의 안을 들여다보지 않고 사상의 개수만 말합니다. 그런데도 집합의 범주에서는 공집합과 원소 하나인 집합이, 군의 범주에서는 원소 하나인 군이, 환의 범주에서는 정수환과 영환이 정확히 이 성질로 골라집니다.

이 성질로 정해지는 대상은 하나뿐이지 않습니다. $\mathbf{Set}_{\mathfrak{U}}$에서 $\{u\}$와 $\{v\}$는 $u \ne v$이면 서로 다른 끝 대상입니다. (1)과 (3)이 말하는 것은 그런 대상이 둘 있으면 그 사이에 동형사상이 있고, 더욱이 그 동형사상이 하나뿐이라는 것입니다. 증명의 열쇠는 $\mathscr{A}(I, I)$의 원소가 하나뿐이라는 것, 곧 $I$에서 $I$로 가는 사상은 무엇이든 $1_I$와 같다는 것입니다. 두 시작 대상 사이를 갔다 오는 합성은 $I$에서 $I$로의 사상이므로 $1_I$일 수밖에 없습니다.

끝 대상은 반대 범주의 시작 대상입니다((3)의 (i)). 그래서 끝 대상에 대한 (3)의 (ii), (iii)은 시작 대상에 대한 (1), (2)를 $\mathscr{A}^{\mathrm{op}}$에 쓴 것입니다.

같은 대상이 시작 대상이자 끝 대상일 수도 있습니다. 모노이드, 군, 가군의 범주에서 원소 하나인 대상이 그렇습니다((6), (7)). 집합의 범주에서는 $\mathfrak{U}$에 원소가 하나라도 있으면 공집합으로 가는 사상이 없는 대상이 있어서 시작 대상과 끝 대상이 다르고, 환의 범주에서도 $\mathbb{Z} \subseteq \mathfrak{U}$이면 영환에서 영환이 아닌 환 $\mathbb{Z}$로 가는 사상이 없어서 둘이 다릅니다. 그러나 $\mathfrak{U} = \{u\}$이면 $\mathbf{Ring}_{\mathfrak{U}}$의 대상은 영환 $\{u\}$ 하나뿐이고, 그것이 시작 대상이자 끝 대상입니다.

:::remark[(1)–(4)의 증명]
(1) $f$를 $\mathscr{A}(I, I')$의 하나뿐인 원소, $f'$을 $\mathscr{A}(I', I)$의 하나뿐인 원소라 하자. $f' \circ f$와 $1_I$는 둘 다 $\mathscr{A}(I, I)$의 원소이고 $I$가 시작 대상이므로 $f' \circ f = 1_I$이다. 같은 길로 $f \circ f' = 1_{I'}$이다. 따라서 $f$는 동형사상이고 $f'$이 그 역사상이다. $I$에서 $I'$으로의 동형사상은 $\mathscr{A}(I, I')$의 원소이므로 $f$뿐이다. $I = I'$으로 두면 $\mathscr{A}(I, I)$의 원소는 $1_I$ 하나이다.

(2) $J$가 시작 대상이면 (1)에 의해 $J \cong I$이다. 거꾸로 $u \in \mathscr{A}(J, I)$가 동형사상이라 하고 $A$가 대상이라 하자. $g$를 $\mathscr{A}(I, A)$의 하나뿐인 원소라 하면 $g \circ u \in \mathscr{A}(J, A)$이다. $h \in \mathscr{A}(J, A)$이면 $h \circ u^{-1} \in \mathscr{A}(I, A)$이므로 $h \circ u^{-1} = g$이고, $h = h \circ u^{-1} \circ u = g \circ u$이다. 따라서 $\mathscr{A}(J, A) = \{g \circ u\}$이고 $J$는 시작 대상이다. $J \cong I$이면 $\cong$이 동치관계이므로([[isomorphism-in-a-category|범주의 동형사상]]의 (4)) $J$에서 $I$로의 동형사상이 있다.

(3) (i) $\mathscr{A}^{\mathrm{op}}(T, A) = \mathscr{A}(A, T)$이므로([[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)) 첫째 문장의 두 조건은 같은 말이다. 둘째 문장도 $\mathscr{A}^{\mathrm{op}}(A, I) = \mathscr{A}(I, A)$이므로 같은 말이다. (ii) $T$, $T'$은 $\mathscr{A}^{\mathrm{op}}$의 시작 대상이므로 (1)을 $\mathscr{A}^{\mathrm{op}}$에 쓰면 $\mathscr{A}^{\mathrm{op}}(T', T) = \mathscr{A}(T, T')$의 하나뿐인 원소는 $\mathscr{A}^{\mathrm{op}}$의 동형사상이고, 그 역사상은 $\mathscr{A}^{\mathrm{op}}(T, T') = \mathscr{A}(T', T)$의 하나뿐인 원소이다. 반대 범주의 동형사상과 역사상은 $\mathscr{A}$에서도 동형사상과 역사상이다(같은 항목의 (3)). $\mathscr{A}(T, T) = \mathscr{A}^{\mathrm{op}}(T, T) = \{1_T\}$이다. (iii) (2)를 $\mathscr{A}^{\mathrm{op}}$에 쓰고 같은 항목의 (3)을 쓰면 나온다.

(4) (i) 빈 범주에는 대상이 없다. (ii) [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $\mathscr{C}_{\preceq}(x, y)$는 $x \preceq y$이면 $\{(x, y)\}$이고 아니면 $\emptyset$이다. 따라서 $\mathscr{C}_{\preceq}(x, y)$의 원소가 정확히 하나인 것은 정확히 $x \preceq y$일 때이고, 첫째 문장이 나온다. 이산 범주에서 $x \preceq y$는 $x = y$이므로, $x$가 시작 대상인 것은 정확히 모든 $y \in S$에서 $y = x$일 때, 곧 $S = \{x\}$일 때이다. 끝 대상도 같다. (iii) 같은 항목의 (5)에 의해 $\mathscr{C}_M(e, e) = M$이고 대상은 $e$뿐이다. 따라서 $e$가 시작 대상인 것과 끝 대상인 것은 둘 다 정확히 $M$의 원소가 하나일 때이다. $e \in M$이므로 이것은 $M = \{e\}$이다.
:::

:::remark[(5)–(8)의 증명]
아래에서 $\mathfrak{U}$에 대한 범주의 사상은 [[categories-of-structures|집합·군·위상공간의 범주]]의 세쌍이고, 그 항목의 (1)에 의해 $S$에서 $T$로의 사상 집합은 "$S$의 바탕 집합에서 $T$의 바탕 집합으로 가는, 조건을 만족하는 함수 $f$"에 $S$와 $T$를 붙인 세쌍 $(S, T, f)$ 전체이다. 따라서 사상 집합의 원소의 개수는 그런 함수의 개수와 같다.

(5) (i) $B \subseteq \mathfrak{U}$이면 [[number-of-functions|함수의 개수]]의 (1)에 의해 $\emptyset$에서 $B$로의 함수는 $\emptyset$ 하나이므로 $\mathbf{Set}_{\mathfrak{U}}(\emptyset, B) = \{(\emptyset, B, \emptyset)\}$이다. 거꾸로 $A \ne \emptyset$이면 같은 항목의 (1)에 의해 $A$에서 $\emptyset$으로의 함수가 없으므로 $\mathbf{Set}_{\mathfrak{U}}(A, \emptyset) = \emptyset$이고, $A$는 시작 대상이 아니다. (ii) $A = \{a\}$이고 $B \subseteq \mathfrak{U}$이면, $B$에서 $A$로의 함수는 모든 값이 $a$인 것 하나뿐이다. 따라서 $A$는 끝 대상이다. 거꾸로 $T$가 끝 대상이고 $u \in \mathfrak{U}$라 하자. $\mathbf{Set}_{\mathfrak{U}}(\{u\}, T)$에 원소가 있으므로 $\{u\}$에서 $T$로의 함수가 있고, 따라서 $T \ne \emptyset$이다. $t, t' \in T$이면 $\{(u, t)\}$와 $\{(u, t')\}$은 $\{u\}$에서 $T$로의 함수이고, 사상 집합의 원소가 하나뿐이므로 $\{(u, t)\} = \{(u, t')\}$, 곧 $t = t'$이다. 따라서 $T$의 원소는 하나이다. (iii) $\mathbf{Set}_{\emptyset}$은 대상이 $\emptyset$ 하나이고 사상이 $(\emptyset, \emptyset, \emptyset)$ 하나인 범주이므로([[categories-of-structures|집합·군·위상공간의 범주]]의 (6)) $\emptyset$은 시작 대상이자 끝 대상이다.

(6) 먼저 원소가 하나인 대상 $(\{x\}, \ast)$가 시작 대상이자 끝 대상임을 보인다. [[monoid|모노이드]]의 (2)의 (v)에 의해 $\{x\}$ 위의 연산은 $x \ast x = x$뿐이고 $x$는 그 항등원이며, [[group|군]]의 (5)에 의해 $(\{x\}, \ast)$는 아벨군이다. 따라서 $\mathfrak{U} \ne \emptyset$이고 $u \in \mathfrak{U}$이면 $(\{u\}, \ast)$는 세 범주 모두의 대상이고, 이것이 마지막 문장이다. $(N, \cdot)$가 $\mathscr{A}$의 대상이고 $e_N$이 그 항등원이면, $\{x\}$에서 $N$으로의 모노이드 준동형은 $x$를 $e_N$으로 보내야 하므로 많아야 하나이고, 모든 값이 $e_N$인 함수는 $e_N e_N = e_N$이므로 모노이드 준동형이다. $N$에서 $\{x\}$로의 함수는 모든 값이 $x$인 것 하나뿐이고, $x \ast x = x$이므로 모노이드 준동형이다. 세 범주의 사상은 모노이드 준동형이고([[monoid|모노이드]]의 (1)에 의해 군 사이에서는 군 준동형과 같다), 따라서 $(\{x\}, \ast)$는 $\mathscr{A}$의 시작 대상이자 끝 대상이다.

거꾸로 $(M, \ast)$가 시작 대상이거나 끝 대상이라 하자. $e_M$을 그 항등원이라 하면 $\{e_M\} \subseteq M \subseteq \mathfrak{U}$이므로 앞 문단에 의해 $Z = (\{e_M\}, \ast')$은 $\mathscr{A}$의 대상이다. $M$에서 $Z$로의 사상과 $Z$에서 $M$으로의 사상(앞 문단의 둘)의 합성은 모든 값이 $e_M$인 함수 $c : M \to M$을 주는 사상 $(M, M, c)$이다. $(M, M, c)$와 $1_M = (M, M, i_M)$은 둘 다 $\mathscr{A}(M, M)$의 원소이고, (1)이나 (3)의 (ii)에 의해 이 사상 집합의 원소는 하나뿐이므로 $c = i_M$이다. 따라서 모든 $a \in M$에서 $a = i_M(a) = c(a) = e_M$이고, $M = \{e_M\}$이다.

(7) (6)과 같은 길이다. $M = \{0\}$이 영가군이고 $N$이 대상이면, $M$에서 $N$으로의 $R$-준동형은 $0$을 $0_N$으로 보내야 하므로([[module-homomorphism|가군 준동형]]의 (1)) 많아야 하나이고, 영 준동형(같은 항목의 (3))이 그것이다. $N$에서 $M$으로의 함수는 모든 값이 $0$인 것 하나뿐이고, 그것은 영 준동형이다. 거꾸로 $M$이 시작 대상이거나 끝 대상이면, 영가군 $\{0_M\}$([[module|가군]]의 (4))은 바탕 집합이 $M \subseteq \mathfrak{U}$의 부분집합이므로 대상이다. $M$에서 $\{0_M\}$을 거쳐 $M$으로 가는 합성은 영 준동형 $M \to M$을 주고, $\mathscr{A}(M, M) = \{1_M\}$이므로 영 준동형이 $i_M$과 같다. 따라서 모든 $x \in M$에서 $x = 0_M$이다.

(8) (i) $R$가 $\mathscr{A}$의 대상이고 $1_R$가 그 곱셈의 항등원이라 하자. $\varphi_R(n) = n \cdot 1_R$로 정한 함수 $\varphi_R : \mathbb{Z} \to R$는 [[group-homomorphism|군 준동형]]의 (7)의 (ii)와 (6)(덧셈 표기)에 의해 $(\mathbb{Z}, +)$에서 $(R, +)$로의 준동형이므로 $\varphi_R(m + n) = \varphi_R(m) + \varphi_R(n)$이다. 정수 $m$, $n$에서
$$
\begin{aligned}
\varphi_R(m)\varphi_R(n) &= (m \cdot 1_R)(n \cdot 1_R) \\
&= m \cdot \bigl(1_R (n \cdot 1_R)\bigr) \\
&= m \cdot (n \cdot 1_R) \\
&= (mn) \cdot 1_R
\end{aligned}
$$
이다. 둘째 등호는 [[ring-basic-properties|환의 기본 성질]]의 (5), 넷째 등호는 [[laws-of-exponents|지수법칙]]의 (6)이다. 따라서 $\varphi_R$는 환 준동형이고, [[power-in-a-group|군의 거듭제곱]]의 (4)에 의해 $\varphi_R(1) = 1 \cdot 1_R = 1_R$이다. [[ring-examples|환의 예]]의 (1)에 의해 정수 $1$이 $\mathbb{Z}$의 곱셈의 항등원이므로 $(\mathbb{Z}, R, \varphi_R)$는 $\mathscr{A}$의 사상이다($\mathbb{Z}$는 가환환이므로 $\mathbf{CRing}_{\mathfrak{U}}$의 대상이기도 하다). 거꾸로 $(\mathbb{Z}, R, \psi)$가 사상이면 $\psi$는 $\psi(1) = 1_R$인 환 준동형이다. [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\psi$는 $(\mathbb{Z}, +)$에서 $(R, +)$로의 군 준동형이므로, [[group-homomorphism|군 준동형]]의 (7)의 (iii)을 덧셈 표기로 읽으면 모든 정수 $n$에서 $\psi(n) = n \cdot \psi(1) = n \cdot 1_R = \varphi_R(n)$이다. 따라서 $\mathscr{A}(\mathbb{Z}, R) = \{(\mathbb{Z}, R, \varphi_R)\}$이다. 마지막 문장은 (2)와 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (4)이다.

(ii) $Z = \{z\}$가 영환이면 $z$는 $Z$의 영원이자 곱셈의 항등원이고, $Z$는 가환환이다. $R$가 대상이면 $R$에서 $Z$로의 함수는 모든 값이 $z$인 것 하나뿐이고, 그것은 연산을 지키며 $1_R$를 $z$로 보내므로 사상이다. 따라서 $Z$는 끝 대상이다. 거꾸로 $T$가 끝 대상이고 $u \in \mathfrak{U}$라 하자. $\{u\}$ 위에 $u + u = u$, $u \cdot u = u$로 연산을 주면 영환 $Z$가 되고([[ring|환]]의 (1)), 이것은 $\mathscr{A}$의 대상이다. $\mathscr{A}(Z, T)$에 원소 $(Z, T, \varphi)$가 있으므로 $\varphi(u) = 1_T$이다. 한편 $u$는 $Z$의 영원이므로 [[ring-homomorphism|환 준동형]]의 (1)에 의해 $\varphi(u) = 0_T$이다. 따라서 $1_T = 0_T$이고, [[ring-basic-properties|환의 기본 성질]]의 (7)에 의해 $T = \{0_T\}$이다.
:::

## 예시와 반례

:::example[나누어떨어짐이 정하는 범주]
[[preorder|준순서]]의 (2)의 준순서 $\mid$가 정하는 범주 $\mathscr{C}_{\mid}$에서, 모든 정수 $b$에서 $1 \mid b$이고 $-1 \mid b$이므로 (4)의 (ii)에 의해 $1$과 $-1$은 둘 다 시작 대상입니다. (1)에 의해 둘은 동형이고, 실제로 $1 \mid -1$이고 $-1 \mid 1$입니다. 시작 대상은 동형인 대상을 빼면 하나뿐이지만, 대상으로서는 둘일 수 있습니다. 또 모든 정수 $b$에서 $b \mid 0$이므로 $0$은 끝 대상입니다. $b \mid 0$이고 $0 \mid b$인 것은 $b = 0$일 때뿐이므로, (3)의 (iii)에 의해 끝 대상은 $0$ 하나입니다.
:::

:::example[𝔘 = ∅ 일 때와 아닐 때의 공집합]
$\mathfrak{U} = \emptyset$이면 $\mathbf{Set}_{\emptyset}$의 대상 $\emptyset$은 시작 대상이자 끝 대상입니다((5)의 (iii)). 그러나 $\mathfrak{U} \ne \emptyset$이면 $u \in \mathfrak{U}$에 대해 $\mathbf{Set}_{\mathfrak{U}}(\{u\}, \emptyset) = \emptyset$이므로 $\emptyset$은 끝 대상이 아닙니다. 같은 집합이 끝 대상인지는 범주 전체, 곧 $\mathfrak{U}$에 어떤 집합이 있는지에 달려 있습니다. $\mathbf{Mon}_{\emptyset}$, $\mathbf{Grp}_{\emptyset}$, $\mathbf{Ring}_{\emptyset}$은 빈 범주이므로((4)의 (i)) 시작 대상도 끝 대상도 없고, (6)과 (8)의 존재 문장에 $\mathfrak{U} \ne \emptyset$이나 $\mathbb{Z} \subseteq \mathfrak{U}$가 붙는 까닭이 이것입니다.
:::

:::counterexample[곱셈의 항등원을 지키지 않는 준동형까지 사상으로 두면]
$\mathbb{Z} \subseteq \mathfrak{U}$라 하고, $\mathbf{Ring}_{\mathfrak{U}}$와 대상은 같지만 사상의 조건을 "[[ring-homomorphism|환 준동형]]"으로만 둔 범주를 [[categories-of-structures|집합·군·위상공간의 범주]]의 구성으로 만듭니다(환 준동형의 합성과 항등함수는 환 준동형이므로(환 준동형의 (6)) (H1)–(H3)이 성립합니다). 이 범주에서 $\mathbb{Z}$에서 $\mathbb{Z}$로의 사상에는 항등함수를 주는 $1_{\mathbb{Z}}$와, 영 준동형(환 준동형의 (7)의 (iii))을 주는 사상이 있고, 영 준동형은 $1$을 $0$으로 보내므로 둘은 다릅니다. 따라서 이 범주에서 $\mathbb{Z}$는 시작 대상이 아닙니다. (8)의 (i)에는 사상이 곱셈의 항등원을 지킨다는 $\mathbf{Ring}_{\mathfrak{U}}$의 약속이 필요합니다.
:::

:::counterexample[두 대상의 이산 범주]
$x \ne y$이고 $S = \{x, y\}$이면 $S$ 위의 이산 범주에는 $x$에서 $y$로의 사상도, $y$에서 $x$로의 사상도 없습니다. 따라서 $\mathscr{C}(x, y) = \emptyset$이므로 $x$는 시작 대상도 끝 대상도 아니고, $y$도 같습니다. 범주에 시작 대상이나 끝 대상이 늘 있지는 않습니다.
:::

## 확인 질문

:::check[Set_𝔘 에서 𝔘 = {u, v}, u ≠ v 이면 끝 대상은 무엇인가?]
(5)의 (ii)에 의해 $\{u\}$와 $\{v\}$의 둘입니다. 둘은 서로 다른 대상이지만 (3)의 (ii)에 의해 동형이고, 그 사이의 동형사상은 $u$를 $v$로 보내는 함수를 주는 사상 하나뿐입니다.
:::

:::check[Grp_𝔘 의 시작 대상 G 에서 G 로 가는 사상은 몇 개인가?]
하나입니다. (1)에 의해 $\mathbf{Grp}_{\mathfrak{U}}(G, G) = \{1_G\}$입니다. (6)에 의해 $G$의 원소는 하나이므로, 실제로 $G$에서 $G$로의 함수도 하나뿐입니다.
:::

:::check[Ring_𝔘 에서 ℤ 에서 영환으로 가는 사상이 있는가?]
있습니다. $Z = \{z\}$가 영환이면 (8)의 (i)의 $\varphi_Z$는 모든 정수 $n$을 $n \cdot z = z$로 보냅니다. 영환의 곱셈의 항등원은 $z$이므로 이 함수는 $1$을 곱셈의 항등원으로 보냅니다. 반대로 영환에서 $\mathbb{Z}$로 가는 사상은 없습니다. 그런 사상 $\varphi$가 있으면 $\varphi(z)$가 $\mathbb{Z}$의 영원 $0$이자 곱셈의 항등원 $1$이어야 하기 때문입니다.
:::
