---
title: 함자 범주
title_en: Functor Category
aliases: [함자들의 범주, 자연 변환의 범주, functor category, category of functors]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 두 범주 𝒜, ℬ 에 대하여 𝒜 에서 ℬ 로의 함자들을 대상으로, 그 사이의 자연 변환을 사상으로, 성분마다의 합성을 합성으로 하는 범주를 함자 범주 [𝒜, ℬ] 라 한다. 대상이 둘인 이산 범주에서 나가는 함자 범주는 ℬ × ℬ 와 동형이고, 군 G 에서 집합의 범주로 가는 함자 범주는 G-집합과 작용과 어울리는 함수의 범주이며, 준순서 사이의 함자 범주는 점별 순서이다. [𝒜^op, ℬ^op] 는 [𝒜, ℬ]^op 와 동형이다.
requires: [function, cartesian-product, power-set, injective-surjective-bijective, category, opposite-and-product-category, functor, natural-transformation, examples-of-natural-transformations, isomorphism-of-categories, small-categories-as-structures, examples-of-functors, preorder, group-action, categories-of-structures, function-composition]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.3절 Natural transformations, Construction 1.3.6, p.30, Example 1.3.7, p.31, Example 1.3.8, p.31, Example 1.3.9, p.31, 연습문제 1.3.27, p.39
    checked: original
    note: "출처 Construction 1.3.6(p.30)은 자연 변환 α : F → G, β : G → H 의 합성을 (β∘α)_A = β_A∘α_A 로, 항등 1_F 를 (1_F)_A = 1_{F(A)} 로 정하고, 함자 𝒜 → ℬ 를 대상으로, 자연 변환을 사상으로 하는 범주를 [𝒜, ℬ] 또는 ℬ^𝒜 로 쓴다. 이 사이트는 ℬ^𝒜 꼴을 쓰지 않는다(함수의 개수 항목의 함수 집합 B^A 와 겹치기 때문이다). 출처는 사상을 자연 변환 α 로 두고, 이 항목은 사상을 세쌍 (F, G, α) 로 둔다. (3)은 출처 Example 1.3.7(p.31)의 '[2, B] is isomorphic to B × B' 이다(출처의 2 는 대상이 둘인 이산 범주이다). (4)는 출처 Example 1.3.8(p.31)의 '[G, Set] is the category of left G-sets' 를 따랐다. 출처의 G 는 모노이드이고, 이 항목은 군에서만 적는다. 출처는 같은 곳에서 [G^op, Set] 이 오른쪽 G-집합의 범주라고도 적는데, 이 항목은 오른쪽 작용을 다루지 않는다. (5)는 출처 Example 1.3.9(p.31)의 진술이고, 출처는 순서집합(ordered sets) 사이에서 말한다. 예시 '두 원소 집합 위의 함수들의 점별 순서'는 Example 1.3.9 의 점별 순서 f ≤ g 를 원소가 둘인 두 순서집합에서 적은 것이다. (6)은 출처 연습문제 1.3.27(p.39, 'Prove that [A^op, B^op] ≅ [A, B]^op')의 진술이고, 증명은 출처에 없다(연습문제이다)."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상, 빈 범주는 [[category|범주]]의 것이고, 함자와 $F^{\mathrm{op}}$는 [[functor|함자]]의 것이며, 반대 범주와 곱 범주는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 자연 변환, $\operatorname{Nat}(F, G)$, 성분마다의 합성 $\beta \circ \alpha$와 $1_F$는 [[natural-transformation|자연 변환]]의 것이고, 범주의 동형과 "동형인 범주"는 [[isomorphism-of-categories|범주의 동형]]의 것이다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$는 범주이다.

**함자 범주.** 다음 여섯 가지를 $\mathscr{A}$에서 $\mathscr{B}$로의 **함자 범주**(functor category)라 하고 $[\mathscr{A}, \mathscr{B}]$로 쓴다.

- $\operatorname{Ob}[\mathscr{A}, \mathscr{B}]$는 $\mathscr{A}$에서 $\mathscr{B}$로의 함자 전체의 집합이다.
- $\operatorname{Mor}[\mathscr{A}, \mathscr{B}]$는 $F, G \in \operatorname{Ob}[\mathscr{A}, \mathscr{B}]$이고 $\alpha \in \operatorname{Nat}(F, G)$인 세쌍 $(F, G, \alpha)$ 전체의 집합이다.
- $\operatorname{dom}(F, G, \alpha) = F$이고 $\operatorname{cod}(F, G, \alpha) = G$이다.
- $1_F = (F, F, 1_F)$이다.
- 합성은 $(G, H, \beta) \circ (F, G, \alpha) = (F, H, \beta \circ \alpha)$이다.

