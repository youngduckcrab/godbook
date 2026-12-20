---
title: 집합과 가군의 쌍대곱
title_en: Coproducts of Sets, Abelian Groups and Modules
aliases: [꼬리표를 붙인 합집합의 보편 성질, 서로소인 합집합, 집합의 쌍대곱, 가군의 쌍대곱, coproduct of sets, disjoint union, coproduct of modules]
kind: theorem
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 꼬리표를 붙인 합집합 (X × {0}) ∪ (Y × {1}) 과 두 꼬리표 함수는 집합의 범주의 쌍대곱이고, 서로소인 두 집합이면 합집합과 포함 함수도 쌍대곱이다. 아벨군의 직곱과 두 가군의 직합은 두 포함으로 쌍대곱이자 사영으로 곱이다. 군의 범주에서는 ℤ × ℤ 가 ℤ 와 ℤ 의 쌍대곱이 아니고, 𝔘 = {0, 1} 이면 집합 {0, 1} 과 {0, 1} 의 쌍대곱이 없다.
requires: [cartesian-product, finite-set, image-of-finite-set, number-of-functions, set-operations, function, function-composition, inverse-function, injective-surjective-bijective, recursion-theorem, well-ordering-principle, lexicographic-and-ordered-sum, group, group-homomorphism, external-direct-product, symmetric-group, number-groups, module, module-homomorphism, direct-sum-of-modules, category, categories-of-structures, initial-and-terminal-objects, product-in-a-category, products-in-categories-of-structures, coproduct]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: "5.2절 Colimits: definition and examples, 소제목 Sums, Example 5.2.4 와 Example 5.2.5, pp.127–128. 3.1절 Constructions with sets, 소제목 The empty set, p.67, 소제목 Sums, p.68. 5.3절 Interactions between functors and limits 첫 문단, p.136"
    checked: original
    note: "(1)은 출처 Example 5.2.4(Set 에서 두 집합의 합 X₁ + X₂ 와 두 포함이 쌍대곱이고, 두 포함은 상이 X₁ + X₂ 를 나누는 단사이므로 f̄ 를 X₁ 에서 온 원소에서는 f₁, X₂ 에서 온 원소에서는 f₂ 로 정할 수 있으며 'clearly the unique function' 이다)를 𝔘 안의 범주에서 진술한 것이고, (1)의 (i)이 출처의 'p1 and p2 are injections whose images partition X1 + X2' 이다. 출처는 합의 원소가 무엇인지 정하지 않고('It makes no difference what the elements of A + B are called', 3.1절 소제목 Sums, p.68), 이 항목은 합의 대상을 꼬리표를 붙인 합집합 (X × {0}) ∪ (Y × {1}) 으로 정했다. 출처 3.1절은 합을 disjoint union ⨿ 이라고도 부르고 보통의 합집합 ∪ 과 혼동하지 말라고 하며, N 의 부분집합 A = {1, 2, 3}, B = {3, 4} 에서 A ∪ B 는 원소가 넷이고 A + B 는 다섯이라는 예를 든다. 반례 '{0, 1} 과 {1, 2} 의 합집합'이 같은 발상이고, 예시 '원소가 하나인 두 집합의 쌍대곱'은 같은 곳의 'If A and B are finite sets with m and n elements respectively, then A + B always has m + n elements' 의 m = n = 1 인 경우이다. (4)는 출처 Example 5.2.5(벡터공간 X₁, X₂ 의 직합 X₁ ⊕ X₂ 와 i₁(x₁) = (x₁, 0), i₂(x₂) = (0, x₂) 가 쌍대곱이고, 그것이 곱이기도 하다는 것은 'remarkable' 하다)를 가환환 위의 가군으로 진술한 것이다. 출처 Example 5.2.5 는 이어서 집합의 범주에서는 합과 곱이 매우 다르다고 대비하며('Contrast this with the category of sets'), 출처 5.3절 첫 문단(p.136)은 두 벡터공간의 직합의 바탕 집합이 두 바탕 집합의 합이 아니라고 적는다. 확인 질문 '집합의 범주에서 곱집합과 꼬리표를 붙인 합집합은 같은 대상인가?' 가 같은 대비를 다룬다. 확인 질문 '집합의 범주에서 X 와 빈 집합의 쌍대곱은 무엇인가?' 는 출처 3.1절의 소제목 The empty set(p.67)이 서로소인 A1, A2 의 합집합 A 에서 A1 = A, A2 = ∅ 로 두는 논법과 같은 발상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주와 사상 집합은 [[category|범주]]의 것이고, 쌍대곱, 쌍대사영, $[f_1, f_2]$는 [[coproduct|쌍대곱]]의 것이며, $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 군의 직곱 $G \times H$와 포함 $\iota_1(g) = (g, e')$, $\iota_2(h) = (e, h)$는 [[external-direct-product|외부 직곱]]의 것이고, 가군의 직합 $M \oplus M'$과 포함 $\iota_1$, $\iota_2$는 [[direct-sum-of-modules|가군의 직합]]의 것이다. 아래에서 $\mathfrak{U}$는 집합이고, $R$는 단위원을 갖는 가환환이며, $0$과 $1$은 정수이다($0 \ne 1$, [[well-ordering-principle|정렬 원리]]의 (L3)).

