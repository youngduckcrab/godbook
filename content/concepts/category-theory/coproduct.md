---
title: 쌍대곱
title_en: Coproduct
aliases: [범주의 쌍대곱, 쌍대사영, 합, coproduct, sum, coprojection, coproduct of a family]
kind: definition
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 두 대상 X, Y 의 쌍대곱은 대상 S 와 X, Y 에서 S 로 가는 두 쌍대사영 i₁, i₂ 로서, X 와 Y 에서 나가는 사상의 쌍마다 그것을 쌍대사영으로 나누는 S 에서의 사상 [f₁, f₂] 가 정확히 하나 있는 것이다. 쌍대곱은 반대 범주의 곱이고, 동형사상 하나로 하나뿐이며, 빈 족의 쌍대곱은 시작 대상이다. 준순서의 범주에서 쌍대곱은 상한이다.
requires: [function, injective-surjective-bijective, number-of-functions, recursion-theorem, cartesian-product, set-operations, power-set, real-order-axioms, divisibility, finite-set, least-common-multiple, category, isomorphism-in-a-category, opposite-and-product-category, monomorphism-and-epimorphism, preorder, small-categories-as-structures, partial-order, bounds-in-a-partially-ordered-set, initial-and-terminal-objects, product-in-a-category, products-in-ordered-sets]
sources:
  - ref: leinster-basic-category-theory
    loc: "5.2절 Colimits: definition and examples, Definition 5.2.1, pp.126–127, 소제목 Sums, Definition 5.2.2 와 Example 5.2.3, p.127, Example 5.2.6, p.128. 5장 Limits 머리말(5.1절 앞), p.107"
    checked: original
    note: "출처는 쌍대극한(colimit)을 반대 범주에서의 극한으로 정의하고(Definition 5.2.1 의 'a colimit of D is a limit of D^op'), 쌍대곱을 이산 범주 위의 쌍대극한으로 정의하며 sum 또는 coproduct 라 부른다(Definition 5.2.2). 이 항목은 아직 극한과 도식이 없으므로 쌍대곱을 사상으로 직접 정의하고, 출처의 그 정의(반대 범주에서의 극한)를 (1)로 진술했다. 쌍대사영(coprojection)이라는 이름과, 쌍대사영으로 나누는 사상이 하나뿐이라는 조건은 출처 Definition 5.2.1 의 끝 문단의 것이다. 출처는 그 사상을 f̄ 로 쓰고(Definition 5.2.1, Example 5.2.4), 이 항목의 [f₁, f₂] 는 이 사이트가 정한 기호이다. 이 사이트는 'sum' 의 우리말 '합'을 쓰지 않고 '쌍대곱'으로 부른다. 출처는 쌍대곱을 Σ, ∐, X₁ + ⋯ + Xₙ 으로 쓰고 n = 0 이면 0 으로 쓴다(Definition 5.2.2). 이 항목은 쌍대곱을 하나 골라 기호로 정하지 않는다. 빈 족의 쌍대곱이 정확히 시작 대상이라는 (7)의 (i)은 출처 Example 5.2.3 의 것이다. (10)은 출처 Example 5.2.6 의 첫 문장(순서집합에서 쌍대곱은 최소상계(join)이다)을 준순서로 넓힌 것이고, (10)의 (ii)는 Example 5.2.6 의 (ℝ, ≤) 의 join 이 sup 이라는 것과 같은 예, (iii)은 (P(S), ⊆) 의 합집합, (iv)는 (N, |) 의 lcm 과 같은 예이다. 출처 5장 머리말(5.1절 앞, p.107)도 두 자연수의 최소공배수를 나누어떨어짐 순서의 쌍대극한의 예로 든다. 출처의 N 은 0 을 품고 Example 5.2.6 은 (N, |) 에서 1 이 가장 작고 0 이 가장 크다고 적지만, 이 사이트의 ℕ 은 1 부터이다. 출처 Example 5.2.6 은 빈 족의 join 이 가장 작은 원소이고 (P(S), ⊆) 에서 그것이 ∅ 이라고 적으며, 확인 질문 '(𝒫(X), ⊆) 의 범주에서 빈 족의 쌍대곱은 무엇인가?' 가 같은 것을 다룬다. 예시 '자연수의 나누어떨어짐에서 4 와 6 의 쌍대곱'은 출처 Example 5.2.6 과 5장 머리말의 최소공배수와 같은 예이다. (9)의 범주(원소 둘인 집합 위의 이산 범주)는 출처 Remarks 5.1.2(a) 가 곱이 없는 예로 쓰는 범주와 같다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합 $\mathscr{A}(A, B)$는 [[category|범주]]의 것이고, 동형사상, 역사상 $u^{-1}$, $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 반대 범주 $\mathscr{A}^{\mathrm{op}}$와 그 합성 $\circ^{\mathrm{op}}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 시작 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 것이고, 곱, 대상의 족, 사상족, $\langle f_1, f_2 \rangle$은 [[product-in-a-category|범주의 곱]]의 것이다. 아래에서 $\mathscr{A}$는 범주이다.

