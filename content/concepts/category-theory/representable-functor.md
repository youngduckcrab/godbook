---
title: 표현가능 함자
title_en: Representable Functor
aliases: [함자의 표현, 표현하는 대상, 반변 표현가능 함자, representable functor, representation of a functor, representing object]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 집합의 범주로 가는 함자 X 의 표현은 대상 A 와 사상 집합 함자 H^A 에서 X 로의 자연 동형의 순서쌍이고, 표현이 있는 함자를 표현가능하다고 한다. 반변 함자는 H_A 로 같은 일을 한다. 공역의 집합 𝔙 가 사상 전체를 품지 않으면 공역을 넓혀서 비교하고, 넓히는 정도는 결과에 상관없다. H^A 는 A 로 표현되고, 표현은 자연 동형과 대상의 동형사상으로 옮길 수 있다. 표현 (A, α) 가 있으면 각 대상 B 에서 α_B 는 𝒜(A, B) 에서 X(B) 로의 전단사이므로, 특히 X(A) 는 공집합이 아니다.
requires: [set, subset, function, cartesian-product, power-set, injective-surjective-bijective, category, isomorphism-in-a-category, functor, opposite-and-product-category, categories-of-structures, isomorphisms-of-structures, subcategory, natural-transformation, natural-isomorphism, hom-functors, small-categories-as-structures, preorder, integers-modulo-n, number-groups]
sources:
  - ref: leinster-basic-category-theory
    loc: 4.1절 Definitions and examples, Definition 4.1.3, p.84, Definition 4.1.17, p.89, Example 4.1.7, p.85, 4장 머리말, p.83, 연습문제 4.1.27, p.93
    checked: original
    note: "출처 Definition 4.1.3(p.84)은 국소적으로 작은 범주 A 위의 함자 X : A → Set 이 어떤 대상 A 에 대하여 X ≅ H^A 일 때 representable 이라 하고, 'A representation of X is a choice of an object A ∈ A and an isomorphism between H^A and X' 라 정의한다. 이 항목은 표현을 대상과 자연 동형 H^A → X 의 순서쌍 (A, α) 로 정의한다. 출처의 'a choice of' 는 그런 짝을 하나 정해 둔 것이라는 뜻이고, 이 정의는 선택 공리를 쓰지 않는다. 출처는 동형의 방향을 정하지 않고('between'), 이 항목은 H^A → X 로 정한다. 출처는 공역이 Set 이고 이 항목은 Set_𝔙 이며, 공역이 사상을 품지 않을 때 넓혀서 비교하는 것(정의의 공역 넓히기와 (5))은 이 사이트의 크기 약속 때문에 더한 것이다. 출처 Definition 4.1.17(p.89)은 반변 함자 X : A^op → Set 의 표현을 H_A 와의 동형으로 정의하고 'Strictly speaking, this is unnecessary, as a contravariant functor on A is a covariant functor on A^op' 라 적는다. 그 두 정의가 같다는 것이 (2)이고, 이 사이트에서는 hom-functors 의 (3)으로 확인한다. 출처는 'Only set-valued functors (that is, functors with codomain Set) can be representable' 이라 적는다(p.84). 출처 Example 4.1.7(p.85)은 대상이 하나인 범주(모노이드) 위의 표현가능 함자가 동형을 빼면 하나뿐이라고 한다. 확인 질문 '𝒜 가 대상이 하나인 범주이면 𝒜 위의 표현가능 함자는 몇 개의 대상으로 표현되는가?'는 같은 관찰이다. 출처의 4장 머리말(p.83)은 순서집합 (ℝ, ≤) 에서 대상 0 으로부터의 사상이 x 가 0 이상인지를 본다고 적는다. 예시 '{0, 1} 위의 ≤ 가 정하는 범주에서 값이 모두 {0} 인 함자'는 같은 관찰을 원소가 둘인 순서집합에서 표현으로 계산한 것이다. 출처 연습문제 4.1.27(p.93)은 H_A ≅ H_{A′} 이면 A ≅ A′ 임을 직접 보이게 한다. 이 항목의 (4)는 그 역방향이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상은 [[category|범주]]의 것이고, 동형사상과 역사상은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자, 반변 함자, 함자의 합성은 [[functor|함자]]의 것이고, 반대 범주 $\mathscr{A}^{\mathrm{op}}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. $\mathbf{Set}_{\mathfrak{U}}$와 세쌍은 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 충만 부분범주와 포함 함자는 [[subcategory|부분범주]]의 것이다. 자연 변환, 성분, 성분마다의 합성, $1_F$는 [[natural-transformation|자연 변환]]의 것이고, 자연 동형과 그 역, 자연 동형인 함자 $F \cong G$는 [[natural-isomorphism|자연 동형]]의 것이다. 사상 집합 함자 $H^A$, $H_A$와 사상이 정하는 자연 변환 $H^f$, $H_f$는 [[hom-functors|사상 집합 함자]]의 것이다. 이 항목에서 $\mathscr{A}$는 범주이고 $\mathfrak{V}$는 집합이다.

