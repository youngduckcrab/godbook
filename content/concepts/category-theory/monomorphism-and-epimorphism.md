---
title: 모노사상과 에피사상
title_en: Monomorphism and Epimorphism
aliases: [모노사상, 에피사상, 단형사상, 전형사상, monomorphism, epimorphism, monic, epic]
kind: definition
field: category-theory
msc: ["18A20"]
level: undergrad
summary: 왼쪽에서 소거할 수 있는 사상을 모노사상, 오른쪽에서 소거할 수 있는 사상을 에피사상이라 한다. 에피사상은 반대 범주의 모노사상이고, 동형사상은 둘 다이며, 합성과 한쪽 역에 대한 성질을 보인다. 집합의 범주에서 모노사상은 정확히 단사이고, 𝔘 에 원소가 둘 이상이면 에피사상은 정확히 전사이다. 모노사상이자 에피사상이지만 동형사상이 아닌 예와 전사가 아닌 에피사상의 예를 든다.
requires: [function, injective-surjective-bijective, function-composition, recursion-theorem, binary-operation, category, isomorphism-in-a-category, monoid, small-categories-as-structures, categories-of-structures, isomorphisms-of-structures, opposite-and-product-category]
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Monics, Definition 5.1.29 와 Examples 5.1.30–5.1.31, p.123. 5.2절 Colimits: definition and examples, 소제목 Epics, Definition 5.2.17 과 Examples 5.2.18–5.2.19, pp.133–134. Exercise 5.2.23, p.134. 1.1절 Categories, Example 1.1.7, p.12"
    checked: original
    note: "정의는 출처 Definition 5.1.29(monic, monomorphism)와 Definition 5.2.17(epic, epimorphism)의 것이다. 출처는 epic 이 monic 의 형식적 쌍대이고 'an epic in A is a monic in A^op' 라고 적으며, 이 항목의 (1)이 그것이다. 출처 Example 5.1.30 은 Set 에서 monic 이 정확히 단사라 하고 역방향은 A = 1 을 넣어 보인다고 적는다. 이 항목의 (7)이 그것이고, 원소 하나인 집합이 𝔘 의 부분집합으로 있어야 하므로 𝔘 = ∅ 인 경우를 따로 다룬다. 출처 Example 5.2.18 은 Set 에서 epic 이 정확히 전사라 하고, 역방향은 원소 둘인 집합 {true, false} 와 상의 특성함수, 값이 true 인 상수함수로 보인다고 적는다. 이 항목의 (8)이 그것이고, 원소 둘인 부분집합이 𝔘 에 있어야 하므로 그 가정을 진술에 두었다. 출처 Example 5.2.18 의 둘째 문단(p.134)은 동형사상이 늘 monic 이고 epic 이라 하며, 이 항목의 (2)가 그것이다. 출처 Example 5.1.31 은 Grp, Vect_k, Ring 같은 대수의 범주에서 monic 이 정확히 단사라 하고(역방향은 자유 함자로 A = F(1) 을 넣는다), Example 5.2.19 는 대수의 범주에서 전사는 epic 이라 한다. 이 가운데 단사는 monic, 전사는 epic 이라는 방향을 바탕 집합과 함수로 만든 범주 전체에 대해 진술한 것이 이 항목의 (6)이다. 출처 Example 5.2.19 는 Ab, Vect_k, Grp 에서 epic 이 전사와 같다고 하며 Grp 의 증명이 'much harder' 라 적는다. 반례 '정수의 덧셈 모노이드로의 포함'은 출처 Exercise 5.2.23(a)(모노이드의 범주에서 포함 (N, +, 0) ↪ (Z, +, 0) 이 epic 이지만 전사가 아님을 보여라)과 같은 사상이고, 그 연습문제의 풀이를 적은 것이다. 출처 Example 5.2.19 의 Ring 의 예 ℤ ↪ ℚ 는 같은 결론(monic 이고 epic 이지만 동형사상이 아니다)의 다른 예이다. 예시 '이산위상에서 밀착위상으로 가는 항등함수'는 출처 Example 1.1.7(p.12)의 [0, 1) → {z ∈ ℂ : |z| = 1} 와 같은 결론(Top 에서 연속인 전단사이지만 동형사상이 아니다)을 보이는 예이다. 확인 질문 'Grp_𝔘 에서 전사인 준동형은 에피사상인가?'는 출처 Example 5.2.19 첫 문장('In categories of algebras, any surjective map is certainly epic')과 같은 결론이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 동형사상, 왼쪽 역과 오른쪽 역은 [[category|범주]]와 [[isomorphism-in-a-category|범주의 동형사상]]의 것이고, 반대 범주 $\mathscr{A}^{\mathrm{op}}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이며, 세쌍 $(S, T, f)$, 바탕 집합 $\beta$, $(\mathcal{O}, \beta, H)$가 정하는 범주, $\mathbf{Set}_{\mathfrak{U}}$ 등은 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 아래에서 $\mathscr{A}$는 범주이고 $f \in \mathscr{A}(X, Y)$이다.