**두 대상의 쌍대곱.** $X, Y \in \operatorname{Ob}\mathscr{A}$라 하자. 대상 $S$와 사상 $i_1 \in \mathscr{A}(X, S)$, $i_2 \in \mathscr{A}(Y, S)$의 세쌍 $(S, i_1, i_2)$가 $X$와 $Y$의 **쌍대곱**(coproduct)인 것은 정확히 모든 대상 $A$와 모든 $f_1 \in \mathscr{A}(X, A)$, $f_2 \in \mathscr{A}(Y, A)$에 대하여
$$
h \circ i_1 = f_1 \quad \text{이고} \quad h \circ i_2 = f_2
$$
인 $h \in \mathscr{A}(S, A)$가 정확히 하나 있을 때이다. $i_1$, $i_2$를 쌍대곱의 **쌍대사영**(coprojection)이라 하고, 이 $h$를 쌍대곱 $(S, i_1, i_2)$가 문맥에서 분명할 때 $[f_1, f_2]$로 쓴다. 이 대괄호는 사상의 짝이고 닫힌구간이 아니다.

**족의 쌍대곱.** $X : I \to \operatorname{Ob}\mathscr{A}$가 대상의 족이고 $A$가 대상일 때, 함수 $f : I \to \operatorname{Mor}\mathscr{A}$로서 모든 $i \in I$에서 $f_i = f(i) \in \mathscr{A}(X_i, A)$인 것을 $X$에서 $A$로의 **사상족**이라 한다. 대상 $S$와 $X$에서 $S$로의 사상족 $\iota$의 쌍 $(S, \iota)$가 $X$의 **쌍대곱**인 것은 정확히 모든 대상 $A$와 $X$에서 $A$로의 모든 사상족 $f$에 대하여 모든 $i \in I$에서 $h \circ \iota_i = f_i$인 $h \in \mathscr{A}(S, A)$가 정확히 하나 있을 때이다. 이 $h$를 $[f_i]_{i \in I}$로 쓰고, $\iota_i$를 쌍대사영이라 한다.

다음이 성립한다. (4)–(6)은 두 대상의 쌍대곱에 대해 적고, 족의 쌍대곱에 대해서도 $i_1, i_2$를 $(\iota_i)_{i \in I}$로, "$k = 1, 2$에서"를 "모든 $i \in I$에서"로 바꾼 같은 진술이 성립한다.

1. (반대 범주의 곱) $(S, i_1, i_2)$가 $\mathscr{A}$에서 $X$와 $Y$의 쌍대곱인 것은 정확히 같은 세쌍 $(S, i_1, i_2)$가 $\mathscr{A}^{\mathrm{op}}$에서 $X$와 $Y$의 곱일 때이다. 이때 $f_1 \in \mathscr{A}(X, A)$, $f_2 \in \mathscr{A}(Y, A)$에 대하여 $\mathscr{A}$에서의 $[f_1, f_2]$는 $\mathscr{A}^{\mathrm{op}}$에서의 $\langle f_1, f_2 \rangle$과 같은 사상이다. 족에 대해서도, $X$에서 $A$로의 $\mathscr{A}$의 사상족은 $A$에서 $X$로의 $\mathscr{A}^{\mathrm{op}}$의 사상족과 같은 것이고, $(S, \iota)$가 $\mathscr{A}$에서 $X$의 쌍대곱인 것은 정확히 $\mathscr{A}^{\mathrm{op}}$에서 $X$의 곱일 때이며, $[f_i]_{i \in I}$는 $\mathscr{A}^{\mathrm{op}}$에서의 $\langle f_i \rangle_{i \in I}$와 같다.
2. (두 대상과 족) $\hat{X}$가 $\{1, 2\}$ 위의 대상의 족으로서 $\hat{X}_1 = X$, $\hat{X}_2 = Y$인 것이라 하자. $(S, i_1, i_2)$가 $X$와 $Y$의 쌍대곱인 것은 정확히 $\iota(1) = i_1$, $\iota(2) = i_2$인 사상족 $\iota$에 대해 $(S, \iota)$가 $\hat{X}$의 쌍대곱일 때이다.
3. (사상 집합의 전단사) $(S, i_1, i_2)$가 $X$와 $Y$의 쌍대곱인 것은 정확히 모든 대상 $A$에서 함수
   $$
   \begin{gathered}
   \Psi_A : \mathscr{A}(S, A) \to {} \\
   \mathscr{A}(X, A) \times \mathscr{A}(Y, A), \\
   \Psi_A(h) = (h \circ i_1, h \circ i_2)
   \end{gathered}
   $$
   가 전단사일 때이다. 이때 $\Psi_A^{-1}(f_1, f_2) = [f_1, f_2]$이다.
