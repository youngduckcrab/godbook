---
title: 반대 범주와 곱 범주
title_en: Opposite Category and Product Category
aliases: [반대 범주, 쌍대 범주, 곱 범주, 반대 모노이드, opposite category, dual category, product category, opposite monoid]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 범주의 대상과 사상은 그대로 두고 정의역과 공역을 맞바꾸어 합성의 순서를 뒤집은 반대 범주와, 두 범주의 대상의 쌍과 사상의 쌍으로 만든 곱 범주를 정의한다. 반대 범주의 반대 범주는 처음 범주이고 동형사상과 역사상은 반대 범주에서도 같다. 곱 범주의 사상이 동형사상인 것은 두 성분이 모두 동형사상일 때이다. 모노이드가 정하는 범주의 반대 범주는 반대 모노이드가 정하는 범주이다.
requires: [set, cartesian-product, function, recursion-theorem, binary-operation, category, isomorphism-in-a-category, monoid, small-categories-as-structures]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.1절 Categories, Construction 1.1.9, Remark 1.1.10, Construction 1.1.11, p.16 과 Exercise 1.1.14, p.17
    checked: original
    note: "출처 Construction 1.1.9 는 ob(A^op) = ob(A), A^op(B, A) = A(A, B) 로 두고 항등사상은 A 의 것과 같으며 합성은 A 의 합성의 인자를 뒤집은 것('the same as in A, but with the arguments reversed')이라고 정의한다. 출처는 A 의 사상 f : A → B 에 대응하는 A^op 의 사상 B → A 도 f 라 부르고, 다른 이름(f^op 등)을 좋아하는 사람도 있다고 적는다. 이 항목은 Mor 𝒜^op = Mor 𝒜 로 두고 dom 과 cod 를 맞바꾸므로 사상의 이름이 바뀌지 않으며, (1)의 사상 집합의 등식이 출처의 정의식이다. 출처 Remark 1.1.10 은 쌍대 원리를 비형식적으로('Informally') 진술한다(모든 범주론적 정의, 정리, 증명에는 화살을 뒤집어 얻는 쌍대가 있다). 이 사이트는 그 원리를 정리로 두지 않고, 쌍대 진술이 필요할 때 반대 범주에 앞의 정리를 쓰는 식으로 각각 증명한다(범주론 입문 강의 1단원 글). 출처 Construction 1.1.11 은 곱 범주의 대상과 사상 집합을 정하고 합성과 항등사상은 Exercise 1.1.14 로 남기며 'There is only one sensible way to define them' 이라 한다. 이 항목의 곱 범주의 합성과 항등사상(성분마다)이 그 연습문제의 답이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성할 수 있는 쌍, 동형사상은 [[category|범주]]와 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 아래에서 $\mathscr{A}$와 $\mathscr{B}$는 범주이고, 합성 $\circ$, 항등사상 $1_A$, $\operatorname{dom}$, $\operatorname{cod}$는 각 범주의 것이다.

**반대 범주.** $\mathscr{A}$의 **반대 범주**(opposite category) $\mathscr{A}^{\mathrm{op}}$는 다음 여섯 가지로 정한다.

- $\operatorname{Ob}\mathscr{A}^{\mathrm{op}} = \operatorname{Ob}\mathscr{A}$이고 $\operatorname{Mor}\mathscr{A}^{\mathrm{op}} = \operatorname{Mor}\mathscr{A}$이다.
- $\mathscr{A}^{\mathrm{op}}$에서 사상 $f$의 정의역은 $\mathscr{A}$에서의 $\operatorname{cod} f$이고, 공역은 $\mathscr{A}$에서의 $\operatorname{dom} f$이다.
- 대상 $A$의 항등사상은 $\mathscr{A}$에서의 $1_A$이다.
- $\mathscr{A}^{\mathrm{op}}$에서 합성할 수 있는 쌍 $(g, f)$의 합성은 $g \circ^{\mathrm{op}} f = f \circ g$이다. 여기서 오른쪽은 $\mathscr{A}$의 합성이다.

**곱 범주.** $\mathscr{A}$와 $\mathscr{B}$의 **곱 범주**(product category) $\mathscr{A} \times \mathscr{B}$는 다음 여섯 가지로 정한다.