사상 $(F, G, \alpha)$를 $F$와 $G$가 문맥에서 분명하면 $\alpha$로 쓴다.

다음이 성립한다.

1. (범주) $[\mathscr{A}, \mathscr{B}]$는 범주이다. $F$, $G$가 함자이면 사상 집합 $[\mathscr{A}, \mathscr{B}](F, G)$는 $\{(F, G, \alpha) : \alpha \in \operatorname{Nat}(F, G)\}$이고, $\alpha$를 $(F, G, \alpha)$로 보내는 함수는 $\operatorname{Nat}(F, G)$에서 $[\mathscr{A}, \mathscr{B}](F, G)$로의 전단사이다.
2. (빈 범주) $\mathscr{A}$가 빈 범주이면 $[\mathscr{A}, \mathscr{B}]$의 대상은 $(\emptyset, \emptyset)$ 하나이고 사상은 그 항등사상 $((\emptyset, \emptyset), (\emptyset, \emptyset), \emptyset)$ 하나이다. $\mathscr{B}$가 빈 범주이고 $\mathscr{A}$가 빈 범주가 아니면 $[\mathscr{A}, \mathscr{B}]$는 빈 범주이다.
3. (대상이 둘인 이산 범주) $\mathscr{D}$를 $\{0, 1\}$ 위의 [[small-categories-as-structures|이산 범주]]라 하자. 대상 $F$를 $(F(0), F(1))$로, 사상 $(F, G, \alpha)$를 $(\alpha_0, \alpha_1)$로 보내는 두 함수의 순서쌍은 $[\mathscr{D}, \mathscr{B}]$에서 $\mathscr{B} \times \mathscr{B}$로의 범주의 동형이다. 따라서 $[\mathscr{D}, \mathscr{B}]$와 $\mathscr{B} \times \mathscr{B}$는 동형인 범주이다.
4. (군의 작용의 범주) $\mathfrak{U}$가 집합이고 $G$가 군이며 $e$가 그 항등원이라 하자. [[examples-of-functors|함자의 예]]의 (7)에 의해 $[\mathscr{C}_G, \mathbf{Set}_{\mathfrak{U}}]$의 대상은 $\mathfrak{U}$의 부분집합 $X$와 $G$의 $X$ 위의 작용의 쌍과 하나씩 짝지어진다. 그 짝으로 대상을 $F_X$, $F_Y$라 쓰면, [[examples-of-natural-transformations|자연 변환의 예]]의 (1)에 의해 사상 $(F_X, F_Y, \alpha)$는 $\alpha_e = (X, Y, f)$인 작용과 어울리는 함수 $f : X \to Y$와 하나씩 짝지어진다. 이 짝에서 합성은 함수의 합성에, 항등사상은 항등함수에 대응한다. 곧 $\alpha_e = (X, Y, f)$이고 $\beta_e = (Y, Z, f')$이면 $(\beta \circ \alpha)_e = (X, Z, f' \circ f)$이고, $(1_{F_X})_e = (X, X, i_X)$이다.
5. (준순서) $(S, \preceq_1)$, $(T, \preceq_2)$가 [[preorder|준순서집합]]이고 $f, g : S \to T$가 순서를 지키는 함수이며 $F_f$, $F_g$는 [[examples-of-functors|함자의 예]]의 (6)의 함자라 하자. $\operatorname{Nat}(F_f, F_g)$는 원소가 많아야 하나이고, 원소가 있는 것은 정확히 모든 $x \in S$에서 $f(x) \preceq_2 g(x)$일 때이다. 그때 그 원소는 $x$에서의 값이 $(f(x), g(x))$인 함수이다. 따라서 $[\mathscr{C}_{\preceq_1}, \mathscr{C}_{\preceq_2}]$의 사상 집합은 모두 원소가 많아야 하나이다.
6. (반대 범주) [[functor|함자]]의 (5)에 의해 $\operatorname{Ob}[\mathscr{A}^{\mathrm{op}}, \mathscr{B}^{\mathrm{op}}] = \operatorname{Ob}[\mathscr{A}, \mathscr{B}]$이다. 대상 $F$를 $F$로, 사상 $(F, G, \alpha)$를 $(G, F, \alpha)$로 보내는 두 함수의 순서쌍은 $[\mathscr{A}^{\mathrm{op}}, \mathscr{B}^{\mathrm{op}}]$에서 $[\mathscr{A}, \mathscr{B}]^{\mathrm{op}}$로의 범주의 동형이다. 따라서 두 범주는 동형인 범주이다.
:::