4. (짝의 계산) $(S, i_1, i_2)$가 $X$와 $Y$의 쌍대곱이고 $f_1 \in \mathscr{A}(X, A)$, $f_2 \in \mathscr{A}(Y, A)$라 하자.
   - (i) $[f_1, f_2] \circ i_1 = f_1$이고 $[f_1, f_2] \circ i_2 = f_2$이다.
   - (ii) $h, h' \in \mathscr{A}(S, A)$이고 $h \circ i_1 = h' \circ i_1$, $h \circ i_2 = h' \circ i_2$이면 $h = h'$이다. 특히 $h = [h \circ i_1, h \circ i_2]$이다.
   - (iii) $[i_1, i_2] = 1_S$이다.
   - (iv) $g \in \mathscr{A}(A, B)$이면 $g \circ [f_1, f_2] = [g \circ f_1, g \circ f_2]$이다.
5. (쌍대곱의 유일성) $(S, i_1, i_2)$와 $(T, j_1, j_2)$가 둘 다 $X$와 $Y$의 쌍대곱이라 하자. $k = 1, 2$에서 $u \circ i_k = j_k$인 $u \in \mathscr{A}(S, T)$는 하나뿐이고, $u$는 동형사상이며, 그 역사상은 $k = 1, 2$에서 $v \circ j_k = i_k$인 하나뿐인 $v \in \mathscr{A}(T, S)$이다. 따라서 $S \cong T$이다.
6. (동형사상으로 옮기기) $(S, i_1, i_2)$가 $X$와 $Y$의 쌍대곱이고 $u \in \mathscr{A}(S, T)$가 동형사상이면 $(T, u \circ i_1, u \circ i_2)$도 $X$와 $Y$의 쌍대곱이다. (5)와 함께, $X$와 $Y$의 쌍대곱은 정확히 동형사상 $u \in \mathscr{A}(S, T)$에 대한 $(T, u \circ i_1, u \circ i_2)$들이다.
7. (원소가 없거나 하나인 족)
   - (i) $I = \emptyset$이면 $(S, \emptyset)$가 빈 족의 쌍대곱인 것은 정확히 $S$가 $\mathscr{A}$의 시작 대상일 때이다.
   - (ii) $I = \{j\}$이면 $(S, \iota)$가 $X$의 쌍대곱인 것은 정확히 $\iota_j \in \mathscr{A}(X_j, S)$가 동형사상일 때이다. 특히 $\iota(j) = 1_{X_j}$인 $\iota$에 대해 $(X_j, \iota)$는 $X$의 쌍대곱이다.
8. (순서 맞바꾸기) $(S, i_1, i_2)$가 $X$와 $Y$의 쌍대곱인 것은 정확히 $(S, i_2, i_1)$이 $Y$와 $X$의 쌍대곱일 때이다. 이때 $(S, i_2, i_1)$에 대한 $[f_2, f_1]$은 $(S, i_1, i_2)$에 대한 $[f_1, f_2]$와 같다.
9. (쌍대곱이 없는 범주) $x \ne y$이고 $S_0 = \{x, y\}$이면, $S_0$ 위의 [[small-categories-as-structures|이산 범주]]에서 $x$와 $y$의 쌍대곱은 없다.
10. (준순서) $(S_0, \preceq)$가 [[preorder|준순서]]집합이고 $\mathscr{C}_{\preceq}$가 그것이 정하는 범주이며 $X : I \to S_0$이 대상의 족이고 $x_i = X(i)$라 하자.
    - (i) $z \in S_0$을 대상으로 하는 $X$의 쌍대곱이 있는 것은 정확히 모든 $i \in I$에서 $x_i \preceq z$이고, 모든 $i \in I$에서 $x_i \preceq a$인 모든 $a \in S_0$에서 $z \preceq a$일 때이다. 이때 쌍대곱은 쌍대사영 $\iota_i = (x_i, z)$로 된 것 하나이다. $\preceq$가 부분순서이면 이것은 정확히 $z = \sup\{x_i : i \in I\}$일 때이고([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]), $I = \emptyset$이면 $z$가 $S_0$의 최소 원소일 때이다.
    - (ii) $(\mathbb{R}, \le)$의 범주에서 실수 $x$, $y$의 쌍대곱의 대상은 $x$와 $y$ 가운데 큰 것 $\max\{x, y\}$뿐이다.
    - (iii) $X_0$이 집합이면 $(\mathscr{P}(X_0), \subseteq)$의 범주에서 $A, B \in \mathscr{P}(X_0)$의 쌍대곱의 대상은 $A \cup B$뿐이다.
    - (iv) 나누어떨어짐 $\mid$를 $\mathbb{N}$으로 제한한 준순서가 정하는 범주에서 자연수 $a$, $b$의 쌍대곱의 대상은 [[least-common-multiple|최소공배수]] $\operatorname{lcm}(a, b)$뿐이다.