**공역 넓히기.** $\mathfrak{V}' = \mathfrak{V} \cup \operatorname{Mor}\mathscr{A}$로 두고, $\mathbf{Set}_{\mathfrak{V}}$를 $\mathbf{Set}_{\mathfrak{V}'}$의 충만 부분범주로 보는 포함 함자를 $I$라 쓴다([[hom-functors|사상 집합 함자]]의 (5)). 그 (1)에 의해 $H^A$는 함자 $\mathscr{A} \to \mathbf{Set}_{\mathfrak{V}'}$이고 $H_A$는 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{V}'}$로의 반변 함자이다.

**함자의 표현.** $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$가 함자라 하자. $A \in \operatorname{Ob}\mathscr{A}$와 자연 동형 $\alpha : H^A \to I \circ X$의 순서쌍 $(A, \alpha)$를 $X$의 **표현**(representation)이라 하고, 이때 $A$를 표현하는 대상이라 한다. $X$의 표현이 있을 때 $X$를 **표현가능**(representable)하다고 하고, $X$를 **표현가능 함자**라 한다.

**반변 함자의 표현.** $X$가 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{V}}$로의 반변 함자, 곧 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}}$라 하자. $A \in \operatorname{Ob}\mathscr{A}$와 자연 동형 $\alpha : H_A \to I \circ X$의 순서쌍 $(A, \alpha)$를 $X$의 **표현**이라 하고, 표현이 있을 때 $X$를 표현가능하다고 한다. 여기서 $H_A$와 $I \circ X$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}'}$이다.

