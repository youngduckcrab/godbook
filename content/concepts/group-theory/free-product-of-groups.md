---
title: 자유곱
title_en: Free Product of Two Groups
aliases: [두 군의 자유곱, 군의 쌍대곱, 자유곱의 보편 성질, free product, coproduct of groups, free product of groups]
kind: definition
field: group-theory
msc: ["20E06", "18A30"]
level: undergrad
summary: 두 군 A 와 B 의 자유곱은 두 군의 곱셈표만을 관계로 하는 표시로 정한 군이다. A 와 B 는 이 군에 단사로 들어가고, 자유곱에서 나가는 준동형은 A 에서 나가는 준동형과 B 에서 나가는 준동형을 하나씩 정하는 것과 같다. 이 성질이 자유곱을 동형까지 하나로 정한다. 두 군의 표시를 합치면 자유곱의 표시가 되고, 두 자유군의 자유곱은 자유군이며, 직곱은 자유곱의 몫군이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, cartesian-product, finite-set, number-of-elements-is-unique, disjoint-union-count, group, subgroup, normal-subgroup, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, finite-product-in-a-group, subgroup-generated-by-a-subset, quotient-group, canonical-homomorphism, external-direct-product, number-groups, order-of-an-element, power-in-a-group, symmetric-group, cycle-permutation, category, categories-of-structures, isomorphism-in-a-category, coproduct, free-monoid, free-group, universal-property-of-free-groups, free-basis-of-a-group, rank-of-a-free-group, normal-closure, group-presentation, every-group-has-a-presentation, changing-a-presentation, presentations-of-abelian-group-examples]
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, 식 (4.1)과 그 앞뒤, p. 10"
    checked: original
    note: "출처는 첨자 집합 J 의 군들에 대하여, 준동형 φ 에 φ∘φ_j 들을 대응시키는 함수가 모든 군 H 에서 전단사인 군을 'coproduct (or free product)' 라 하고 기호 ⨿ 를 쓴다. 두 군일 때 (2)와 같은 조건이다. 만드는 방법은 다른 책을 가리킨다. 이어서 각 군이 자유곱의 부분군으로 들어 있다는 것((1)), 표시의 생성원과 관계를 각각 합친 것이 자유곱의 표시라는 것((7)), 자유곱에서 직곱으로 가는 준동형이 있다는 것((10)의 첫 문장)을 적는다. 이 항목은 곱셈표 표시로 군을 먼저 만들고 두 군의 경우만 다룬다."
  - ref: mathlib4-free-groups
    loc: "CoprodI.lean:90–97 (Rel, CoprodI), 116–118 (of), 137–153 (lift), 172–177 (of_leftInverse, of_injective), 193–197 (mclosure_iUnion_range_of), 253–257 (range_eq_iSup), 911–926 (FreeGroupBasis.coprodI 와 그 따름); PresentedGroup.lean:234–253 (coprodPresentations)"
    checked: original
    note: "출처는 모노이드의 족의 자유곱을 꼬리표 붙은 원소 전체 위의 자유 모노이드의 몫으로 만든다. 나누는 관계는 꼬리표 붙은 항등원을 지우는 것과 꼬리표가 같은 두 원소를 곱하는 것 둘이고, 주석에서 이것을 'categorical coproduct' 라 부른다. lift 는 (2)의 대응이 전단사라는 것이고, of_injective 는 (1)의 단사를 한쪽을 항등함수로 하는 준동형으로 보인다. FreeGroupBasis.coprodI 는 자유 기저들의 합이 자유곱의 자유 기저라는 것으로 (8)의 (i)이고, coprodPresentations 는 (7)에 해당한다. mclosure_iUnion_range_of 는 (1)의 생성에, range_eq_iSup 은 (2)의 상에 대한 문장에 해당한다."
  - ref: leinster-basic-category-theory
    loc: "5.2절 Colimits: definition and examples, Definition 5.2.2, p.127"
    checked: original
    note: "출처는 이산 범주 위의 쌍대극한을 'sum or coproduct' 라 정의한다. (4)는 이 사이트의 쌍대곱의 정의로 읽은 것이고, 자유곱과 동형인 군이 𝔘 안에 주어진다는 가정을 둔다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
표시 $\langle S \mid R \rangle$과 류 $\overline{g}$, "$\varphi$로 표시를 갖는다"는 [[group-presentation|생성원과 관계로 정한 군]]의 것이고, $F(S)$와 $\kappa_S$는 [[free-group|자유군]]의 것이다. 준동형, 상, 핵 $\operatorname{Ker}$은 [[group-homomorphism|군 준동형]]과 [[homomorphism-kernel-and-image|준동형의 핵과 상]], $\cong$은 [[group-isomorphism|군의 동형]], $\langle X \rangle$와 "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], $\operatorname{Ncl}$은 [[normal-closure|정규닫힘]]의 것이다. 아래에서 $A$와 $B$는 군이고 $e_A$, $e_B$는 그 항등원이다. $A$와 $B$는 같은 군이어도 되고, 공통인 원소가 있어도 된다.

