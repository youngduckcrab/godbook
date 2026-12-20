---
title: 준순서와 모노이드가 정하는 범주
title_en: Preorders and Monoids as Categories
aliases: [준순서집합의 범주, 모노이드의 범주, 대상이 하나인 범주, 이산 범주, 자기 사상 모노이드, preordered set as a category, monoid as a category, one-object category, discrete category, endomorphism monoid]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 준순서집합에서 원소를 대상으로, 관계를 이루는 순서쌍을 사상으로 하는 범주를, 모노이드에서 대상이 하나이고 원소를 사상으로 하는 범주를 만든다. 두 대상 사이의 사상이 많아야 하나인 범주는 준순서를, 대상이 하나인 범주는 모노이드를 정하고, 동형사상은 서로 아래에 있는 원소와 가역원에 해당한다. 빈 범주와 이산 범주도 이 꼴이다.
requires: [set, subset, cartesian-product, function, recursion-theorem, relation, properties-of-relations, partial-order, binary-operation, group, category, isomorphism-in-a-category, monoid, preorder]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Examples 1.1.8(a)–(e), pp.13–16. 대상 하나인 범주와 모노이드의 대응을 정식으로 다루는 곳은 1.3절 Natural transformations, Example 1.3.21, p.35 와 3.2절 Small and large categories, Example 3.2.11, p.77
    checked: original
    note: "출처 Examples 1.1.8(e)(p.15)는 준순서집합을 두 대상 사이의 사상이 많아야 하나인 범주('a category A in which, for each A, B ∈ A, there is at most one map from A to B')로 볼 수 있다고 하고, 거꾸로 그런 범주에서 'Let us write A ≤ B to mean that there exists a map A → B' 로 정한 관계가 준순서라는 것을 합성과 항등사상에서 끌어낸다. 이 항목의 (1)–(3)이 그 두 방향이고, 출처가 'if A ≤ B and B ≤ A then A = B' 인 것을 'if A ≅ B in the corresponding category then A = B' 와 같다고 하는 것이 (2)이다. 출처는 사상의 이름을 정하지 않고('It is not important what letter we use'), 이 항목은 사상을 순서쌍 (x, y) 로 정한다. 출처 Examples 1.1.8(c)–(d)(pp.14–15)는 대상이 하나인 범주가 사상 전체와 합성으로 모노이드를 이루고, 모든 사상이 동형사상이면 군이 된다고 하며, 그 대응의 정식 진술을 Example 3.2.11(p.77)로 미룬다. 출처 Examples 1.1.8(c)(p.14)는 대상이 하나인 범주의 그 대상을 무슨 글자로 쓰든 상관없다('It is not important what letter or symbol we use to denote the object')고 하고, 이 항목의 𝒞_M 은 그 대상을 M 의 항등원 e 로 정한다. 출처 Example 1.3.21(p.35)은 대상이 하나인 범주에 그 대상의 자기 사상들이 합성으로 이루는 모노이드를 대응시키고, 이 항목의 (7)의 자기 사상 모노이드가 그것이다. 이 항목은 대응을 범주의 같음과 대상의 이름 바꾸기로 (5)–(7)에 적는다. 빈 범주, 대상과 사상이 하나인 범주, •→• 는 출처 Examples 1.1.8(a)(p.13)의 ∅, 1, •→• 이고, 이산 범주는 Examples 1.1.8(b)(p.13)의 'no maps at all apart from identities' 인 범주이다. 예시 '정수의 나누어떨어짐이 정하는 범주'는 출처 p.16 의 '2 | −2 and −2 | 2 but 2 ≠ −2' 와 같은 예이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 동형사상은 [[category|범주]]와 [[isomorphism-in-a-category|범주의 동형사상]]의 것이고, 준순서와 준순서집합은 [[preorder|준순서]], 모노이드와 가역원 $M^{\times}$는 [[monoid|모노이드]]의 것이다.

**준순서집합의 범주.** $(S, \preceq)$가 준순서집합이라 하자. 범주 $\mathscr{C}_{\preceq}$를 다음과 같이 정한다.

- $\operatorname{Ob}\mathscr{C}_{\preceq} = S$이고 $\operatorname{Mor}\mathscr{C}_{\preceq} = \preceq$, 곧 $x \preceq y$인 순서쌍 $(x, y)$ 전체의 집합이다.
- $\operatorname{dom}(x, y) = x$, $\operatorname{cod}(x, y) = y$, $1_x = (x, x)$이다.
- 합성할 수 있는 쌍은 $((y, z), (x, y))$ 꼴이고, 그 합성은 $(y, z) \circ (x, y) = (x, z)$이다.

