---
title: 범주의 곱
title_en: Product in a Category
aliases: [곱, 범주에서의 곱, 사영, product, projection, product of a family]
kind: definition
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 두 대상 X, Y 의 곱은 대상 P 와 P 에서 X, Y 로 가는 두 사영 p₁, p₂ 로서, X 와 Y 로 가는 사상의 쌍마다 그것을 사영으로 나누는 P 로의 사상 ⟨f₁, f₂⟩ 가 정확히 하나 있는 것이다. 대상의 족의 곱도 같이 정의한다. 곱은 동형사상 하나로 하나뿐이고, 빈 족의 곱은 끝 대상이며, 곱이 없는 범주도 있다.
requires: [function, injective-surjective-bijective, number-of-functions, recursion-theorem, cartesian-product, category, isomorphism-in-a-category, preorder, small-categories-as-structures, initial-and-terminal-objects]
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Products, Definition 5.1.1 과 Remarks 5.1.2, pp.108–109, Example 5.1.3 의 끝 문단, p.109, Examples 5.1.6, pp.110–111, Definition 5.1.7 과 Example 5.1.9, pp.111–112, Exercise 5.1.36, p.124. 6.2절 Limits and colimits of presheaves, p.151"
    checked: original
    note: "두 대상의 곱의 정의는 출처 Definition 5.1.1(product, projections)의 것이고, 족의 곱은 Definition 5.1.7 의 것이다. 출처는 대상의 족을 함수 I → ob(A) 라 하고(Example 5.1.9), 이 항목은 사상의 족도 함수 I → Mor 로 정의했다. 출처는 사영으로 나누는 사상을 (f₁, f₂), (f_i)_{i∈I} 로 쓰지만(Example 5.1.3 의 끝 문단, Definition 5.1.7 의 끝), 이 사이트에서 (f₁, f₂) 는 순서쌍이므로 ⟨f₁, f₂⟩, ⟨f_i⟩_{i∈I} 로 썼다. 출처 Remarks 5.1.2(a) 는 두 대상의 이산 범주에서 X, Y 의 곱이 없다는 것과, 곱이 있으면 동형인 것을 빼고 하나뿐이라는 것('much as in Lemma 2.1.8')을 적는다. 이 항목의 (8)과 (4)가 그것이고, (4)는 그 동형사상이 하나뿐이라는 것까지 진술한다. 출처 Remarks 5.1.2(b) 는 엄밀히는 곱이 P 와 두 사영을 함께 뜻한다고 적으며, 이 항목은 곱을 세쌍 (P, p₁, p₂) 로 정의했다. 출처 Example 5.1.9 는 빈 족의 곱이 정확히 끝 대상이라 하고, 이 항목의 (6)의 (i)이 그것이다. 출처 Definition 5.1.7 은 I 가 원소 둘인 집합이면 두 대상의 곱이 된다고 적고, 이 항목의 (1)이 그것이다. 출처 Exercise 5.1.36(a)(극한의 모든 사영과의 합성이 같은 두 사상은 같다)를 곱에 쓴 것이 이 항목의 (3)의 (ii)이다. 출처 6.2절(p.151)은 두 대상의 곱이 늘 있는 범주에서 S × T ≅ T × S 이고, 끝 대상 1 이 있으면 S × 1 ≅ S 라고 적는다. 이 항목의 (7), 예시 '끝 대상과의 곱', 확인 질문 '(P, p₁, p₂) 가 X 와 X 의 곱이면 ⟨p₂, p₁⟩ 은 어떤 사상인가?' 가 같은 대상을 다룬다. 예시 '준순서의 범주에서 같은 두 대상의 곱'은 출처 Examples 5.1.6 의 최대하계(meet)가 곱이라는 것에서 두 원소가 같은 경우이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$는 [[category|범주]]의 것이고, 동형사상, 역사상 $u^{-1}$, $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 끝 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 것이다. 함수와 곱집합은 [[function|함수]]와 [[cartesian-product|순서쌍과 곱집합]]의 것이다. 아래에서 $\mathscr{A}$는 범주이다.

