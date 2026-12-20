---
title: 사상 집합 함자
title_en: Hom Functors
aliases: [공변 사상 집합 함자, 반변 사상 집합 함자, 두 변수의 사상 집합 함자, hom functor, covariant hom functor, contravariant hom functor]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 범주의 대상 A 를 고정하고 각 대상 B 에 사상 집합 𝒜(A, B) 를, 사상 f 에 왼쪽에서 f 를 합성하는 함수를 대응시키면 집합의 범주로 가는 함자 H^A 가 된다. A 로 들어오는 사상으로 같은 일을 하면 반변 함자 H_A 가 되고, 두 자리를 함께 움직이면 𝒜^op × 𝒜 위의 함자 𝒜(−, −) 가 된다. 공역은 사상 전체의 집합을 품는 집합 𝔘 에 대한 집합의 범주이다. 사상 f 는 합성으로 자연 변환 H_f, H^f 를 정하고, f 가 동형사상이면 이것들은 자연 동형이다. 공역의 𝔘 를 넓혀도 자연 변환과 자연 동형은 그대로이다.
requires: [set, subset, function, function-composition, inverse-function, injective-surjective-bijective, category, isomorphism-in-a-category, functor, opposite-and-product-category, categories-of-structures, isomorphisms-of-structures, subcategory, natural-transformation, natural-isomorphism, functors-on-a-product-category, small-categories-as-structures, preorder]
sources:
  - ref: leinster-basic-category-theory
    loc: 4.1절 Definitions and examples, Definition 4.1.1, p.84, Remarks 4.1.2, p.84, H^f 의 정의(Definition 4.1.15 앞), p.88, Definition 4.1.16, p.88, H_f 의 정의(Definition 4.1.21 앞), pp.89–90, Definition 4.1.22, pp.90–91, Remarks 4.1.23, p.91. 4장 머리말, p.83
    checked: original
    note: "출처 Definition 4.1.1(p.84)은 국소적으로 작은 범주 A 와 대상 A 에 대하여 H^A = A(A, −) : A → Set 을 정의하고 H^A(g) 를 p 에서 g ∘ p 로 보내는 함수로 둔다. Remarks 4.1.2(a)는 'locally small' 가정이 이 정의에 필요하다고 하고, (b)는 H^A(g) 를 g ∘ − 나 g_* 로도 쓴다고 한다. 이 사이트의 범주는 사상 전체가 집합이므로 국소적으로 작다는 가정이 따로 필요 없고, 출처의 Set 대신 Mor 𝒜 를 품는 집합 𝔘 에 대한 Set_𝔘 를 공역으로 둔다((1)). 출처는 A′ → A 인 사상 f 의 H^f 의 B-성분을 p 에서 p ∘ f 로 보내는 함수로 정의하고(p.88) 'Note the reversal of direction!' 이라 적는다. 출처 Definition 4.1.16(p.88)이 H_A = A(−, A) : A^op → Set 이고 H_A(g) = − ∘ g 이다. 출처는 A → A′ 인 사상 f 가 성분이 p 에서 f ∘ p 인 자연 변환 H_f : H_A → H_{A′} 를 준다고 한다(pp.89–90). 출처는 H^f 와 H_f 를 자연 변환이라 부르고 바로 Definition 4.1.15 의 H^• 와 Definition 4.1.21 의 H_• 의 정의에 쓴다. 이 항목의 (4)는 자연성과 합성·항등을 증명한다. 출처 Definition 4.1.22(pp.90–91)는 Hom_A : A^op × A → Set 을 (Hom_A(f, g))(p) = g ∘ p ∘ f 로 정의한다. 이 항목은 이것을 𝒜(−, −) 로 쓰고 Hom 이라는 기호를 쓰지 않는다. 출처 Remarks 4.1.23(b)는 Hom_A 가 Exercise 1.2.25 의 뜻에서 H^A 의 족과 H_B 의 족에 대응하는 함자라 한다. 이것이 (2)이고, 이 사이트에서 출처의 Exercise 1.2.25 에 해당하는 것은 functors-on-a-product-category 의 (3)이다. 출처의 4장 머리말(p.83)은 순서집합 (ℝ, ≤) 에서 대상 0 으로부터 x 로의 사상이 0 ≤ x 일 때 하나, 아닐 때 없다고 적는다. 예시 '{0, 1} 위의 ≤ 가 정하는 범주의 사상 집합 함자'는 같은 관찰을 원소가 둘인 순서집합에서 계산한 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 대상, 사상, 사상 집합 $\mathscr{A}(A, B)$, 합성, 항등사상은 [[category|범주]]의 것이고, 동형사상과 역사상 $f^{-1}$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자, 반변 함자, 함자의 합성은 [[functor|함자]]의 것이고, 반대 범주 $\mathscr{A}^{\mathrm{op}}$와 곱 범주는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 집합 $\mathfrak{U}$에 대한 범주 $\mathbf{Set}_{\mathfrak{U}}$와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 충만 부분범주와 포함 함자 $I_{\mathscr{S}}$는 [[subcategory|부분범주]]의 것이다. 자연 변환, 성분, $\operatorname{Nat}(F, G)$, 성분마다의 합성, $1_F$는 [[natural-transformation|자연 변환]]의 것이고, 자연 동형과 그 역은 [[natural-isomorphism|자연 동형]]의 것이며, 한 변수를 고정한 함자 $F(A, -)$, $F(-, B)$는 [[functors-on-a-product-category|곱 범주 위의 함자]]의 것이다. 이 항목에서 $\mathscr{A}$는 범주이다.