- $\operatorname{Ob}(\mathscr{A} \times \mathscr{B}) = \operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B}$이고 $\operatorname{Mor}(\mathscr{A} \times \mathscr{B}) = \operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$이다.
- 사상 $(f, g)$의 정의역은 $(\operatorname{dom} f, \operatorname{dom} g)$이고 공역은 $(\operatorname{cod} f, \operatorname{cod} g)$이다.
- 대상 $(A, B)$의 항등사상은 $(1_A, 1_B)$이다.
- 합성할 수 있는 쌍 $((f', g'), (f, g))$의 합성은 $(f', g') \circ (f, g) = (f' \circ f, g' \circ g)$이다.

**반대 모노이드.** $(M, \ast)$가 [[monoid|모노이드]]이면 $a \ast^{\mathrm{op}} b = b \ast a$로 정한 $M$ 위의 이항연산 $\ast^{\mathrm{op}}$로 $(M, \ast^{\mathrm{op}})$를 **반대 모노이드**라 하고 $M^{\mathrm{op}}$로 쓴다.

다음이 성립한다.

1. (반대 범주) $\mathscr{A}^{\mathrm{op}}$는 범주이다. $(g, f)$가 $\mathscr{A}^{\mathrm{op}}$에서 합성할 수 있는 것은 정확히 $(f, g)$가 $\mathscr{A}$에서 합성할 수 있을 때이다. $A, B \in \operatorname{Ob}\mathscr{A}$이면 $\mathscr{A}^{\mathrm{op}}(A, B) = \mathscr{A}(B, A)$이다.
2. (두 번 뒤집기) $(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}} = \mathscr{A}$이다. 곧 두 범주의 여섯 가지가 모두 같다.
3. (반대 범주의 동형사상) $f \in \mathscr{A}(A, B)$라 하자. $f$가 $\mathscr{A}^{\mathrm{op}}$의 동형사상인 것은 정확히 $\mathscr{A}$의 동형사상일 때이고, 그때 두 범주에서 $f$의 역사상은 같다. 따라서 $A \cong B$가 $\mathscr{A}^{\mathrm{op}}$에서 성립하는 것은 정확히 $\mathscr{A}$에서 성립할 때이다.
4. (곱 범주) $\mathscr{A} \times \mathscr{B}$는 범주이다. $(A, B), (A', B') \in \operatorname{Ob}(\mathscr{A} \times \mathscr{B})$이면
   $$
   \begin{aligned}
   &(\mathscr{A} \times \mathscr{B})((A, B), (A', B')) \\
   &\quad = \mathscr{A}(A, A') \times \mathscr{B}(B, B')
   \end{aligned}
   $$
   이다.
5. (곱 범주의 동형사상) $(f, g)$가 $\mathscr{A} \times \mathscr{B}$의 동형사상인 것은 정확히 $f$가 $\mathscr{A}$의 동형사상이고 $g$가 $\mathscr{B}$의 동형사상일 때이다. 그때 $(f, g)^{-1} = (f^{-1}, g^{-1})$이다.
6. (빈 범주) $\mathscr{A}$가 빈 범주이면 $\mathscr{A}^{\mathrm{op}}$와 $\mathscr{A} \times \mathscr{B}$와 $\mathscr{B} \times \mathscr{A}$는 빈 범주이다.
7. (곱과 반대) $(\mathscr{A} \times \mathscr{B})^{\mathrm{op}} = \mathscr{A}^{\mathrm{op}} \times \mathscr{B}^{\mathrm{op}}$이다.
8. (모노이드) $(M, \ast)$가 모노이드이면 $M^{\mathrm{op}}$는 항등원이 $M$의 항등원과 같은 모노이드이고, 모노이드가 정하는 범주([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]])에 대하여 $(\mathscr{C}_M)^{\mathrm{op}} = \mathscr{C}_{M^{\mathrm{op}}}$이다. $(M, \ast)$가 교환법칙을 만족하면 $M^{\mathrm{op}} = M$이고 $(\mathscr{C}_M)^{\mathrm{op}} = \mathscr{C}_M$이다.
:::

:::english
Categories, hom-sets, composable pairs and isomorphisms are those of the items on categories and on isomorphisms in a category. Below, $\mathscr{A}$ and $\mathscr{B}$ are categories.