**두 대상의 곱.** $X, Y \in \operatorname{Ob}\mathscr{A}$라 하자. 대상 $P$와 사상 $p_1 \in \mathscr{A}(P, X)$, $p_2 \in \mathscr{A}(P, Y)$의 세쌍 $(P, p_1, p_2)$가 $X$와 $Y$의 **곱**(product)인 것은 정확히 모든 대상 $A$와 모든 $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, Y)$에 대하여
$$
p_1 \circ h = f_1 \quad \text{이고} \quad p_2 \circ h = f_2
$$
인 $h \in \mathscr{A}(A, P)$가 정확히 하나 있을 때이다. $p_1$, $p_2$를 곱의 **사영**(projection)이라 하고, 이 $h$를 곱 $(P, p_1, p_2)$가 문맥에서 분명할 때 $\langle f_1, f_2 \rangle$로 쓴다. 이 꺾쇠괄호는 사상의 짝이고 내적이 아니다.

**족의 곱.** $I$가 집합일 때 함수 $X : I \to \operatorname{Ob}\mathscr{A}$를 $\mathscr{A}$의 **대상의 족**이라 하고 $i$에서의 값을 $X_i$로 쓴다. $A$가 대상일 때 함수 $f : I \to \operatorname{Mor}\mathscr{A}$로서 모든 $i \in I$에서 $f_i = f(i) \in \mathscr{A}(A, X_i)$인 것을 $A$에서 $X$로의 **사상족**이라 한다. 대상 $P$와 $P$에서 $X$로의 사상족 $p$의 쌍 $(P, p)$가 $X$의 **곱**인 것은 정확히 모든 대상 $A$와 $A$에서 $X$로의 모든 사상족 $f$에 대하여 모든 $i \in I$에서 $p_i \circ h = f_i$인 $h \in \mathscr{A}(A, P)$가 정확히 하나 있을 때이다. 이 $h$를 $\langle f_i \rangle_{i \in I}$로 쓰고, $p_i$를 사영이라 한다.

다음이 성립한다. (3)–(5)는 두 대상의 곱에 대해 적고, 족의 곱에 대해서도 $p_1, p_2$를 $(p_i)_{i \in I}$로, "$k = 1, 2$에서"를 "모든 $i \in I$에서"로 바꾼 같은 진술이 성립한다.

1. (두 대상과 족) $X, Y \in \operatorname{Ob}\mathscr{A}$이고 $\hat{X}$가 $\{1, 2\}$ 위의 대상의 족으로서 $\hat{X}_1 = X$, $\hat{X}_2 = Y$인 것이라 하자. $(P, p_1, p_2)$가 $X$와 $Y$의 곱인 것은 정확히 $p(1) = p_1$, $p(2) = p_2$인 사상족 $p$에 대해 $(P, p)$가 $\hat{X}$의 곱일 때이다.
2. (사상 집합의 전단사) $(P, p_1, p_2)$가 $X$와 $Y$의 곱인 것은 정확히 모든 대상 $A$에서 함수
   $$
   \begin{gathered}
   \Phi_A : \mathscr{A}(A, P) \to {} \\
   \mathscr{A}(A, X) \times \mathscr{A}(A, Y), \\
   \Phi_A(h) = (p_1 \circ h, p_2 \circ h)
   \end{gathered}
   $$
   가 전단사일 때이다. 이때 $\Phi_A^{-1}(f_1, f_2) = \langle f_1, f_2 \rangle$이다.
3. (짝의 계산) $(P, p_1, p_2)$가 $X$와 $Y$의 곱이고 $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, Y)$라 하자.
   - (i) $p_1 \circ \langle f_1, f_2 \rangle = f_1$이고 $p_2 \circ \langle f_1, f_2 \rangle = f_2$이다.
   - (ii) $h, h' \in \mathscr{A}(A, P)$이고 $p_1 \circ h = p_1 \circ h'$, $p_2 \circ h = p_2 \circ h'$이면 $h = h'$이다. 특히 $h = \langle p_1 \circ h, p_2 \circ h \rangle$이다.
   - (iii) $\langle p_1, p_2 \rangle = 1_P$이다.
   - (iv) $g \in \mathscr{A}(B, A)$이면 $\langle f_1, f_2 \rangle \circ g = \langle f_1 \circ g, f_2 \circ g \rangle$이다.