$f$가 **모노사상**(monomorphism)인 것은 정확히 모든 대상 $A$와 모든 $x, x' \in \mathscr{A}(A, X)$에 대하여 $f \circ x = f \circ x'$이면 $x = x'$일 때이다. $f$가 **에피사상**(epimorphism)인 것은 정확히 모든 대상 $Z$와 모든 $g, g' \in \mathscr{A}(Y, Z)$에 대하여 $g \circ f = g' \circ f$이면 $g = g'$일 때이다.

다음이 성립한다.

1. (반대 범주) $f$가 $\mathscr{A}$의 에피사상인 것은 정확히 $f$가 $\mathscr{A}^{\mathrm{op}}$의 모노사상일 때이다. 또 $f$가 $\mathscr{A}$의 모노사상인 것은 정확히 $f$가 $\mathscr{A}^{\mathrm{op}}$의 에피사상일 때이다.
2. (동형사상) 동형사상은 모노사상이고 에피사상이다.
3. (합성) $g \in \mathscr{A}(Y, W)$라 하자.
   - (i) $f$와 $g$가 모노사상이면 $g \circ f$는 모노사상이다. $g \circ f$가 모노사상이면 $f$는 모노사상이다.
   - (ii) $f$와 $g$가 에피사상이면 $g \circ f$는 에피사상이다. $g \circ f$가 에피사상이면 $g$는 에피사상이다.
4. (한쪽 역)
   - (i) $f$가 왼쪽 역을 가지면 $f$는 모노사상이다. $f$가 오른쪽 역을 가지면 $f$는 에피사상이다.
   - (ii) $f$가 모노사상이고 오른쪽 역을 가지면 $f$는 동형사상이다. $f$가 에피사상이고 왼쪽 역을 가지면 $f$는 동형사상이다.
5. (사상이 많아야 하나인 범주) 모든 사상 집합의 원소가 많아야 하나인 범주에서는 모든 사상이 모노사상이고 에피사상이다. 특히 준순서 $\preceq$가 정하는 범주 $\mathscr{C}_{\preceq}$([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]])에서 그렇다.
6. (바탕 집합과 함수로 만든 범주) $(\mathcal{O}, \beta, H)$가 정하는 범주의 사상 $(S, T, f)$에서, $f : \beta(S) \to \beta(T)$가 단사이면 $(S, T, f)$는 모노사상이고, 전사이면 에피사상이다. 특히 $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ring}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$ 등에서 단사인 사상은 모노사상이고 전사인 사상은 에피사상이다.
7. (집합의 모노사상) $\mathfrak{U}$가 집합이면 $\mathbf{Set}_{\mathfrak{U}}$에서 $(A, B, f)$가 모노사상인 것은 정확히 $f : A \to B$가 단사일 때이다.
8. (집합의 에피사상) $\mathfrak{U}$가 서로 다른 두 원소를 갖는 집합이면 $\mathbf{Set}_{\mathfrak{U}}$에서 $(A, B, f)$가 에피사상인 것은 정확히 $f : A \to B$가 전사일 때이다.
:::

:::english
Categories, hom-sets, isomorphisms and left and right inverses are those of the items on categories and on isomorphisms in a category; $\mathscr{A}^{\mathrm{op}}$ is the opposite category; triples, underlying sets $\beta$, the category determined by $(\mathcal{O}, \beta, H)$ and $\mathbf{Set}_{\mathfrak{U}}$ etc. are those of the item on categories of sets, groups and spaces. Below, $\mathscr{A}$ is a category and $f \in \mathscr{A}(X, Y)$.