이 "표현"은 함자에 대한 말이고, 유한군의 표현론 강의의 "군의 표현"이나 수리논리의 "𝖰 에서 표현가능한 함수"와 다른 말이다. 그래서 늘 "함자의 표현"이라 한다. 자연 변환의 성분 $\alpha_B$는 $\mathbf{Set}_{\mathfrak{V}'}$의 사상, 곧 세쌍이다. [[categories-of-structures|집합·군·위상공간의 범주]]의 약속대로 그 셋째 성분인 함수도 $\alpha_B$로 쓰고, 그 값을 $\alpha_B(p)$로 쓴다.

다음이 성립한다.

1. (공역이 사상을 품을 때) $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}$이면 $\mathfrak{V}' = \mathfrak{V}$이고 $I \circ X = X$이다. 따라서 $(A, \alpha)$가 $X$의 표현인 것은 정확히 $\alpha$가 자연 동형 $H^A \to X$일 때이다(반변이면 $H_A \to X$).
2. (반변 함자는 반대 범주 위의 함자) $X : \mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}}$라 하자. $(A, \alpha)$가 위의 뜻에서 $\mathscr{A}$에서의 반변 함자 $X$의 표현인 것은 정확히 $(A, \alpha)$가 $\mathscr{A}^{\mathrm{op}}$ 위의 함자 $X$의 표현일 때이다. 따라서 두 정의는 어긋나지 않는다.
3. (사상 집합 함자 자신) $A \in \operatorname{Ob}\mathscr{A}$이면 $(A, 1_{H^A})$는 $H^A : \mathscr{A} \to \mathbf{Set}_{\operatorname{Mor}\mathscr{A}}$의 표현이고, $(A, 1_{H_A})$는 $H_A$의 표현이다. 특히 $H^A$와 $H_A$는 표현가능하다.
4. (동형인 대상으로 옮기기) $(A, \alpha)$가 함자 $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$의 표현이고 $g \in \mathscr{A}(A, A')$이 동형사상이면 $(A', \alpha \circ H^g)$는 $X$의 표현이다. $X$가 반변 함자이면 $(A', \alpha \circ H_{g^{-1}})$이 $X$의 표현이다. 따라서 $\mathscr{A}$에서 $A \cong A'$이면 $H^A \cong H^{A'}$이고 $H_A \cong H_{A'}$이다.
5. (넓히는 집합에 상관없다) $\mathfrak{V} \subseteq \mathfrak{W}$이고 $J$가 $\mathbf{Set}_{\mathfrak{V}}$를 $\mathbf{Set}_{\mathfrak{W}}$의 충만 부분범주로 보는 포함 함자라 하자. 함자 $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$의 표현인 순서쌍 전체와 함자 $J \circ X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{W}}$의 표현인 순서쌍 전체는 같은 집합이다. 반변 함자도 같다. 특히 $X$가 표현가능한 것은 정확히 $J \circ X$가 표현가능할 때이다.
6. (자연 동형으로 옮기기) $X, Y : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$가 함자이고 $\theta : X \to Y$가 자연 동형이라 하자. $(A, \alpha)$가 $X$의 표현이면 $(A, \theta \circ \alpha)$는 $Y$의 표현이다. 여기서 $\theta$는 [[hom-functors|사상 집합 함자]]의 (5)의 (ii)에 의해 자연 동형 $I \circ X \to I \circ Y$이기도 하다. 따라서 $X$가 표현가능하고 $X \cong Y$이면 $Y$도 표현가능하다. 반변 함자도 같다.
7. (성분은 전단사) $(A, \alpha)$가 함자 $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$의 표현이면 모든 $B \in \operatorname{Ob}\mathscr{A}$에서 $\alpha_B$는 $\mathscr{A}(A, B)$에서 $X(B)$로의 전단사이다. 특히 $\alpha_A(1_A) \in X(A)$이므로 $X(A) \ne \emptyset$이다. $X$가 반변 함자이고 $(A, \alpha)$가 그 표현이면 $\alpha_B$는 $\mathscr{A}(B, A)$에서 $X(B)$로의 전단사이고 $\alpha_A(1_A) \in X(A)$이다.
8. (표현가능하지 않은 경우) $\mathscr{A}$가 빈 범주이면 $\mathscr{A}$ 위의 함자와 반변 함자는 표현가능하지 않다. 모든 $B \in \operatorname{Ob}\mathscr{A}$에서 $X(B) = \emptyset$인 함자나 반변 함자 $X$도 표현가능하지 않다.
:::

:::english
Categories, isomorphisms, functors, contravariant functors, opposite categories, $\mathbf{Set}_{\mathfrak{U}}$, full subcategories and inclusion functors, natural transformations and natural isomorphisms, and the hom functors $H^A$, $H_A$, $H^f$, $H_f$ are as on this site. Let $\mathscr{A}$ be a category and $\mathfrak{V}$ a set.

**Enlarging the codomain.** Put $\mathfrak{V}' = \mathfrak{V} \cup \operatorname{Mor}\mathscr{A}$ and let $I$ be the inclusion functor of $\mathbf{Set}_{\mathfrak{V}}$ into $\mathbf{Set}_{\mathfrak{V}'}$. Then $H^A$ and $H_A$ have codomain $\mathbf{Set}_{\mathfrak{V}'}$.

**Representations.** For a functor $X : \mathscr{A} \to \mathbf{Set}_{\mathfrak{V}}$, a **representation** of $X$ is a pair $(A, \alpha)$ of an object $A$ and a natural isomorphism $\alpha : H^A \to I \circ X$; $A$ is then a representing object. $X$ is **representable** if it has a representation. For a contravariant functor $X : \mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}}$, a representation is a pair $(A, \alpha)$ with $\alpha : H_A \to I \circ X$ a natural isomorphism. This "representation" concerns functors and differs from representations of groups and from representability in $\mathsf{Q}$. The third component of the component $\alpha_B$ is also written $\alpha_B$.

The following hold.