**Opposite category.** The **opposite category** $\mathscr{A}^{\mathrm{op}}$ has $\operatorname{Ob}\mathscr{A}^{\mathrm{op}} = \operatorname{Ob}\mathscr{A}$ and $\operatorname{Mor}\mathscr{A}^{\mathrm{op}} = \operatorname{Mor}\mathscr{A}$; the domain of $f$ in $\mathscr{A}^{\mathrm{op}}$ is $\operatorname{cod} f$ in $\mathscr{A}$ and its codomain is $\operatorname{dom} f$; the identity of $A$ is $1_A$; and the composite of a composable pair $(g, f)$ is $g \circ^{\mathrm{op}} f = f \circ g$, the right-hand side computed in $\mathscr{A}$.

**Product category.** The **product category** $\mathscr{A} \times \mathscr{B}$ has $\operatorname{Ob} = \operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B}$ and $\operatorname{Mor} = \operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{B}$; the domain and codomain of $(f, g)$ are $(\operatorname{dom} f, \operatorname{dom} g)$ and $(\operatorname{cod} f, \operatorname{cod} g)$; the identity of $(A, B)$ is $(1_A, 1_B)$; and $(f', g') \circ (f, g) = (f' \circ f, g' \circ g)$.

**Opposite monoid.** For a monoid $(M, \ast)$, the **opposite monoid** $M^{\mathrm{op}}$ is $(M, \ast^{\mathrm{op}})$ with $a \ast^{\mathrm{op}} b = b \ast a$.

The following hold.

1. (Opposite category) $\mathscr{A}^{\mathrm{op}}$ is a category; $(g, f)$ is composable in $\mathscr{A}^{\mathrm{op}}$ if and only if $(f, g)$ is composable in $\mathscr{A}$; and $\mathscr{A}^{\mathrm{op}}(A, B) = \mathscr{A}(B, A)$.
2. (Reversing twice) $(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}} = \mathscr{A}$: all six pieces of data agree.
3. (Isomorphisms in the opposite) For $f \in \mathscr{A}(A, B)$, $f$ is an isomorphism in $\mathscr{A}^{\mathrm{op}}$ if and only if it is one in $\mathscr{A}$, with the same inverse. Hence $A \cong B$ in $\mathscr{A}^{\mathrm{op}}$ if and only if $A \cong B$ in $\mathscr{A}$.
4. (Product category) $\mathscr{A} \times \mathscr{B}$ is a category, and $(\mathscr{A} \times \mathscr{B})((A, B), (A', B')) = \mathscr{A}(A, A') \times \mathscr{B}(B, B')$.
5. (Isomorphisms in the product) $(f, g)$ is an isomorphism in $\mathscr{A} \times \mathscr{B}$ if and only if $f$ and $g$ are isomorphisms, and then $(f, g)^{-1} = (f^{-1}, g^{-1})$.
6. (Empty category) If $\mathscr{A}$ is the empty category, then $\mathscr{A}^{\mathrm{op}}$, $\mathscr{A} \times \mathscr{B}$ and $\mathscr{B} \times \mathscr{A}$ are empty.
7. (Products and opposites) $(\mathscr{A} \times \mathscr{B})^{\mathrm{op}} = \mathscr{A}^{\mathrm{op}} \times \mathscr{B}^{\mathrm{op}}$.
8. (Monoids) If $(M, \ast)$ is a monoid, then $M^{\mathrm{op}}$ is a monoid with the same identity, and $(\mathscr{C}_M)^{\mathrm{op}} = \mathscr{C}_{M^{\mathrm{op}}}$. If $\ast$ is commutative, then $M^{\mathrm{op}} = M$ and $(\mathscr{C}_M)^{\mathrm{op}} = \mathscr{C}_M$.
:::

## 직관

반대 범주는 화살의 방향만 거꾸로 읽은 범주입니다. 사상은 하나도 바꾸지 않고, "어디서 출발해 어디에 도착하는가"를 맞바꿉니다. 그러면 $\mathscr{A}$에서 $A \to B \to C$로 이어지던 두 화살 $f$, $g$가 $\mathscr{A}^{\mathrm{op}}$에서는 $C \to B \to A$로 이어지므로, 합성의 순서도 뒤집혀 $g \circ^{\mathrm{op}} f$가 아니라 $f \circ^{\mathrm{op}} g = g \circ f$가 됩니다.