**사상 집합 함자.** $A \in \operatorname{Ob}\mathscr{A}$라 하자.

- $H^A$는 대상 $B$에서의 값이 $\mathscr{A}(A, B)$이고, 사상 $f \in \mathscr{A}(B, B')$에서의 값이 $(\mathscr{A}(A, B), \mathscr{A}(A, B'), f \circ -)$인 두 함수의 순서쌍이다. 여기서 $f \circ -$는 $p \in \mathscr{A}(A, B)$에서의 값이 $f \circ p$인 함수 $\mathscr{A}(A, B) \to \mathscr{A}(A, B')$이다.
- $H_A$는 대상 $B$에서의 값이 $\mathscr{A}(B, A)$이고, 사상 $f \in \mathscr{A}(B, B')$에서의 값이 $(\mathscr{A}(B', A), \mathscr{A}(B, A), - \circ f)$인 두 함수의 순서쌍이다. 여기서 $- \circ f$는 $q \in \mathscr{A}(B', A)$에서의 값이 $q \circ f$인 함수 $\mathscr{A}(B', A) \to \mathscr{A}(B, A)$이다.

$H^A$를 $A$에서 나가는 **사상 집합 함자**(hom functor), $H_A$를 $A$로 들어오는 사상 집합 함자라 한다.