:::english
Categories, functors, $F^{\mathrm{op}}$, opposite and product categories, natural transformations, $\operatorname{Nat}(F, G)$, the componentwise composite and $1_F$, and isomorphisms of categories are those of the corresponding entries. Throughout, $\mathscr{A}$, $\mathscr{B}$ are categories.

**Functor category.** The **functor category** $[\mathscr{A}, \mathscr{B}]$ has the functors $\mathscr{A} \to \mathscr{B}$ as objects, the triples $(F, G, \alpha)$ with $\alpha \in \operatorname{Nat}(F, G)$ as morphisms, $\operatorname{dom}(F, G, \alpha) = F$, $\operatorname{cod}(F, G, \alpha) = G$, $1_F = (F, F, 1_F)$ and $(G, H, \beta) \circ (F, G, \alpha) = (F, H, \beta \circ \alpha)$. The morphism $(F, G, \alpha)$ is written $\alpha$ when $F$ and $G$ are clear.

1. $[\mathscr{A}, \mathscr{B}]$ is a category, $[\mathscr{A}, \mathscr{B}](F, G) = \{(F, G, \alpha) : \alpha \in \operatorname{Nat}(F, G)\}$, and sending $\alpha$ to $(F, G, \alpha)$ is a bijection from $\operatorname{Nat}(F, G)$.
2. If $\mathscr{A}$ is empty, $[\mathscr{A}, \mathscr{B}]$ has the single object $(\emptyset, \emptyset)$ and the single morphism $((\emptyset, \emptyset), (\emptyset, \emptyset), \emptyset)$. If $\mathscr{B}$ is empty and $\mathscr{A}$ is not, $[\mathscr{A}, \mathscr{B}]$ is empty.
3. For the discrete category $\mathscr{D}$ on $\{0, 1\}$, sending $F$ to $(F(0), F(1))$ and $(F, G, \alpha)$ to $(\alpha_0, \alpha_1)$ is an isomorphism of categories $[\mathscr{D}, \mathscr{B}] \to \mathscr{B} \times \mathscr{B}$.
4. For a group $G$, the objects of $[\mathscr{C}_G, \mathbf{Set}_{\mathfrak{U}}]$ correspond to subsets $X$ of $\mathfrak{U}$ with an action of $G$, the morphisms $(F_X, F_Y, \alpha)$ correspond to the equivariant functions $f : X \to Y$ with $\alpha_e = (X, Y, f)$, and under this correspondence composition is composition of functions and identities are identity functions.
5. For order-preserving maps $f, g : S \to T$ of preordered sets, $\operatorname{Nat}(F_f, F_g)$ has at most one element, and it has one exactly when $f(x) \preceq_2 g(x)$ for all $x \in S$; it is then the function with value $(f(x), g(x))$ at $x$. Hence every hom-set of $[\mathscr{C}_{\preceq_1}, \mathscr{C}_{\preceq_2}]$ has at most one element.
6. $\operatorname{Ob}[\mathscr{A}^{\mathrm{op}}, \mathscr{B}^{\mathrm{op}}] = \operatorname{Ob}[\mathscr{A}, \mathscr{B}]$, and sending $F$ to $F$ and $(F, G, \alpha)$ to $(G, F, \alpha)$ is an isomorphism of categories $[\mathscr{A}^{\mathrm{op}}, \mathscr{B}^{\mathrm{op}}] \to [\mathscr{A}, \mathscr{B}]^{\mathrm{op}}$.
:::

## 직관

함자 사이에 자연 변환이라는 "사상"이 있고 그것을 합성할 수 있으니, 함자들이 다시 범주를 이룹니다. 함자 범주는 범주론이 자기 자신에게 돌아오는 첫 자리입니다. 대상이 함자이고 사상이 자연 변환이므로, 앞에서 범주에 대해 정의한 말(동형사상, 동형인 대상)을 함자에 그대로 쓸 수 있습니다. 다음 항목의 자연 동형이 그렇게 얻는 개념입니다.

