---
title: 집합·군·위상공간·가군의 범주에서의 곱
title_en: Products of Sets, Groups, Spaces and Modules
aliases: [집합의 범주의 곱, 군의 범주의 곱, 위상공간의 범주의 곱, 가군의 범주의 곱]
kind: theorem
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 곱집합과 두 사영은 집합의 범주의 곱이고, 군의 직곱, 곱위상을 준 곱집합, 두 가군의 직합도 각 범주의 곱이다. 이때 사영으로 나누는 사상은 두 성분을 짝지은 함수이다. 바탕 집합이 𝔘 에 들어 있어야 하며, 𝔘 = {0, 1} 이면 집합 {0, 1} 과 {0, 1} 의 곱이 없다. 𝔘 를 넓히면 곱이 생기고 원래 대상 사이의 사상은 바뀌지 않는다.
requires: [function, function-composition, recursion-theorem, cartesian-product, group, external-direct-product, topological-space, topology-examples, continuous-map, product-topology, maps-into-a-product, module, module-homomorphism, direct-sum-of-modules, category, categories-of-structures, initial-and-terminal-objects, product-in-a-category]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Products, Example 5.1.3, Example 5.1.4, Example 5.1.5, pp.109–110. Example 5.1.23, p.121. Exercise 5.1.33 과 Exercise 5.1.36, p.124. 3.1절 Constructions with sets, 소제목 Products, p.68. 6.2절 Limits and colimits of presheaves, p.151"
    checked: original
    note: "(1)은 출처 Example 5.1.3(Set 에서 곱집합과 보통의 사영이 곱이고, 사상은 f̄(a) = (f₁(a), f₂(a)) 이며 그것이 하나뿐이라는 증명)을 𝔘 안의 범주에서 진술한 것이고, 증명도 같은 길이다. (3)은 출처 Example 5.1.4(Top 에서 곱위상을 준 곱집합과 사영이 곱이고, 곱으로 가는 함수가 연속인 것은 정확히 성분마다 연속일 때이다)와 같고, 출처는 그것을 곱위상의 성질로 설명할 뿐 곱의 정의를 확인하지는 않는다. (4)는 출처 Example 5.1.5(벡터공간의 직합과 두 선형 사영이 Vect 의 곱이다)와 Exercise 5.1.33(그것을 확인하라)을 가환환 위의 가군으로 진술한 것이다. 출처 Example 5.1.23 은 같은 공식이 Grp, Ring, Vect 같은 대수의 범주에서 극한을 준다고 적고, (2)가 군에 대한 그 경우이다. 출처는 Set, Top 등을 모든 집합의 범주로 다루므로 곱이 늘 있다. 바탕 집합이 𝔘 에 들어 있다는 가정, (5)의 𝔘 를 넓히는 문장, (6)의 곱이 없는 경우는 이 강의가 𝔘 안의 범주를 쓰기 때문에 덧붙인 것이다. 출처 3.1절의 소제목 Products(p.68)는 두 집합의 곱 A × B 의 원소가 순서쌍이고 두 순서쌍이 같은 것은 성분이 각각 같을 때라고 적으며, (1)의 (i)의 증명이 그것을 쓴다. 출처 Exercise 5.1.36(b) 는 두 대상의 이산 범주, A = Set, A = 1 일 때 (a)(사영과의 합성이 모두 같은 두 사상은 같다)가 무슨 뜻인지 묻고, (1)의 (i)의 유일성이 그 답과 같은 내용이다. 예시 '곱집합이 아닌 대상의 곱'은 출처 6.2절(p.151)의 S × 1 ≅ S 를 Set 에서 본 것이고, 확인 질문 'Y × X 와 맞바꾼 사영도 X 와 Y 의 곱인가?' 는 같은 곳의 S × T ≅ T × S 와 같은 대상을 다룬다. 반례 '사영이 연속이어도 곱이 아닌 위상'은 출처 Example 5.1.4 의 문장(곱위상은 두 사영을 연속으로 하는 가장 작은 위상이다)과 같은 성질을 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 곱 $(P, p_1, p_2)$, 사영, $\langle f_1, f_2 \rangle$은 [[category|범주]]와 [[product-in-a-category|범주의 곱]]의 것이고, $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$와 세쌍 $(S, T, f)$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 군의 직곱 $G \times H$는 [[external-direct-product|외부 직곱]]의 것이고, 곱위상 $\mathcal{T}_X \otimes \mathcal{T}_Y$는 [[product-topology|두 공간의 곱위상]]의 것이며, 가군의 직합 $M \oplus M'$과 사영 $\operatorname{pr}_1$, $\operatorname{pr}_2$는 [[direct-sum-of-modules|가군의 직합]]의 것이다. 아래에서 $\mathfrak{U}$는 집합이고, $R$는 단위원을 갖는 가환환이다.