**사상이 정하는 성분의 족.** $A, A' \in \operatorname{Ob}\mathscr{A}$이고 $f \in \mathscr{A}(A, A')$이라 하자. $B \in \operatorname{Ob}\mathscr{A}$에서의 값이 $(\mathscr{A}(B, A), \mathscr{A}(B, A'), f \circ -)$인 $\operatorname{Ob}\mathscr{A}$ 위의 함수를 $H_f$로, $B$에서의 값이 $(\mathscr{A}(A', B), \mathscr{A}(A, B), - \circ f)$인 $\operatorname{Ob}\mathscr{A}$ 위의 함수를 $H^f$로 쓴다. 두 함수의 셋째 성분은 위와 같이 $q \in \mathscr{A}(B, A)$를 $f \circ q$로, $p \in \mathscr{A}(A', B)$를 $p \circ f$로 보내는 함수이다.

**두 변수의 사상 집합 함자.** 대상 $(A, B)$에서의 값이 $\mathscr{A}(A, B)$이고, $f \in \mathscr{A}(A', A)$, $g \in \mathscr{A}(B, B')$인 사상 $(f, g) \in (\mathscr{A}^{\mathrm{op}} \times \mathscr{A})((A, B), (A', B'))$에서의 값이 $(\mathscr{A}(A, B), \mathscr{A}(A', B'), g \circ - \circ f)$인 두 함수의 순서쌍을 $\mathscr{A}(-, -)$로 쓴다. 여기서 $g \circ - \circ f$는 $p \in \mathscr{A}(A, B)$에서의 값이 $g \circ p \circ f$인 함수 $\mathscr{A}(A, B) \to \mathscr{A}(A', B')$이다.

다음이 성립한다.

1. (함자) $\mathfrak{U}$가 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$인 집합이라 하자(예컨대 $\mathfrak{U} = \operatorname{Mor}\mathscr{A}$). 모든 $A, B \in \operatorname{Ob}\mathscr{A}$에서 $\mathscr{A}(A, B)$는 $\mathbf{Set}_{\mathfrak{U}}$의 대상이다. $A \in \operatorname{Ob}\mathscr{A}$이면 $H^A$는 함자 $\mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$이고, $H_A$는 $\mathscr{A}$에서 $\mathbf{Set}_{\mathfrak{U}}$로의 반변 함자, 곧 함자 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{U}}$이다. $\mathscr{A}(-, -)$는 함자 $\mathscr{A}^{\mathrm{op}} \times \mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$이다. 공역을 밝히지 않으면 $\mathfrak{U} = \operatorname{Mor}\mathscr{A}$로 본다.
2. (한 변수를 고정하기) (1)의 함자 $\mathscr{A}(-, -)$에 대하여, 모든 $A, B \in \operatorname{Ob}\mathscr{A}$에서 $\mathscr{A}(A, -) = H^A$이고 $\mathscr{A}(-, B) = H_B$이다.
3. (반대 범주) $A \in \operatorname{Ob}\mathscr{A}$라 하자. $\mathscr{A}^{\mathrm{op}}$에서 만든 $H^A$는 $\mathscr{A}$에서 만든 $H_A$와 같은 순서쌍이고, $\mathscr{A}^{\mathrm{op}}$에서 만든 $H_A$는 $\mathscr{A}$에서 만든 $H^A$와 같은 순서쌍이다. $\operatorname{Mor}\mathscr{A}^{\mathrm{op}} = \operatorname{Mor}\mathscr{A}$이므로 두 경우의 공역 $\mathbf{Set}_{\mathfrak{U}}$도 같다. 또 $f \in \mathscr{A}(A, A')$, 곧 $f \in \mathscr{A}^{\mathrm{op}}(A', A)$이면, $\mathscr{A}^{\mathrm{op}}$에서 만든 $H_f$는 $\mathscr{A}$에서 만든 $H^f$와 같은 함수이고, $\mathscr{A}^{\mathrm{op}}$에서 만든 $H^f$는 $\mathscr{A}$에서 만든 $H_f$와 같은 함수이다.
4. (사상이 정하는 자연 변환) $\mathfrak{U}$는 (1)과 같고, $f \in \mathscr{A}(A, A')$이라 하자.
   - (i) $H_f$는 $H_A$에서 $H_{A'}$으로의 자연 변환이고(두 함자는 $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{U}}$이다), $H^f$는 $H^{A'}$에서 $H^A$로의 자연 변환이다.
   - (ii) $g \in \mathscr{A}(A', A'')$이면 $H_{g \circ f} = H_g \circ H_f$이고 $H^{g \circ f} = H^f \circ H^g$이다. 또 $H_{1_A} = 1_{H_A}$이고 $H^{1_A} = 1_{H^A}$이다.
   - (iii) $f$가 동형사상이면 $H_f$와 $H^f$는 자연 동형이고, $(H_f)^{-1} = H_{f^{-1}}$, $(H^f)^{-1} = H^{f^{-1}}$이다.
5. (공역 넓히기) $\mathfrak{U} \subseteq \mathfrak{U}'$이라 하자. [[subcategory|부분범주]]의 (8)의 (i)에 의해 $\mathbf{Set}_{\mathfrak{U}}$는 $\mathbf{Set}_{\mathfrak{U}'}$의 충만 부분범주이고, 그 포함 함자를 $I = I_{\mathbf{Set}_{\mathfrak{U}}}$라 쓴다. $\mathscr{C}$가 범주이고 $X, Y : \mathscr{C} \to \mathbf{Set}_{\mathfrak{U}}$가 함자라 하자.
   - (i) $I \circ X$는 $X$와 같은 순서쌍이고 함자 $\mathscr{C} \to \mathbf{Set}_{\mathfrak{U}'}$이다. 특히 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$이면 $I \circ H^A = H^A$, $I \circ H_A = H_A$이다.
   - (ii) $\operatorname{Nat}(X, Y) = \operatorname{Nat}(I \circ X, I \circ Y)$이다. 또 $\alpha \in \operatorname{Nat}(X, Y)$가 자연 동형 $X \to Y$인 것은 정확히 $\alpha$가 자연 동형 $I \circ X \to I \circ Y$일 때이다.
:::

:::english
Categories, hom-sets $\mathscr{A}(A, B)$, isomorphisms, functors, contravariant functors, opposite and product categories, the categories $\mathbf{Set}_{\mathfrak{U}}$ with their triples $(S, T, f)$, full subcategories with inclusion functors $I_{\mathscr{S}}$, natural transformations, $\operatorname{Nat}(F, G)$, natural isomorphisms, and the functors $F(A, -)$, $F(-, B)$ are as on this site. Let $\mathscr{A}$ be a category.

**Hom functors.** For $A \in \operatorname{Ob}\mathscr{A}$, $H^A$ is the pair of functions sending an object $B$ to $\mathscr{A}(A, B)$ and $f \in \mathscr{A}(B, B')$ to $(\mathscr{A}(A, B), \mathscr{A}(A, B'), f \circ -)$, where $f \circ -$ sends $p$ to $f \circ p$. $H_A$ sends $B$ to $\mathscr{A}(B, A)$ and $f \in \mathscr{A}(B, B')$ to $(\mathscr{A}(B', A), \mathscr{A}(B, A), - \circ f)$, where $- \circ f$ sends $q$ to $q \circ f$.