사상을 자연 변환 $\alpha$ 자체가 아니라 세쌍 $(F, G, \alpha)$로 두는 까닭은 [[natural-transformation|자연 변환]]의 예시에 있습니다. 함수 $\alpha$만으로는 출발 함자와 도착 함자의 사상 부분이 정해지지 않을 수 있는데, 범주에서는 사상마다 정의역과 공역이 하나씩 정해져 있어야 합니다.

(3)–(5)는 정의역 범주가 단순하면 함자 범주가 익숙한 것이 된다는 예입니다. 대상이 둘이고 사상이 항등사상뿐인 범주에서 나가는 함자는 대상 두 개를 고르는 것과 같고, 자연 변환은 사상 두 개를 고르는 것과 같습니다. 그래서 그 함자 범주는 곱 범주입니다. 군 하나가 정하는 범주에서 나가는 함자는 작용이고, 함자 범주는 $G$-집합의 범주입니다. 준순서에서 준순서로 가는 함자 사이에는 자연 변환이 많아야 하나이고, 있는 것은 점마다 $f(x) \preceq_2 g(x)$일 때입니다. 함수의 점별 비교가 곧 자연 변환입니다.

:::remark[(1)–(6)의 증명]
(1) [[functor|함자]]의 (4)에 의해 함자 전체는 집합이고, [[natural-transformation|자연 변환]]의 (1)에 의해 세쌍 전체도 $\operatorname{Ob}[\mathscr{A}, \mathscr{B}] \times \operatorname{Ob}[\mathscr{A}, \mathscr{B}] \times \mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{B})$의 부분집합으로 집합이다. 정의역과 공역은 세쌍의 첫째와 둘째 자리이므로 함수이고, $1_F$와 합성의 값은 [[natural-transformation|자연 변환]]의 (2), (3)에 의해 사상이다. (C1)–(C4)는 세쌍의 첫째와 둘째 자리를 따라가면 정의역과 공역의 조건이 되고, 셋째 자리에서는 [[natural-transformation|자연 변환]]의 (4)의 결합법칙과 항등법칙이다. 사상 집합의 꼴은 정의에서 바로 나오고, 세쌍이 같은 것은 세 자리가 모두 같을 때이므로 $\alpha$를 $(F, G, \alpha)$로 보내는 함수는 전단사이다.

(2) $\mathscr{A}$가 빈 범주이면 [[functor|함자]]의 (7)에 의해 함자는 $(\emptyset, \emptyset)$ 하나이고, [[natural-transformation|자연 변환]]의 (8)에 의해 그 자신으로의 자연 변환은 $\emptyset$ 하나이다. $\mathscr{B}$가 빈 범주이고 $\mathscr{A}$가 빈 범주가 아니면, [[functor|함자]]의 (7)에 의해 $\mathscr{A}$에서 $\mathscr{B}$로의 함자가 없으므로 대상이 없고, 따라서 사상도 없다.

(3) $\mathscr{D}$의 사상은 $1_0$, $1_1$뿐이다([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii)). 함자 $F : \mathscr{D} \to \mathscr{B}$는 (F3)에 의해 $F(1_0) = 1_{F(0)}$, $F(1_1) = 1_{F(1)}$이므로 $(F(0), F(1))$로 정해진다. 거꾸로 $(B_0, B_1) \in \operatorname{Ob}\mathscr{B} \times \operatorname{Ob}\mathscr{B}$이면 $i$를 $B_i$로, $1_i$를 $1_{B_i}$로 보내는 대응은 함자이다(합성할 수 있는 쌍은 $(1_i, 1_i)$뿐이다). 따라서 대상에서의 함수는 전단사이다. 사상에서, [[natural-transformation|자연 변환]]의 (5)에 의해 $\operatorname{Nat}(F, G)$는 $\alpha_0 \in \mathscr{B}(F(0), G(0))$, $\alpha_1 \in \mathscr{B}(F(1), G(1))$인 함수 $\{0, 1\} \to \operatorname{Mor}\mathscr{B}$ 전체이다. [[opposite-and-product-category|반대 범주와 곱 범주]]의 (4)에 의해 $(\mathscr{B} \times \mathscr{B})((F(0), F(1)), (G(0), G(1))) = \mathscr{B}(F(0), G(0)) \times \mathscr{B}(F(1), G(1))$이므로, $(F, G, \alpha)$를 $(\alpha_0, \alpha_1)$로 보내는 함수는 $[\mathscr{D}, \mathscr{B}](F, G)$에서 이 사상 집합으로의 전단사이다. 사상 집합들은 서로소이고([[category|범주]]의 (1)) 대상에서의 함수가 전단사이므로, 사상 전체에서의 함수도 전단사이다. 이 순서쌍은 정의역과 공역을 지키고, $(\beta \circ \alpha)_i = \beta_i \circ \alpha_i$와 $(1_F)_i = 1_{F(i)}$이므로 곱 범주의 자리마다의 합성과 항등사상을 지킨다. 따라서 함자이고, [[isomorphism-of-categories|범주의 동형]]의 (2)에 의해 범주의 동형이다.