:::

:::english
Categories and hom-sets are those of the item on categories; isomorphisms are those of the item on isomorphisms; the opposite category $\mathscr{A}^{\mathrm{op}}$ and its composition $\circ^{\mathrm{op}}$ are those of the item on opposite and product categories; products, families and $\langle f_1, f_2 \rangle$ are those of the item on products in a category. Let $\mathscr{A}$ be a category.

**Binary coproducts.** For objects $X$, $Y$, a triple $(S, i_1, i_2)$ of an object $S$ and morphisms $i_1 \in \mathscr{A}(X, S)$, $i_2 \in \mathscr{A}(Y, S)$ is a **coproduct** of $X$ and $Y$ if for every object $A$ and all $f_1 \in \mathscr{A}(X, A)$, $f_2 \in \mathscr{A}(Y, A)$ there is exactly one $h \in \mathscr{A}(S, A)$ with $h \circ i_1 = f_1$ and $h \circ i_2 = f_2$. The $i_k$ are the **coprojections**, and $h$ is written $[f_1, f_2]$ (a copairing of morphisms, not a closed interval).

**Coproducts of families.** For a family of objects $X : I \to \operatorname{Ob}\mathscr{A}$ and an object $A$, a family of morphisms from $X$ to $A$ is a function $f : I \to \operatorname{Mor}\mathscr{A}$ with $f_i \in \mathscr{A}(X_i, A)$. A pair $(S, \iota)$ is a **coproduct** of $X$ if for every $A$ and every family $f$ from $X$ to $A$ there is exactly one $h \in \mathscr{A}(S, A)$ with $h \circ \iota_i = f_i$ for all $i$; it is written $[f_i]_{i \in I}$.

The following hold; (4)–(6) are stated for binary coproducts and hold likewise for families.

1. (Products in the opposite category) $(S, i_1, i_2)$ is a coproduct of $X$ and $Y$ in $\mathscr{A}$ if and only if the same triple is a product of $X$ and $Y$ in $\mathscr{A}^{\mathrm{op}}$, and then $[f_1, f_2]$ in $\mathscr{A}$ is $\langle f_1, f_2 \rangle$ in $\mathscr{A}^{\mathrm{op}}$. The same holds for families.
2. (Binary coproducts and families) $(S, i_1, i_2)$ is a coproduct of $X$ and $Y$ if and only if $(S, \iota)$ with $\iota(1) = i_1$, $\iota(2) = i_2$ is a coproduct of the family $\hat{X}$ on $\{1, 2\}$.
3. (Bijection of hom-sets) $(S, i_1, i_2)$ is a coproduct if and only if for every object $A$ the function $\Psi_A(h) = (h \circ i_1, h \circ i_2)$ from $\mathscr{A}(S, A)$ to $\mathscr{A}(X, A) \times \mathscr{A}(Y, A)$ is bijective; then $\Psi_A^{-1}(f_1, f_2) = [f_1, f_2]$.
4. (Computing with copairings) (i) $[f_1, f_2] \circ i_k = f_k$. (ii) If $h \circ i_k = h' \circ i_k$ for $k = 1, 2$, then $h = h'$; in particular $h = [h \circ i_1, h \circ i_2]$. (iii) $[i_1, i_2] = 1_S$. (iv) $g \circ [f_1, f_2] = [g \circ f_1, g \circ f_2]$.
5. (Uniqueness) If $(S, i_1, i_2)$ and $(T, j_1, j_2)$ are coproducts of $X$ and $Y$, there is exactly one $u \in \mathscr{A}(S, T)$ with $u \circ i_k = j_k$; it is an isomorphism whose inverse is the unique $v \in \mathscr{A}(T, S)$ with $v \circ j_k = i_k$.
6. (Transport) If $u \in \mathscr{A}(S, T)$ is an isomorphism, $(T, u \circ i_1, u \circ i_2)$ is a coproduct; together with (5) these are all the coproducts.
7. (Families with no or one member) (i) $(S, \emptyset)$ is a coproduct of the empty family if and only if $S$ is initial. (ii) For $I = \{j\}$, $(S, \iota)$ is a coproduct if and only if $\iota_j$ is an isomorphism.
8. (Swapping) $(S, i_1, i_2)$ is a coproduct of $X$ and $Y$ if and only if $(S, i_2, i_1)$ is a coproduct of $Y$ and $X$, and the copairings agree.
9. (No coproduct) If $x \ne y$, then $x$ and $y$ have no coproduct in the discrete category on $\{x, y\}$.
10. (Preorders) (i) In $\mathscr{C}_{\preceq}$, there is a coproduct of $X$ with object $z$ if and only if $x_i \preceq z$ for all $i$ and $z \preceq a$ for every $a$ with $x_i \preceq a$ for all $i$; for a partial order this means $z = \sup\{x_i : i \in I\}$, and for $I = \emptyset$ that $z$ is the least element. (ii) In $(\mathbb{R}, \le)$ the only object of a coproduct of $x$, $y$ is $\max\{x, y\}$. (iii) In $(\mathscr{P}(X_0), \subseteq)$ it is $A \cup B$. (iv) For divisibility on $\mathbb{N}$ it is $\operatorname{lcm}(a, b)$.
:::