집합 $X$, $Y$에 대하여 $\pi_1(x, y) = x$, $\pi_2(x, y) = y$로 정한 함수 $\pi_1 : X \times Y \to X$, $\pi_2 : X \times Y \to Y$를 **사영**이라 한다([[recursion-theorem|재귀 정리]]의 (1)). 위상공간의 곱집합에서는 [[product-topology|두 공간의 곱위상]]의 사영과 같은 함수이고, 군의 직곱에서는 [[external-direct-product|외부 직곱]]의 (4)의 $p_1$, $p_2$와 같은 함수이다.

1. (집합)
   - (i) $A$, $X$, $Y$가 집합이고 $g_1 : A \to X$, $g_2 : A \to Y$가 함수이면, $h(a) = (g_1(a), g_2(a))$로 정한 함수 $h : A \to X \times Y$는 $\pi_1 \circ h = g_1$, $\pi_2 \circ h = g_2$를 만족하는 하나뿐인 함수 $A \to X \times Y$이다.
   - (ii) $X, Y \subseteq \mathfrak{U}$이고 $X \times Y \subseteq \mathfrak{U}$이면
     $$
     \begin{gathered}
     \bigl(X \times Y,\ (X \times Y, X, \pi_1), \\
     (X \times Y, Y, \pi_2)\bigr)
     \end{gathered}
     $$
     는 $\mathbf{Set}_{\mathfrak{U}}$에서 $X$와 $Y$의 곱이다. $f_1 = (A, X, g_1)$, $f_2 = (A, Y, g_2)$이면 $\langle f_1, f_2 \rangle = (A, X \times Y, h)$이고 $h$는 (i)의 함수이다.