(4) 대상의 짝은 [[examples-of-functors|함자의 예]]의 (7)이고, 사상의 짝은 [[examples-of-natural-transformations|자연 변환의 예]]의 (1)의 (ii)이다. 합성은 $(\beta \circ \alpha)_e = \beta_e \circ \alpha_e = (Y, Z, f') \circ (X, Y, f) = (X, Z, f' \circ f)$이고 항등은 $(1_{F_X})_e = 1_{F_X(e)} = 1_X = (X, X, i_X)$이다([[categories-of-structures|집합·군·위상공간의 범주]]의 합성과 항등사상).

(5) [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $\mathscr{C}_{\preceq_2}(y, y')$는 $y \preceq_2 y'$일 때 $\{(y, y')\}$이고 아닐 때 $\emptyset$이다. (N1)은 모든 $x$에서 $\alpha_x \in \mathscr{C}_{\preceq_2}(f(x), g(x))$라는 것이므로, 이런 함수가 있는 것은 정확히 모든 $x$에서 $f(x) \preceq_2 g(x)$일 때이고, 그때 $\alpha_x = (f(x), g(x))$로 하나뿐이다. (N2)는 $(x, x') \in \mathscr{C}_{\preceq_1}(x, x')$에서 $F_g(x, x') \circ \alpha_x = \alpha_{x'} \circ F_f(x, x')$라는 것인데, 두 쪽은 모두 $\mathscr{C}_{\preceq_2}(f(x), g(x'))$의 원소이고 이 집합은 원소가 많아야 하나이므로 저절로 같다. 마지막 문장은 [[examples-of-functors|함자의 예]]의 (6)에 의해 함자 $\mathscr{C}_{\preceq_1} \to \mathscr{C}_{\preceq_2}$가 모두 어떤 $F_f$이므로 앞의 것과 (1)에서 나온다.

(6) [[functor|함자]]의 (5)에 의해 두 함수의 순서쌍이 $\mathscr{A}^{\mathrm{op}}$에서 $\mathscr{B}^{\mathrm{op}}$로의 함자인 것은 정확히 $\mathscr{A}$에서 $\mathscr{B}$로의 함자일 때이므로 두 대상 집합은 같다. 이 함자를 $\mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$로 볼 때 $F^{\mathrm{op}}$로 쓰자. [[natural-transformation|자연 변환]]의 (6)에 의해 $\alpha$가 $F^{\mathrm{op}}$에서 $G^{\mathrm{op}}$로의 자연 변환인 것은 정확히 $G$에서 $F$로의 자연 변환일 때이다. 따라서 $(F, G, \alpha) \in \operatorname{Mor}[\mathscr{A}^{\mathrm{op}}, \mathscr{B}^{\mathrm{op}}]$인 것은 정확히 $(G, F, \alpha) \in \operatorname{Mor}[\mathscr{A}, \mathscr{B}]$일 때이고, 사상에서의 함수는 $(G, F, \alpha)$를 $(F, G, \alpha)$로 보내는 역함수를 갖는 전단사이다. 반대 범주 $[\mathscr{A}, \mathscr{B}]^{\mathrm{op}}$에서 $(G, F, \alpha)$의 정의역은 $F$, 공역은 $G$이므로 정의역과 공역이 지켜진다. 합성은, $[\mathscr{A}^{\mathrm{op}}, \mathscr{B}^{\mathrm{op}}]$에서 $(G, H, \beta) \circ (F, G, \alpha) = (F, H, \gamma)$이고 $\gamma_A = \beta_A \circ^{\mathrm{op}} \alpha_A = \alpha_A \circ \beta_A$이다. 한편 $[\mathscr{A}, \mathscr{B}]^{\mathrm{op}}$에서
$$
\begin{aligned}
&(H, G, \beta) \circ^{\mathrm{op}} (G, F, \alpha) \\
&\quad = (G, F, \alpha) \circ (H, G, \beta) \\
&\quad = (H, F, \alpha \circ \beta)
\end{aligned}
$$
이고 $(\alpha \circ \beta)_A = \alpha_A \circ \beta_A = \gamma_A$이다. 항등사상 $(F, F, 1_F)$는 $1_{F(A)}$가 $\mathscr{B}^{\mathrm{op}}$에서도 항등사상이므로 $(F, F, 1_F)$로 간다. 따라서 이 순서쌍은 함자이고, [[isomorphism-of-categories|범주의 동형]]의 (2)에 의해 범주의 동형이다.
:::

## 예시와 반례

:::example[두 원소 집합 위의 함수들의 점별 순서]
$S = \{0, 1\}$에 같음 관계를, $T = \{0, 1\}$에 정수의 $\le$를 준다고 합시다. $S$에서 $T$로의 함수는 모두 순서를 지키고 네 개입니다. 값을 $(f(0), f(1))$로 적으면 $(0, 0)$, $(0, 1)$, $(1, 0)$, $(1, 1)$입니다. (5)에 의해 $[\mathscr{C}_{=}, \mathscr{C}_{\le}]$에서 $F_f$에서 $F_g$로의 사상이 있는 것은 $f(0) \le g(0)$이고 $f(1) \le g(1)$일 때이므로, $(0, 0)$에서는 네 함자 모두로 사상이 있고 $(0, 1)$과 $(1, 0)$ 사이에는 어느 쪽으로도 사상이 없습니다. 함자 범주에는 어느 쪽으로도 사상이 없는 두 대상이 있을 수 있습니다. 이 함자 범주는 (3)에 의해 $\mathscr{C}_{\le} \times \mathscr{C}_{\le}$와도 동형입니다.
:::

:::counterexample[다른 함자 쌍의 세쌍으로 본 같은 성분]
$M = N = (\mathbb{Z}, +)$이고 $\varphi = i_{\mathbb{Z}}$, $\psi(n) = -n$이라 하면 $\varphi$와 $\psi$는 모노이드 준동형이고 $F_\varphi \ne F_\psi$입니다. $N$이 가환이므로 [[natural-transformation|자연 변환]]의 예시 '모노이드의 두 함자 사이의 자연 변환'에 의해, $\alpha_0 = 0$인 함수 $\alpha$는 $F_\varphi$에서 $F_\varphi$로, 또 $F_\psi$에서 $F_\psi$로의 자연 변환입니다. 그러나 $(F_\varphi, F_\varphi, \alpha)$와 $(F_\psi, F_\psi, \alpha)$는 서로 다른 사상이고, 둘은 각각 $1_{F_\varphi}$와 $1_{F_\psi}$입니다. 사상을 $\alpha$로만 두면 이 둘의 정의역이 정해지지 않습니다.
:::

## 확인 질문

:::check[함자 범주의 두 사상 (F, G, α) 와 (F, G, α′) 가 같은 것은 언제인가?]
정확히 $\alpha = \alpha'$일 때, 곧 모든 대상 $A$에서 $\alpha_A = \alpha'_A$일 때입니다. 세쌍은 세 자리가 모두 같을 때 같고, $\alpha$와 $\alpha'$은 $\operatorname{Ob}\mathscr{A}$ 위의 함수이므로 모든 점에서 값이 같을 때 같습니다.
:::

:::check[𝒜 가 빈 범주이면 𝒜 에서 ℬ 로의 함자 범주는 어떤 범주인가?]
대상 하나와 그 항등사상 하나뿐인 범주입니다((2)). 이것은 $\mathscr{B}$가 무엇이든 같습니다. $\mathscr{B}$도 빈 범주여도 그렇습니다.
:::

:::check[(5)에서 f 와 g 가 같은 함수이면 F_f 에서 F_g 로의 사상은 무엇인가?]
$1_{F_f}$ 하나입니다. 준순서는 반사적이므로 모든 $x$에서 $f(x) \preceq_2 f(x)$이고, 그 하나뿐인 자연 변환은 $x$에서의 값이 $(f(x), f(x)) = 1_{f(x)}$인 함수, 곧 $1_{F_f}$입니다.
:::