1. (꼬리표를 붙인 합집합) $X$와 $Y$가 집합이라 하고
   $$
   U = (X \times \{0\}) \cup (Y \times \{1\})
   $$
   로 둔다. 이것은 [[lexicographic-and-ordered-sum|사전식 순서와 이어 붙인 순서]]의 꼬리표를 붙인 합집합과 같은 꼴의 집합이다. 함수 $u_0 : X \to U$, $u_1 : Y \to U$를 $u_0(x) = (x, 0)$, $u_1(y) = (y, 1)$로 정한다.
   - (i) $(X \times \{0\}) \cap (Y \times \{1\}) = \emptyset$이다. $U$의 원소는 $x \in X$인 $(x, 0)$이거나 $y \in Y$인 $(y, 1)$이고, 둘 가운데 정확히 하나이다. $u_0$과 $u_1$은 단사이다.
   - (ii) $A$가 집합이고 $g_1 : X \to A$, $g_2 : Y \to A$가 함수이면, $k \circ u_0 = g_1$이고 $k \circ u_1 = g_2$인 함수 $k : U \to A$가 정확히 하나 있다. 그것은 모든 $x \in X$에서 $k(x, 0) = g_1(x)$이고 모든 $y \in Y$에서 $k(y, 1) = g_2(y)$인 함수이다.
   - (iii) $X, Y \subseteq \mathfrak{U}$이고 $U \subseteq \mathfrak{U}$이면
     $$
     \begin{gathered}
     \bigl(U,\ (X, U, u_0), \\
     (Y, U, u_1)\bigr)
     \end{gathered}
     $$
     는 $\mathbf{Set}_{\mathfrak{U}}$에서 $X$와 $Y$의 쌍대곱이다. $f_1 = (X, A, g_1)$, $f_2 = (Y, A, g_2)$이면 $[f_1, f_2] = (U, A, k)$이고 $k$는 (ii)의 함수이다.