$\preceq$가 반사적이므로 $S$는 $\preceq$의 원소들의 첫째 성분 전체의 집합이고, 그래서 기호에 $S$를 따로 적지 않는다.

**모노이드의 범주.** $(M, \ast)$가 모노이드이고 $e$가 그 항등원이라 하자. 범주 $\mathscr{C}_M$을 다음과 같이 정한다.

- $\operatorname{Ob}\mathscr{C}_M = \{e\}$이고 $\operatorname{Mor}\mathscr{C}_M = M$이다.
- 모든 $a \in M$에서 $\operatorname{dom} a = \operatorname{cod} a = e$이고, $1_e = e$이다.
- 모든 쌍 $(a, b) \in M \times M$이 합성할 수 있는 쌍이고, 그 합성은 $a \circ b = a \ast b$이다.

다음이 성립한다.

1. (준순서집합의 범주) $\mathscr{C}_{\preceq}$는 범주이다. $x, y \in S$이면 $x \preceq y$일 때 $\mathscr{C}_{\preceq}(x, y) = \{(x, y)\}$이고, 그렇지 않을 때 $\mathscr{C}_{\preceq}(x, y) = \emptyset$이다. 따라서 $\mathscr{C}_{\preceq}$의 사상 집합은 모두 원소가 많아야 하나이다.
2. (동형사상) $\mathscr{C}_{\preceq}$에서 사상 $(x, y)$가 동형사상인 것은 정확히 $y \preceq x$이기도 할 때이고, 이때 $(x, y)^{-1} = (y, x)$이다. 따라서 $\mathscr{C}_{\preceq}$에서 $x \cong y$인 것은 정확히 $x \preceq y$이고 $y \preceq x$일 때이고, $\preceq$가 부분순서인 것은 정확히 $\mathscr{C}_{\preceq}$에서 $x \cong y$이면 $x = y$일 때이다.
3. (사상이 많아야 하나인 범주) $\mathscr{A}$가 범주이고 모든 $A, B \in \operatorname{Ob}\mathscr{A}$에서 $\mathscr{A}(A, B)$의 원소가 많아야 하나라 하자. $\operatorname{Ob}\mathscr{A}$ 위의 관계
   $$
   \begin{aligned}
   \preceq_{\mathscr{A}} = \{(A, B) :\ &A, B \in \operatorname{Ob}\mathscr{A}, \\
   &\mathscr{A}(A, B) \ne \emptyset\}
   \end{aligned}
   $$
   는 준순서이다. 사상 $f$에 $(\operatorname{dom} f, \operatorname{cod} f)$를 대응시키는 함수 $\operatorname{Mor}\mathscr{A} \to \preceq_{\mathscr{A}}$는 전단사이고, 항등사상 $1_A$를 $(A, A)$로, 합성 $g \circ f$를 $(\operatorname{dom} f, \operatorname{cod} g)$로 보낸다. $\mathscr{A} = \mathscr{C}_{\preceq}$이면 $\preceq_{\mathscr{A}} = \preceq$이고 이 함수는 항등함수이다.
4. (작은 예)
   - (i) 공집합 위의 준순서 $\emptyset$에 대하여 $\mathscr{C}_{\emptyset}$은 [[category|범주]]의 (5)의 빈 범주이다.
   - (ii) $S$가 집합이면 같음 $\{(x, x) : x \in S\}$가 정하는 범주를 $S$ 위의 **이산 범주**(discrete category)라 한다. 그 사상은 모두 항등사상이다.
   - (iii) 정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서 $\preceq$에 대하여 $\mathscr{C}_{\preceq}$는 [[category|범주]]의 예시 '대상이 둘이고 항등사상이 아닌 사상이 하나인 범주'와 같은 범주이다.