**Families given by a morphism.** For $f \in \mathscr{A}(A, A')$, $H_f$ is the function on $\operatorname{Ob}\mathscr{A}$ with value $(\mathscr{A}(B, A), \mathscr{A}(B, A'), f \circ -)$ at $B$, and $H^f$ the one with value $(\mathscr{A}(A', B), \mathscr{A}(A, B), - \circ f)$.

**The two-variable hom functor.** $\mathscr{A}(-, -)$ sends $(A, B)$ to $\mathscr{A}(A, B)$ and a morphism $(f, g)$ with $f \in \mathscr{A}(A', A)$, $g \in \mathscr{A}(B, B')$ to $(\mathscr{A}(A, B), \mathscr{A}(A', B'), g \circ - \circ f)$, where $g \circ - \circ f$ sends $p$ to $g \circ p \circ f$.

The following hold.

1. (Functors) Let $\mathfrak{U}$ be a set with $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$ (for instance $\mathfrak{U} = \operatorname{Mor}\mathscr{A}$). Every $\mathscr{A}(A, B)$ is an object of $\mathbf{Set}_{\mathfrak{U}}$; $H^A$ is a functor $\mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$, $H_A$ is a functor $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{U}}$, and $\mathscr{A}(-, -)$ is a functor $\mathscr{A}^{\mathrm{op}} \times \mathscr{A} \to \mathbf{Set}_{\mathfrak{U}}$. When no codomain is named, $\mathfrak{U} = \operatorname{Mor}\mathscr{A}$.
2. (Fixing one variable) $\mathscr{A}(A, -) = H^A$ and $\mathscr{A}(-, B) = H_B$ for all objects $A$, $B$.
3. (Opposite category) $H^A$ formed in $\mathscr{A}^{\mathrm{op}}$ is the same pair as $H_A$ formed in $\mathscr{A}$, and $H_A$ formed in $\mathscr{A}^{\mathrm{op}}$ is $H^A$ formed in $\mathscr{A}$; the codomains $\mathbf{Set}_{\mathfrak{U}}$ agree since $\operatorname{Mor}\mathscr{A}^{\mathrm{op}} = \operatorname{Mor}\mathscr{A}$. For $f \in \mathscr{A}(A, A') = \mathscr{A}^{\mathrm{op}}(A', A)$, $H_f$ formed in $\mathscr{A}^{\mathrm{op}}$ is the same function as $H^f$ formed in $\mathscr{A}$, and $H^f$ formed in $\mathscr{A}^{\mathrm{op}}$ is $H_f$ formed in $\mathscr{A}$.
4. (Natural transformations given by a morphism) Let $\mathfrak{U}$ be as in (1) and $f \in \mathscr{A}(A, A')$.
   - (i) $H_f$ is a natural transformation $H_A \to H_{A'}$ (of functors $\mathscr{A}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{U}}$), and $H^f$ is a natural transformation $H^{A'} \to H^A$.
   - (ii) For $g \in \mathscr{A}(A', A'')$, $H_{g \circ f} = H_g \circ H_f$ and $H^{g \circ f} = H^f \circ H^g$; also $H_{1_A} = 1_{H_A}$ and $H^{1_A} = 1_{H^A}$.
   - (iii) If $f$ is an isomorphism, then $H_f$ and $H^f$ are natural isomorphisms with $(H_f)^{-1} = H_{f^{-1}}$ and $(H^f)^{-1} = H^{f^{-1}}$.
5. (Enlarging the codomain) Let $\mathfrak{U} \subseteq \mathfrak{U}'$; $\mathbf{Set}_{\mathfrak{U}}$ is a full subcategory of $\mathbf{Set}_{\mathfrak{U}'}$ with inclusion functor $I$. Let $X, Y : \mathscr{C} \to \mathbf{Set}_{\mathfrak{U}}$ be functors.
   - (i) $I \circ X$ is the same pair as $X$ and is a functor $\mathscr{C} \to \mathbf{Set}_{\mathfrak{U}'}$; in particular, if $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$, then $I \circ H^A = H^A$ and $I \circ H_A = H_A$.
   - (ii) $\operatorname{Nat}(X, Y) = \operatorname{Nat}(I \circ X, I \circ Y)$, and $\alpha$ is a natural isomorphism $X \to Y$ exactly when it is a natural isomorphism $I \circ X \to I \circ Y$.
:::

## 직관

대상 $A$를 하나 정하고 "$A$에서 각 대상으로 가는 사상이 얼마나 있는가"를 모으면 대상마다 집합 $\mathscr{A}(A, B)$가 하나씩 생깁니다. 사상 $f : B \to B'$이 있으면 $A$에서 $B$로 가는 사상 $p$를 $f$로 이어 붙여 $A$에서 $B'$으로 가는 사상 $f \circ p$를 얻으므로, 이 집합들 사이에 함수가 생깁니다. 이 대응이 함자 $H^A$이고, 함자의 조건 (F2)와 (F3)은 범주의 결합법칙과 항등법칙 그 자체입니다. $H^A$는 "$A$의 눈으로 본 범주"라고 할 수 있습니다. 예를 들어 위상공간의 범주에서 점 하나인 공간에서 나가는 사상은 점을 하나 고르는 것과 같고, 군의 범주에서 $(\mathbb{Z}, +)$에서 나가는 준동형은 원소를 하나 고르는 것과 같습니다.

$A$로 들어오는 사상을 모으면 화살표의 방향이 뒤집힙니다. $f : B \to B'$이 있을 때 $B'$에서 $A$로 가는 사상 $q$에 $f$를 앞에 붙이면 $B$에서 $A$로 가는 사상이 되므로, 함수는 $\mathscr{A}(B', A)$에서 $\mathscr{A}(B, A)$로 갑니다. 그래서 $H_A$는 반변 함자입니다. (3)은 이 둘이 서로의 반대 범주판이라는 것입니다.

$A$를 움직이면 $H^A$ 자체가 바뀝니다. $f : A \to A'$이 있으면 $A'$에서 나가는 사상에 $f$를 앞에 붙여 $A$에서 나가는 사상을 얻으므로 $H^f$는 $H^{A'}$에서 $H^A$로, 곧 $f$와 거꾸로 갑니다. 반면 $A$로 들어오는 사상에 $f$를 뒤에 붙이면 $A'$로 들어오는 사상이 되므로 $H_f$는 $f$와 같은 방향인 $H_A \to H_{A'}$입니다. 두 경우 모두 자연성은 결합법칙 하나에서 나옵니다.

공역이 $\mathbf{Set}_{\mathfrak{U}}$인 것은 이 사이트에서 "모든 집합의 범주"를 쓰지 않기 때문입니다([[categories-of-structures|집합·군·위상공간의 범주]]). 사상 집합은 모두 $\operatorname{Mor}\mathscr{A}$의 부분집합이므로 $\mathfrak{U}$가 $\operatorname{Mor}\mathscr{A}$를 품기만 하면 됩니다. 다른 함자와 비교할 때 두 함자의 공역이 다르면, (5)에 의해 두 $\mathfrak{U}$를 모두 품는 큰 집합으로 넓혀서 비교해도 자연 변환이 늘거나 줄지 않습니다.

:::remark[(1)–(3)의 증명]
(1) $\mathscr{A}(A, B) \subseteq \operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$이므로 $\mathscr{A}(A, B)$는 $\mathfrak{U}$의 부분집합, 곧 $\mathbf{Set}_{\mathfrak{U}}$의 대상이다.

$H^A$: $f \in \mathscr{A}(B, B')$이고 $p \in \mathscr{A}(A, B)$이면 $\operatorname{dom} f = B = \operatorname{cod} p$이므로 $f \circ p$가 정해지고, (C2)에 의해 $f \circ p \in \mathscr{A}(A, B')$이다. 따라서 $f \circ -$는 $\mathscr{A}(A, B)$에서 $\mathscr{A}(A, B')$으로의 함수이고, $H^A(f)$는 $\mathbf{Set}_{\mathfrak{U}}$의 사상으로 $H^A(B)$에서 $H^A(B')$으로 간다. [[functor|함자]]의 (1)의 뒤 문장에 의해 (F1)이 성립한다. (F2): $f \in \mathscr{A}(B, B')$, $g \in \mathscr{A}(B', B'')$이면 $\mathbf{Set}_{\mathfrak{U}}$의 합성은 셋째 성분의 합성이므로 $H^A(g) \circ H^A(f)$의 셋째 성분은 $p$를 $g \circ (f \circ p)$로 보내고, (C3)에 의해 이것은 $(g \circ f) \circ p$이다. 첫째·둘째 성분은 $\mathscr{A}(A, B)$, $\mathscr{A}(A, B'')$으로 같으므로 $H^A(g \circ f) = H^A(g) \circ H^A(f)$이다. (F3): (C4)에 의해 $1_B \circ p = p$이므로 $H^A(1_B) = (\mathscr{A}(A, B), \mathscr{A}(A, B), i_{\mathscr{A}(A, B)}) = 1_{H^A(B)}$이다.

$H_A$: [[functor|함자]]의 (6)의 세 조건을 확인한다. $f \in \mathscr{A}(B, B')$이고 $q \in \mathscr{A}(B', A)$이면 (C2)에 의해 $q \circ f \in \mathscr{A}(B, A)$이므로 $H_A(f)$는 $H_A(\operatorname{cod} f) = \mathscr{A}(B', A)$에서 $H_A(\operatorname{dom} f) = \mathscr{A}(B, A)$로 가는 사상이고, 이것이 (i)이다. (ii): $g \in \mathscr{A}(B', B'')$이면 $H_A(f) \circ H_A(g)$의 셋째 성분은 $q \in \mathscr{A}(B'', A)$를 $(q \circ g) \circ f$로 보내고, (C3)에 의해 이것은 $q \circ (g \circ f)$, 곧 $H_A(g \circ f)$의 셋째 성분의 값이다. (iii): $q \circ 1_B = q$이다.

$\mathscr{A}(-, -)$: [[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)과 (4)에 의해 $(\mathscr{A}^{\mathrm{op}} \times \mathscr{A})((A, B), (A', B')) = \mathscr{A}(A', A) \times \mathscr{A}(B, B')$이다. $f \in \mathscr{A}(A', A)$, $g \in \mathscr{A}(B, B')$, $p \in \mathscr{A}(A, B)$이면 (C2)에 의해 $g \circ p \circ f \in \mathscr{A}(A', B')$이고(괄호는 (C3)에 의해 상관없다), 따라서 사상의 값은 $\mathscr{A}(A, B)$에서 $\mathscr{A}(A', B')$로 가는 $\mathbf{Set}_{\mathfrak{U}}$의 사상이며 (F1)이 성립한다. (F2): $\mathscr{A}^{\mathrm{op}} \times \mathscr{A}$에서 $(f', g') \circ (f, g) = (f' \circ^{\mathrm{op}} f, g' \circ g) = (f \circ f', g' \circ g)$이다. 여기서 $f' \in \mathscr{A}(A'', A')$, $g' \in \mathscr{A}(B', B'')$이다. $p$에서 두 쪽의 값은
$$
\begin{aligned}
&(g' \circ g) \circ p \circ (f \circ f') \\
&\quad = g' \circ (g \circ p \circ f) \circ f'
\end{aligned}
$$
로 (C3)에 의해 같다. (F3): $(A, B)$의 항등사상 $(1_A, 1_B)$에서의 값은 (C4)에 의해 $p$를 $1_B \circ p \circ 1_A = p$로 보낸다.

(2) [[functors-on-a-product-category|곱 범주 위의 함자]]의 정의와 (5)에 의해 $\mathscr{A}(A, -)$는 대상 $B$를 $\mathscr{A}(A, B) = H^A(B)$로, $g \in \mathscr{A}(B, B')$을 $\mathscr{A}(-, -)(1_A, g)$로 보낸다. 그 셋째 성분은 $p$를 $g \circ p \circ 1_A = g \circ p$로 보내므로 $\mathscr{A}(-, -)(1_A, g) = H^A(g)$이다. $\mathscr{A}(-, B)$는 대상 $A$를 $\mathscr{A}(A, B) = H_B(A)$로, $\mathscr{A}^{\mathrm{op}}(A, A') = \mathscr{A}(A', A)$의 원소 $f$를 $\mathscr{A}(-, -)(f, 1_B) = (\mathscr{A}(A, B), \mathscr{A}(A', B), 1_B \circ - \circ f)$로 보낸다. $1_B \circ p \circ f = p \circ f$이므로 이것은 $H_B(f)$이다. 대상과 사상에서 값이 모두 같으므로 두 순서쌍은 같다.

(3) [[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)에 의해 $\mathscr{A}^{\mathrm{op}}(A, B) = \mathscr{A}(B, A)$이므로 대상에서의 값이 같다. $f \in \mathscr{A}^{\mathrm{op}}(B, B') = \mathscr{A}(B', B)$이면 $\mathscr{A}^{\mathrm{op}}$에서 만든 $H^A(f)$는 $(\mathscr{A}(B, A), \mathscr{A}(B', A), f \circ^{\mathrm{op}} -)$이고, $f \circ^{\mathrm{op}} p = p \circ f$이므로 이것은 $\mathscr{A}$에서 만든 $H_A(f)$이다. 둘째 주장은 첫째 주장을 $\mathscr{A}^{\mathrm{op}}$에 쓰고 같은 항목의 (2)의 $(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}} = \mathscr{A}$를 쓴다. $f \in \mathscr{A}(A, A')$이면 $\mathscr{A}^{\mathrm{op}}$에서 만든 $H_f$의 $B$에서의 값은 $(\mathscr{A}^{\mathrm{op}}(B, A'), \mathscr{A}^{\mathrm{op}}(B, A), f \circ^{\mathrm{op}} -)$이고, $\mathscr{A}^{\mathrm{op}}(B, A') = \mathscr{A}(A', B)$, $\mathscr{A}^{\mathrm{op}}(B, A) = \mathscr{A}(A, B)$, $f \circ^{\mathrm{op}} p = p \circ f$이므로 이것은 $\mathscr{A}$에서 만든 $H^f$의 $B$에서의 값 $(\mathscr{A}(A', B), \mathscr{A}(A, B), - \circ f)$이다. 마지막 주장은 이것을 $\mathscr{A}^{\mathrm{op}}$에 쓰고 $(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}} = \mathscr{A}$를 쓴다.
:::

:::remark[(4)와 (5)의 증명]
(4) (i) (N1): $(H_f)_B$는 $\mathscr{A}(B, A) = H_A(B)$에서 $\mathscr{A}(B, A') = H_{A'}(B)$로 가는 $\mathbf{Set}_{\mathfrak{U}}$의 사상이다($f \circ q \in \mathscr{A}(B, A')$은 (C2)). (N2): $\mathscr{A}^{\mathrm{op}}$의 사상 $h \in \mathscr{A}^{\mathrm{op}}(B, B') = \mathscr{A}(B', B)$에서 $H_{A'}(h) \circ (H_f)_B = (H_f)_{B'} \circ H_A(h)$를 보이면 된다. 두 쪽은 $\mathscr{A}(B, A)$에서 $\mathscr{A}(B', A')$으로 가는 사상이고, $q \in \mathscr{A}(B, A)$에서 셋째 성분의 값은 각각 $(f \circ q) \circ h$와 $f \circ (q \circ h)$로 (C3)에 의해 같다. $H^f$도 같다. $(H^f)_B$는 $\mathscr{A}(A', B)$에서 $\mathscr{A}(A, B)$로 가고, $h \in \mathscr{A}(B, B')$에서 $H^A(h) \circ (H^f)_B$와 $(H^f)_{B'} \circ H^{A'}(h)$는 $p \in \mathscr{A}(A', B)$를 각각 $h \circ (p \circ f)$와 $(h \circ p) \circ f$로 보낸다.

(ii) 성분마다 비교한다. $(H_g \circ H_f)_B = (H_g)_B \circ (H_f)_B$는 $q$를 $g \circ (f \circ q) = (g \circ f) \circ q$로 보내므로 $(H_{g \circ f})_B$이다. $(H^f \circ H^g)_B$는 $p \in \mathscr{A}(A'', B)$를 $(p \circ g) \circ f = p \circ (g \circ f)$로 보내므로 $(H^{g \circ f})_B$이다. 두 쪽의 첫째·둘째 성분도 같다. (C4)에 의해 $1_A \circ q = q$, $p \circ 1_A = p$이므로 $(H_{1_A})_B = 1_{H_A(B)}$, $(H^{1_A})_B = 1_{H^A(B)}$이다.

(iii) (ii)에서 $H_{f^{-1}} \circ H_f = H_{f^{-1} \circ f} = H_{1_A} = 1_{H_A}$이고 $H_f \circ H_{f^{-1}} = 1_{H_{A'}}$이다. 성분마다 보면 $(H_f)_B$는 역사상 $(H_{f^{-1}})_B$를 갖는 동형사상이므로, [[natural-isomorphism|자연 동형]]의 (1)에 의해 $H_f$는 자연 동형이고 $(H_f)^{-1} = H_{f^{-1}}$이다. $H^f$도 같다. $f^{-1} \in \mathscr{A}(A', A)$이므로 (ii)에 의해 $H^f \circ H^{f^{-1}} = H^{f^{-1} \circ f} = H^{1_A} = 1_{H^A}$이고 $H^{f^{-1}} \circ H^f = H^{f \circ f^{-1}} = H^{1_{A'}} = 1_{H^{A'}}$이므로, 같은 논법으로 $H^f$는 자연 동형이고 $(H^f)^{-1} = H^{f^{-1}}$이다.

(5) (i) [[subcategory|부분범주]]의 (6)의 마지막 문장이다. $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$이면 (1)에 의해 $H^A$와 $H_A$는 $\mathbf{Set}_{\mathfrak{U}}$로 가는 함자이므로 이것을 쓴다.

(ii) 함수 $\alpha : \operatorname{Ob}\mathscr{C} \to \operatorname{Mor}\mathbf{Set}_{\mathfrak{U}'}$에 대하여 (N1)은 두 경우에 같은 조건이다. 충만 부분범주이므로 $\mathbf{Set}_{\mathfrak{U}}(X(C), Y(C)) = \mathbf{Set}_{\mathfrak{U}'}(X(C), Y(C))$이기 때문이다. (N2)의 두 쪽은 $\mathbf{Set}_{\mathfrak{U}}$의 사상의 합성이고, 부분범주의 정의에 의해 두 범주에서 합성이 같다. 따라서 두 집합은 같다. 자연 동형인지는 [[natural-isomorphism|자연 동형]]의 (1)에 의해 성분이 모두 동형사상인지로 정해지고, [[subcategory|부분범주]]의 (5)에 의해 충만 부분범주의 사상이 동형사상인 것은 정확히 큰 범주에서 동형사상일 때이다.
:::

## 예시와 반례

:::example[{0, 1} 위의 ≤ 가 정하는 범주의 사상 집합 함자]
정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서 $\preceq$가 정하는 범주 $\mathscr{C}_{\preceq}$([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]])를 봅시다. 사상은 $(0, 0)$, $(0, 1)$, $(1, 1)$ 셋이고, 같은 항목의 (1)에 의해 사상 집합은
$$
\begin{gathered}
\mathscr{C}_{\preceq}(0, 0) = \{(0, 0)\}, \\
\mathscr{C}_{\preceq}(0, 1) = \{(0, 1)\}, \\
\mathscr{C}_{\preceq}(1, 0) = \emptyset, \\
\mathscr{C}_{\preceq}(1, 1) = \{(1, 1)\}
\end{gathered}
$$
입니다. 그래서 $H^0$은 $0$을 $\{(0, 0)\}$으로, $1$을 $\{(0, 1)\}$로 보내고, 사상 $(0, 1)$을 $(0, 0)$에서 값이 $(0, 1) \circ (0, 0) = (0, 1)$인 함수로 보냅니다. $H^1$은 $0$을 $\emptyset$으로, $1$을 $\{(1, 1)\}$로 보내고 사상 $(0, 1)$을 공집합인 함수 $\emptyset \to \{(1, 1)\}$로 보냅니다. $H^0$의 값은 모두 원소가 하나이고, $H^1$의 값은 "$1 \preceq y$인가"에 따라 원소가 하나이거나 없습니다.
:::

:::counterexample[동형사상이 아닌 사상 (0, 1) 이 정하는 H_(0,1) 은 자연 동형이 아니다]
위의 범주에서 $f = (0, 1) \in \mathscr{C}_{\preceq}(0, 1)$이 정하는 자연 변환 $H_f : H_0 \to H_1$을 봅시다. 대상 $1$에서의 성분은
$$
\begin{aligned}
(H_f)_1 &= \bigl(\mathscr{C}_{\preceq}(1, 0), \mathscr{C}_{\preceq}(1, 1), \\
&\qquad f \circ -\bigr) \\
&= (\emptyset, \{(1, 1)\}, \emptyset)
\end{aligned}
$$
이고, 공집합인 함수 $\emptyset \to \{(1, 1)\}$은 전단사가 아니므로 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 $(H_f)_1$은 동형사상이 아닙니다. 따라서 $H_f$는 자연 동형이 아닙니다. (4)의 (iii)의 가정 "$f$가 동형사상"이 빠지면 결론이 성립하지 않을 수 있습니다. 실제로 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (2)에 의해 $1 \preceq 0$이 아니므로 $f$는 동형사상이 아닙니다.
:::

:::counterexample[𝔘 = {0} 이면 Set_𝔘 의 사상 집합은 𝔘 의 부분집합이 아니다]
(1)의 가정 $\operatorname{Mor}\mathscr{A} \subseteq \mathfrak{U}$는 공역을 정하는 데 쓰입니다. $\mathfrak{U} = \{0\}$이고 $\mathscr{A} = \mathbf{Set}_{\mathfrak{U}}$라 합시다. 대상은 $\emptyset$과 $\{0\}$이고, $\mathscr{A}(\{0\}, \{0\}) = \{(\{0\}, \{0\}, \{(0, 0)\})\}$입니다. 이 집합의 원소는 세쌍이고 $0$이 아니므로 이 집합은 $\mathfrak{U} = \{0\}$의 부분집합이 아니고, 따라서 $\mathbf{Set}_{\mathfrak{U}}$의 대상이 아닙니다. 그래서 $H^{\{0\}}$은 $\mathbf{Set}_{\mathfrak{U}}$로 가는 함자가 아니고, (1)에 따라 공역을 $\mathbf{Set}_{\operatorname{Mor}\mathscr{A}}$로 둡니다.
:::

## 확인 질문

:::check[H^A(A) 가 공집합일 수 있는가?]
없습니다. (C1)에 의해 $1_A \in \mathscr{A}(A, A) = H^A(A)$입니다. 같은 까닭으로 $H_A(A)$도 공집합이 아닙니다. 다른 대상 $B$에서는 $H^A(B)$가 공집합일 수 있습니다(예시의 $H^1(0) = \emptyset$).
:::

:::check[빈 범주가 아닌 범주 𝒜 에 대하여 Mor 𝒜 ⊆ 𝔘 인 𝔘 가 공집합일 수 있는가?]
없습니다. 대상 $A$가 하나라도 있으면 $1_A \in \operatorname{Mor}\mathscr{A}$이므로 $\mathfrak{U}$는 원소를 하나 이상 갖습니다. 빈 범주이면 $\operatorname{Mor}\mathscr{A} = \emptyset$이어서 $\mathfrak{U} = \emptyset$이어도 되지만, 이때는 대상이 없으므로 $H^A$를 만들 $A$가 없습니다.
:::

:::check[f ∈ 𝒜(A, A′) 일 때 H^f 는 어느 함자에서 어느 함자로 가는가?]
$H^{A'}$에서 $H^A$로 갑니다. $B$에서의 성분은 $A'$에서 나가는 사상 $p$를 $p \circ f$로 보내는데, $p \circ f$는 $A$에서 나가는 사상이기 때문입니다. $f$와 방향이 거꾸로이고, (4)의 (ii)에서 합성의 순서가 $H^{g \circ f} = H^f \circ H^g$로 뒤집히는 것도 같은 까닭입니다.
:::