4. (곱의 유일성) $(P, p_1, p_2)$와 $(Q, q_1, q_2)$가 둘 다 $X$와 $Y$의 곱이라 하자. $k = 1, 2$에서 $p_k \circ u = q_k$인 $u \in \mathscr{A}(Q, P)$는 하나뿐이고, $u$는 동형사상이며, 그 역사상은 $k = 1, 2$에서 $q_k \circ v = p_k$인 하나뿐인 $v \in \mathscr{A}(P, Q)$이다. 따라서 $P \cong Q$이다.
5. (동형사상으로 옮기기) $(P, p_1, p_2)$가 $X$와 $Y$의 곱이고 $u \in \mathscr{A}(Q, P)$가 동형사상이면 $(Q, p_1 \circ u, p_2 \circ u)$도 $X$와 $Y$의 곱이다. (4)와 함께, $X$와 $Y$의 곱은 정확히 동형사상 $u \in \mathscr{A}(Q, P)$에 대한 $(Q, p_1 \circ u, p_2 \circ u)$들이다.
6. (원소가 없거나 하나인 족)
   - (i) $I = \emptyset$이면 대상의 족도, $P$에서 그 족으로의 사상족도 공집합 하나뿐이다. $(P, \emptyset)$가 빈 족의 곱인 것은 정확히 $P$가 $\mathscr{A}$의 끝 대상일 때이다.
   - (ii) $I = \{j\}$이면 $(P, p)$가 $X$의 곱인 것은 정확히 $p_j \in \mathscr{A}(P, X_j)$가 동형사상일 때이다. 특히 $p(j) = 1_{X_j}$인 $p$에 대해 $(X_j, p)$는 $X$의 곱이다.
7. (순서 맞바꾸기) $(P, p_1, p_2)$가 $X$와 $Y$의 곱인 것은 정확히 $(P, p_2, p_1)$이 $Y$와 $X$의 곱일 때이다. 이때 $(P, p_2, p_1)$에 대한 $\langle f_2, f_1 \rangle$은 $(P, p_1, p_2)$에 대한 $\langle f_1, f_2 \rangle$과 같다.
8. (곱이 없는 범주) $x \ne y$이고 $S = \{x, y\}$이면, $S$ 위의 [[small-categories-as-structures|이산 범주]]에서 $x$와 $y$의 곱은 없다.
:::

:::english
Categories and hom-sets are those of the item on categories; isomorphisms, inverses and $\cong$ are those of the item on isomorphisms in a category; terminal objects are those of the item on initial and terminal objects. Let $\mathscr{A}$ be a category.

**Binary products.** For objects $X$, $Y$, a triple $(P, p_1, p_2)$ of an object $P$ and morphisms $p_1 \in \mathscr{A}(P, X)$, $p_2 \in \mathscr{A}(P, Y)$ is a **product** of $X$ and $Y$ if for every object $A$ and all $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, Y)$ there is exactly one $h \in \mathscr{A}(A, P)$ with $p_1 \circ h = f_1$ and $p_2 \circ h = f_2$. The $p_k$ are the **projections**, and $h$ is written $\langle f_1, f_2 \rangle$ when the product is clear from context; these angle brackets denote a pairing of morphisms, not an inner product.

**Products of families.** For a set $I$, a function $X : I \to \operatorname{Ob}\mathscr{A}$ is a family of objects, with values $X_i$. A family of morphisms from $A$ to $X$ is a function $f : I \to \operatorname{Mor}\mathscr{A}$ with $f_i \in \mathscr{A}(A, X_i)$ for all $i$. A pair $(P, p)$ of an object and a family of morphisms from $P$ to $X$ is a **product** of $X$ if for every object $A$ and every family $f$ from $A$ to $X$ there is exactly one $h \in \mathscr{A}(A, P)$ with $p_i \circ h = f_i$ for all $i \in I$; it is written $\langle f_i \rangle_{i \in I}$.