5. (모노이드의 범주) $\mathscr{C}_M$은 대상이 하나인 범주이고 $\mathscr{C}_M(e, e) = M$이다.
6. (가역원과 동형사상) $a \in M$이 $\mathscr{C}_M$의 동형사상인 것은 정확히 $a \in M^{\times}$일 때이고, 이때 $\mathscr{C}_M$에서의 역사상은 $a^{-1}$이다. 따라서 $(M, \ast)$가 군인 것은 정확히 $\mathscr{C}_M$의 모든 사상이 동형사상일 때이다.
7. (대상이 하나인 범주) $\mathscr{A}$가 범주이고 $\operatorname{Ob}\mathscr{A} = \{A\}$라 하자. 그러면 $\operatorname{Mor}\mathscr{A}$의 모든 쌍이 합성할 수 있는 쌍이고, 합성은 $\operatorname{Mor}\mathscr{A}$ 위의 이항연산이다. $(\operatorname{Mor}\mathscr{A}, \circ)$는 항등원이 $1_A$인 모노이드이고, 이것을 $\mathscr{A}$의 **자기 사상 모노이드**라 한다.
   - (i) 모노이드 $M$에 대하여 $\mathscr{C}_M$의 자기 사상 모노이드는 $(M, \ast)$ 자신이다.
   - (ii) $\mathscr{A}$의 자기 사상 모노이드 $M$에 대하여 $\mathscr{C}_M$은 $\mathscr{A}$와 사상의 집합, 합성이 같고, 하나뿐인 대상이 $A$ 대신 $1_A$인 범주이다. 따라서 $\mathscr{C}_M = \mathscr{A}$인 것은 정확히 $A = 1_A$일 때이다.
:::

:::english
Categories, hom-sets and isomorphisms are as in the items on categories and isomorphisms; preorders and preordered sets are as in the item on preorders; monoids and $M^{\times}$ are as in the item on monoids.

**The category of a preordered set.** Let $(S, \preceq)$ be a preordered set. The category $\mathscr{C}_{\preceq}$ has $\operatorname{Ob}\mathscr{C}_{\preceq} = S$ and $\operatorname{Mor}\mathscr{C}_{\preceq} = \preceq$, the set of pairs $(x, y)$ with $x \preceq y$; $\operatorname{dom}(x, y) = x$, $\operatorname{cod}(x, y) = y$, $1_x = (x, x)$; the composable pairs are those of the form $((y, z), (x, y))$, with composite $(y, z) \circ (x, y) = (x, z)$. Since $\preceq$ is reflexive, $S$ is the set of first coordinates of elements of $\preceq$, so $S$ is not written in the notation.

**The category of a monoid.** Let $(M, \ast)$ be a monoid with identity $e$. The category $\mathscr{C}_M$ has $\operatorname{Ob}\mathscr{C}_M = \{e\}$ and $\operatorname{Mor}\mathscr{C}_M = M$; $\operatorname{dom} a = \operatorname{cod} a = e$ for all $a \in M$ and $1_e = e$; every pair $(a, b) \in M \times M$ is composable, with $a \circ b = a \ast b$.

The following hold.

1. (Categories of preordered sets) $\mathscr{C}_{\preceq}$ is a category. For $x, y \in S$, $\mathscr{C}_{\preceq}(x, y) = \{(x, y)\}$ if $x \preceq y$ and $\mathscr{C}_{\preceq}(x, y) = \emptyset$ otherwise. Hence every hom-set of $\mathscr{C}_{\preceq}$ has at most one element.
2. (Isomorphisms) In $\mathscr{C}_{\preceq}$, a morphism $(x, y)$ is an isomorphism exactly when also $y \preceq x$, and then $(x, y)^{-1} = (y, x)$. Hence $x \cong y$ in $\mathscr{C}_{\preceq}$ exactly when $x \preceq y$ and $y \preceq x$, and $\preceq$ is a partial order exactly when $x \cong y$ in $\mathscr{C}_{\preceq}$ implies $x = y$.
3. (Categories with at most one morphism between two objects) Let $\mathscr{A}$ be a category in which every hom-set has at most one element. The relation $\preceq_{\mathscr{A}} = \{(A, B) : A, B \in \operatorname{Ob}\mathscr{A},\ \mathscr{A}(A, B) \ne \emptyset\}$ on $\operatorname{Ob}\mathscr{A}$ is a preorder. The function $\operatorname{Mor}\mathscr{A} \to \preceq_{\mathscr{A}}$ assigning $(\operatorname{dom} f, \operatorname{cod} f)$ to $f$ is a bijection, sends $1_A$ to $(A, A)$ and $g \circ f$ to $(\operatorname{dom} f, \operatorname{cod} g)$. If $\mathscr{A} = \mathscr{C}_{\preceq}$, then $\preceq_{\mathscr{A}} = \preceq$ and this function is the identity function.
4. (Small examples)
   - (i) For the preorder $\emptyset$ on the empty set, $\mathscr{C}_{\emptyset}$ is the empty category.
   - (ii) For a set $S$, the category given by equality $\{(x, x) : x \in S\}$ is the **discrete category** on $S$. All its morphisms are identities.
   - (iii) For the restriction $\preceq$ of the integer order $\le$ to $\{0, 1\}$, $\mathscr{C}_{\preceq}$ is the category of the example in the item on categories with two objects and one non-identity morphism.