$f$ is a **monomorphism** if for every object $A$ and all $x, x' \in \mathscr{A}(A, X)$, $f \circ x = f \circ x'$ implies $x = x'$. $f$ is an **epimorphism** if for every object $Z$ and all $g, g' \in \mathscr{A}(Y, Z)$, $g \circ f = g' \circ f$ implies $g = g'$.

The following hold.

1. (Opposite category) $f$ is an epimorphism in $\mathscr{A}$ if and only if it is a monomorphism in $\mathscr{A}^{\mathrm{op}}$, and $f$ is a monomorphism in $\mathscr{A}$ if and only if it is an epimorphism in $\mathscr{A}^{\mathrm{op}}$.
2. (Isomorphisms) Every isomorphism is a monomorphism and an epimorphism.
3. (Composites) Let $g \in \mathscr{A}(Y, W)$.
   - (i) If $f$ and $g$ are monomorphisms, so is $g \circ f$. If $g \circ f$ is a monomorphism, so is $f$.
   - (ii) If $f$ and $g$ are epimorphisms, so is $g \circ f$. If $g \circ f$ is an epimorphism, so is $g$.
4. (One-sided inverses)
   - (i) If $f$ has a left inverse, it is a monomorphism; if it has a right inverse, it is an epimorphism.
   - (ii) A monomorphism with a right inverse is an isomorphism, and so is an epimorphism with a left inverse.