## 직관

곱이 "$A$에서 $P$로 가는 사상은 $X$로 가는 사상과 $Y$로 가는 사상의 쌍과 같다"였다면, 쌍대곱은 화살표를 모두 거꾸로 하여 "$S$에서 $A$로 가는 사상은 $X$에서 나가는 사상과 $Y$에서 나가는 사상의 쌍과 같다"는 것입니다((3)). 집합으로 생각하면, $X$와 $Y$를 겹치지 않게 나란히 놓은 집합 위의 함수는 $X$ 쪽에서의 값과 $Y$ 쪽에서의 값을 따로 정하면 정확히 하나로 정해집니다.

화살표를 거꾸로 한다는 것은 정확히 반대 범주로 옮긴다는 말입니다((1)). 그래서 곱의 정의만으로 증명한 사실은 반대 범주에 쓰면 그대로 쌍대곱의 사실이 됩니다. 쌍대곱은 동형사상 하나로 하나뿐이고((5)), 빈 족의 쌍대곱은 끝 대상 대신 시작 대상이며((7)의 (i)), 짝의 계산 규칙은 합성의 순서만 바뀝니다((4)). 다만 같은 범주에서 곱이 있다고 쌍대곱이 있는 것은 아닙니다. 두 개념은 서로 다른 범주 $\mathscr{A}$와 $\mathscr{A}^{\mathrm{op}}$의 곱이기 때문입니다.

준순서의 범주에서 곱이 "둘 다의 아래에 있는 것 가운데 가장 위"였듯이 쌍대곱은 "둘 다의 위에 있는 것 가운데 가장 아래"입니다((10)). 실수에서는 큰 쪽, 부분집합에서는 합집합, 자연수의 나누어떨어짐에서는 최소공배수입니다.