1. (Codomain containing the morphisms) If $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}$, then $\mathfrak{V}' = \mathfrak{V}$ and $I \circ X = X$, so $(A, \alpha)$ is a representation exactly when $\alpha : H^A \to X$ (or $H_A \to X$) is a natural isomorphism.
2. (Contravariant functors as functors on the opposite) For $X : \mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}}$, $(A, \alpha)$ is a representation of $X$ as a contravariant functor on $\mathscr{A}$ exactly when it is a representation of $X$ as a functor on $\mathscr{A}^{\mathrm{op}}$.
3. (Hom functors themselves) $(A, 1_{H^A})$ is a representation of $H^A : \mathscr{A} \to \mathbf{Set}_{\operatorname{Mor}\mathscr{A}}$ and $(A, 1_{H_A})$ one of $H_A$.
4. (Moving along an isomorphism of objects) If $(A, \alpha)$ represents $X$ and $g \in \mathscr{A}(A, A')$ is an isomorphism, then $(A', \alpha \circ H^g)$ represents $X$; for contravariant $X$, $(A', \alpha \circ H_{g^{-1}})$ does. Hence $A \cong A'$ implies $H^A \cong H^{A'}$ and $H_A \cong H_{A'}$.
5. (Independence of the enlargement) If $\mathfrak{V} \subseteq \mathfrak{W}$ and $J$ is the inclusion of $\mathbf{Set}_{\mathfrak{V}}$ into $\mathbf{Set}_{\mathfrak{W}}$, then $X$ and $J \circ X$ have the same representations; likewise for contravariant functors.
6. (Moving along a natural isomorphism) If $\theta : X \to Y$ is a natural isomorphism and $(A, \alpha)$ represents $X$, then $(A, \theta \circ \alpha)$ represents $Y$. Likewise for contravariant functors.
7. (Components are bijections) If $(A, \alpha)$ represents $X$, each $\alpha_B$ is a bijection $\mathscr{A}(A, B) \to X(B)$; in particular $\alpha_A(1_A) \in X(A)$, so $X(A) \ne \emptyset$. For contravariant $X$, $\alpha_B$ is a bijection $\mathscr{A}(B, A) \to X(B)$ and $\alpha_A(1_A) \in X(A)$.
8. (Non-representable cases) Functors on the empty category are not representable, nor is a functor (or contravariant functor) $X$ with $X(B) = \emptyset$ for all $B$.
:::

## 직관

[[hom-functors|사상 집합 함자]]에서 $H^A$는 "$A$의 눈으로 본 범주"였습니다. 집합의 범주로 가는 함자 $X$가 표현가능하다는 것은, 어떤 대상 $A$가 있어서 $X$가 하는 일이 $A$의 눈으로 보는 일과 자연스럽게 같다는 뜻입니다. 곧 대상 $B$마다 $X(B)$의 원소와 $A$에서 $B$로 가는 사상이 하나씩 짝지어지고(7), 그 짝이 사상을 따라 움직여도 어긋나지 않습니다(자연성).

표현은 대상 하나만이 아니라 그 짝, 곧 자연 동형 $\alpha$까지 함께 적은 것입니다. 같은 $A$라도 짝을 다르게 맺을 수 있고, $A$와 동형인 다른 대상도 같은 함자를 표현할 수 있습니다(4). 그래서 "표현하는 대상"은 하나로 정해지지 않습니다. 이 사이트에서 무언가를 정할 때는 그것을 순서쌍의 성분으로 적어 두므로, 표현을 순서쌍 $(A, \alpha)$로 정의하는 것은 고르는 일을 하지 않습니다.

공역을 넓히는 것은 크기 때문입니다. 위상공간을 그 점의 집합으로 보내는 망각 함자의 공역은 $\mathbf{Set}_{\mathfrak{U}}$이지만, 사상 집합 함자의 값은 연속사상(세쌍)의 집합이어서 $\mathfrak{U}$의 부분집합이 아닐 수 있습니다. 두 함자를 자연 변환으로 잇기 위해 공역을 둘 다 품는 $\mathbf{Set}_{\mathfrak{V}'}$로 넓히고, (5)에 의해 그보다 더 넓혀도 표현은 늘거나 줄지 않습니다.

(7)은 표현가능성을 가로막는 쉬운 걸림돌을 줍니다. 표현하는 대상 $A$에서는 항등사상 $1_A$가 $X(A)$의 원소 $\alpha_A(1_A)$로 가므로 $X(A)$가 비지 않아야 합니다. 값이 모두 공집합인 함자는 그래서 표현가능하지 않습니다(8).

:::remark[(1)–(4)의 증명]
(1) $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}$이면 $\mathfrak{V} \cup \operatorname{Mor}\mathscr{A} = \mathfrak{V}$이다. [[subcategory|부분범주]]의 (4)에 의해 $\mathbf{Set}_{\mathfrak{V}}$를 자기 자신의 충만 부분범주로 본 포함 함자는 항등 함자이고, [[functor|함자]]의 (3)에 의해 $1 \circ X = X$이다.

(2) [[opposite-and-product-category|반대 범주와 곱 범주]]의 반대 범주의 정의에 의해 $\operatorname{Mor}\mathscr{A}^{\mathrm{op}} = \operatorname{Mor}\mathscr{A}$이므로 두 경우의 $\mathfrak{V}'$과 $I$는 같다. $\mathscr{A}^{\mathrm{op}}$ 위의 함자로서의 표현은 $\mathscr{A}^{\mathrm{op}}$에서 만든 $H^A$에서 $I \circ X$로의 자연 동형을 요구하고, [[hom-functors|사상 집합 함자]]의 (3)에 의해 $\mathscr{A}^{\mathrm{op}}$에서 만든 $H^A$는 $\mathscr{A}$에서 만든 $H_A$와 같은 함자이다. 따라서 두 조건은 같다.

(3) $\mathfrak{V} = \operatorname{Mor}\mathscr{A}$이면 (1)에 의해 $I \circ H^A = H^A$이고, [[natural-isomorphism|자연 동형]]의 (2)에 의해 $1_{H^A}$는 자연 동형 $H^A \to H^A$이다. $H_A$도 같다.

(4) [[hom-functors|사상 집합 함자]]의 (4)의 (iii)에 의해 $H^g : H^{A'} \to H^A$는 자연 동형이고, [[natural-isomorphism|자연 동형]]의 (2)에 의해 자연 동형의 합성 $\alpha \circ H^g : H^{A'} \to I \circ X$도 자연 동형이다. 반변이면 $g^{-1} \in \mathscr{A}(A', A)$는 동형사상이므로 같은 항목의 (4)의 (iii)에 의해 $H_{g^{-1}} : H_{A'} \to H_A$는 자연 동형이고, $\alpha \circ H_{g^{-1}} : H_{A'} \to I \circ X$도 자연 동형이다. 마지막 문장: $g \in \mathscr{A}(A, A')$이 동형사상이면 같은 항목의 (4)의 (iii)에 의해 $H^g : H^{A'} \to H^A$와 $H_g : H_A \to H_{A'}$은 자연 동형이므로 $H^{A'} \cong H^A$, $H_A \cong H_{A'}$이고, [[natural-isomorphism|자연 동형]]의 (2)에 의해 $H^A \cong H^{A'}$이다.
:::

:::remark[(5)–(8)의 증명]
(5) 먼저 표현인 순서쌍 전체가 집합임을 본다. [[natural-transformation|자연 변환]]의 (1)에 의해 $\operatorname{Nat}(H^A, I \circ X)$는 $\mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathbf{Set}_{\mathfrak{V}'})$의 부분집합이므로, $X$의 표현은 모두 곱집합 $\operatorname{Ob}\mathscr{A} \times \mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathbf{Set}_{\mathfrak{V}'})$의 원소이고, 표현인 순서쌍 전체는 그 곱집합 안에서 조건으로 정한 부분집합이다. $J \circ X$와 반변 함자도 같다. $\mathfrak{W}' = \mathfrak{W} \cup \operatorname{Mor}\mathscr{A}$로 두고, $\mathbf{Set}_{\mathfrak{W}}$를 $\mathbf{Set}_{\mathfrak{W}'}$에 넣는 포함 함자를 $I'$, $\mathbf{Set}_{\mathfrak{V}'}$를 $\mathbf{Set}_{\mathfrak{W}'}$에 넣는 포함 함자를 $K$라 하자($\mathfrak{V}' \subseteq \mathfrak{W}'$). [[hom-functors|사상 집합 함자]]의 (5)의 (i)을 거듭 쓰면 $I \circ X$, $J \circ X$, $I' \circ (J \circ X)$, $K \circ (I \circ X)$는 모두 $X$와 같은 순서쌍이고, $K \circ H^A = H^A$이다. 같은 항목의 (5)의 (ii)를 $\mathfrak{V}' \subseteq \mathfrak{W}'$와 두 함자 $H^A$, $I \circ X$에 쓰면
$$
\begin{aligned}
&\operatorname{Nat}(H^A, I \circ X) \\
&\quad = \operatorname{Nat}(K \circ H^A, K \circ (I \circ X)) \\
&\quad = \operatorname{Nat}(H^A, I' \circ (J \circ X))
\end{aligned}
$$
이고, 이 집합의 원소가 왼쪽에서 자연 동형인 것은 정확히 오른쪽에서 자연 동형일 때이다. 따라서 $(A, \alpha)$가 $X$의 표현인 것은 정확히 $J \circ X$의 표현일 때이다. 반변 함자는 $H^A$ 대신 $H_A$를 쓰고 $\mathscr{A}$ 대신 $\mathscr{A}^{\mathrm{op}}$을 정의역으로 하여 같은 논법을 쓴다.

(6) [[hom-functors|사상 집합 함자]]의 (5)의 (ii)에 의해 $\theta$는 자연 동형 $I \circ X \to I \circ Y$이고, [[natural-isomorphism|자연 동형]]의 (2)에 의해 $\theta \circ \alpha : H^A \to I \circ Y$는 자연 동형이다. 반변 함자는 정의역을 $\mathscr{A}^{\mathrm{op}}$로 하여 같다.

(7) [[natural-isomorphism|자연 동형]]의 (1)에 의해 $\alpha_B$는 $\mathbf{Set}_{\mathfrak{V}'}$의 동형사상이고, [[natural-transformation|자연 변환]]의 (N1)에 의해 $H^A(B) = \mathscr{A}(A, B)$에서 $(I \circ X)(B) = X(B)$로 간다. [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 그 셋째 성분은 전단사이다. (C1)에 의해 $1_A \in \mathscr{A}(A, A)$이므로 $\alpha_A(1_A) \in X(A)$이다. 반변이면 $H_A(B) = \mathscr{A}(B, A)$로 바꿔 같은 논법을 쓴다.

(8) 빈 범주에는 대상이 없으므로 표현 $(A, \alpha)$의 $A$가 없다. $X$의 값이 모두 공집합이면 (7)에 의해 표현 $(A, \alpha)$가 있을 때 $X(A) \ne \emptyset$이어야 하므로 표현이 없다.
:::

## 예시와 반례

:::example[{0, 1} 위의 ≤ 가 정하는 범주에서 값이 모두 {0} 인 함자]
정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서 $\preceq$가 정하는 범주 $\mathscr{C}_{\preceq}$를 봅시다. 사상은 $(0, 0)$, $(0, 1)$, $(1, 1)$입니다. 대상을 모두 $\{0\}$으로, 사상을 모두 $1_{\{0\}} = (\{0\}, \{0\}, i_{\{0\}})$으로 보내는 순서쌍을 $X$라 하면, 정의역과 공역이 모두 $\{0\}$이고 $1_{\{0\}} \circ 1_{\{0\}} = 1_{\{0\}}$이므로 $X$는 함자 $\mathscr{C}_{\preceq} \to \mathbf{Set}_{\{0\}}$입니다. $\mathfrak{V} = \{0\}$은 사상들을 품지 않으므로 $\mathfrak{V}' = \{0, (0, 0), (0, 1), (1, 1)\}$로 넓힙니다.

대상 $0$에서 나가는 사상 집합은 $\mathscr{C}_{\preceq}(0, 0) = \{(0, 0)\}$, $\mathscr{C}_{\preceq}(0, 1) = \{(0, 1)\}$로 모두 원소가 하나입니다. 성분 $\alpha_0$, $\alpha_1$을 그 하나뿐인 원소를 $0$으로 보내는 함수로 두면 둘 다 전단사이고, 자연성 네모의 두 쪽은 원소가 하나인 집합에서 $\{0\}$으로 가는 함수이므로 같습니다. 따라서 $(0, \alpha)$는 $X$의 표현이고 $X$는 표현가능합니다. 반면 대상 $1$은 $X$를 표현하지 않습니다. $H^1(0) = \mathscr{C}_{\preceq}(1, 0) = \emptyset$인데 $X(0) = \{0\}$이어서 (7)의 전단사 $\alpha_0$이 있을 수 없기 때문입니다.
:::

:::counterexample[대상이 둘인 이산 범주에서 값이 모두 {0} 인 함자는 표현가능하지 않다]
$\mathscr{D}$를 $\{0, 1\}$ 위의 이산 범주([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii))라 합시다. 사상은 항등사상 $(0, 0)$, $(1, 1)$뿐입니다. 대상을 모두 $\{0\}$으로, 사상을 모두 $1_{\{0\}}$으로 보내는 순서쌍 $X$는 위와 같은 까닭으로 함자 $\mathscr{D} \to \mathbf{Set}_{\{0\}}$입니다. 표현 $(A, \alpha)$가 있다고 하면 $A$는 $0$이나 $1$이고, $A$와 다른 대상 $B$에서 $\mathscr{D}(A, B) = \emptyset$입니다. (7)에 의해 $\alpha_B$는 $\emptyset$에서 $X(B) = \{0\}$으로의 전단사여야 하는데 그런 함수는 없습니다. 따라서 $X$는 표현가능하지 않습니다. 모든 값이 공집합이 아닌 함자도 표현가능하지 않을 수 있고, (8)의 조건은 표현가능하지 않을 충분조건일 뿐입니다.
:::

## 확인 질문

:::check[표현 (A, α) 가 있으면 모든 대상 B 에서 X(B) 가 공집합이 아닌가?]
아닙니다. (7)이 말하는 것은 $X(A) \ne \emptyset$이고, 다른 $B$에서는 $X(B)$가 $\mathscr{A}(A, B)$와 전단사로 짝지어질 뿐입니다. [[hom-functors|사상 집합 함자]]의 예시처럼 $\mathscr{A}(A, B) = \emptyset$이면 $X(B) = \emptyset$입니다. 예컨대 $H^1$은 $(1, 1_{H^1})$로 표현되고 $H^1(0) = \emptyset$입니다.
:::

:::check[X 의 두 표현 (A, α), (A, β) 에서 대상이 같으면 α = β 인가?]
그렇다고 할 수 없습니다. 예를 들어 $\mathscr{A}$에 자기 자신으로 가는 동형사상 $g \ne 1_A$가 있으면 (4)에 의해 $(A, \alpha \circ H^g)$도 표현이고, $\alpha_A$가 단사이므로 $(\alpha \circ H^g)_A(1_A) = \alpha_A(g) \ne \alpha_A(1_A)$입니다. 덧셈군 $(\mathbb{Z}_2, +)$([[number-groups|수로 이루어진 군]]의 (4))를 모노이드로 보아 만든 범주 $\mathscr{C}_{\mathbb{Z}_2}$([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]])가 그런 예입니다. 대상은 하나이고 사상은 $[0]$, $[1]$ 둘이며, 같은 항목의 (6)에 의해 $[1]$은 항등사상 $[0]$이 아닌 동형사상입니다.
:::

:::check[𝒜 가 대상이 하나인 범주이면 𝒜 위의 표현가능 함자는 몇 개의 대상으로 표현되는가?]
대상이 하나뿐이므로 표현 $(A, \alpha)$의 $A$는 그 하나뿐인 대상입니다. 따라서 공역이 같은 두 표현가능 함자 $X$, $Y$의 표현은 $(A, \alpha)$, $(A, \beta)$ 꼴이고, [[natural-isomorphism|자연 동형]]의 (2)에 의해 $\beta \circ \alpha^{-1} : I \circ X \to I \circ Y$는 자연 동형이며, [[hom-functors|사상 집합 함자]]의 (5)의 (ii)에 의해 $X \cong Y$입니다. 곧 그런 범주 위의 표현가능 함자는 공역이 같으면 모두 서로 자연 동형입니다.
:::