5. (At most one morphism) In a category in which every hom-set has at most one element, every morphism is a monomorphism and an epimorphism. In particular this holds in $\mathscr{C}_{\preceq}$ for a preorder $\preceq$.
6. (Categories built from underlying sets) In the category determined by $(\mathcal{O}, \beta, H)$, if $f : \beta(S) \to \beta(T)$ is injective then $(S, T, f)$ is a monomorphism, and if it is surjective then $(S, T, f)$ is an epimorphism. In particular, in $\mathbf{Mon}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ring}_{\mathfrak{U}}$, $\mathbf{Mod}_{R, \mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$ and the like, injective morphisms are monomorphisms and surjective morphisms are epimorphisms.
7. (Monomorphisms of sets) For every set $\mathfrak{U}$, $(A, B, f)$ is a monomorphism in $\mathbf{Set}_{\mathfrak{U}}$ if and only if $f : A \to B$ is injective.
8. (Epimorphisms of sets) If $\mathfrak{U}$ has two distinct elements, then $(A, B, f)$ is an epimorphism in $\mathbf{Set}_{\mathfrak{U}}$ if and only if $f : A \to B$ is surjective.
:::

## 직관

집합의 범주에서 단사는 "서로 다른 원소를 서로 다른 원소로 보낸다"는 성질입니다. 범주에서는 대상의 원소를 말할 수 없으므로, 원소 대신 그 대상으로 들어오는 사상 $x : A \to X$를 씁니다. 모노사상은 "서로 다른 사상 $x$, $x'$을 $f$ 뒤에 붙여도 서로 다르게 남는다"는 사상입니다. $\mathfrak{U}$에 원소 $u$가 있으면, $\mathbf{Set}_{\mathfrak{U}}$에서 원소 하나인 집합 $\{u\}$에서 $X$로의 사상은 $X$의 원소 하나를 고르는 것과 같으므로 이 정의는 단사와 같은 말이 됩니다. $\mathfrak{U} = \emptyset$이면 사상이 $(\emptyset, \emptyset, \emptyset)$ 하나뿐이고 이것도 단사이므로, (7)은 모든 $\mathfrak{U}$에서 성립합니다.

에피사상은 그 반대 방향, 곧 $f$를 오른쪽에서 소거할 수 있는 사상입니다. 집합에서 $f$가 전사가 아니면 $f$의 상 밖의 점에서만 값이 다른 두 함수 $g$, $g'$을 만들 수 있고, 그러면 $g \circ f = g' \circ f$인데 $g \ne g'$입니다. 이 논증에는 값을 둘로 가를 원소 둘이 공역 쪽에 있어야 하므로, (8)은 $\mathfrak{U}$에 원소가 둘 이상일 때로 진술합니다. $\mathfrak{U}$의 원소가 하나뿐이면 실제로 전사가 아닌 에피사상이 있습니다(아래 반례).

(6)이 말하듯 함수에서 온 범주에서 단사는 모노사상이고 전사는 에피사상이지만, 그 역은 범주마다 따로 따져야 합니다. $\mathbb{Z} \subseteq \mathfrak{U}$이면 모노이드의 범주에는 전사가 아닌 에피사상이 있습니다(아래 반례). 군의 범주에서 에피사상이 전사인가 하는 물음은 이 강의에서 다루지 않습니다.

동형사상은 모노사상이고 에피사상이지만((2)), 둘 다인 사상이 동형사상일 필요는 없습니다. 사상이 많아야 하나인 범주에서는 모든 사상이 둘 다이므로((5)), 동형사상이 아닌 사상이 하나만 있어도 예가 됩니다.

:::remark[(1)–(5)의 증명]
(1) $\mathscr{A}^{\mathrm{op}}$에서 $f$의 정의역은 $Y$, 공역은 $X$이다. $f$가 $\mathscr{A}^{\mathrm{op}}$의 모노사상이라는 것은 모든 $Z$와 $g, g' \in \mathscr{A}^{\mathrm{op}}(Z, Y) = \mathscr{A}(Y, Z)$에 대하여 $f \circ^{\mathrm{op}} g = f \circ^{\mathrm{op}} g'$, 곧 $g \circ f = g' \circ f$이면 $g = g'$이라는 것이고([[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)), 이것이 $\mathscr{A}$에서 에피사상의 정의이다. 둘째 문장은 첫째 문장을 $\mathscr{A}^{\mathrm{op}}$에 쓰고 $(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}} = \mathscr{A}$(같은 항목의 (2))를 쓰면 나온다.

(2) [[isomorphism-in-a-category|범주의 동형사상]]의 (6)의 (i)과 (ii)가 각각 모노사상과 에피사상의 조건이다.

(3) (i) $g \circ f \circ x = g \circ f \circ x'$이면 $g$가 모노사상이므로 $f \circ x = f \circ x'$이고, $f$가 모노사상이므로 $x = x'$이다. $g \circ f$가 모노사상이고 $f \circ x = f \circ x'$이면 $(g \circ f) \circ x = g \circ (f \circ x) = g \circ (f \circ x') = (g \circ f) \circ x'$이므로 $x = x'$이다. (ii) (1)에 의해 $f$, $g$는 $\mathscr{A}^{\mathrm{op}}$의 모노사상이고, $\mathscr{A}^{\mathrm{op}}$에서 $g$를 먼저, $f$를 나중에 합성한 것은 $f \circ^{\mathrm{op}} g = g \circ f$이다. (i)을 $\mathscr{A}^{\mathrm{op}}$에 쓰면 $g \circ f$는 $\mathscr{A}^{\mathrm{op}}$의 모노사상이고, (1)에 의해 $\mathscr{A}$의 에피사상이다. 같은 길로, $g \circ f = f \circ^{\mathrm{op}} g$가 $\mathscr{A}^{\mathrm{op}}$의 모노사상이면 (i)에 의해 먼저 합성한 $g$가 $\mathscr{A}^{\mathrm{op}}$의 모노사상이고, (1)에 의해 $\mathscr{A}$의 에피사상이다.

(4) (i) $h \circ f = 1_X$이면 $1_X$는 동형사상이므로 (2)에 의해 모노사상이고, (3)의 (i)의 둘째 문장에 의해 $f$는 모노사상이다. $f \circ h = 1_Y$이면 같은 길로 (3)의 (ii)의 둘째 문장에 의해 $f$는 에피사상이다. (ii) $f \circ h = 1_Y$이고 $f$가 모노사상이면 $f \circ (h \circ f) = (f \circ h) \circ f = f = f \circ 1_X$이므로 $h \circ f = 1_X$이다. 따라서 $h$는 $f$의 역사상이다. 둘째 문장은 첫째 문장을 $\mathscr{A}^{\mathrm{op}}$에 쓰고 (1)과 반대 범주의 동형사상([[opposite-and-product-category|반대 범주와 곱 범주]]의 (3))을 쓰면 나온다. 왼쪽 역 $h$($h \circ f = 1_X$)는 $\mathscr{A}^{\mathrm{op}}$에서 $f \circ^{\mathrm{op}} h = 1_X$이므로 오른쪽 역이다.

(5) $x, x' \in \mathscr{A}(A, X)$이면 이 사상 집합의 원소가 많아야 하나이므로 $x = x'$이다. 따라서 모노사상의 조건은 언제나 성립하고, 에피사상의 조건도 같다. $\mathscr{C}_{\preceq}$의 사상 집합의 원소가 많아야 하나라는 것은 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)이다.
:::

:::remark[(6)–(8)의 증명]
(6) $(S, T, f)$에 같은 $A$에서 오는 두 사상 $(A, S, x)$, $(A, S, x')$이 있고 $(A, T, f \circ x) = (A, T, f \circ x')$라 하자. $a \in \beta(A)$이면 $f(x(a)) = f(x'(a))$이고 $f$가 단사이므로 $x(a) = x'(a)$이다. 따라서 [[function]]의 함수의 같음에 의해 $x = x'$이고 $(A, S, x) = (A, S, x')$이다. 에피사상 쪽은 $(T, Z, g)$, $(T, Z, g')$에서 $g \circ f = g' \circ f$이면, $b \in \beta(T)$마다 $f$가 전사이므로 $b = f(a)$인 $a$가 있고 $g(b) = g(f(a)) = g'(f(a)) = g'(b)$이므로 $g = g'$이다. 아홉 범주와 $\mathbf{Top}_{*, \mathfrak{U}}$는 이 구성으로 정했다([[categories-of-structures|집합·군·위상공간의 범주]]).

(7) 단사이면 모노사상이라는 것은 (6)이다. 거꾸로 $(A, B, f)$가 모노사상이라 하자. $\mathfrak{U} = \emptyset$이면 $\mathbf{Set}_{\emptyset}$의 사상은 $(\emptyset, \emptyset, \emptyset)$ 하나이고([[categories-of-structures|집합·군·위상공간의 범주]]의 (6)), 공집합에서 가는 함수 $\emptyset$은 단사이다. $\mathfrak{U} \ne \emptyset$이면 $u \in \mathfrak{U}$인 $u$가 있다. $a, a' \in A$이고 $f(a) = f(a')$이라 하자. 함수 $x = \{(u, a)\}$와 $x' = \{(u, a')\}$은 $\{u\}$에서 $A$로의 함수이고 $\{u\} \subseteq \mathfrak{U}$이므로 $(\{u\}, A, x)$와 $(\{u\}, A, x')$은 사상이다. $f \circ x = \{(u, f(a))\} = \{(u, f(a'))\} = f \circ x'$이므로 $f$가 모노사상이라는 것에서 $x = x'$이고, $(u, a) \in x'$이므로 $a = a'$이다. 따라서 $f$는 단사이다.