**자유곱.** $A \times \{1\}$과 $B \times \{2\}$는 서로소이다. $(a, 1)$에서의 값이 $a$인 전단사 $h_A : A \times \{1\} \to A$와 $(b, 2)$에서의 값이 $b$인 전단사 $h_B : B \times \{2\} \to B$에 대하여, $R_{h_A}$와 $R_{h_B}$를 [[every-group-has-a-presentation|모든 군은 표시를 갖는다]]의 (2)의 곱셈표의 관계라 하자. 군
$$
\begin{aligned}
&A \amalg B \\
&\quad = \langle (A \times \{1\}) \cup (B \times \{2\}) \mid \\
&\qquad\quad R_{h_A} \cup R_{h_B} \rangle
\end{aligned}
$$
를 $A$와 $B$의 **자유곱**(free product)이라 한다. 관계는 $a, a' \in A$마다 "$(a, 1)(a', 1) = (aa', 1)$" 하나와 $b, b' \in B$마다 "$(b, 2)(b', 2) = (bb', 2)$" 하나이고, 두 군의 원소를 섞은 관계는 없다. 두 함수
$$
\begin{gathered}
j_A : A \to A \amalg B, \quad j_A(a) = \overline{(a, 1)}, \\
j_B : B \to A \amalg B, \quad j_B(b) = \overline{(b, 2)}
\end{gathered}
$$
를 자유곱에 **딸린 준동형**이라 한다. $A$와 $B$가 같은 군이면 둘을 $j_1$, $j_2$로 쓴다.

다음이 성립한다.

1. (두 군이 들어간다) $j_A$와 $j_B$는 단사인 준동형이고, $j_A(A) \cap j_B(B)$는 $A \amalg B$의 항등원만으로 이루어진다. $X \subseteq A$가 $A$를, $Y \subseteq B$가 $B$를 생성하면 $j_A(X) \cup j_B(Y)$는 $A \amalg B$를 생성한다. $A \amalg B$의 모든 원소는 $n \ge 0$이고 모든 항이 $j_A(A) \cup j_B(B)$에 속하는 열의 곱 $c_1 \cdots c_n$이다.
2. (보편 성질) $G$가 군이고 $f : A \to G$와 $g : B \to G$가 준동형이면, $h \circ j_A = f$이고 $h \circ j_B = g$인 준동형 $h : A \amalg B \to G$가 정확히 하나 있다. 이 $h$를 $f$와 $g$를 **합친 준동형**이라 한다. 그 상은 $\langle f(A) \cup g(B) \rangle$이다.
3. (보편 성질이 자유곱을 정한다) $E$가 군이고 $k_A : A \to E$, $k_B : B \to E$가 준동형이라 하자. 다음 두 조건은 서로 같다.
   - (가) 모든 군 $G$와 모든 준동형 $f : A \to G$, $g : B \to G$에 대하여 $h \circ k_A = f$이고 $h \circ k_B = g$인 준동형 $h : E \to G$가 정확히 하나 있다.
   - (나) $k_A$와 $k_B$를 합친 준동형 $A \amalg B \to E$가 동형사상이다.
4. (범주의 쌍대곱) $\mathfrak{U}$가 집합이고 $\mathbf{Grp}_{\mathfrak{U}}$가 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이라 하자. $A, B \subseteq \mathfrak{U}$이고, $E$가 $E \subseteq \mathfrak{U}$인 군이며 $\theta : A \amalg B \to E$가 동형사상이면, $(E, \theta \circ j_A, \theta \circ j_B)$는 $\mathbf{Grp}_{\mathfrak{U}}$에서 $A$와 $B$의 [[coproduct|쌍대곱]]이다. 이때 $\mathbf{Grp}_{\mathfrak{U}}$에서 $A$와 $B$의 쌍대곱의 대상은 모두 $A \amalg B$와 동형이다.
5. (순서 맞바꾸기) $a \in A$에서 $j_A(a)$를 $j_A(a)$로, $b \in B$에서 $j_B(b)$를 $j_B(b)$로 보내는 동형사상 $A \amalg B \to B \amalg A$가 정확히 하나 있다. 왼쪽의 값은 $A \amalg B$의 것이고 오른쪽은 $B \amalg A$의 것이다.
6. (준동형의 자유곱) $A'$, $B'$이 군이고 $f : A \to A'$, $g : B \to B'$이 준동형이면, $u \circ j_A = j_{A'} \circ f$이고 $u \circ j_B = j_{B'} \circ g$인 준동형 $u : A \amalg B \to A' \amalg B'$이 정확히 하나 있다. 이것을 $f \amalg g$로 쓴다. $f$와 $g$가 전사이면 $f \amalg g$도 전사이고, 동형사상이면 $f \amalg g$도 동형사상이다. 따라서 $A \cong A'$이고 $B \cong B'$이면 $A \amalg B \cong A' \amalg B'$이다.
7. (표시) $S_1 \cap S_2 = \emptyset$이고 $A$가 $\varphi_1 : S_1 \to A$로 표시 $\langle S_1 \mid R_1 \rangle$을, $B$가 $\varphi_2 : S_2 \to B$로 표시 $\langle S_2 \mid R_2 \rangle$를 갖는다고 하자. 그러면 $A \amalg B$는 $s \in S_1$에서 $j_A(\varphi_1(s))$, $t \in S_2$에서 $j_B(\varphi_2(t))$를 값으로 하는 함수로 표시
   $$
   \langle S_1 \cup S_2 \mid R_1 \cup R_2 \rangle
   $$
   를 갖는다. 따라서 $A$와 $B$가 유한 표시를 갖는 군이면 $A \amalg B$도 그렇다.
8. (자유군)
   - (i) $A$와 $B$가 자유군이고 $X$, $Y$가 각각 $A$, $B$의 [[free-basis-of-a-group|자유 기저]]이면, $j_A(X) \cap j_B(Y) = \emptyset$이고 $j_A(X) \cup j_B(Y)$는 $A \amalg B$의 자유 기저이다. 따라서 $A \amalg B$는 자유군이고, $A$와 $B$의 [[rank-of-a-free-group|랭크]]가 $m$과 $n$이면 $A \amalg B$의 랭크는 $m + n$이다.
   - (ii) $S_1 \cap S_2 = \emptyset$이면, 두 포함 함수 $F(S_1) \to F(S_1 \cup S_2)$와 $F(S_2) \to F(S_1 \cup S_2)$를 합친 준동형은 동형사상 $F(S_1) \amalg F(S_2) \to F(S_1 \cup S_2)$이다.
9. (한쪽이 자명군) $B = \{e_B\}$이면 $j_A : A \to A \amalg B$는 동형사상이다. $A = \{e_A\}$이면 $j_B : B \to A \amalg B$는 동형사상이다.
10. (직곱은 몫군이다) $j_A(a)$를 $(a, e_B)$로, $j_B(b)$를 $(e_A, b)$로 보내는 준동형 $p : A \amalg B \to A \times B$가 정확히 하나 있다($A \times B$는 [[external-direct-product|두 군의 직곱]]). $p$는 전사이고, 그 핵은 다음 집합의 $A \amalg B$에서의 정규닫힘이다.
    $$
    \begin{aligned}
    \{&j_A(a)j_B(b)j_A(a)^{-1}j_B(b)^{-1} : \\
    &a \in A,\ b \in B\}
    \end{aligned}
    $$
:::

:::english
Presentations $\langle S \mid R \rangle$, classes $\overline{g}$ and "has the presentation via $\varphi$" are those of a group defined by generators and relations; $F(S)$ and $\kappa_S$ are those of free groups. Homomorphisms, images, kernels, $\cong$, $\langle X \rangle$, "generates" and the normal closure $\operatorname{Ncl}$ are as usual. Below, $A$ and $B$ are groups with identity elements $e_A$ and $e_B$. $A$ and $B$ may be the same group, and they may have elements in common.

**Free product.** The sets $A \times \{1\}$ and $B \times \{2\}$ are disjoint. For the bijections $h_A : A \times \{1\} \to A$ with value $a$ at $(a, 1)$ and $h_B : B \times \{2\} \to B$ with value $b$ at $(b, 2)$, let $R_{h_A}$ and $R_{h_B}$ be the multiplication-table relations of (2) of "every group has a presentation". The group
$$
\begin{aligned}
&A \amalg B \\
&\quad = \langle (A \times \{1\}) \cup (B \times \{2\}) \mid \\
&\qquad\quad R_{h_A} \cup R_{h_B} \rangle
\end{aligned}
$$
is called the **free product** of $A$ and $B$. There is one relation "$(a, 1)(a', 1) = (aa', 1)$" for each $a, a' \in A$ and one relation "$(b, 2)(b', 2) = (bb', 2)$" for each $b, b' \in B$, and no relation mixes elements of the two groups. The two functions $j_A : A \to A \amalg B$, $j_A(a) = \overline{(a, 1)}$, and $j_B : B \to A \amalg B$, $j_B(b) = \overline{(b, 2)}$, are called the homomorphisms **attached to** the free product. If $A$ and $B$ are the same group, we write $j_1$ and $j_2$ for them.

The following hold.

(1) (The two groups embed) $j_A$ and $j_B$ are injective homomorphisms, and $j_A(A) \cap j_B(B)$ consists of the identity element of $A \amalg B$ alone. If $X \subseteq A$ generates $A$ and $Y \subseteq B$ generates $B$, then $j_A(X) \cup j_B(Y)$ generates $A \amalg B$. Every element of $A \amalg B$ is a product $c_1 \cdots c_n$ of a sequence with $n \ge 0$ all of whose terms lie in $j_A(A) \cup j_B(B)$.

(2) (Universal property) If $G$ is a group and $f : A \to G$ and $g : B \to G$ are homomorphisms, there is exactly one homomorphism $h : A \amalg B \to G$ with $h \circ j_A = f$ and $h \circ j_B = g$. This $h$ is called the homomorphism **combining** $f$ and $g$. Its image is $\langle f(A) \cup g(B) \rangle$.

(3) (The universal property determines the free product) Let $E$ be a group and $k_A : A \to E$, $k_B : B \to E$ homomorphisms. The following two conditions are equivalent. (a) For every group $G$ and all homomorphisms $f : A \to G$, $g : B \to G$ there is exactly one homomorphism $h : E \to G$ with $h \circ k_A = f$ and $h \circ k_B = g$. (b) The homomorphism $A \amalg B \to E$ combining $k_A$ and $k_B$ is an isomorphism.

(4) (Coproduct in a category) Let $\mathfrak{U}$ be a set and $\mathbf{Grp}_{\mathfrak{U}}$ the category of groups in $\mathfrak{U}$. If $A, B \subseteq \mathfrak{U}$, $E$ is a group with $E \subseteq \mathfrak{U}$ and $\theta : A \amalg B \to E$ is an isomorphism, then $(E, \theta \circ j_A, \theta \circ j_B)$ is a coproduct of $A$ and $B$ in $\mathbf{Grp}_{\mathfrak{U}}$. In this case the object of every coproduct of $A$ and $B$ in $\mathbf{Grp}_{\mathfrak{U}}$ is isomorphic to $A \amalg B$.

(5) (Interchange) There is exactly one isomorphism $A \amalg B \to B \amalg A$ sending $j_A(a)$ to $j_A(a)$ for $a \in A$ and $j_B(b)$ to $j_B(b)$ for $b \in B$. The first of each pair is taken in $A \amalg B$ and the second in $B \amalg A$.

(6) (Free product of homomorphisms) If $A'$, $B'$ are groups and $f : A \to A'$, $g : B \to B'$ are homomorphisms, there is exactly one homomorphism $u : A \amalg B \to A' \amalg B'$ with $u \circ j_A = j_{A'} \circ f$ and $u \circ j_B = j_{B'} \circ g$. It is written $f \amalg g$. If $f$ and $g$ are surjective, so is $f \amalg g$; if they are isomorphisms, so is $f \amalg g$. Hence $A \cong A'$ and $B \cong B'$ imply $A \amalg B \cong A' \amalg B'$.

(7) (Presentations) Let $S_1 \cap S_2 = \emptyset$, let $A$ have the presentation $\langle S_1 \mid R_1 \rangle$ via $\varphi_1 : S_1 \to A$, and let $B$ have the presentation $\langle S_2 \mid R_2 \rangle$ via $\varphi_2 : S_2 \to B$. Then $A \amalg B$ has the presentation $\langle S_1 \cup S_2 \mid R_1 \cup R_2 \rangle$ via the function with value $j_A(\varphi_1(s))$ at $s \in S_1$ and $j_B(\varphi_2(t))$ at $t \in S_2$. Hence if $A$ and $B$ are finitely presented, so is $A \amalg B$.

(8) (Free groups) (i) If $A$ and $B$ are free groups with free bases $X$ and $Y$, then $j_A(X) \cap j_B(Y) = \emptyset$ and $j_A(X) \cup j_B(Y)$ is a free basis of $A \amalg B$. Hence $A \amalg B$ is a free group, and if $A$ and $B$ have ranks $m$ and $n$, then $A \amalg B$ has rank $m + n$. (ii) If $S_1 \cap S_2 = \emptyset$, the homomorphism combining the two inclusions $F(S_1) \to F(S_1 \cup S_2)$ and $F(S_2) \to F(S_1 \cup S_2)$ is an isomorphism $F(S_1) \amalg F(S_2) \to F(S_1 \cup S_2)$.

(9) (One side trivial) If $B = \{e_B\}$, then $j_A : A \to A \amalg B$ is an isomorphism. If $A = \{e_A\}$, then $j_B : B \to A \amalg B$ is an isomorphism.

(10) (The direct product is a quotient) There is exactly one homomorphism $p : A \amalg B \to A \times B$ sending $j_A(a)$ to $(a, e_B)$ and $j_B(b)$ to $(e_A, b)$. It is surjective, and its kernel is the normal closure in $A \amalg B$ of the set $\{j_A(a)j_B(b)j_A(a)^{-1}j_B(b)^{-1} : a \in A,\ b \in B\}$.
:::

## 직관

두 군 $A$와 $B$를 한 군 안에 넣되, 둘 사이에 아무 약속도 하지 않는 방법입니다. $A$의 원소끼리는 $A$의 곱셈표대로, $B$의 원소끼리는 $B$의 곱셈표대로 곱합니다. $A$의 원소와 $B$의 원소가 이웃하면 더 계산하지 않고 그대로 둡니다. 꼬리표 $1$과 $2$는 어느 군에서 온 원소인지를 적어 두는 것입니다. $A$와 $B$가 같은 군일 때에도 두 벌을 따로 넣어야 하기 때문에 필요합니다.

직곱과 견주어 봅시다. 직곱 $A \times B$에서는 두 쪽의 원소가 언제나 교환됩니다. 그것도 하나의 약속입니다. 자유곱에는 그 약속이 없고, (10)은 교환된다는 약속을 더하면 직곱이 된다고 말합니다.

실제로 쓰는 것은 정의보다 (2)입니다. 자유곱에서 나가는 준동형을 만들 때 $A$에서의 값과 $B$에서의 값을 서로 상관없이 정해도 됩니다. 두 군 사이에 관계가 없으므로 맞춰 볼 등식도 없습니다. (3)은 이 성질을 갖는 군을 만나면 그것이 자유곱이라고 알려 줍니다. 원소를 들여다보지 않고 자유곱을 알아보는 방법입니다.

(2)의 조건은 범주론 입문의 쌍대곱의 정의에 있는 조건과 같은 꼴입니다. 다만 그 정의는 정해 놓은 범주 하나 안의 대상만을 견주고, (2)는 모든 군 $G$에 대한 말입니다. 그래서 범주의 말로 옮길 때에는 (4)처럼 $\mathfrak{U}$ 안의 군으로 자리를 정합니다. 또 자유곱은 꼬리표 붙은 원소 위의 [[free-monoid|자유 모노이드]]가 아닙니다. 자유 모노이드의 기호열은 줄어들지 않지만, 여기서는 같은 쪽의 이웃한 두 원소가 하나로 합쳐집니다.

## 성질의 증명

:::proof
"표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]], "바꾸기의 ($n$)"은 [[changing-a-presentation|표시를 바꾸는 방법]], "생성의 ($n$)"은 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 번호이다.

모든 군은 표시를 갖는다의 (2)의 (i)에 의해 $A$는 $h_A$로 표시 $\langle A \times \{1\} \mid R_{h_A} \rangle$을, $B$는 $h_B$로 표시 $\langle B \times \{2\} \mid R_{h_B} \rangle$을 갖는다. 두 생성원의 집합이 서로소이므로 바꾸기의 (6)을 $S_1 = A \times \{1\}$, $S_2 = B \times \{2\}$, $\varphi_1 = h_A$, $\varphi_2 = h_B$에 쓸 수 있다. 그때 $P = A \amalg B$이고, $j_1(h_A(a, 1)) = \overline{(a, 1)}$이라는 조건에 의해 바꾸기의 (6)의 (i)의 두 준동형은 위의 $j_A$와 $j_B$이다.

**(1)** 단사, 교집합, 그리고 $j_A(A) \cup j_B(B)$가 생성한다는 것은 바꾸기의 (6)의 (ii)이다. $X$와 $Y$가 $A$와 $B$를 생성한다고 하고 $H = \langle j_A(X) \cup j_B(Y) \rangle$라 하자. 생성의 (6)과 (4)에 의해 $j_A(A) = \langle j_A(X) \rangle \subseteq H$이고 $j_B(B) \subseteq H$이므로 생성의 (2)에 의해 $H = A \amalg B$이다. $j_A(A)$와 $j_B(B)$는 부분군이므로 $j_A(A) \cup j_B(B)$의 원소의 역원은 다시 여기에 속한다. 따라서 생성의 정의에서 마지막 문장이 나온다.

**(2)** 존재와 유일성은 바꾸기의 (6)의 (i)이다. 생성의 (6)에 의해 $h$의 상은 $\langle h(j_A(A) \cup j_B(B)) \rangle = \langle f(A) \cup g(B) \rangle$이다.

**(3)** $\theta : A \amalg B \to E$를 $k_A$와 $k_B$를 합친 준동형이라 하자.

(가)를 가정하자. $G = A \amalg B$, $f = j_A$, $g = j_B$로 두면 $\rho \circ k_A = j_A$이고 $\rho \circ k_B = j_B$인 준동형 $\rho : E \to A \amalg B$가 있다. $\rho \circ \theta \circ j_A = \rho \circ k_A = j_A$이고 마찬가지로 $\rho \circ \theta \circ j_B = j_B$이므로, (2)의 유일성에 의해 $\rho \circ \theta$는 항등함수이다. $\theta \circ \rho \circ k_A = \theta \circ j_A = k_A$이고 $\theta \circ \rho \circ k_B = k_B$이므로, $G = E$, $f = k_A$, $g = k_B$에 대한 (가)의 유일성에 의해 $\theta \circ \rho$도 항등함수이다. 따라서 $\theta$는 전단사인 준동형이다.

(나)를 가정하자. $h : E \to G$가 준동형일 때, $h \circ k_A = f$이고 $h \circ k_B = g$인 것은 $(h \circ \theta) \circ j_A = f$이고 $(h \circ \theta) \circ j_B = g$인 것과 같다. $h_0$을 $f$와 $g$를 합친 준동형이라 하면 (2)에 의해 이것은 $h \circ \theta = h_0$, 곧 $h = h_0 \circ \theta^{-1}$인 것과 같다. 그런 준동형 $h$는 정확히 하나 있다.

**(4)** $k_A = \theta \circ j_A$, $k_B = \theta \circ j_B$로 두면, 이 둘을 합친 준동형은 (2)의 유일성에 의해 $\theta$이므로 (3)의 (나)가 성립한다. 따라서 (가)가 성립하고, $G$가 $\mathbf{Grp}_{\mathfrak{U}}$의 대상인 경우의 (가)는 $(E, \theta \circ j_A, \theta \circ j_B)$가 쌍대곱이라는 조건이다. $\mathbf{Grp}_{\mathfrak{U}}$의 사상은 두 군과 그 사이의 준동형의 세쌍이고 합성은 함수의 합성이기 때문이다. 쌍대곱의 (5)에 의해 다른 쌍대곱의 대상은 $\mathbf{Grp}_{\mathfrak{U}}$에서 $E$와 동형이고, [[isomorphism-in-a-category|범주의 동형사상]]의 정의에 의해 그 동형사상은 양쪽 역이 준동형으로 있는 준동형이므로 군의 동형사상이다.

**(5)** $B \amalg A$에 딸린 준동형을 $j'_B$, $j'_A$로 쓰자. (2)에 의해 $\alpha \circ j_A = j'_A$, $\alpha \circ j_B = j'_B$인 준동형 $\alpha : A \amalg B \to B \amalg A$와 $\beta \circ j'_A = j_A$, $\beta \circ j'_B = j_B$인 준동형 $\beta$가 하나씩 있다. $\beta \circ \alpha$와 $\alpha \circ \beta$는 딸린 준동형과 합성해도 그것을 바꾸지 않으므로 (2)의 유일성에 의해 항등함수이다.

**(6)** $j_{A'} \circ f$와 $j_{B'} \circ g$를 합친 준동형이 $f \amalg g$이다. $f$와 $g$가 전사이면 (2)에 의해 그 상은 $\langle j_{A'}(A') \cup j_{B'}(B') \rangle$이고 (1)에 의해 이것은 $A' \amalg B'$이다. $f$와 $g$가 동형사상이면 (2)의 유일성에 의해 $(f^{-1} \amalg g^{-1}) \circ (f \amalg g)$와 $(f \amalg g) \circ (f^{-1} \amalg g^{-1})$은 항등함수이다.

**(7)** $P = \langle S_1 \cup S_2 \mid R_1 \cup R_2 \rangle$라 하자. 바꾸기의 (6)의 (i)에 의해, $j_1(\varphi_1(s)) = \overline{s}$ ($s \in S_1$), $j_2(\varphi_2(t)) = \overline{t}$ ($t \in S_2$)인 준동형 $j_1 : A \to P$, $j_2 : B \to P$가 있고 $(P, j_1, j_2)$는 (3)의 (가)를 만족한다. 따라서 $j_1$과 $j_2$를 합친 준동형 $\theta : A \amalg B \to P$는 동형사상이고, $\theta^{-1}$는 $\overline{s}$를 $j_A(\varphi_1(s))$로, $\overline{t}$를 $j_B(\varphi_2(t))$로 보낸다. 표시의 (4)와 (3)에 의해 $\theta^{-1}$는 진술의 함수가 표시에서 정하는 준동형이므로, 표시의 (6)의 (i)이 성립한다.

$A$와 $B$가 유한 표시를 가지면 바꾸기의 (3)으로 생성원의 이름을 바꾸어 두 유한집합 $S_1$, $S_2$를 서로소로 잡을 수 있고, $R_1$과 $R_2$도 유한집합이다. 그러면 $S_1 \cup S_2$와 $R_1 \cup R_2$는 유한집합이다.

**(8)** (i) $S_1 = X \times \{1\}$, $S_2 = Y \times \{2\}$로 두고 $\varphi_1(x, 1) = x$, $\varphi_2(y, 2) = y$라 하자. $\varphi_1$은 단사이고 그 상 $X$는 자유 기저이므로, 자유 기저의 (3)에 의해 $\widehat{\varphi_1} : F(S_1) \to A$는 동형사상이다([[universal-property-of-free-groups|자유군의 보편 성질]]의 기호). 그래서 $\operatorname{Ker} \widehat{\varphi_1} = \{\varepsilon\} = \operatorname{Ncl}_{F(S_1)}(\emptyset)$이고(정규닫힘의 (8)), 표시의 (6)의 (ii)에 의해 $A$는 $\varphi_1$로 표시 $\langle S_1 \mid \ \rangle$을 갖는다. $B$도 마찬가지이다. (7)에 의해 $A \amalg B$는 $(x, 1)$에서 $j_A(x)$, $(y, 2)$에서 $j_B(y)$를 값으로 하는 함수 $\varphi$로 표시 $\langle S_1 \cup S_2 \mid \ \rangle$을 갖는다. 다시 표시의 (6)의 (ii)에 의해 $\widehat{\varphi}$는 전사이고 핵이 $\{\varepsilon\}$이므로 동형사상이고, 자유 기저의 (3)에 의해 $\varphi$는 단사이며 그 상 $j_A(X) \cup j_B(Y)$는 $A \amalg B$의 자유 기저이다. $\varphi$가 단사이므로 $j_A(X) \cap j_B(Y) = \emptyset$이다. $|X| = m$이고 $|Y| = n$이면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 이 자유 기저의 원소는 $m + n$개이다.

(ii) $i = 1, 2$에서 $\widehat{\kappa_{S_i}}$는 항등함수이므로 위와 같이 $F(S_i)$는 $\kappa_{S_i}$로 표시 $\langle S_i \mid \ \rangle$을 갖는다. (7)과 표시의 (6)의 (ii)에 의해, $s \in S_i$를 $j_i(\kappa_{S_i}(s))$로 보내는 함수가 정하는 준동형 $\psi : F(S_1 \cup S_2) \to F(S_1) \amalg F(S_2)$는 동형사상이다. $\eta$를 두 포함 함수를 합친 준동형이라 하면 $\eta(\psi(\kappa_{S_1 \cup S_2}(s))) = \kappa_{S_1 \cup S_2}(s)$이므로 자유군의 보편 성질의 (1)에 의해 $\eta \circ \psi$는 항등함수이고, $\eta = \psi^{-1}$는 동형사상이다.

**(9)** $B = \{e_B\}$라 하고 $E = A$, $k_A$를 항등함수, $k_B$를 자명한 준동형으로 두자. $f : A \to G$와 $g : B \to G$가 준동형이면 $h \circ k_A = f$인 $h$는 $f$뿐이고, $f \circ k_B$와 $g$는 둘 다 $e_B$에서의 값이 $G$의 항등원이므로 같다. 따라서 (3)의 (가)가 성립하고, 합친 준동형 $\theta : A \amalg B \to A$는 동형사상이다. $\theta \circ j_A$가 항등함수이므로 $j_A = \theta^{-1}$이다. $A = \{e_A\}$인 경우도 같다.

**(10)** $p$가 하나뿐이라는 것은 (2)이다. $S_1 = A \times \{1\}$, $S_2 = B \times \{2\}$, $S = S_1 \cup S_2$라 하고
$$
\begin{aligned}
C = \{&\kappa_S(s)\kappa_S(t)\kappa_S(s)^{-1}\kappa_S(t)^{-1} : \\
&s \in S_1,\ t \in S_2\}
\end{aligned}
$$
라 하자. [[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (2)에 의해, $\overline{(a, 1)}$을 $(a, e_B)$로, $\overline{(b, 2)}$를 $(e_A, b)$로 보내는 동형사상
$$
\langle S \mid R_{h_A} \cup R_{h_B} \cup C \rangle \to A \times B
$$
가 있다. 바꾸기의 (2)에 의해 $\overline{g}$를 $\overline{g}$로 보내는 준동형 $A \amalg B \to \langle S \mid R_{h_A} \cup R_{h_B} \cup C \rangle$는 전사이고 핵은 $\operatorname{Ncl}(\overline{C})$이다. $\overline{C}$는 진술의 집합이다. 두 준동형의 합성은 $j_A(a)$를 $(a, e_B)$로, $j_B(b)$를 $(e_A, b)$로 보내므로 $p$이고, 뒤의 것이 동형사상이므로 $p$는 전사이며 핵은 $\operatorname{Ncl}(\overline{C})$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_4 \amalg \mathbb{Z}_3$에서 이웃한 같은 쪽 원소를 합치기]
$A = \mathbb{Z}_4$, $B = \mathbb{Z}_3$은 덧셈군이고 $e$는 $A \amalg B$의 항등원입니다. $x = j_A([1])$, $y = j_B([1])$로 둡시다. $j_A$와 $j_B$가 준동형이므로 $x^4 = e$, $y^3 = e$입니다. $x\,y^2\,y\,x^3$을 계산하면 가운데의 $y^2 y = y^3 = e$가 먼저 없어지고, 그제야 이웃하게 된 $x$와 $x^3$이 만나 $x^4 = e$가 됩니다. 반면 $x\,y\,x^3\,y^2$에는 같은 쪽의 원소가 이웃한 곳이 없어서 곱셈표로 줄일 곳이 없습니다.
:::

:::example[두 준동형을 합치기]
$A = B = \mathbb{Z}$이고 $f(n) = 2n$, $g(n) = 3n$인 두 준동형 $\mathbb{Z} \to \mathbb{Z}$를 합쳐 $h : \mathbb{Z} \amalg \mathbb{Z} \to \mathbb{Z}$를 만듭시다. $h(j_1(1)) = 2$, $h(j_2(1)) = 3$이고 $h(j_1(-1)\,j_2(1)) = -2 + 3 = 1$이므로 $h$는 전사입니다. $f$와 $g$는 어느 것도 전사가 아니지만, (2)에 의해 상은 $\{2n\}$과 $\{3n\}$의 합집합이 생성하는 부분군이기 때문입니다.
:::

:::counterexample[단사인 두 준동형을 합쳤을 때 단사가 아닌 경우]
바로 위의 $f$와 $g$는 둘 다 단사입니다. 그러나 $h(j_1(3)) = 6 = h(j_2(2))$입니다. $j_1(3) = j_2(2)$이면 (1)에 의해 이 원소는 항등원이어야 하는데, $j_1$이 단사이고 $3 \ne 0$이므로 그렇지 않습니다. 따라서 $j_1(3) \ne j_2(2)$이고 $h$는 단사가 아닙니다.
:::

:::counterexample[직곱이 (3)의 조건을 만족하지 않는 경우]
$A = B = \mathbb{Z}_2$, $E = \mathbb{Z}_2 \times \mathbb{Z}_2$, $k_A([1]) = ([1], [0])$, $k_B([1]) = ([0], [1])$로 둡시다. $f([1]) = (1\ 2)$, $g([1]) = (2\ 3)$인 준동형 $f, g : \mathbb{Z}_2 \to S_3$에 대하여 $h \circ k_A = f$, $h \circ k_B = g$인 준동형 $h$가 있다면, $E$에서 $k_A([1])$과 $k_B([1])$이 교환되므로 $(1\ 2)$와 $(2\ 3)$도 교환되어야 합니다. 그러나 $(1\ 2)(2\ 3) = (1\ 2\ 3)$이고 $(2\ 3)(1\ 2) = (1\ 3\ 2)$입니다. 그래서 (가)가 깨지고, $E$는 이 두 준동형으로 자유곱이 되지 않습니다.
:::

:::counterexample[꼬리표를 붙이지 않은 두 곱셈표]
$A = B = \mathbb{Z}_2$에서 꼬리표 없이 두 군의 원소와 곱셈표를 그대로 합치면 생성원의 집합은 $\mathbb{Z}_2$ 하나이고 관계도 한 벌입니다. 그 표시로 정한 군은 $\mathbb{Z}_2$이고 원소가 둘입니다. 한편 $\mathbb{Z}_2 \amalg \mathbb{Z}_2$는 (10)에 의해 원소가 $4$개인 군 $\mathbb{Z}_2 \times \mathbb{Z}_2$로 가는 전사 준동형을 가지므로 원소가 둘일 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_2 \amalg \mathbb{Z}_3$에서 $S_3$으로 가는 준동형은 몇 개인가?]
(2)에 의해 준동형 $\mathbb{Z}_2 \to S_3$과 $\mathbb{Z}_3 \to S_3$을 하나씩 정하는 방법의 수입니다. 준동형 $\mathbb{Z}_2 \to S_3$은 제곱이 항등치환인 원소를 정하는 것과 같아서 항등치환과 호환 셋, 모두 $4$개입니다. 준동형 $\mathbb{Z}_3 \to S_3$은 세제곱이 항등치환인 원소를 정하는 것과 같아서 항등치환과 길이 $3$인 순환치환 둘, 모두 $3$개입니다. 두 선택은 서로 상관이 없으므로 $4 \cdot 3 = 12$개입니다.
:::

:::check[$A$와 $B$가 둘 다 자명군이면 $A \amalg B$는 어떤 군인가?]
(9)에 의해 $A \cong A \amalg B$이므로 자명군입니다. 정의로 보아도 생성원은 $(e_A, 1)$과 $(e_B, 2)$ 둘뿐이고, 관계 $(e_A, 1)(e_A, 1) = (e_A, 1)$에서 $\overline{(e_A, 1)}$이 항등원임이 나옵니다. $(e_B, 2)$도 마찬가지입니다.
:::