5. (Categories of monoids) $\mathscr{C}_M$ is a category with one object, and $\mathscr{C}_M(e, e) = M$.
6. (Invertible elements and isomorphisms) An element $a \in M$ is an isomorphism of $\mathscr{C}_M$ exactly when $a \in M^{\times}$, and then its inverse in $\mathscr{C}_M$ is $a^{-1}$. Hence $(M, \ast)$ is a group exactly when every morphism of $\mathscr{C}_M$ is an isomorphism.
7. (One-object categories) Let $\mathscr{A}$ be a category with $\operatorname{Ob}\mathscr{A} = \{A\}$. Then every pair of morphisms is composable, and composition is a binary operation on $\operatorname{Mor}\mathscr{A}$. The pair $(\operatorname{Mor}\mathscr{A}, \circ)$ is a monoid with identity $1_A$, called the **endomorphism monoid** of $\mathscr{A}$.
   - (i) For a monoid $M$, the endomorphism monoid of $\mathscr{C}_M$ is $(M, \ast)$ itself.
   - (ii) If $M$ is the endomorphism monoid of $\mathscr{A}$, then $\mathscr{C}_M$ has the same set of morphisms and the same composition as $\mathscr{A}$, and its only object is $1_A$ instead of $A$. Hence $\mathscr{C}_M = \mathscr{A}$ exactly when $A = 1_A$.
:::

## 직관

범주의 정의는 사상이 함수일 것을 요구하지 않습니다. 이 항목의 두 구성은 그것을 보여 주는 가장 작은 예입니다.

준순서집합의 범주에서 사상 $(x, y)$는 "$x \preceq y$이다"라는 사실 하나입니다. 합성은 추이성 "$x \preceq y$이고 $y \preceq z$이면 $x \preceq z$"이고, 항등사상은 반사성 "$x \preceq x$"입니다. 두 대상 사이에 사상이 많아야 하나이므로 결합법칙과 항등법칙은 저절로 성립합니다. 양쪽이 같은 사상 집합의 원소이기 때문입니다. 거꾸로 (3)은 사상이 많아야 하나인 범주가 사실상 준순서라는 것입니다. 사상마다 그 양 끝만 기억하면 되기 때문입니다.

모노이드의 범주는 정반대 모양입니다. 대상은 하나뿐이고, 모든 정보가 사상과 합성에 있습니다. 대상을 무엇으로 부르는지는 중요하지 않습니다. (7)의 (ii)는 범주에서 모노이드로 갔다가 돌아오면 하나뿐인 대상의 이름만 바뀐다는 것입니다. 이 사이트는 이 구성에서 대상을 모노이드의 항등원 $e$로 정했습니다.

:::remark[(1)–(3)의 증명]
(1) $\preceq \subseteq S \times S$는 집합이다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $(x, y)$에 $x$를 대응시키는 $\operatorname{dom} : \preceq \to S$, $(x, y)$에 $y$를 대응시키는 $\operatorname{cod} : \preceq \to S$, $x$에 $(x, x)$를 대응시키는 함수 $S \to \preceq$가 있다(마지막 것은 $\preceq$가 반사적이어서 $(x, x) \in \preceq$이기 때문이다). 합성할 수 있는 쌍 $(g, f)$는 $\operatorname{dom} g = \operatorname{cod} f$인 쌍이므로 $f = (x, y)$, $g = (y, z)$ 꼴이고, $x \preceq y$와 $y \preceq z$에서 추이성에 의해 $(x, z) \in \preceq$이다. 따라서 재귀 정리의 (1)에 의해 합성은 합성할 수 있는 쌍의 집합에서 $\preceq$로의 함수이다. (C1), (C2)는 정의에서 바로 나온다. (C3): $f = (x, y)$, $g = (y, z)$, $h = (z, w)$이면 $h \circ g = (y, w)$, $g \circ f = (x, z)$이므로 $(h \circ g) \circ f$와 $h \circ (g \circ f)$는 모두 $(x, w)$이다. (C4): $(x, y) \circ (x, x) = (x, y)$이고 $(y, y) \circ (x, y) = (x, y)$이다. 사상 집합: $\mathscr{C}_{\preceq}(x, y)$는 정의역이 $x$, 공역이 $y$인 순서쌍, 곧 $(x, y)$ 하나만 담을 수 있고, $(x, y) \in \preceq$일 때 그리고 그때에만 그것을 담는다.