2. (서로소인 두 집합) $X, Y \subseteq \mathfrak{U}$이고 $X \cap Y = \emptyset$이라 하자. 모든 $x \in X$에서 값이 $x$인 함수 $j_X : X \to X \cup Y$와 모든 $y \in Y$에서 값이 $y$인 함수 $j_Y : Y \to X \cup Y$(포함 함수)에 대하여 $\bigl(X \cup Y, (X, X \cup Y, j_X), (Y, X \cup Y, j_Y)\bigr)$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $X$와 $Y$의 쌍대곱이다. $f_1 = (X, A, g_1)$, $f_2 = (Y, A, g_2)$이면 $[f_1, f_2]$는 $X$의 원소 $w$에서 값이 $g_1(w)$이고 $Y$의 원소 $w$에서 값이 $g_2(w)$인 함수를 주는 사상이다.
3. (아벨군) $(G, \ast)$와 $(H, \ast')$이 $\mathbf{Ab}_{\mathfrak{U}}$의 대상이고 $G \times H \subseteq \mathfrak{U}$라 하자. 직곱 $G \times H$는 $\mathbf{Ab}_{\mathfrak{U}}$의 대상이고, $(G, G \times H, \iota_1)$과 $(H, G \times H, \iota_2)$를 쌍대사영으로 하여 $\mathbf{Ab}_{\mathfrak{U}}$에서 $G$와 $H$의 쌍대곱이다. $f_1 = (G, A, \varphi_1)$, $f_2 = (H, A, \varphi_2)$이면 $[f_1, f_2]$는 각 $(g, h)$에서의 값이 $\varphi_1(g)\varphi_2(h)$($A$에서의 곱)인 함수를 주는 사상이다. 같은 대상 $G \times H$는 [[products-in-categories-of-structures|구조의 범주에서의 곱]]의 (2)에 의해 사영으로 $\mathbf{Ab}_{\mathfrak{U}}$에서 $G$와 $H$의 곱이기도 하다.
4. (가군) $M$과 $M'$이 $\mathbf{Mod}_{R, \mathfrak{U}}$의 대상이고 $M \oplus M' \subseteq \mathfrak{U}$라 하자. $M \oplus M'$은 $\mathbf{Mod}_{R, \mathfrak{U}}$의 대상이고, $\iota_1$, $\iota_2$를 주는 사상을 쌍대사영으로 하여 $\mathbf{Mod}_{R, \mathfrak{U}}$에서 $M$과 $M'$의 쌍대곱이다. $f_1 = (M, N, g_1)$, $f_2 = (M', N, g_2)$이면 $[f_1, f_2]$는 각 $x$에서의 값이 $g_1(x_1) + g_2(x_2)$인 함수를 주는 사상이다. 같은 대상 $M \oplus M'$은 구조의 범주에서의 곱의 (4)에 의해 $\operatorname{pr}_1$, $\operatorname{pr}_2$로 곱이기도 하다.
5. (군의 범주) $\mathbb{Z}$는 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]])이고, $S_3$는 $\{1, 2, 3\}$ 위의 [[symmetric-group|대칭군]]이라 하자. $\mathbb{Z} \subseteq \mathfrak{U}$, $\mathbb{Z} \times \mathbb{Z} \subseteq \mathfrak{U}$, $S_3 \subseteq \mathfrak{U}$이면, $\bigl(\mathbb{Z} \times \mathbb{Z}, (\mathbb{Z}, \mathbb{Z} \times \mathbb{Z}, \iota_1), (\mathbb{Z}, \mathbb{Z} \times \mathbb{Z}, \iota_2)\bigr)$는 $\mathbf{Ab}_{\mathfrak{U}}$에서 $\mathbb{Z}$와 $\mathbb{Z}$의 쌍대곱이지만 $\mathbf{Grp}_{\mathfrak{U}}$에서는 쌍대곱이 아니다.
6. (𝔘 를 넓히기) $\mathfrak{U} \subseteq \mathfrak{U}'$이라 하자. $\mathscr{A}$가 $\mathfrak{U}$에 대한 $\mathbf{Set}$, $\mathbf{Grp}$, $\mathbf{Ab}$, $\mathbf{Mod}_R$ 가운데 하나이고 $\mathscr{A}'$이 $\mathfrak{U}'$에 대한 같은 범주라 하자. $X$, $Y$, $S$가 $\mathscr{A}$의 대상이고 $i_1 \in \mathscr{A}(X, S)$, $i_2 \in \mathscr{A}(Y, S)$이며 $(S, i_1, i_2)$가 $\mathscr{A}'$에서 $X$와 $Y$의 쌍대곱이면, $\mathscr{A}$에서도 $X$와 $Y$의 쌍대곱이다.
7. (𝔘 가 작을 때) $\mathfrak{U} = \{0, 1\}$이면 $\mathbf{Set}_{\mathfrak{U}}$에서 대상 $\{0, 1\}$과 $\{0, 1\}$의 쌍대곱은 없다.
:::

:::english
Categories are those of the item on categories, coproducts and $[f_1, f_2]$ those of the item on coproducts, and $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$ and triples $(S, T, f)$ those of the item on categories of structures. Let $\mathfrak{U}$ be a set and $R$ a commutative ring with identity.