The following hold. Statements (3)–(5) are written for binary products; the same statements hold for products of families with $(p_i)_{i \in I}$ in place of $p_1, p_2$.

1. (Binary products and families) $(P, p_1, p_2)$ is a product of $X$ and $Y$ if and only if $(P, p)$ with $p(1) = p_1$, $p(2) = p_2$ is a product of the family $\hat{X}$ on $\{1, 2\}$ with $\hat{X}_1 = X$, $\hat{X}_2 = Y$.
2. (Bijection of hom-sets) $(P, p_1, p_2)$ is a product of $X$ and $Y$ if and only if for every object $A$ the function $\Phi_A : \mathscr{A}(A, P) \to \mathscr{A}(A, X) \times \mathscr{A}(A, Y)$, $\Phi_A(h) = (p_1 \circ h, p_2 \circ h)$, is bijective; then $\Phi_A^{-1}(f_1, f_2) = \langle f_1, f_2 \rangle$.
3. (Computing with pairings) Let $(P, p_1, p_2)$ be a product of $X$ and $Y$.
   - (i) $p_1 \circ \langle f_1, f_2 \rangle = f_1$ and $p_2 \circ \langle f_1, f_2 \rangle = f_2$.
   - (ii) If $p_1 \circ h = p_1 \circ h'$ and $p_2 \circ h = p_2 \circ h'$, then $h = h'$. In particular $h = \langle p_1 \circ h, p_2 \circ h \rangle$.
   - (iii) $\langle p_1, p_2 \rangle = 1_P$.
   - (iv) For $g \in \mathscr{A}(B, A)$, $\langle f_1, f_2 \rangle \circ g = \langle f_1 \circ g, f_2 \circ g \rangle$.
4. (Uniqueness of products) If $(P, p_1, p_2)$ and $(Q, q_1, q_2)$ are both products of $X$ and $Y$, there is exactly one $u \in \mathscr{A}(Q, P)$ with $p_k \circ u = q_k$ for $k = 1, 2$; it is an isomorphism, and its inverse is the unique $v \in \mathscr{A}(P, Q)$ with $q_k \circ v = p_k$. Hence $P \cong Q$.
5. (Transport along isomorphisms) If $(P, p_1, p_2)$ is a product of $X$ and $Y$ and $u \in \mathscr{A}(Q, P)$ is an isomorphism, then $(Q, p_1 \circ u, p_2 \circ u)$ is a product of $X$ and $Y$. Together with (4), the products of $X$ and $Y$ are exactly these triples.
6. (Families with no or one member)
   - (i) If $I = \emptyset$, the only family and the only family of morphisms are the empty set, and $(P, \emptyset)$ is a product of the empty family if and only if $P$ is terminal.
   - (ii) If $I = \{j\}$, $(P, p)$ is a product of $X$ if and only if $p_j$ is an isomorphism. In particular $(X_j, p)$ with $p(j) = 1_{X_j}$ is a product.
7. (Swapping) $(P, p_1, p_2)$ is a product of $X$ and $Y$ if and only if $(P, p_2, p_1)$ is a product of $Y$ and $X$, and then the two pairings agree.
8. (No product) If $x \ne y$, then $x$ and $y$ have no product in the discrete category on $\{x, y\}$.
:::

## 직관

집합 $X \times Y$의 원소는 $X$의 원소와 $Y$의 원소의 쌍이고, 쌍은 두 성분으로 정확히 정해집니다. 범주에서는 원소 대신 사상으로 말합니다. $A$에서 $P$로의 사상 $h$가 "성분" $p_1 \circ h$와 $p_2 \circ h$로 정확히 정해지고, 거꾸로 어떤 성분의 쌍 $(f_1, f_2)$도 어떤 $h$의 성분이 되는 것이 곱의 조건입니다. (2)는 이것을 "$\Phi_A$가 전단사이다"로 적은 것이고, 직관적으로는 "$A$에서 $P$로 가는 사상은 $A$에서 $X$로 가는 사상과 $A$에서 $Y$로 가는 사상의 쌍과 같다"는 말입니다.