2. (군) $(G, \ast)$와 $(H, \ast')$이 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이고 $G \times H \subseteq \mathfrak{U}$라 하자. 직곱 $G \times H$는 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이고, $(G \times H, G, \pi_1)$과 $(G \times H, H, \pi_2)$를 사영으로 하여 $\mathbf{Grp}_{\mathfrak{U}}$에서 $G$와 $H$의 곱이다. 사영으로 나누는 사상은 (1)의 (i)의 함수 $h$를 주는 사상이다. $G$와 $H$가 둘 다 아벨군이면 $G \times H$는 $\mathbf{Ab}_{\mathfrak{U}}$의 대상이고, 같은 사영으로 $\mathbf{Ab}_{\mathfrak{U}}$에서 $G$와 $H$의 곱이다.
3. (위상공간) $(X, \mathcal{T}_X)$와 $(Y, \mathcal{T}_Y)$가 $\mathbf{Top}_{\mathfrak{U}}$의 대상이고 $X \times Y \subseteq \mathfrak{U}$라 하자. $(X \times Y, \mathcal{T}_X \otimes \mathcal{T}_Y)$는 $\mathbf{Top}_{\mathfrak{U}}$의 대상이고, 두 사영 $\pi_1$, $\pi_2$를 주는 사상을 사영으로 하여 $\mathbf{Top}_{\mathfrak{U}}$에서 두 공간의 곱이다. 사영으로 나누는 사상은 (1)의 (i)의 함수 $h$를 주는 사상이다.
4. (가군) $M$과 $M'$이 $\mathbf{Mod}_{R, \mathfrak{U}}$의 대상이고 $M \oplus M' \subseteq \mathfrak{U}$라 하자. $M \oplus M'$은 $\mathbf{Mod}_{R, \mathfrak{U}}$의 대상이고, $\operatorname{pr}_1$, $\operatorname{pr}_2$를 주는 사상을 사영으로 하여 $\mathbf{Mod}_{R, \mathfrak{U}}$에서 $M$과 $M'$의 곱이다. $f_1 = (N, M, g_1)$, $f_2 = (N, M', g_2)$이면 $\langle f_1, f_2 \rangle$은 각 $y \in N$을 첫째 성분이 $g_1(y)$, 둘째 성분이 $g_2(y)$인 원소로 보내는 함수를 주는 사상이다.
5. (𝔘 를 넓히기) $\mathfrak{U} \subseteq \mathfrak{U}'$이라 하자. $\mathscr{A}$가 $\mathfrak{U}$에 대한 $\mathbf{Set}$, $\mathbf{Grp}$, $\mathbf{Ab}$, $\mathbf{Top}$, $\mathbf{Mod}_R$ 가운데 하나이고 $\mathscr{A}'$이 $\mathfrak{U}'$에 대한 같은 범주라 하자.
   - (i) $X$, $Y$, $P$가 $\mathscr{A}$의 대상이고 $p_1 \in \mathscr{A}(P, X)$, $p_2 \in \mathscr{A}(P, Y)$라 하자. $(P, p_1, p_2)$가 $\mathscr{A}'$에서 $X$와 $Y$의 곱이면 $\mathscr{A}$에서도 $X$와 $Y$의 곱이다.
   - (ii) $X$, $Y$가 $\mathscr{A}$의 대상이고 $B$가 (1)–(4)에서 그 곱의 바탕 집합인 집합(곱집합이나 직합)이며 $\mathfrak{U}' = \mathfrak{U} \cup B$라 하자. 그러면 $X$와 $Y$는 $\mathscr{A}'$에서 (1)–(4)의 곱을 갖고, $\mathscr{A}$의 두 대상 $S$, $T$에 대해 $\mathscr{A}'(S, T) = \mathscr{A}(S, T)$이다.
6. (𝔘 가 작을 때) $\mathfrak{U} = \{0, 1\}$이면 $\mathbf{Set}_{\mathfrak{U}}$에서 대상 $\{0, 1\}$과 $\{0, 1\}$의 곱은 없다.
:::

:::english
Categories, products, projections and $\langle f_1, f_2 \rangle$ are those of the items on categories and on products in a category; $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$ and triples are those of the item on categories of sets, groups and spaces. The direct product of groups, the product topology and the direct sum of modules with $\operatorname{pr}_1$, $\operatorname{pr}_2$ are those of the corresponding items. Below $\mathfrak{U}$ is a set and $R$ is a commutative ring with identity. For sets $X$, $Y$ the projections $\pi_1 : X \times Y \to X$, $\pi_2 : X \times Y \to Y$ are given by $\pi_1(x, y) = x$, $\pi_2(x, y) = y$.

1. (Sets)
   - (i) For functions $g_1 : A \to X$, $g_2 : A \to Y$, the function $h(a) = (g_1(a), g_2(a))$ is the unique function $h : A \to X \times Y$ with $\pi_1 \circ h = g_1$ and $\pi_2 \circ h = g_2$.
   - (ii) If $X, Y \subseteq \mathfrak{U}$ and $X \times Y \subseteq \mathfrak{U}$, then $(X \times Y, (X \times Y, X, \pi_1), (X \times Y, Y, \pi_2))$ is a product of $X$ and $Y$ in $\mathbf{Set}_{\mathfrak{U}}$, and $\langle (A, X, g_1), (A, Y, g_2) \rangle = (A, X \times Y, h)$ with $h$ as in (i).
2. (Groups) If $G$, $H$ are objects of $\mathbf{Grp}_{\mathfrak{U}}$ and $G \times H \subseteq \mathfrak{U}$, the direct product $G \times H$ with the morphisms given by $\pi_1$, $\pi_2$ is a product of $G$ and $H$ in $\mathbf{Grp}_{\mathfrak{U}}$, with pairings given by $h$ of (1)(i). If $G$, $H$ are abelian, it is also a product in $\mathbf{Ab}_{\mathfrak{U}}$.
3. (Spaces) If $(X, \mathcal{T}_X)$, $(Y, \mathcal{T}_Y)$ are objects of $\mathbf{Top}_{\mathfrak{U}}$ and $X \times Y \subseteq \mathfrak{U}$, then $(X \times Y, \mathcal{T}_X \otimes \mathcal{T}_Y)$ with the projections is a product in $\mathbf{Top}_{\mathfrak{U}}$, with pairings given by $h$ of (1)(i).
4. (Modules) If $M$, $M'$ are objects of $\mathbf{Mod}_{R, \mathfrak{U}}$ and $M \oplus M' \subseteq \mathfrak{U}$, then $M \oplus M'$ with $\operatorname{pr}_1$, $\operatorname{pr}_2$ is a product of $M$ and $M'$ in $\mathbf{Mod}_{R, \mathfrak{U}}$; the pairing of $(N, M, g_1)$ and $(N, M', g_2)$ sends $y$ to the element with components $g_1(y)$, $g_2(y)$.
5. (Enlarging $\mathfrak{U}$) Let $\mathfrak{U} \subseteq \mathfrak{U}'$, and let $\mathscr{A}$ and $\mathscr{A}'$ be the same one of $\mathbf{Set}$, $\mathbf{Grp}$, $\mathbf{Ab}$, $\mathbf{Top}$, $\mathbf{Mod}_R$ over $\mathfrak{U}$ and over $\mathfrak{U}'$.
   - (i) If $X$, $Y$, $P$ are objects of $\mathscr{A}$, $p_1$, $p_2$ are morphisms of $\mathscr{A}$, and $(P, p_1, p_2)$ is a product of $X$ and $Y$ in $\mathscr{A}'$, then it is a product in $\mathscr{A}$.
   - (ii) For objects $X$, $Y$ of $\mathscr{A}$, let $B$ be the underlying set of their product in (1)–(4) and $\mathfrak{U}' = \mathfrak{U} \cup B$. Then $X$ and $Y$ have the product of (1)–(4) in $\mathscr{A}'$, and $\mathscr{A}'(S, T) = \mathscr{A}(S, T)$ for objects $S$, $T$ of $\mathscr{A}$.
6. (Small $\mathfrak{U}$) If $\mathfrak{U} = \{0, 1\}$, the objects $\{0, 1\}$ and $\{0, 1\}$ of $\mathbf{Set}_{\mathfrak{U}}$ have no product.
:::

## 직관

[[product-in-a-category|범주의 곱]]은 대상의 안을 보지 않고 사상만으로 정의했습니다. 이 항목은 그 정의가 익숙한 구성을 정확히 골라낸다는 것을 확인합니다. 집합의 곱집합, 군의 직곱, 곱위상을 준 곱집합, 가군의 직합이 각각 그 범주의 곱입니다.

네 경우의 증명은 같은 뼈대를 가집니다. 함수 $A \to X \times Y$는 두 성분 함수로 정확히 정해진다는 것이 (1)의 (i)이고, 이것이 사영으로 나누는 사상이 하나뿐이라는 쪽을 모든 경우에 한꺼번에 해결합니다. 남는 일은 범주마다 두 가지입니다. 사영이 그 범주의 사상인가(준동형인가, 연속인가), 그리고 두 성분을 짝지은 함수가 그 범주의 사상인가. 직곱, 곱위상, 직합은 바로 이 두 가지가 되도록 만든 구성입니다.

이 강의의 범주는 바탕 집합이 $\mathfrak{U}$의 부분집합인 대상만 모으므로, 곱집합이 $\mathfrak{U}$에 들어 있지 않으면 곱집합은 대상이 아닙니다. 그때는 곱이 아예 없을 수도 있습니다((6)). $\mathfrak{U}$를 곱집합까지 넓히면 곱이 생기고, 원래 대상 사이의 사상은 바뀌지 않으므로((5)의 (ii)) 넓혀서 생각해도 원래의 계산은 그대로입니다.

## 증명

:::idea
사영으로 나누는 함수는 집합에서 이미 하나뿐이므로, 범주마다 사영과 짝지은 함수가 그 범주의 사상이라는 것만 확인하면 된다.
:::

:::hint
$\pi_1 \circ h = g_1$이고 $\pi_2 \circ h = g_2$이면 $h(a)$의 두 성분은 $g_1(a)$와 $g_2(a)$이다.
:::

:::proof
(1) (i) $h(a) = (g_1(a), g_2(a))$는 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수이고, 모든 $a \in A$에서 $\pi_1(h(a)) = g_1(a)$, $\pi_2(h(a)) = g_2(a)$이다. $h' : A \to X \times Y$도 $\pi_1 \circ h' = g_1$, $\pi_2 \circ h' = g_2$를 만족한다고 하자. $a \in A$이면 $h'(a) \in X \times Y$이므로 $h'(a) = (x, y)$인 $x \in X$, $y \in Y$가 있고, $x = \pi_1(h'(a)) = g_1(a)$, $y = \pi_2(h'(a)) = g_2(a)$이다. 따라서 $h'(a) = h(a)$이고, [[function]]의 함수의 같음에 의해 $h' = h$이다.

(ii) $X \times Y \subseteq \mathfrak{U}$이므로 $X \times Y$는 $\mathbf{Set}_{\mathfrak{U}}$의 대상이고, 두 사영을 준 세쌍은 사상이다. $f_1 = (A, X, g_1)$, $f_2 = (A, Y, g_2)$가 사상이라 하자. $\mathbf{Set}_{\mathfrak{U}}(A, X \times Y)$의 원소는 $(A, X \times Y, k)$ 꼴이고, 합성의 정의에 의해 $(X \times Y, X, \pi_1) \circ (A, X \times Y, k) = (A, X, \pi_1 \circ k)$이다([[categories-of-structures|집합·군·위상공간의 범주]]). 따라서 곱의 조건은 "$\pi_1 \circ k = g_1$, $\pi_2 \circ k = g_2$인 함수 $k : A \to X \times Y$가 정확히 하나 있다"와 같고, 이것은 (i)이다.

(2) [[external-direct-product|외부 직곱]]의 (1)에 의해 $G \times H$는 군이고 $G \times H \subseteq \mathfrak{U}$이므로 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이다. 같은 항목의 (4)의 (i)에 의해 $\pi_1 = p_1$, $\pi_2 = p_2$는 준동형이므로 두 세쌍은 사상이다. $(K, G, \alpha)$와 $(K, H, \beta)$가 사상이면, 같은 항목의 (5)에 의해 (1)의 (i)의 함수 $h(x) = (\alpha(x), \beta(x))$는 준동형이고, $(K, G \times H, h)$는 사상이며 $\pi_1 \circ h = \alpha$, $\pi_2 \circ h = \beta$이다. $(K, G \times H, k)$가 같은 조건을 만족하는 사상이면 (1)의 (i)에 의해 $k = h$이다. 따라서 (1)의 (ii)의 증명과 같은 길로 곱이다. $G$와 $H$가 아벨군이면 같은 항목의 (7)에 의해 $G \times H$는 아벨군이므로 $\mathbf{Ab}_{\mathfrak{U}}$의 대상이다. [[categories-of-structures|집합·군·위상공간의 범주]]의 (5)의 (ii)에 의해 $\mathbf{Ab}_{\mathfrak{U}}$의 두 대상 사이의 사상 집합과 합성은 $\mathbf{Grp}_{\mathfrak{U}}$의 것과 같고, $\mathbf{Ab}_{\mathfrak{U}}$의 대상은 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이다. 따라서 곱의 조건을 $\mathbf{Ab}_{\mathfrak{U}}$의 대상 $K$에 대해서만 따져도 성립한다.

(3) [[product-topology|두 공간의 곱위상]]에 의해 $\mathcal{T}_X \otimes \mathcal{T}_Y$는 $X \times Y$ 위의 위상이고, $X \times Y \subseteq \mathfrak{U}$이므로 곱공간은 $\mathbf{Top}_{\mathfrak{U}}$의 대상이다. [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)에 의해 사영은 연속이다. $g_1 : Z \to X$, $g_2 : Z \to Y$가 연속이면 같은 항목의 (4)의 (i)에 의해 (1)의 (i)의 함수 $h$는 연속이다. 하나뿐이라는 것은 (1)의 (i)이다.

(4) $M_1 = M$, $M_2 = M'$인 길이 $2$의 $R$-가군의 열에 대해 [[direct-sum-of-modules|가군의 직합]]의 (1)에 의해 $M \oplus M'$은 $R$-가군이고, $M \oplus M' \subseteq \mathfrak{U}$이므로 대상이다. 같은 항목의 (4)에 의해 $\operatorname{pr}_1$, $\operatorname{pr}_2$는 $R$-준동형이다. $(N, M, g_1)$, $(N, M', g_2)$가 사상이면 같은 항목의 (5)의 (ii)에 의해 $\operatorname{pr}_k \circ g = g_k$($k = 1, 2$)인 $R$-준동형 $g : N \to M \oplus M'$이 정확히 하나 있고, 그것은 각 $y$를 $k$번째 성분이 $g_k(y)$인 원소로 보내는 함수이다. (1)의 (ii)의 증명과 같은 길로 곱의 조건은 이것과 같다.

(5) (i) [[categories-of-structures|집합·군·위상공간의 범주]]의 (5)의 (i)에 의해 $\mathscr{A}$의 대상은 $\mathscr{A}'$의 대상이고, $\mathscr{A}$의 두 대상 사이의 사상 집합과 합성은 두 범주에서 같다. $A$가 $\mathscr{A}$의 대상이고 $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, Y)$이면 이것들은 $\mathscr{A}'$의 대상과 사상이므로, $p_k \circ h = f_k$($k = 1, 2$)인 $h \in \mathscr{A}'(A, P) = \mathscr{A}(A, P)$가 정확히 하나 있다. 따라서 $(P, p_1, p_2)$는 $\mathscr{A}$의 곱이다. (ii) $X$, $Y$의 바탕 집합은 $\mathfrak{U} \subseteq \mathfrak{U}'$의 부분집합이고 $B \subseteq \mathfrak{U}'$이므로 $X$, $Y$는 $\mathscr{A}'$의 대상이고 (1)–(4)의 가정이 $\mathfrak{U}'$에 대해 성립한다. 사상 집합이 같다는 것은 [[categories-of-structures|집합·군·위상공간의 범주]]의 (5)의 (i)이다.

(6) $(P, p_1, p_2)$가 $\{0, 1\}$과 $\{0, 1\}$의 곱이라 하자. $P \subseteq \{0, 1\}$이고, $p_k = (P, \{0, 1\}, \varphi_k)$라 하자. $a, b \in \{0, 1\}$마다 모든 값이 $a$인 함수 $c_a : \{0\} \to \{0, 1\}$을 생각하면 $\{0\} \subseteq \mathfrak{U}$이므로 $(\{0\}, \{0, 1\}, c_a)$는 사상이다. 곱의 정의에 의해 $(\{0\}, P, k)$꼴의 사상으로서 $\varphi_1 \circ k = c_a$, $\varphi_2 \circ k = c_b$인 것이 있고, $z_{ab} = k(0) \in P$로 두면 $\varphi_1(z_{ab}) = a$, $\varphi_2(z_{ab}) = b$이다. $\varphi_1(z_{00}) = 0 \ne 1 = \varphi_1(z_{11})$이므로 $z_{00} \ne z_{11}$이고, $P \subseteq \{0, 1\}$이므로 $P = \{z_{00}, z_{11}\}$이다. 그러면 $z_{01}$은 $z_{00}$이나 $z_{11}$이다. 앞의 경우 $1 = \varphi_2(z_{01}) = \varphi_2(z_{00}) = 0$이고, 뒤의 경우 $0 = \varphi_1(z_{01}) = \varphi_1(z_{11}) = 1$이므로 어느 쪽도 될 수 없다. 따라서 곱은 없다.
:::

## 예시와 반례

:::example[곱집합이 아닌 대상의 곱]
$X \subseteq \mathfrak{U}$이고 $u \in \mathfrak{U}$라 합시다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (ii)에 의해 $\{u\}$는 $\mathbf{Set}_{\mathfrak{U}}$의 끝 대상이고, $X$에서 $\{u\}$로의 사상은 모든 값이 $u$인 함수 $c$를 주는 $(X, \{u\}, c)$ 하나뿐입니다. [[product-in-a-category|범주의 곱]]의 예시 '끝 대상과의 곱'에 의해 $(X, 1_X, (X, \{u\}, c))$는 $X$와 $\{u\}$의 곱입니다. 곧 곱의 대상으로 곱집합 $X \times \{u\}$가 아니라 $X$ 자신을 쓸 수 있습니다. $X \times \{u\} \subseteq \mathfrak{U}$이면 (1)의 곱도 있고, 두 곱 사이의 동형사상은 $x$를 $(x, u)$로 보내는 함수를 줍니다.
:::

:::counterexample[사영이 연속이어도 곱이 아닌 위상]
$X = \{0, 1\}$에 밀착위상 $\{\emptyset, X\}$를 주고, $X \subseteq \mathfrak{U}$, $X \times X \subseteq \mathfrak{U}$라 합시다. $X \times X$에 이산위상 $\mathscr{P}(X \times X)$를 준 공간을 $Q$라 하면, [[continuous-map|위상공간 사이의 연속함수]]의 (3)에 의해 두 사영 $\pi_1, \pi_2 : Q \to X$는 연속이므로 사상입니다. 그러나 $(Q, \pi_1, \pi_2)$(사영을 주는 사상을 이렇게 줄여 씁니다)는 $X$와 $X$의 곱이 아닙니다. (3)의 곱공간 $X \times X$에서 $f_k = \pi_k$로 두면, 사영으로 나누는 사상의 함수 $h$는 (1)의 (i)에 의해 $\pi_1 \circ h = \pi_1$, $\pi_2 \circ h = \pi_2$이므로 항등함수여야 합니다. [[product-topology|두 공간의 곱위상]]의 (8)에 의해 곱위상은 밀착위상 $\{\emptyset, X \times X\}$이고, $\{(0, 0)\}$은 $Q$에서 열려 있지만 그 역상 $\{(0, 0)\}$은 $\emptyset$도 $X \times X$도 아니므로 열려 있지 않습니다. 따라서 그런 사상은 없습니다. 사영이 연속이라는 것만으로는 곱이 되지 않고, 곱위상처럼 가장 거친 위상([[maps-into-a-product|곱으로 가는 함수]]의 (3))이어야 합니다.
:::

## 확인 질문

:::check[Set_𝔘 에서 X 와 ∅ 의 곱은 무엇인가?]
[[product-topology|두 공간의 곱위상]]의 (1)의 (b)에 의해 $X \times \emptyset = \emptyset \subseteq \mathfrak{U}$이므로, (1)의 (ii)에 의해 $(\emptyset, (\emptyset, X, \emptyset), (\emptyset, \emptyset, \emptyset))$가 곱입니다. 사영 $\pi_1$, $\pi_2$는 정의역이 공집합인 함수이므로 둘 다 $\emptyset$입니다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (i)에 의해 $\emptyset$은 시작 대상이기도 합니다.
:::

:::check[Y × X 와 맞바꾼 사영도 X 와 Y 의 곱인가?]
그렇습니다. $Y \times X \subseteq \mathfrak{U}$이면 (1)의 (ii)에 의해 $(Y \times X, (Y \times X, Y, \pi_1), (Y \times X, X, \pi_2))$는 $Y$와 $X$의 곱이고, [[product-in-a-category|범주의 곱]]의 (7)에 의해 사영의 순서를 바꾼 $(Y \times X, (Y \times X, X, \pi_2), (Y \times X, Y, \pi_1))$은 $X$와 $Y$의 곱입니다. 곱의 대상은 $X \times Y$와 $Y \times X$ 어느 것이어도 됩니다.
:::