1. (Tagged union) For sets $X$, $Y$ let $U = (X \times \{0\}) \cup (Y \times \{1\})$, $u_0(x) = (x, 0)$, $u_1(y) = (y, 1)$. (i) The two pieces are disjoint, every element of $U$ is of exactly one of the forms $(x, 0)$, $(y, 1)$, and $u_0$, $u_1$ are injective. (ii) For functions $g_1 : X \to A$, $g_2 : Y \to A$ there is exactly one $k : U \to A$ with $k \circ u_0 = g_1$ and $k \circ u_1 = g_2$. (iii) If $X, Y, U \subseteq \mathfrak{U}$, then $(U, (X, U, u_0), (Y, U, u_1))$ is a coproduct of $X$ and $Y$ in $\mathbf{Set}_{\mathfrak{U}}$, with $[f_1, f_2] = (U, A, k)$.
2. (Disjoint sets) If $X, Y \subseteq \mathfrak{U}$ and $X \cap Y = \emptyset$, then $X \cup Y$ with the two inclusion functions is a coproduct of $X$ and $Y$ in $\mathbf{Set}_{\mathfrak{U}}$.
3. (Abelian groups) For objects $G$, $H$ of $\mathbf{Ab}_{\mathfrak{U}}$ with $G \times H \subseteq \mathfrak{U}$, the direct product $G \times H$ with the inclusions $\iota_1$, $\iota_2$ is a coproduct in $\mathbf{Ab}_{\mathfrak{U}}$, and $[f_1, f_2]$ sends $(g, h)$ to $\varphi_1(g)\varphi_2(h)$. It is also a product with the projections.
4. (Modules) For objects $M$, $M'$ of $\mathbf{Mod}_{R, \mathfrak{U}}$ with $M \oplus M' \subseteq \mathfrak{U}$, the direct sum with $\iota_1$, $\iota_2$ is a coproduct, and $[f_1, f_2]$ sends $x$ to $g_1(x_1) + g_2(x_2)$. It is also a product with $\operatorname{pr}_1$, $\operatorname{pr}_2$.
5. (Groups) If $\mathbb{Z}$, $\mathbb{Z} \times \mathbb{Z}$ and the symmetric group $S_3$ are subsets of $\mathfrak{U}$, then $\mathbb{Z} \times \mathbb{Z}$ with $\iota_1$, $\iota_2$ is a coproduct of $\mathbb{Z}$ and $\mathbb{Z}$ in $\mathbf{Ab}_{\mathfrak{U}}$ but not in $\mathbf{Grp}_{\mathfrak{U}}$.
6. (Enlarging $\mathfrak{U}$) If $\mathfrak{U} \subseteq \mathfrak{U}'$ and $(S, i_1, i_2)$, built from objects and morphisms of the category $\mathscr{A}$ for $\mathfrak{U}$, is a coproduct in the same category $\mathscr{A}'$ for $\mathfrak{U}'$, then it is a coproduct in $\mathscr{A}$.
7. (Small $\mathfrak{U}$) If $\mathfrak{U} = \{0, 1\}$, the objects $\{0, 1\}$ and $\{0, 1\}$ of $\mathbf{Set}_{\mathfrak{U}}$ have no coproduct.
:::

## 직관

집합의 범주에서 곱집합 $X \times Y$의 원소가 "$X$의 원소 하나와 $Y$의 원소 하나"라면, 꼬리표를 붙인 합집합의 원소는 "$X$의 원소 하나이거나 $Y$의 원소 하나"입니다. 그래서 거기서 나가는 함수는 $X$에서 온 원소에서의 값과 $Y$에서 온 원소에서의 값을 따로 정하면 정확히 하나로 정해집니다. 다만 $X$와 $Y$가 겹치면 합집합 $X \cup Y$에서는 겹친 원소의 값을 $g_1$로 줄지 $g_2$로 줄지 정할 수 없습니다. 꼬리표 $0$과 $1$을 붙이면 같은 원소라도 $X$에서 온 것 $(x, 0)$과 $Y$에서 온 것 $(x, 1)$이 다른 원소가 되어 이 문제가 없어집니다. 처음부터 서로소이면 꼬리표 없이 합집합으로 충분합니다((2)).