곱은 대상 $P$ 하나가 아니라 $P$와 두 사영을 함께 말합니다. 같은 대상 $P$라도 사영을 바꾸면 곱이 아닐 수 있고, 사영의 순서를 바꾸면 $Y$와 $X$의 곱이 됩니다((7)).

시작 대상이 동형사상 하나로 하나뿐이었던 것처럼, 곱도 동형사상 하나로 하나뿐입니다((4)). 증명의 열쇠는 (3)의 (ii), 곧 "$P$로 가는 두 사상은 성분이 같으면 같다"는 것입니다. 두 곱 사이를 갔다 오는 합성은 성분이 $1_P$와 같으므로 $1_P$입니다. 그래서 $X$와 $Y$의 곱은 늘 하나의 대상으로 정해지지는 않지만, 어떤 곱을 골라도 "곱으로서" 같은 것이 됩니다. 이 강의는 곱을 하나 골라 기호로 정해 두지 않고, "$(P, p_1, p_2)$가 $X$와 $Y$의 곱이다"라는 성질로만 말합니다.

족의 곱은 대상을 둘이 아니라 집합 $I$로 번호 붙인 만큼 모은 것입니다. $I$가 공집합이면 조건이 "$A$에서 $P$로의 사상이 정확히 하나"로 줄어들어 끝 대상이 됩니다((6)의 (i)). 수를 하나도 곱하지 않은 곱을 $1$로 두는 것과 같은 꼴로, 대상을 하나도 곱하지 않은 곱은 끝 대상입니다.

:::remark[(1)–(4)의 증명]
(1) $A$에서 $\hat{X}$로의 사상족 $f$는 [[function]]의 함수의 같음에 의해 두 값 $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, Y)$로 정해지고, 거꾸로 그런 두 사상이 주어지면 $1$에서의 값이 $f_1$, $2$에서의 값이 $f_2$인 사상족이 있다([[recursion-theorem|재귀 정리]]의 (1)). "모든 $i \in \{1, 2\}$에서 $p_i \circ h = f_i$"는 "$p_1 \circ h = f_1$이고 $p_2 \circ h = f_2$"이므로 두 정의의 조건은 같다.

(2) $\Phi_A$가 전사인 것은 $h$가 있다는 것이고, 단사인 것은 그런 $h$가 많아야 하나라는 것이다. 따라서 모든 $A$에서 $\Phi_A$가 전단사인 것은 곱의 정의와 같은 말이고, 그때 $\Phi_A(h) = (f_1, f_2)$인 $h$가 $\langle f_1, f_2 \rangle$이다.

(3) (i)은 정의이다. (ii) $f_1 = p_1 \circ h$, $f_2 = p_2 \circ h$로 두면 $h$와 $h'$은 둘 다 정의의 조건을 만족하므로 하나뿐이라는 것에서 $h = h'$이고, 그 하나가 $\langle p_1 \circ h, p_2 \circ h \rangle$이다. (iii) $k = 1, 2$에서 $p_k \circ 1_P = p_k$이므로 (ii)에 의해 $1_P = \langle p_1, p_2 \rangle$이다. (iv) $k = 1, 2$에서 $p_k \circ (\langle f_1, f_2 \rangle \circ g) = (p_k \circ \langle f_1, f_2 \rangle) \circ g = f_k \circ g$이므로 (ii)에 의해 $\langle f_1, f_2 \rangle \circ g = \langle f_1 \circ g, f_2 \circ g \rangle$이다.