(8) 전사이면 에피사상이라는 것은 (6)이다. 거꾸로 $(A, B, f)$가 에피사상이고 $u, v \in \mathfrak{U}$, $u \ne v$라 하자. $Z = \{u, v\}$로 두고, $b \in B$에 대하여 $b \in f(A)$이면 $g(b) = u$, 아니면 $g(b) = v$로 정한 함수 $g : B \to Z$와 모든 $b$에서 값이 $u$인 함수 $g' : B \to Z$를 생각한다([[recursion-theorem|재귀 정리]]의 (1)). $Z \subseteq \mathfrak{U}$이므로 $(B, Z, g)$와 $(B, Z, g')$은 사상이다. 모든 $a \in A$에서 $f(a) \in f(A)$이므로 $g(f(a)) = u = g'(f(a))$이고, $g \circ f = g' \circ f$이다. $f$가 에피사상이므로 $g = g'$이고, 따라서 모든 $b \in B$에서 $g(b) = u \ne v$이므로 $b \in f(A)$이다. 곧 $f$는 전사이다.
:::

## 예시와 반례

:::example[두 대상의 범주에서 동형사상이 아닌 모노사상이자 에피사상]
[[category|범주]]의 예시의 범주는 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (iii)에 의해 $\{0, 1\}$ 위의 순서 $\le$가 정하는 범주이고, 사상 집합의 원소가 많아야 하나입니다. (5)에 의해 사상 $(0, 1)$은 모노사상이고 에피사상입니다. 그러나 $1$에서 $0$으로의 사상이 없으므로 $(0, 1)$은 동형사상이 아닙니다.
:::