반대 범주의 쓸모는 정리를 두 배로 늘리는 데 있습니다. 모든 범주 $\mathscr{A}$에 대해 증명한 정리를 $\mathscr{A}^{\mathrm{op}}$에 쓰고 (1)로 $\mathscr{A}$의 말로 옮기면, 화살을 모두 뒤집은 정리가 따로 증명하지 않아도 나옵니다. 교재는 이것을 "쌍대 원리"라 부릅니다. 이 사이트에서는 그 원리를 정리로 두지 않고, 쌍대 정리가 필요할 때마다 이렇게 반대 범주를 거쳐 증명합니다. (3)이 그 가장 작은 예입니다. 동형사상의 정의는 화살을 뒤집어도 모양이 같으므로, 동형사상은 반대 범주에서도 동형사상입니다.

곱 범주는 두 범주에서 일어나는 일을 나란히 놓은 것입니다. 사상의 쌍은 성분마다 따로 합성하고, 두 성분이 모두 되돌릴 수 있어야 쌍을 되돌릴 수 있습니다((5)).

:::remark[(1)–(3)의 증명]
(1) 네 함수(정의역, 공역, 항등사상, 합성)는 $\mathscr{A}$의 것에서 [[recursion-theorem|재귀 정리]]의 (1)로 정한 함수이다. $(g, f)$가 $\mathscr{A}^{\mathrm{op}}$에서 합성할 수 있는 것은 $\mathscr{A}^{\mathrm{op}}$에서의 $g$의 정의역과 $f$의 공역이 같다는 것, 곧 $\operatorname{cod} g = \operatorname{dom} f$이므로 $(f, g)$가 $\mathscr{A}$에서 합성할 수 있다는 것이다. 그때 $f \circ g$는 $\mathscr{A}$에서 정의역이 $\operatorname{dom} g$, 공역이 $\operatorname{cod} f$이므로, $\mathscr{A}^{\mathrm{op}}$에서 $g \circ^{\mathrm{op}} f$의 정의역은 $\operatorname{cod} f$, 곧 $\mathscr{A}^{\mathrm{op}}$에서의 $f$의 정의역이고, 공역은 $\mathscr{A}^{\mathrm{op}}$에서의 $g$의 공역이다. 이것이 (C1), (C2)이다. 항등사상 $1_A$는 $\mathscr{A}$에서 정의역과 공역이 $A$이므로 $\mathscr{A}^{\mathrm{op}}$에서도 그렇다. (C3): $\mathscr{A}^{\mathrm{op}}$에서 합성할 수 있는 $h$, $g$, $f$에 대하여 $(h \circ^{\mathrm{op}} g) \circ^{\mathrm{op}} f = f \circ (g \circ h)$이고 $h \circ^{\mathrm{op}} (g \circ^{\mathrm{op}} f) = (f \circ g) \circ h$이며, 두 쪽은 $\mathscr{A}$의 결합법칙에 의해 같다. (C4): $f \circ^{\mathrm{op}} 1_A = 1_A \circ f$이고 $1_B \circ^{\mathrm{op}} f = f \circ 1_B$이며, $\mathscr{A}$의 항등법칙에 의해 둘 다 $f$이다. 사상 집합의 등식은 정의역과 공역을 맞바꾼 것에서 바로 나온다.

(2) 대상과 사상의 집합은 그대로이고, 정의역과 공역을 두 번 맞바꾸면 처음으로 돌아오며, 항등사상은 바뀌지 않는다. $(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}}$에서 $(g, f)$의 합성은 $\mathscr{A}^{\mathrm{op}}$의 합성으로 $f \circ^{\mathrm{op}} g$이고, 이것은 $\mathscr{A}$의 합성 $g \circ f$이다. 합성할 수 있는 쌍의 집합도 (1)을 두 번 쓰면 같다.