(4) $(P, p_1, p_2)$가 곱이므로 $u = \langle q_1, q_2 \rangle$가 $p_k \circ u = q_k$인 하나뿐인 사상이고, $(Q, q_1, q_2)$가 곱이므로 $q_k \circ v = p_k$인 $v \in \mathscr{A}(P, Q)$가 하나뿐이다. $k = 1, 2$에서 $p_k \circ (u \circ v) = q_k \circ v = p_k = p_k \circ 1_P$이므로 (3)의 (ii)에 의해 $u \circ v = 1_P$이다. 같은 길로 $q_k \circ (v \circ u) = p_k \circ u = q_k = q_k \circ 1_Q$이므로 $v \circ u = 1_Q$이다.

족의 곱에서는 위의 각 증명에서 "$k = 1, 2$에서"를 "모든 $i \in I$에서"로 바꾸면 된다.
:::

:::remark[(5)–(8)의 증명]
(5) $A$가 대상이고 $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, Y)$라 하자. $h = u^{-1} \circ \langle f_1, f_2 \rangle$로 두면 $k = 1, 2$에서 $(p_k \circ u) \circ h = p_k \circ \langle f_1, f_2 \rangle = f_k$이다. $h' \in \mathscr{A}(A, Q)$도 $(p_k \circ u) \circ h' = f_k$($k = 1, 2$)를 만족하면 $p_k \circ (u \circ h) = p_k \circ (u \circ h')$이므로 (3)의 (ii)에 의해 $u \circ h = u \circ h'$이고, 왼쪽에 $u^{-1}$을 합성하면 $h = h'$이다. 둘째 문장에서, $(Q, q_1, q_2)$가 곱이면 (4)의 동형사상 $u$에 대해 $q_k = p_k \circ u$이다.

(6) (i) [[number-of-functions|함수의 개수]]의 (1)에 의해 $\emptyset$에서 $\operatorname{Ob}\mathscr{A}$로의 함수와 $\emptyset$에서 $\operatorname{Mor}\mathscr{A}$로의 함수는 둘 다 $\emptyset$ 하나뿐이다. 따라서 $A$에서 빈 족으로의 사상족은 $\emptyset$ 하나이고, "모든 $i \in \emptyset$에서 $p_i \circ h = f_i$"는 모든 $h$에서 성립한다. 그러므로 $(P, \emptyset)$가 곱인 것은 정확히 모든 대상 $A$에서 $\mathscr{A}(A, P)$의 원소가 정확히 하나일 때, 곧 $P$가 끝 대상일 때이다. (ii) $p_j$가 동형사상이라 하자. 사상족 $f$에 대해 $h = p_j^{-1} \circ f_j$는 $p_j \circ h = f_j$를 만족하고, $p_j \circ h' = f_j$이면 왼쪽에 $p_j^{-1}$을 합성해 $h' = p_j^{-1} \circ f_j$이다. 따라서 $(P, p)$는 곱이다. 특히 $1_{X_j}$는 동형사상이므로 $(X_j, p)$($p(j) = 1_{X_j}$)는 곱이다. 거꾸로 $(P, p)$가 곱이면, 두 곱 $(P, p)$와 $(X_j, p')$($p'(j) = 1_{X_j}$)에 (4)를 쓴다. $1_{X_j} \circ v = p_j$인 하나뿐인 $v \in \mathscr{A}(P, X_j)$는 $v = p_j$이고, (4)에 의해 이것은 동형사상이다.

(7) 정의의 조건 "$p_1 \circ h = f_1$이고 $p_2 \circ h = f_2$"와 "$p_2 \circ h = f_2$이고 $p_1 \circ h = f_1$"은 같은 조건이다.

(8) [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii)와 (1)에 의해, 이산 범주에서 $\mathscr{C}(a, b)$는 $a = b$일 때 $\{(a, a)\}$이고 $a \ne b$일 때 $\emptyset$이다. $(P, p_1, p_2)$가 $x$와 $y$의 곱이면 $p_1 \in \mathscr{C}(P, x)$이므로 $P = x$이고, $p_2 \in \mathscr{C}(P, y)$이므로 $P = y$이다. 이것은 $x \ne y$에 어긋난다.
:::

## 예시와 반례

:::example[끝 대상과의 곱]
$T$가 $\mathscr{A}$의 끝 대상이고 $X$가 대상이라 하고, $t_X$를 $\mathscr{A}(X, T)$의 하나뿐인 원소라 합시다. 그러면 $(X, 1_X, t_X)$는 $X$와 $T$의 곱입니다. $f_1 \in \mathscr{A}(A, X)$, $f_2 \in \mathscr{A}(A, T)$가 주어지면 $h \in \mathscr{A}(A, X)$에 대해 $1_X \circ h = f_1$인 것은 $h = f_1$뿐이고, $t_X \circ f_1$과 $f_2$는 둘 다 $\mathscr{A}(A, T)$의 원소이므로 같습니다. 따라서 $\langle f_1, f_2 \rangle = f_1$입니다. 곱하는 대상의 하나가 끝 대상이면 곱은 다른 하나와 동형입니다((4)).
:::

:::example[준순서의 범주에서 같은 두 대상의 곱]
준순서집합 $(S, \preceq)$와 $x \in S$에 대해, 범주 $\mathscr{C}_{\preceq}$에서 $(x, 1_x, 1_x)$는 $x$와 $x$의 곱입니다. $f_1, f_2 \in \mathscr{C}_{\preceq}(a, x)$이면 이 사상 집합의 원소가 하나뿐이므로 $f_1 = f_2$이고, $h = f_1$이 $1_x \circ h = f_1$, $1_x \circ h = f_2$를 만족하는 하나뿐인 사상입니다.
:::

:::counterexample[곱의 대상이 하나로 정해지지 않는 범주]
$x \ne y$이고 $S = \{x, y\}$라 하고, [[preorder|준순서]]의 (5)의 준순서 $S \times S$가 정하는 범주를 $\mathscr{C}$라 합시다. [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)에 의해 $\mathscr{C}$의 모든 사상 집합은 원소가 정확히 하나입니다. 그러면 $(x, (x, x), (x, y))$와 $(y, (y, x), (y, y))$는 둘 다 $x$와 $y$의 곱입니다. 예컨대 앞의 것에서 $f_1 \in \mathscr{C}(a, x)$, $f_2 \in \mathscr{C}(a, y)$가 주어지면 $\mathscr{C}(a, x)$의 하나뿐인 원소 $h$에 대해 $(x, x) \circ h$와 $f_1$은 둘 다 $\mathscr{C}(a, x)$의 원소이므로 같고, $(x, y) \circ h$와 $f_2$도 같습니다. 두 곱의 대상 $x$와 $y$는 서로 다른 대상입니다. 곱의 대상은 하나로 정해지지 않고, 정해지는 것은 동형인 것을 빼고서입니다((4)). 한편 두 대상의 이산 범주에서는 사상 집합이 비어 있어 곱이 아예 없습니다((8)).
:::

## 확인 질문

:::check[빈 범주에서 빈 족의 곱이 있는가?]
없습니다. (6)의 (i)에 의해 빈 족의 곱은 끝 대상이고, [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (4)의 (i)에 의해 빈 범주에는 끝 대상이 없습니다. 빈 족은 어느 범주에서나 하나 있지만, 그 곱이 있는지는 범주에 달려 있습니다.
:::

:::check[(P, p₁, p₂) 가 X 와 X 의 곱이면 ⟨p₂, p₁⟩ 은 어떤 사상인가?]
$s = \langle p_2, p_1 \rangle$은 $p_1 \circ s = p_2$이고 $p_2 \circ s = p_1$인 하나뿐인 $s \in \mathscr{A}(P, P)$, 곧 두 성분을 맞바꾸는 사상입니다. $p_1 \circ (s \circ s) = p_2 \circ s = p_1$이고 $p_2 \circ (s \circ s) = p_1 \circ s = p_2$이므로 (3)의 (ii)와 (iii)에 의해 $s \circ s = \langle p_1, p_2 \rangle = 1_P$입니다. 따라서 $s$는 동형사상이고 자기 자신이 그 역사상입니다.
:::