:::example[이산위상에서 밀착위상으로 가는 항등함수]
[[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 반례에서 $X = \{0, 1\} \subseteq \mathfrak{U}$이고 사상 $i_X : (X, \mathscr{P}(X)) \to (X, \{\emptyset, X\})$는 $\mathbf{Top}_{\mathfrak{U}}$의 동형사상이 아니었습니다. 이 함수는 전단사이므로 (6)에 의해 모노사상이고 에피사상입니다. 함수에서 온 범주에서도 모노사상이자 에피사상인 사상이 동형사상이 아닐 수 있습니다.
:::

:::counterexample[원소가 하나인 𝔘 에서 전사가 아닌 에피사상]
$\mathfrak{U} = \{u\}$이면 $\mathbf{Set}_{\mathfrak{U}}$의 대상은 $\emptyset$과 $\{u\}$의 둘입니다. $\{u\}$에서 나가는 사상은 공역이 $\{u\}$인 것뿐이고(공집합이 아닌 집합에서 공집합으로의 함수는 없습니다), 그것은 항등사상 하나입니다. 따라서 $\{u\}$에서 같은 대상으로 가는 두 사상은 늘 같고, 공역이 $\{u\}$인 모든 사상은 에피사상입니다. 특히 $(\emptyset, \{u\}, \emptyset)$은 에피사상이지만, 함수 $\emptyset : \emptyset \to \{u\}$는 $u$를 값으로 갖지 않으므로 전사가 아닙니다. (8)의 가정 "$\mathfrak{U}$가 서로 다른 두 원소를 갖는다"는 빼면 결론이 거짓이 됩니다.
:::

:::counterexample[정수의 덧셈 모노이드로의 포함]
$\mathbb{Z} \subseteq \mathfrak{U}$라 하고, [[monoid|모노이드]]의 (2)의 (i)의 두 모노이드 $(\mathbb{Z}_{\geq 0}, +)$와 $(\mathbb{Z}, +)$를 $\mathbf{Mon}_{\mathfrak{U}}$의 대상으로 봅니다. 모든 $n \geq 0$에서 $\iota(n) = n$인 함수 $\iota : \mathbb{Z}_{\geq 0} \to \mathbb{Z}$는 덧셈과 항등원 $0$을 지키므로 모노이드 준동형이고, 단사이므로 (6)에 의해 모노사상입니다.

$\iota$는 에피사상이기도 합니다. $(M, \ast)$가 대상이고 $g, g' : \mathbb{Z} \to M$이 모노이드 준동형이며 $g \circ \iota = g' \circ \iota$, 곧 모든 $n \geq 0$에서 $g(n) = g'(n)$이라 합시다. $n \geq 0$이면 $g(-n) \ast g(n) = g(0) = e_M$이고 $g(n) \ast g(-n) = e_M$이므로 $g(-n)$은 $g(n)$의 역원이고, 같은 이유로 $g'(-n)$은 $g'(n) = g(n)$의 역원입니다. [[binary-operation|이항연산]]의 (2)에 의해 $g(-n) = g'(-n)$입니다. 모든 정수는 $n$이나 $-n$($n \geq 0$) 꼴이므로 $g = g'$입니다.

그러나 $-1$은 $\iota$의 값이 아니므로 $\iota$는 전사가 아니고, [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (1)의 (i)에 의해 동형사상도 아닙니다. 모노이드의 범주에서 에피사상은 전사일 필요가 없고, 모노사상이자 에피사상인 사상도 동형사상일 필요가 없습니다.
:::

## 확인 질문

:::check[Set_𝔘 에서 공집합에서 나가는 사상 (∅, B, ∅) 는 모노사상인가?]
그렇습니다. 함수 $\emptyset : \emptyset \to B$는 서로 다른 두 원소를 같은 값으로 보내는 일이 없으므로 단사이고, (7)에 의해 모노사상입니다. 직접 보아도, $\emptyset$으로 들어오는 두 사상 $(A, \emptyset, x)$, $(A, \emptyset, x')$에서 $x$와 $x'$은 둘 다 $A \times \emptyset = \emptyset$의 부분집합이므로 같습니다.
:::

:::check[Grp_𝔘 에서 전사인 준동형은 에피사상인가?]
그렇습니다. $\mathbf{Grp}_{\mathfrak{U}}$는 바탕 집합과 함수로 만든 범주이므로 (6)에 의해 전사인 사상은 에피사상입니다. 거꾸로 $\mathbf{Grp}_{\mathfrak{U}}$의 에피사상이 전사인가 하는 물음은 이 강의에서 다루지 않습니다.
:::