:::remark[(1)–(4)의 증명]
(1) [[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)에 의해 $\mathscr{A}^{\mathrm{op}}(B, C) = \mathscr{A}(C, B)$이다. 따라서 $i_1 \in \mathscr{A}(X, S)$는 $\mathscr{A}^{\mathrm{op}}(S, X)$의 원소이고, $f_1 \in \mathscr{A}(X, A)$는 $\mathscr{A}^{\mathrm{op}}(A, X)$의 원소이며, $h \in \mathscr{A}(S, A)$는 $\mathscr{A}^{\mathrm{op}}(A, S)$의 원소이다. $i_2$, $f_2$도 같다. 반대 범주의 합성의 정의에 의해 $i_k \circ^{\mathrm{op}} h = h \circ i_k$이다. 그러므로 "$\mathscr{A}^{\mathrm{op}}$의 모든 대상 $A$와 모든 $f_1 \in \mathscr{A}^{\mathrm{op}}(A, X)$, $f_2 \in \mathscr{A}^{\mathrm{op}}(A, Y)$에 대하여 $i_1 \circ^{\mathrm{op}} h = f_1$, $i_2 \circ^{\mathrm{op}} h = f_2$인 $h \in \mathscr{A}^{\mathrm{op}}(A, S)$가 정확히 하나 있다"는 쌍대곱의 정의의 조건과 글자 그대로 같은 조건이고, 그 하나뿐인 $h$가 두 쪽에서 같은 사상이다. 족에 대해서는, $f_i \in \mathscr{A}(X_i, A)$와 $f_i \in \mathscr{A}^{\mathrm{op}}(A, X_i)$가 같은 말이므로 두 쪽의 사상족이 같고, 위와 같은 길로 두 정의의 조건이 같다.

(2)–(4)는 [[product-in-a-category|범주의 곱]]의 (1)–(3)을 $\mathscr{A}^{\mathrm{op}}$에 쓰고 (1)로 옮긴 것이다. (2)에서 $\mathscr{A}^{\mathrm{op}}$의 대상의 족은 $\mathscr{A}$의 대상의 족과 같다($\operatorname{Ob}\mathscr{A}^{\mathrm{op}} = \operatorname{Ob}\mathscr{A}$). (3)에서 곱의 항목의 (2)의 함수 $\Phi_A$를 $\mathscr{A}^{\mathrm{op}}$에서 만들면 정의역은 $\mathscr{A}^{\mathrm{op}}(A, S) = \mathscr{A}(S, A)$, 공역은 $\mathscr{A}(X, A) \times \mathscr{A}(Y, A)$이고 값은 $(i_1 \circ^{\mathrm{op}} h, i_2 \circ^{\mathrm{op}} h) = (h \circ i_1, h \circ i_2)$이므로 $\Phi_A$는 $\Psi_A$와 같은 함수이다. (4)의 (i)–(iii)은 곱의 항목의 (3)의 (i)–(iii)에서 $p_k \circ^{\mathrm{op}} h = h \circ p_k$로 읽은 것이고, $\mathscr{A}^{\mathrm{op}}$의 항등사상은 $\mathscr{A}$의 것과 같다. (iv) $g \in \mathscr{A}(A, B) = \mathscr{A}^{\mathrm{op}}(B, A)$에 곱의 항목의 (3)의 (iv)를 쓰면 $\mathscr{A}^{\mathrm{op}}$에서 $\langle f_1, f_2 \rangle \circ^{\mathrm{op}} g = \langle f_1 \circ^{\mathrm{op}} g, f_2 \circ^{\mathrm{op}} g \rangle$이고, 이것을 $\mathscr{A}$의 합성으로 쓰면 $g \circ [f_1, f_2] = [g \circ f_1, g \circ f_2]$이다.
:::

:::remark[(5)–(10)의 증명]
(5) (1)에 의해 $(S, i_1, i_2)$와 $(T, j_1, j_2)$는 $\mathscr{A}^{\mathrm{op}}$에서 $X$와 $Y$의 곱이다. [[product-in-a-category|범주의 곱]]의 (4)를 $\mathscr{A}^{\mathrm{op}}$에서 $P = S$, $p_k = i_k$, $Q = T$, $q_k = j_k$로 쓴다. 그러면 $i_k \circ^{\mathrm{op}} u = j_k$, 곧 $u \circ i_k = j_k$인 $u \in \mathscr{A}^{\mathrm{op}}(T, S) = \mathscr{A}(S, T)$가 하나뿐이고, $u$는 $\mathscr{A}^{\mathrm{op}}$의 동형사상이며, 그 역사상은 $j_k \circ^{\mathrm{op}} v = i_k$, 곧 $v \circ j_k = i_k$인 하나뿐인 $v \in \mathscr{A}^{\mathrm{op}}(S, T) = \mathscr{A}(T, S)$이다. [[opposite-and-product-category|반대 범주와 곱 범주]]의 (3)에 의해 $u$는 $\mathscr{A}$에서도 동형사상이고 역사상은 같은 $v$이다.

(6) $u \in \mathscr{A}(S, T) = \mathscr{A}^{\mathrm{op}}(T, S)$는 같은 항목의 (3)에 의해 $\mathscr{A}^{\mathrm{op}}$의 동형사상이다. 곱의 항목의 (5)를 $\mathscr{A}^{\mathrm{op}}$에서 $P = S$, $Q = T$로 쓰면 $(T, i_1 \circ^{\mathrm{op}} u, i_2 \circ^{\mathrm{op}} u) = (T, u \circ i_1, u \circ i_2)$가 $\mathscr{A}^{\mathrm{op}}$에서 곱이고, (1)에 의해 $\mathscr{A}$에서 쌍대곱이다. 둘째 문장에서, $(T, j_1, j_2)$가 쌍대곱이면 (5)의 동형사상 $u$에 대해 $j_k = u \circ i_k$이다.

(7) (i) (1)에 의해 $(S, \emptyset)$가 빈 족의 쌍대곱인 것은 정확히 $\mathscr{A}^{\mathrm{op}}$에서 빈 족의 곱일 때이고, 곱의 항목의 (6)의 (i)에 의해 이것은 $S$가 $\mathscr{A}^{\mathrm{op}}$의 끝 대상일 때이다. [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (3)의 (i)에 의해 이것은 $S$가 $\mathscr{A}$의 시작 대상일 때이다. (ii) 곱의 항목의 (6)의 (ii)를 $\mathscr{A}^{\mathrm{op}}$에 쓰고, $\iota_j$가 $\mathscr{A}^{\mathrm{op}}$의 동형사상인 것은 정확히 $\mathscr{A}$의 동형사상일 때라는 것(반대 범주의 항목의 (3))을 쓴다.

(8) 정의의 조건 "$h \circ i_1 = f_1$이고 $h \circ i_2 = f_2$"와 "$h \circ i_2 = f_2$이고 $h \circ i_1 = f_1$"은 같은 조건이다.

(9) [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (ii)와 (1)에 의해, 이산 범주에서 $\mathscr{C}(a, b)$는 $a = b$일 때 $\{(a, a)\}$이고 $a \ne b$일 때 $\emptyset$이다. $(S, i_1, i_2)$가 $x$와 $y$의 쌍대곱이면 $i_1 \in \mathscr{C}(x, S)$이므로 $S = x$이고, $i_2 \in \mathscr{C}(y, S)$이므로 $S = y$이다. 이것은 $x \ne y$에 어긋난다.

(10) (i) 준순서와 모노이드가 정하는 범주의 (1)에 의해 $\mathscr{C}_{\preceq}(u, v)$는 $u \preceq v$일 때 $\{(u, v)\}$이고 그렇지 않을 때 $\emptyset$이다. $(z, \iota)$가 쌍대곱이면 모든 $i$에서 $\iota_i \in \mathscr{C}_{\preceq}(x_i, z)$이므로 $x_i \preceq z$이고 $\iota_i = (x_i, z)$이다. 모든 $i$에서 $x_i \preceq a$이면 $i$에서의 값이 $(x_i, a)$인 함수는 $X$에서 $a$로의 사상족이므로 정의에 의해 $\mathscr{C}_{\preceq}(z, a)$에 원소가 있고, $z \preceq a$이다. 거꾸로 두 조건이 성립한다고 하자. $X$에서 $a$로의 사상족 $f$가 주어지면 모든 $i$에서 $\mathscr{C}_{\preceq}(x_i, a) \ne \emptyset$이므로 $x_i \preceq a$이고, 따라서 $z \preceq a$이며 $h = (z, a)$가 $\mathscr{C}_{\preceq}(z, a)$의 하나뿐인 원소이다. $h \circ (x_i, z)$와 $f_i$는 둘 다 $\mathscr{C}_{\preceq}(x_i, a)$의 원소이므로 같다. 따라서 $(z, \iota)$는 쌍대곱이고, 그런 $h$는 하나뿐이다.

$\preceq$가 부분순서이고 $E = \{x_i : i \in I\}$이면, 첫 조건은 "$z$가 $E$의 상계이다"이고 둘째 조건은 "$E$의 모든 상계 $a$에서 $z \preceq a$이다"이므로, 둘을 합하면 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 정의의 "$z$가 $E$의 상한이다"이다. 같은 항목의 (7)에 의해 $\emptyset$의 상한이 있는 것은 정확히 $S_0$의 최소 원소가 있을 때이고 $\sup \emptyset = \min S_0$이다. 같은 항목의 (2)에 의해 상한은 있으면 하나뿐이다.

(ii) [[partial-order|부분순서와 전순서]]의 (6)의 (ii)에 의해 $\le$는 $\mathbb{R}$ 위의 전순서이다. $x \le y$이면 $y$는 $\{x, y\}$의 원소이자 상계이므로 최대 원소이고, 그렇지 않으면 $y \le x$이므로 $x$가 최대 원소이다. 이 최대 원소를 $\max\{x, y\}$로 쓴다. 상계와 최대 원소의 항목의 (4)에 의해 $\sup\{x, y\} = \max\{x, y\}$이고, (i)에 의해 이것이 쌍대곱의 대상의 전부이다.

(iii) $A \cup B \in \mathscr{P}(X_0)$이고 $A \subseteq A \cup B$, $B \subseteq A \cup B$이다. $C \in \mathscr{P}(X_0)$가 $A \subseteq C$, $B \subseteq C$를 만족하면 $A \cup B$의 모든 원소는 $A$나 $B$에 속하므로 $C$에 속하고, $A \cup B \subseteq C$이다([[set-operations|집합 연산]]). 따라서 $A \cup B = \sup\{A, B\}$이고, (i)에 의해 이것이 쌍대곱의 대상의 전부이다.

(iv) $\ell = \operatorname{lcm}(a, b)$라 하자. $\{a, b\}$는 $\mathbb{N}$의 공집합이 아닌 유한 부분집합이다. [[least-common-multiple|최소공배수]]의 (2)에 의해 $a \mid \ell$, $b \mid \ell$이고, 자연수 $c$가 $a \mid c$, $b \mid c$를 만족하면 $\ell \mid c$이다. 따라서 (i)의 두 조건이 성립하고 $\ell$은 쌍대곱의 대상이다. $z \in \mathbb{N}$도 쌍대곱의 대상이라 하자. 첫 조건에 의해 $a \mid z$, $b \mid z$이므로 최소공배수의 (1)에 의해 $\ell \le z$이다. 둘째 조건을 $\ell$에 쓰면 $z \mid \ell$이므로 $\ell = zk$인 정수 $k$가 있다. $k \le 0$이면 $z \ge 1$이므로 $\ell = zk \le 0$이 되어 $\ell \ge 1$에 어긋나므로 $k \ge 1$이고, $\ell - z = z(k - 1) \ge 0$이다. 곧 $z \le \ell$이다. [[partial-order|부분순서와 전순서]]의 (6)의 (i)에 의해 $\le$는 반대칭적이므로 $z = \ell$이다.
:::

## 예시와 반례

:::example[시작 대상과의 쌍대곱]
$I_0$이 $\mathscr{A}$의 시작 대상이고 $X$가 대상이라 하고, $e_X$를 $\mathscr{A}(I_0, X)$의 하나뿐인 원소라 합시다. 그러면 $(X, 1_X, e_X)$는 $X$와 $I_0$의 쌍대곱입니다. $f_1 \in \mathscr{A}(X, A)$, $f_2 \in \mathscr{A}(I_0, A)$가 주어지면 $h \in \mathscr{A}(X, A)$에 대해 $h \circ 1_X = f_1$인 것은 $h = f_1$뿐이고, $f_1 \circ e_X$와 $f_2$는 둘 다 $\mathscr{A}(I_0, A)$의 원소이므로 같습니다. 따라서 $[f_1, f_2] = f_1$입니다. 이것은 [[product-in-a-category|범주의 곱]]의 예시 '끝 대상과의 곱'을 $\mathscr{A}^{\mathrm{op}}$에서 읽은 것과 같습니다.
:::

:::example[자연수의 나누어떨어짐에서 4 와 6 의 쌍대곱]
나누어떨어짐을 $\mathbb{N}$으로 제한한 준순서의 범주에서 $\operatorname{lcm}(4, 6) = 12$입니다. (10)의 (iv)에 의해 $4$와 $6$의 쌍대곱은 $(12, (4, 12), (6, 12))$ 하나입니다. 자연수 $a$가 $4 \mid a$, $6 \mid a$를 만족하면 $[(4, a), (6, a)] = (12, a)$이고, 이것은 $12 \mid a$라는 사실입니다. 같은 범주에서 $4$와 $6$의 곱은 $(2, (2, 4), (2, 6))$입니다([[products-in-ordered-sets|준순서의 범주에서의 곱과 하한]]의 (3)의 (iv)).
:::

:::counterexample[곱은 있고 쌍대곱은 없는 순서]
$S_0 = \{x, y, c\}$가 서로 다른 세 원소의 집합이고, $\preceq$가 같음 $\{(s, s) : s \in S_0\}$에 $(c, x)$, $(c, y)$를 더한 관계라 합시다. 이것은 부분순서입니다(같지 않은 두 원소 $u \preceq v$에서 $u$는 늘 $c$이고 $v$는 $c$가 아니므로 추이성과 반대칭성이 성립합니다). $x$와 $y$의 둘 다의 아래에 있는 원소는 $c$뿐이므로 $\inf\{x, y\} = c$이고, [[products-in-ordered-sets|준순서의 범주에서의 곱과 하한]]의 (2)에 의해 $x$와 $y$의 곱은 $(c, (c, x), (c, y))$입니다. 그러나 $x \preceq a$이고 $y \preceq a$인 원소 $a$는 없습니다($x$의 위에는 $x$뿐이고 $y$의 위에는 $y$뿐입니다). 따라서 $\{x, y\}$는 상계가 없고, (10)의 (i)에 의해 $x$와 $y$의 쌍대곱은 없습니다.
:::

## 확인 질문

:::check[(𝒫(X), ⊆) 의 범주에서 빈 족의 쌍대곱은 무엇인가?]
$\emptyset$입니다. (10)의 (i)에 의해 빈 족의 쌍대곱의 대상은 $\mathscr{P}(X)$의 최소 원소이고, [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)의 (i)에 의해 그것은 $\emptyset$입니다. (7)의 (i)로 보면, $\emptyset$이 이 범주의 시작 대상이라는 것과 같은 말입니다.
:::

:::check[X 와 X 의 쌍대곱에서 두 항등사상의 짝은 어떤 사상인가?]
$X$와 $X$의 쌍대곱 $(S, i_1, i_2)$에서 $[1_X, 1_X]$는 $[1_X, 1_X] \circ i_1 = 1_X$이고 $[1_X, 1_X] \circ i_2 = 1_X$인 하나뿐인 $\mathscr{A}(S, X)$의 원소입니다. 곧 $[1_X, 1_X]$는 $i_1$의 왼쪽 역이자 $i_2$의 왼쪽 역입니다. 따라서 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 (4)의 (i)에 의해 두 쌍대사영 $i_1$, $i_2$는 모노사상입니다.
:::