(3) $f$가 $\mathscr{A}$의 동형사상이고 역사상이 $g$이면 $g \circ f = 1_A$, $f \circ g = 1_B$이다. 이것을 $\mathscr{A}^{\mathrm{op}}$의 합성으로 쓰면 $f \circ^{\mathrm{op}} g = 1_A$, $g \circ^{\mathrm{op}} f = 1_B$이고, $\mathscr{A}^{\mathrm{op}}$에서 $f$의 정의역은 $B$, 공역은 $A$이므로 이것이 $\mathscr{A}^{\mathrm{op}}$에서 $g$가 $f$의 역사상이라는 것이다. 거꾸로는 (2)로 같은 논증을 $\mathscr{A}^{\mathrm{op}}$에 쓴다. 동형사상 $f \in \mathscr{A}(A, B) = \mathscr{A}^{\mathrm{op}}(B, A)$가 있으면 $\mathscr{A}^{\mathrm{op}}$에서 $B \cong A$이고, [[isomorphism-in-a-category|범주의 동형사상]]의 (4)의 대칭성으로 $A \cong B$이다.
:::

:::remark[(4)–(8)의 증명]
(4) 네 함수가 함수라는 것과 (C1), (C2)는 성분마다 $\mathscr{A}$와 $\mathscr{B}$의 것에서 나온다. $((f', g'), (f, g))$가 합성할 수 있는 것은 $(\operatorname{dom} f', \operatorname{dom} g') = (\operatorname{cod} f, \operatorname{cod} g)$, 곧 $(f', f)$와 $(g', g)$가 각각 합성할 수 있을 때이다. (C3), (C4)는 순서쌍의 두 성분마다 $\mathscr{A}$와 $\mathscr{B}$의 결합법칙과 항등법칙이다. 사상 집합의 등식은 정의역과 공역이 성분마다 정해지는 것에서 나온다.

(5) $(f, g)$가 동형사상이고 역사상이 $(f_1, g_1)$이면 $(f_1 \circ f, g_1 \circ g) = (1_A, 1_B)$이고 $(f \circ f_1, g \circ g_1) = (1_{A'}, 1_{B'})$이므로 $f_1$은 $f$의, $g_1$은 $g$의 역사상이다. 거꾸로 $f$와 $g$가 동형사상이면 같은 계산으로 $(f^{-1}, g^{-1})$이 $(f, g)$의 역사상이다.

(6) $\operatorname{Ob}\mathscr{A} = \emptyset$이면 $\operatorname{Ob}\mathscr{A}^{\mathrm{op}} = \emptyset$이고, $\emptyset \times \operatorname{Ob}\mathscr{B} = \operatorname{Ob}\mathscr{B} \times \emptyset = \emptyset$이다. [[category|범주]]의 (5)에 의해 대상이 없는 범주는 빈 범주이다.

(7) 두 범주는 대상과 사상의 집합이 같다. $(f, g)$의 정의역은 왼쪽에서 $(\operatorname{cod} f, \operatorname{cod} g)$이고 오른쪽에서도 성분마다 $\operatorname{cod}$를 잡으므로 같고, 공역도 같다. 항등사상은 둘 다 $(1_A, 1_B)$이다. 합성은 왼쪽에서 $(f', g') \circ^{\mathrm{op}} (f, g) = (f, g) \circ (f', g') = (f \circ f', g \circ g')$이고, 오른쪽에서 $(f' \circ^{\mathrm{op}} f, g' \circ^{\mathrm{op}} g) = (f \circ f', g \circ g')$이다.

(8) $(a \ast^{\mathrm{op}} b) \ast^{\mathrm{op}} c = c \ast (b \ast a)$이고 $a \ast^{\mathrm{op}} (b \ast^{\mathrm{op}} c) = (c \ast b) \ast a$이므로 $\ast$의 결합법칙에 의해 $\ast^{\mathrm{op}}$도 결합법칙을 만족하고, $e \ast^{\mathrm{op}} a = a \ast e = a$, $a \ast^{\mathrm{op}} e = e \ast a = a$이므로 $M$의 항등원 $e$가 $\ast^{\mathrm{op}}$의 항등원이다. $\mathscr{C}_M$과 $\mathscr{C}_{M^{\mathrm{op}}}$은 모두 대상이 $\{e\}$, 사상이 $M$이고 모든 사상의 정의역과 공역이 $e$이며 항등사상이 $e$이다. $\mathscr{C}_M$의 반대 범주도 정의역과 공역을 맞바꾸어도 모두 $e$이므로 이 넷이 같다. 합성은 $(\mathscr{C}_M)^{\mathrm{op}}$에서 $g \circ^{\mathrm{op}} f = f \ast g$이고 $\mathscr{C}_{M^{\mathrm{op}}}$에서 $g \ast^{\mathrm{op}} f = f \ast g$이다. $\ast$가 교환법칙을 만족하면 $b \ast a = a \ast b$이므로 $\ast^{\mathrm{op}} = \ast$이다.
:::