(2) $(x, y)$의 역사상은 $\mathscr{C}_{\preceq}(y, x)$에 있어야 하므로 (1)에 의해 $(y, x)$, 곧 $y \preceq x$일 때만 있을 수 있다. $y \preceq x$이면 $(y, x) \circ (x, y) = (x, x) = 1_x$이고 $(x, y) \circ (y, x) = (y, y) = 1_y$이므로 $(y, x)$가 역사상이다. 따라서 $x \cong y$인 것은 정확히 $(x, y)$가 있고 그것이 동형사상일 때, 곧 $x \preceq y$이고 $y \preceq x$일 때이다. 마지막 문장은 이것과 [[preorder|준순서]]의 (3)이다.

(3) 반사성: $1_A \in \mathscr{A}(A, A)$이므로 $(A, A) \in \preceq_{\mathscr{A}}$이다. 추이성: $f \in \mathscr{A}(A, B)$, $g \in \mathscr{A}(B, C)$이면 $g \circ f \in \mathscr{A}(A, C)$이다([[category|범주]]의 (2)). 함수: [[category|범주]]의 (1)에 의해 $f \in \mathscr{A}(\operatorname{dom} f, \operatorname{cod} f)$이므로 $(\operatorname{dom} f, \operatorname{cod} f) \in \preceq_{\mathscr{A}}$이다. 단사: $(\operatorname{dom} f, \operatorname{cod} f) = (\operatorname{dom} f', \operatorname{cod} f')$이면 $f$와 $f'$이 같은 사상 집합에 속하고, 그 원소가 많아야 하나이므로 $f = f'$이다. 전사: $(A, B) \in \preceq_{\mathscr{A}}$이면 $\mathscr{A}(A, B)$의 원소 $f$가 있고 $f$의 값은 $(A, B)$이다. $1_A$의 값은 (C1)에 의해 $(A, A)$이고, $g \circ f$의 값은 (C2)에 의해 $(\operatorname{dom} f, \operatorname{cod} g)$이다. $\mathscr{A} = \mathscr{C}_{\preceq}$이면 (1)에 의해 $\mathscr{C}_{\preceq}(x, y) \ne \emptyset$인 것은 정확히 $x \preceq y$일 때이고, 사상 $(x, y)$의 값은 $(x, y)$이다.
:::

:::remark[(4)–(7)의 증명]
(4) (i) 공집합 위의 관계는 $\emptyset$뿐이고 준순서이다([[preorder|준순서]]의 (5)). $\mathscr{C}_{\emptyset}$은 대상이 없는 범주이므로 [[category|범주]]의 (5)의 빈 범주이다. (ii) 같음은 준순서이고([[preorder|준순서]]의 (5)), 그 원소 $(x, x)$는 모두 항등사상 $1_x$이다. (iii) 두 범주는 대상의 집합 $\{0, 1\}$, 사상의 집합 $\{(0, 0), (0, 1), (1, 1)\}$, 정의역, 공역, 항등사상, 합성이 정의에서 글자 그대로 같다.

(5) $\operatorname{dom}$, $\operatorname{cod}$, 항등사상을 정하는 함수는 상수함수이고, 모든 사상의 정의역과 공역이 $e$이므로 모든 쌍이 합성할 수 있는 쌍이며 합성은 이항연산 $\ast$이다. (C1), (C2)는 모든 값이 $e$이므로 성립한다. (C3)은 $\ast$의 결합법칙이고, (C4)는 $e$가 $\ast$의 항등원이라는 것이다. $\mathscr{C}_M(e, e)$는 정의역과 공역이 $e$인 사상 전체, 곧 $M$이다.

(6) $\mathscr{C}_M$에서 $a$의 역사상은 $b \circ a = 1_e$, $a \circ b = 1_e$, 곧 $b \ast a = e$, $a \ast b = e$인 $b \in M$이다. 이것은 $b$가 $a$의 역원이라는 것이다. 따라서 $a$가 동형사상인 것은 정확히 $a \in M^{\times}$일 때이고 역사상은 $a^{-1}$이다. 마지막 문장은 [[monoid|모노이드]]의 (5)의 (iii)이다.