아벨군과 가군에서는 같은 대상이 곱이자 쌍대곱입니다. 직합의 원소 $(x_1, x_2)$는 $\iota_1(x_1) + \iota_2(x_2)$로 쓰이므로, 나가는 준동형은 두 성분에서의 값을 더해 정해집니다. 이 "더하기"가 준동형이 되려면 값을 받는 쪽 $A$에서 두 준동형의 값끼리 곱의 순서를 바꿀 수 있어야 하고(준동형 $k$가 있으면 $\varphi_1(g)\varphi_2(h) = k(g, h) = k\bigl((e, h)(g, e')\bigr) = \varphi_2(h)\varphi_1(g)$입니다), 군의 범주에서 $\mathbb{Z} \times \mathbb{Z}$가 $\mathbb{Z}$와 $\mathbb{Z}$의 쌍대곱이 되지 못하는 까닭이 여기에 있습니다((5)).

## 증명

:::idea
집합에서는 원소마다 "어느 쪽에서 왔는가"가 정확히 하나로 정해지므로 함수를 경우로 나눠 정의하면 된다. 아벨군과 가군에서는 원소가 두 포함의 상의 곱(합)으로 쓰이므로 나가는 준동형이 두 성분의 값으로 정해진다.
:::

:::hint
(7)에서 쌍대곱 $(S, i_1, i_2)$가 있다면, 항등함수의 짝에서 $i_1$의 함수가 단사여서 $S$가 둘째 대상 전체라는 것이 나온다. 그러면 모든 값이 $0$인 함수와 모든 값이 $1$인 함수의 짝을 생각한다.
:::

:::proof
(1) (i) $(x, 0) = (y, 1)$이면 [[cartesian-product|순서쌍과 곱집합]]의 순서쌍의 같음에 의해 $0 = 1$이 되어 어긋나므로 두 집합은 서로소이다. 합집합의 정의에 의해 $U$의 원소는 $X \times \{0\}$이나 $Y \times \{1\}$에 속하므로 앞의 꼴이거나 뒤의 꼴이고, 서로소이므로 둘 다일 수는 없다. $u_0(x) = u_0(x')$이면 $(x, 0) = (x', 0)$이므로 $x = x'$이고, $u_1$도 같다.

(ii) $k$를 $U \times A$의 부분집합으로서 $x \in X$인 $((x, 0), g_1(x))$와 $y \in Y$인 $((y, 1), g_2(y))$ 전체로 둔다. (i)에 의해 $U$의 원소 $w$는 정확히 한 꼴이고, $w = (x, 0)$이면 순서쌍의 같음에 의해 $x$가 하나로 정해지므로 $w$를 첫 성분으로 갖는 $k$의 원소는 $(w, g_1(x))$ 하나이다. $w = (y, 1)$일 때도 같다. 따라서 $k$는 $U$에서 $A$로의 함수이고 $k(x, 0) = g_1(x)$, $k(y, 1) = g_2(y)$이다. 곧 $k \circ u_0 = g_1$, $k \circ u_1 = g_2$이다. $k' : U \to A$도 $k' \circ u_0 = g_1$, $k' \circ u_1 = g_2$를 만족하면, $U$의 원소 $w$는 $u_0(x)$이거나 $u_1(y)$이므로 $k'(w) = g_1(x) = k(w)$이거나 $k'(w) = g_2(y) = k(w)$이다. 따라서 $k' = k$이다.

(iii) [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)에 의해 $\mathbf{Set}_{\mathfrak{U}}(U, A)$의 원소는 함수 $k : U \to A$에 대한 $(U, A, k)$들이고, 합성은 $(U, A, k) \circ (X, U, u_0) = (X, A, k \circ u_0)$이다. 두 세쌍이 같은 것은 성분이 각각 같을 때이므로, $(U, A, k) \circ (X, U, u_0) = (X, A, g_1)$인 것은 정확히 $k \circ u_0 = g_1$일 때이다. $u_1$ 쪽도 같다. 따라서 쌍대곱의 정의의 조건은 (ii)와 같다.

(2) $X \cap Y = \emptyset$이므로 $X \cup Y$의 원소 $w$는 $X$와 $Y$ 가운데 정확히 한쪽에 속한다. (1)의 (ii)와 같은 길로, $w \in X$이면 $g_1(w)$, $w \in Y$이면 $g_2(w)$를 값으로 하는 함수 $k : X \cup Y \to A$가 있고, $k \circ j_X = g_1$, $k \circ j_Y = g_2$이다. $k'$도 이것을 만족하면 $w \in X$에서 $k'(w) = k'(j_X(w)) = g_1(w) = k(w)$이고 $w \in Y$에서도 같으므로 $k' = k$이다. 사상으로 옮기는 것은 (1)의 (iii)과 같다.

(3) [[external-direct-product|외부 직곱]]의 (7)에 의해 $G \times H$는 아벨군이므로 $\mathbf{Ab}_{\mathfrak{U}}$의 대상이고, 같은 항목의 (4)의 (ii)에 의해 $\iota_1$, $\iota_2$는 준동형이므로 $(G, G \times H, \iota_1)$, $(H, G \times H, \iota_2)$는 사상이다. $A$가 $\mathbf{Ab}_{\mathfrak{U}}$의 대상이고 $\varphi_1 : G \to A$, $\varphi_2 : H \to A$가 준동형이라 하자. $A$에 곱 표기를 쓰고 $k(g, h) = \varphi_1(g)\varphi_2(h)$로 정한 함수 $k : G \times H \to A$는 준동형이다. $A$가 아벨군이므로
$$
\begin{aligned}
&k\bigl((g, h)(g', h')\bigr) \\
&\quad = \varphi_1(gg')\varphi_2(hh') \\
&\quad = \varphi_1(g)\varphi_1(g')\varphi_2(h)\varphi_2(h') \\
&\quad = \varphi_1(g)\varphi_2(h)\varphi_1(g')\varphi_2(h')
\end{aligned}
$$
이기 때문이다. [[group-homomorphism|군 준동형]]의 (1)에 의해 $\varphi_2(e')$와 $\varphi_1(e)$는 $A$의 항등원이므로 $k(\iota_1(g)) = \varphi_1(g)$, $k(\iota_2(h)) = \varphi_2(h)$이다. 준동형 $k' : G \times H \to A$도 $k' \circ \iota_1 = \varphi_1$, $k' \circ \iota_2 = \varphi_2$를 만족하면, $(g, h) = (g, e')(e, h) = \iota_1(g)\iota_2(h)$이므로 $k'(g, h) = k'(\iota_1(g))k'(\iota_2(h)) = \varphi_1(g)\varphi_2(h) = k(g, h)$이다. 사상과 합성을 세쌍으로 옮기는 것은 (1)의 (iii)과 같다. 마지막 문장은 [[products-in-categories-of-structures|구조의 범주에서의 곱]]의 (2)이다.

(4) [[direct-sum-of-modules|가군의 직합]]의 (1)에 의해 $M \oplus M'$은 $R$-가군이므로 $\mathbf{Mod}_{R, \mathfrak{U}}$의 대상이고, 같은 항목의 (4)에 의해 $\iota_1$, $\iota_2$는 $R$-준동형이다. $x \in M \oplus M'$이면 덧셈이 성분마다이므로 $\iota_1(x_1) + \iota_2(x_2)$의 첫째 성분은 $x_1 + 0_M = x_1$이고 둘째 성분은 $0_{M'} + x_2 = x_2$이며, 같은 항목의 (1)에 의해 $x = \iota_1(x_1) + \iota_2(x_2)$이다. $N$이 $R$-가군이고 $g_1 : M \to N$, $g_2 : M' \to N$이 $R$-준동형이라 하자. $k(x) = g_1(x_1) + g_2(x_2)$로 정한 함수 $k : M \oplus M' \to N$은, 스칼라배도 성분마다이므로 [[module|가군]]의 정의의 덧셈의 교환·결합법칙과 분배법칙에 의해
$$
\begin{aligned}
&k(rx + y) \\
&\quad = g_1(rx_1 + y_1) + g_2(rx_2 + y_2) \\
&\quad = r\bigl(g_1(x_1) + g_2(x_2)\bigr) \\
&\qquad + \bigl(g_1(y_1) + g_2(y_2)\bigr)
\end{aligned}
$$
를 만족하므로 [[module-homomorphism|가군 준동형]]의 (2)에 의해 $R$-준동형이다. 같은 항목의 (1)에 의해 $g_2(0_{M'}) = 0_N$, $g_1(0_M) = 0_N$이므로 $k(\iota_1(y)) = g_1(y)$, $k(\iota_2(y')) = g_2(y')$이다. $R$-준동형 $k'$도 $k' \circ \iota_1 = g_1$, $k' \circ \iota_2 = g_2$를 만족하면 $k'(x) = k'(\iota_1(x_1)) + k'(\iota_2(x_2)) = g_1(x_1) + g_2(x_2) = k(x)$이다. 사상으로 옮기는 것은 (1)의 (iii)과 같다. 마지막 문장은 구조의 범주에서의 곱의 (4)이다.

(5) $\mathbf{Ab}_{\mathfrak{U}}$에서 쌍대곱인 것은 (3)이다. $\mathbf{Grp}_{\mathfrak{U}}$에서 쌍대곱이라고 하자. $1$, $2$, $3$은 서로 다른 세 원소이므로 [[symmetric-group|대칭군]]의 (4)에 의해 $S_3$는 아벨군이 아니고, $ab \ne ba$인 $a, b \in S_3$가 있다. [[group-homomorphism|군 준동형]]의 (7)의 (ii)에 의해 $\psi_1(n) = a^n$, $\psi_2(n) = b^n$으로 정한 함수 $\psi_1, \psi_2 : \mathbb{Z} \to S_3$는 준동형이다. $S_3 \subseteq \mathfrak{U}$이므로 $(\mathbb{Z}, S_3, \psi_1)$과 $(\mathbb{Z}, S_3, \psi_2)$는 $\mathbf{Grp}_{\mathfrak{U}}$의 사상이고, 쌍대곱의 정의에 의해 준동형 $k : \mathbb{Z} \times \mathbb{Z} \to S_3$로서 $k \circ \iota_1 = \psi_1$, $k \circ \iota_2 = \psi_2$인 것이 있다. 덧셈 표기로 $\iota_1(1) = (1, 0)$, $\iota_2(1) = (0, 1)$이고 $(1, 0) + (0, 1) = (1, 1) = (0, 1) + (1, 0)$이므로
$$
\begin{aligned}
ab &= k(\iota_1(1))\,k(\iota_2(1)) = k(1, 1) \\
&= k(\iota_2(1))\,k(\iota_1(1)) = ba
\end{aligned}
$$
이다. 이것은 $ab \ne ba$에 어긋난다.

(6) [[categories-of-structures|집합·군·위상공간의 범주]]의 (5)의 (i)에 의해 $\mathscr{A}$의 대상과 사상은 $\mathscr{A}'$의 대상과 사상이고, 합성이 같으며, $\mathscr{A}$의 두 대상 사이의 사상 집합은 두 범주에서 같다. $A$가 $\mathscr{A}$의 대상이고 $f_1 \in \mathscr{A}(X, A)$, $f_2 \in \mathscr{A}(Y, A)$이면, $A$는 $\mathscr{A}'$의 대상이므로 $\mathscr{A}'$에서의 쌍대곱의 정의에 의해 $h \circ i_1 = f_1$, $h \circ i_2 = f_2$인 $h \in \mathscr{A}'(S, A) = \mathscr{A}(S, A)$가 정확히 하나 있다. 따라서 $\mathscr{A}$에서도 쌍대곱이다.

(7) $D = \{0, 1\}$이라 하고 $(S, i_1, i_2)$가 $\mathbf{Set}_{\mathfrak{U}}$에서 $D$와 $D$의 쌍대곱이라 하자. $S \subseteq \{0, 1\}$이고, $i_k = (D, S, \sigma_k)$라 하자. [[inverse-function|항등함수]] $i_D$를 주는 사상 $1_D = (D, D, i_D)$의 짝 $[1_D, 1_D] = (S, D, k)$에서 $k \circ \sigma_1 = i_D$이다. 따라서 $\sigma_1(0) = \sigma_1(1)$이면 $0 = k(\sigma_1(0)) = k(\sigma_1(1)) = 1$이 되어 어긋나므로 $\sigma_1(0) \ne \sigma_1(1)$이고, $S \subseteq \{0, 1\}$이므로 $S = \{\sigma_1(0), \sigma_1(1)\}$이다. 곧 $S$의 모든 원소는 $\sigma_1$의 값이다. 이제 모든 값이 $0$인 함수 $c_0 : D \to D$와 모든 값이 $1$인 함수 $c_1 : D \to D$에 대하여 $[(D, D, c_0), (D, D, c_1)] = (S, D, k')$로 두면 $k' \circ \sigma_1 = c_0$, $k' \circ \sigma_2 = c_1$이다. $s = \sigma_2(0) \in S$는 어떤 $x \in D$에서 $\sigma_1(x)$이므로 $k'(s) = c_0(x) = 0$이고, 한편 $k'(s) = c_1(0) = 1$이다. 이것은 $0 \ne 1$에 어긋난다. 따라서 쌍대곱은 없다.
:::

## 예시와 반례

:::example[원소가 하나인 두 집합의 쌍대곱]
$X = Y = \{0\}$이면 꼬리표를 붙인 합집합은 $U = \{(0, 0), (0, 1)\}$이고 원소가 둘입니다. $A = \{0, 1\}$이면 (1)의 (ii)에 의해 함수 $k : U \to A$는 $k(0, 0) = g_1(0)$, $k(0, 1) = g_2(0)$으로 정해지므로, $U$에서 $A$로의 함수 네 개가 $(g_1, g_2)$의 쌍 네 개와 하나씩 짝지어집니다. 이것이 [[coproduct|쌍대곱]]의 (3)의 전단사 $\Psi_A$를 이 경우에 본 것입니다. 원소가 하나인 집합 둘의 쌍대곱은 원소가 하나가 아니라 둘입니다.
:::

:::counterexample[{0, 1} 과 {1, 2} 의 합집합]
$X = \{0, 1\}$, $Y = \{1, 2\}$이고 $X \cup Y \subseteq \mathfrak{U}$, $\{0, 1\} \subseteq \mathfrak{U}$라 합시다. 합집합 $X \cup Y = \{0, 1, 2\}$와 두 포함 함수 $j_X$, $j_Y$를 주는 사상은 $X$와 $Y$의 쌍대곱이 아닙니다. $g_1 : X \to \{0, 1\}$을 모든 값이 $0$인 함수, $g_2 : Y \to \{0, 1\}$을 모든 값이 $1$인 함수라 하면, $k \circ j_X = g_1$이고 $k \circ j_Y = g_2$인 $k$는 $k(1) = g_1(1) = 0$이면서 $k(1) = g_2(1) = 1$이어야 하므로 없습니다. 꼬리표를 붙인 합집합 $U = \{(0, 0), (1, 0), (1, 1), (2, 1)\}$에서는 $1$이 $(1, 0)$과 $(1, 1)$의 두 원소로 갈라지므로 이런 일이 없고, (1)의 (ii)의 $k$는 $(1, 0)$에서 $0$, $(1, 1)$에서 $1$입니다.
:::

## 확인 질문

:::check[집합의 범주에서 곱집합과 꼬리표를 붙인 합집합은 같은 대상인가?]
일반적으로 다릅니다. $X = Y = \{0\}$이면 곱집합 $X \times Y = \{(0, 0)\}$은 원소가 하나이고, 꼬리표를 붙인 합집합 $\{(0, 0), (0, 1)\}$은 원소가 둘입니다. $\{0, 1\}$과 $\{(0, 0)\}$이 $\mathfrak{U}$의 부분집합이면, 곱집합 $\{(0, 0)\}$을 대상으로 하는 $\{0\}$과 $\{0\}$의 쌍대곱은 없습니다. $A = \{0, 1\}$로 두면 [[coproduct|쌍대곱]]의 (3)의 $\Psi_A$의 정의역 $\mathbf{Set}_{\mathfrak{U}}(\{(0, 0)\}, A)$는 원소가 둘이고 공역은 원소가 넷이어서([[number-of-functions|함수의 개수]]의 (3)) $\Psi_A$가 전사일 수 없기 때문입니다. 전사이면 [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 공역의 원소 수가 $2$ 이하여야 합니다. 예시 '원소가 하나인 두 집합의 쌍대곱'의 $U$에서는 정의역도 원소가 넷입니다. 아벨군과 가군에서는 (3)과 (4)에 의해 같은 대상이 곱이자 쌍대곱인 것과 대비됩니다.
:::

:::check[집합의 범주에서 X 와 빈 집합의 쌍대곱은 무엇인가?]
$X \subseteq \mathfrak{U}$이면 $\bigl(X, 1_X, (\emptyset, X, \emptyset)\bigr)$가 $X$와 $\emptyset$의 쌍대곱입니다. $X \cap \emptyset = \emptyset$이므로 (2)에 의해 $X \cup \emptyset = X$와 두 포함 함수가 쌍대곱이고, $\emptyset$에서의 포함 함수는 공집합입니다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (i)에 의해 $\emptyset$은 $\mathbf{Set}_{\mathfrak{U}}$의 시작 대상이므로, [[coproduct|쌍대곱]]의 예시 '시작 대상과의 쌍대곱'과 같은 것입니다.
:::