## 예시와 반례

:::example[항등사상이 아닌 사상이 하나인 두 대상의 범주의 반대 범주]
[[category|범주]]의 예시의 범주 $\mathscr{A}$는 $\operatorname{Ob}\mathscr{A} = \{0, 1\}$, $\operatorname{Mor}\mathscr{A} = \{(0, 0), (0, 1), (1, 1)\}$이고 $(0, 1)$의 정의역이 $0$, 공역이 $1$입니다. $\mathscr{A}^{\mathrm{op}}$에서는 같은 사상 $(0, 1)$의 정의역이 $1$, 공역이 $0$입니다. 사상의 집합으로는 같지만 두 범주는 같지 않습니다. $\mathscr{A}$에서는 $0$에서 $1$로의 사상이 있고 $1$에서 $0$으로의 사상이 없는데, $\mathscr{A}^{\mathrm{op}}$에서는 거꾸로이기 때문입니다.
:::

:::example[함수 전체의 모노이드의 반대]
$A = \{1, 2\}$이고 $(\mathcal{F}, \circ)$가 $A$에서 $A$로의 함수 전체의 모노이드([[monoid|모노이드]]의 (2)의 (iii))라 합시다. 모든 $x$에서 값이 $1$인 함수를 $c_1$, $1$과 $2$를 맞바꾸는 함수를 $\sigma$라 하면 $c_1 \circ \sigma = c_1$이지만 $\sigma \circ c_1$은 모든 $x$에서 값이 $2$인 함수입니다. 따라서 $\circ$는 교환법칙을 만족하지 않고, $\mathcal{F}^{\mathrm{op}}$에서 $c_1 \circ^{\mathrm{op}} \sigma = \sigma \circ c_1 \ne c_1 \circ \sigma$입니다. (8)에 의해 $(\mathscr{C}_{\mathcal{F}})^{\mathrm{op}} = \mathscr{C}_{\mathcal{F}^{\mathrm{op}}}$이고, 이 범주의 합성은 $\mathscr{C}_{\mathcal{F}}$의 합성과 다릅니다.
:::

:::counterexample[성분 하나만 동형사상인 쌍은 곱 범주의 동형사상이 아니다]
$\mathscr{A}$가 위의 두 대상의 범주이고 $\mathscr{B}$가 대상도 사상도 하나인 범주라 합시다. 곱 범주 $\mathscr{A} \times \mathscr{B}$의 사상 $((0, 1), b)$에서 $b$는 $\mathscr{B}$의 하나뿐인 사상이고 항등사상이므로 동형사상이지만, $(0, 1)$은 $\mathscr{A}$의 동형사상이 아닙니다([[isomorphism-in-a-category|범주의 동형사상]]의 예시). 따라서 (5)에 의해 $((0, 1), b)$는 동형사상이 아닙니다.
:::

## 확인 질문

:::check[대상이 하나인 범주의 반대 범주도 대상이 하나인가?]
그렇습니다. 반대 범주는 대상의 집합이 처음 범주와 같습니다. 특히 모노이드 $M$이 정하는 범주 $\mathscr{C}_M$의 반대 범주는 (8)에 의해 반대 모노이드가 정하는 범주 $\mathscr{C}_{M^{\mathrm{op}}}$입니다.
:::

:::check[𝒜 × ℬ 에서 사상 집합 (𝒜 × ℬ)((A, B), (A′, B′)) 이 공집합인 것은 언제인가?]
(4)에 의해 이 집합은 $\mathscr{A}(A, A') \times \mathscr{B}(B, B')$이므로, 두 사상 집합 가운데 적어도 하나가 공집합일 때입니다.
:::