(7) 모든 사상의 정의역과 공역은 $A$이므로 모든 쌍이 합성할 수 있다. 합성은 $\operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{A}$에서 $\operatorname{Mor}\mathscr{A}$로의 함수, 곧 이항연산이다. (C3)이 결합법칙이고 (C4)가 $1_A$가 항등원이라는 것이다. (i) $\mathscr{C}_M$의 사상의 집합은 $M$, 합성은 $\ast$이다. (ii) $\mathscr{C}_M$의 대상은 $M$의 항등원 $1_A$ 하나이고, 사상의 집합은 $\operatorname{Mor}\mathscr{A}$, 합성은 $\mathscr{A}$의 합성, 정의역·공역은 상수 $1_A$, 항등사상은 $1_A$이다. $\mathscr{A}$와 여섯 가지를 비교하면, 사상의 집합과 합성은 같고, 나머지 넷은 $A$를 $1_A$로 바꾼 것이다. 따라서 $A = 1_A$이면 여섯 가지가 모두 같고, $A \ne 1_A$이면 $\operatorname{Ob}\mathscr{A} = \{A\} \ne \{1_A\}$이다.
:::

## 예시와 반례

:::example[정수의 나누어떨어짐이 정하는 범주]
[[preorder|준순서]]의 (2)의 준순서 $\mid$가 정하는 범주 $\mathscr{C}_{\mid}$에서 대상은 정수이고, $a$에서 $b$로의 사상은 $a \mid b$일 때 $(a, b)$ 하나뿐입니다. $2 \mid -2$이고 $-2 \mid 2$이므로 (2)에 의해 $(2, -2)$는 동형사상이고 $2 \cong -2$이지만 $2 \ne -2$입니다. 또 모든 정수 $a$에서 $a \mid 0$이므로 모든 대상에서 $0$으로 가는 사상이 정확히 하나 있고, $1 \mid a$이므로 $1$에서 모든 대상으로 가는 사상이 정확히 하나 있습니다.
:::

:::example[정수의 덧셈이 정하는 범주]
[[monoid|모노이드]]의 (2)의 (i)의 $(\mathbb{Z}_{\geq 0}, +)$가 정하는 범주 $\mathscr{C}_{\mathbb{Z}_{\geq 0}}$은 대상이 $0$ 하나이고 사상이 $0$ 이상인 정수 전체이며, $m \circ n = m + n$입니다. 항등사상은 $0$입니다. $(\mathbb{Z}_{\geq 0}, +)$의 가역원은 $0$뿐이므로(모노이드의 확인 질문) (6)에 의해 이 범주의 동형사상은 항등사상 하나뿐입니다. 같은 구성을 $(\mathbb{Z}, +)$에 하면 모든 사상이 동형사상인 범주가 되고, $n$의 역사상은 $-n$입니다.
:::

:::counterexample[정수의 뺄셈으로는 대상이 하나인 범주를 만들 수 없다]
대상을 $0$ 하나로, 사상을 정수 전체로, 합성을 뺄셈 $m \circ n = m - n$으로 정하면 (C3)이 깨집니다. $(5 \circ 3) \circ 2 = 2 - 2 = 0$이고 $5 \circ (3 \circ 2) = 5 - 1 = 4$입니다. 항등사상도 정할 수 없습니다. $1_0 = c$이면 (C4)에서 $c - n = n$이 모든 정수 $n$에서 성립해야 하는데, $n = 0$이면 $c = 0$이고 $n = 1$이면 $c = 2$입니다. 대상이 하나인 자료가 범주가 되는 것은 정확히 합성이 모노이드의 연산일 때입니다((5), (7)).
:::

## 확인 질문

:::check[이산 범주에서 두 대상이 동형이면 같은가?]
같습니다. 이산 범주의 사상은 $(x, x)$ 꼴뿐이므로 $x$에서 $y$로의 사상이 있으면 $x = y$입니다. (2)로 말하면, 같음은 부분순서이므로 $x \cong y$이면 $x = y$입니다.
:::

:::check[원소가 하나인 모노이드 ({x}, ∗) 가 정하는 범주는 무엇인가?]
대상이 $x$ 하나, 사상이 $x$ 하나이고 $x \circ x = x$, $1_x = x$인 범주입니다. [[category|범주]]의 예시 '대상도 사상도 하나인 범주'와 같고, $\{x\}$ 위의 같음이 정하는 이산 범주 $\mathscr{C}_{\{(x, x)\}}$와는 사상이 $x$와 $(x, x)$로 다릅니다.
:::
