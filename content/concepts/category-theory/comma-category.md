---
title: 쉼표 범주
title_en: Comma Category
aliases: [쉼표 범주, 보편 화살, A 에서 G 로의 보편 화살, comma category, universal arrow]
kind: definition
field: category-theory
msc: ["18A25"]
level: undergrad
summary: 두 함자 P와 Q가 같은 범주로 갈 때, 쉼표 범주의 대상은 P(A)에서 Q(B)로의 사상을 품은 세쌍이고 사상은 그 사상들과 어울리는 사상의 쌍이다. 대상 A와 함자 G에 대해 A에서 G(B)로의 사상들이 이루는 쉼표 범주를 따로 정하고, 그 시작 대상을 A에서 G로의 보편 화살이라 부른다. 보편 화살은 동형사상 하나로 이어지고, 동형사상으로 옮겨도 보편 화살이다. 반대 범주로 옮긴 쌍대 개념도 정한다.
requires: [function, cartesian-product, injective-surjective-bijective, category, isomorphism-in-a-category, functor, isomorphism-of-categories, natural-transformation, opposite-and-product-category, preorder, small-categories-as-structures, examples-of-functors, initial-and-terminal-objects, monoid, adjunction]
sources:
  - ref: leinster-basic-category-theory
    loc: 2.3절 Adjunctions via initial objects, Definition 2.3.1, pp.58–59 (bct.txt:2751–2775), Remark 2.3.2, p.59 (bct.txt:2776–2790), Example 2.3.3, pp.59–60 (bct.txt:2791–2822), Example 2.3.4, p.60 (bct.txt:2823–2852), Lemma 2.3.5, pp.60–61 (bct.txt:2856–2875), 연습문제 2.3.9, p.63 (bct.txt:3006–3007). 2.1절 Definition and examples, Lemma 2.1.8, p.49 (bct.txt:2313–2318). 4.3절 Consequences of the Yoneda lemma, Corollary 4.3.2 뒤 문단, pp.99–100 (bct.txt:4555–4561), Example 4.3.5, p.101 (bct.txt:4620–4634), Example 4.3.6, p.101 (bct.txt:4636–4641). 6.2절 연습문제 6.2.25, p.157 (bct.txt:7220–7222). 6.3절 Interactions between adjoint functors and limits, Proposition 6.3.7, p.160 (bct.txt:7364–7381)
    checked: original
    note: "쉼표 범주의 정의는 출처 Definition 2.3.1(pp.58–59)의 것이다. 출처는 기호 (P ⇒ Q) 를 쓰고 '(often written as (P ↓ Q))' 라 덧붙인다. 이 사이트에서 ⇒ 는 조건문의 기호이므로 출처가 함께 적은 (P ↓ Q) 를 쓴다. 출처는 대상을 세쌍 (A, h, B), 사상 (A, h, B) → (A′, h′, B′) 을 네모가 가환인 쌍 (f, g) 로 적는다. 이 항목은 사상마다 정의역과 공역이 하나로 정해지도록 사상을 정의역과 공역을 붙인 세쌍 (X, X′, (f, g)) 로 두었다. 출처는 이것이 범주라는 확인을 적지 않는다. (2)는 출처 Remark 2.3.2(p.59)의 'canonical functors and a canonical natural transformation' 이고, 출처는 그 성분을 적지 않는다. (A ↓ G) 는 출처 Example 2.3.4(p.60)의 (A ⇒ G) 이다. 출처는 대상 하나와 사상 하나인 범주 1 에서 A 를 고르는 함자와 G 의 쉼표 범주로 (A ⇒ G) 를 만들고, 그 대상을 'pairs (B ∈ B, f : A → G(B))' 로, 사상 (B, f) → (B′, f′) 을 G(q) ∘ f = f′ 인 q 로 적는다. 세쌍에서 1 의 대상을 빼고 쌍으로 읽어도 된다는 설명은 출처 Example 2.3.3(p.60)이 조각 범주에 대해 적는다. (3)은 이 읽기를 범주의 동형으로 진술한 것이다. 출처 Example 2.3.4 는 (B, f) 를 줄여 f 로 부르기도 한다고 하면서, G(B) = G(B′) 인 서로 다른 B, B′ 이 있을 수 있어 헷갈릴 수 있다고 적는다. 이 항목은 늘 쌍 (B, f) 로 쓴다. 검색어 'universal arrow', 'universal map', 'universal morphism' 은 출처에 없고, 이름 '보편 화살'은 이 사이트가 붙였다. 출처 Example 4.3.5(b)(p.101)는 단위 η_A 가 (A ⇒ G) 의 시작 대상이라는 것을 X = A(A, G(−)) 에 대해 'η_A ∈ X(F(A)) satisfies condition (4.7)' 로 다시 적고, 조건 (4.6)·(4.7)을 만족하는 원소를 Corollary 4.3.2 뒤 문단(pp.99–100)과 Example 4.3.6(p.101)은 'universal element' 라 부른다. 출처 Lemma 2.3.5(pp.60–61)는 수반의 단위 η_A 가 (A ⇒ G) 의 시작 대상이라는 것이고, 그 증명은 (B, f) 로 가는 사상이 G(q) ∘ η_A = f 인 q 라는 것을 쓴다. 이 항목의 (4)가 그 연결을 일반적으로 진술한 것이다. (5)의 첫 부분은 출처 Lemma 2.1.8(시작 대상의 유일성)을 (A ↓ G) 에 쓴 것과 같은 내용이다. 쌍대 개념인 F 에서 B 로의 보편 화살은 출처 연습문제 2.3.9(p.63) 'State the dual of Corollary 2.3.7' 과 연습문제 6.2.25(p.157)가 '(F ⇒ B) (defined dually to the comma category in Example 2.3.4)' 라 부르는 쉼표 범주의 끝 대상에 해당한다. 예시 '두 배 하는 함자에서의 보편 화살'과 반례 '값이 0 뿐인 함자'는 출처 Proposition 6.3.7(p.160)의 증명이 순서집합에서 '(A ⇒ G) is an ordered set, namely, {B ∈ B | A ≤ G(B)}' 라 하고 그 가장 작은 원소를 찾는 것과 같은 발상을 정수의 순서에서 본 것이다. 예시 '시작 대상 1_A 를 갖는 쉼표 범주'의 범주 (A ↓ 1_𝒜) 는 출처 Example 2.3.3(p.60)이 'coslice category A/A ≅ (A ⇒ 1_A)' 라 부르는 것이고, 예시 '조각 범주'는 같은 예의 slice category A/A 와 그 예가 적는 A/A ≅ (1_A ⇒ A) 이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성, 항등사상, (C1)–(C4)는 [[category|범주]]의 것이고, 동형사상, 역사상, $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 함자와 (F1)–(F3), $F^{\mathrm{op}}$은 [[functor|함자]]의 것이고, 범주의 동형은 [[isomorphism-of-categories|범주의 동형]]의 것이며, 자연 변환은 [[natural-transformation|자연 변환]]의 것이다. 반대 범주 $\mathscr{A}^{\mathrm{op}}$와 그 합성 $\circ^{\mathrm{op}}$은 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이고, 시작 대상과 끝 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 것이며, 원소 하나인 집합 위의 이산 범주와 함자 $J_C$는 [[adjunction|수반 함자]]의 (5)의 것이다. 함수, 곱집합, 전단사는 [[function]], [[cartesian-product|곱집합]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 순서쌍 $((a, b), c)$를 세쌍 $(a, b, c)$로 줄여 쓴다. 이 항목에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$는 범주이다.

**쉼표 범주.** $P : \mathscr{A} \to \mathscr{C}$와 $Q : \mathscr{B} \to \mathscr{C}$가 함자라 하자. **쉼표 범주**(comma category) $(P \downarrow Q)$를 다음과 같이 정한다.

- 대상은 $A \in \operatorname{Ob}\mathscr{A}$, $B \in \operatorname{Ob}\mathscr{B}$, $h \in \mathscr{C}(P(A), Q(B))$인 세쌍 $(A, h, B)$이다.
- 사상은 세쌍 $(X, X', (f, g))$로서 $X = (A, h, B)$와 $X' = (A', h', B')$이 대상이고, $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$이며 $Q(g) \circ h = h' \circ P(f)$인 것이다. 그 정의역은 $X$, 공역은 $X'$이다.
- $X = (A, h, B)$의 항등사상은 $(X, X, (1_A, 1_B))$이다.
- 합성은 $(X', X'', (f', g')) \circ (X, X', (f, g)) = (X, X'', (f' \circ f, g' \circ g))$이다.

정의역과 공역이 문맥에서 분명하면 사상 $(X, X', (f, g))$를 $(f, g)$로 쓴다.

**A 에서 G 로의 쉼표 범주.** $G : \mathscr{B} \to \mathscr{A}$가 함자이고 $A \in \operatorname{Ob}\mathscr{A}$라 하자. 범주 $(A \downarrow G)$를 다음과 같이 정한다.

- 대상은 $B \in \operatorname{Ob}\mathscr{B}$와 $f \in \mathscr{A}(A, G(B))$의 순서쌍 $(B, f)$이다.
- 사상은 세쌍 $(Y, Y', q)$로서 $Y = (B, f)$와 $Y' = (B', f')$이 대상이고 $q \in \mathscr{B}(B, B')$이며 $G(q) \circ f = f'$인 것이다. 그 정의역은 $Y$, 공역은 $Y'$이다.
- $Y = (B, f)$의 항등사상은 $(Y, Y, 1_B)$이고, 합성은 $(Y', Y'', q') \circ (Y, Y', q) = (Y, Y'', q' \circ q)$이다.

**보편 화살.** $(A \downarrow G)$의 대상 $(B, u)$가 $A$에서 $G$로의 **보편 화살**(universal arrow)인 것은 정확히 모든 $B' \in \operatorname{Ob}\mathscr{B}$와 모든 $f \in \mathscr{A}(A, G(B'))$에서 $G(q) \circ u = f$인 $q \in \mathscr{B}(B, B')$이 정확히 하나 있을 때이다.

쌍대로, $F : \mathscr{A} \to \mathscr{B}$가 함자이고 $B \in \operatorname{Ob}\mathscr{B}$일 때, $A \in \operatorname{Ob}\mathscr{A}$와 $v \in \mathscr{B}(F(A), B)$의 순서쌍 $(A, v)$가 $F$에서 $B$로의 **보편 화살**인 것은 정확히 모든 $A' \in \operatorname{Ob}\mathscr{A}$와 모든 $g \in \mathscr{B}(F(A'), B)$에서 $v \circ F(p) = g$인 $p \in \mathscr{A}(A', A)$가 정확히 하나 있을 때이다.

다음이 성립한다.

1. (범주) $(P \downarrow Q)$는 범주이다. 그 대상의 집합은 $(\operatorname{Ob}\mathscr{A} \times \operatorname{Mor}\mathscr{C}) \times \operatorname{Ob}\mathscr{B}$의 부분집합이고, 사상의 집합은 $(\operatorname{Ob}(P \downarrow Q) \times \operatorname{Ob}(P \downarrow Q)) \times (\operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{B})$의 부분집합이다. $(A \downarrow G)$도 범주이다.
2. (사영 함자) 대상 $(A, h, B)$를 $A$로, 사상 $(X, X', (f, g))$를 $f$로 보내는 두 함수의 순서쌍 $\operatorname{pr}_{\mathscr{A}}$는 함자 $(P \downarrow Q) \to \mathscr{A}$이고, 대상 $(A, h, B)$를 $B$로, 사상 $(X, X', (f, g))$를 $g$로 보내는 두 함수의 순서쌍 $\operatorname{pr}_{\mathscr{B}}$는 함자 $(P \downarrow Q) \to \mathscr{B}$이다. 대상 $(A, h, B)$에서의 값이 $h$인 함수는 $P \circ \operatorname{pr}_{\mathscr{A}}$에서 $Q \circ \operatorname{pr}_{\mathscr{B}}$로의 자연 변환이다.
3. ($(A \downarrow G)$는 쉼표 범주) $G : \mathscr{B} \to \mathscr{A}$가 함자이고 $A \in \operatorname{Ob}\mathscr{A}$라 하자. $\mathscr{D}$를 $\{A\}$ 위의 이산 범주로, $J_A : \mathscr{D} \to \mathscr{A}$를 $A$를 $A$로, $(A, A)$를 $1_A$로 보내는 함자로 두자. 대상 $(B, f)$를 $(A, f, B)$로, 사상 $((B, f), (B', f'), q)$를 $((A, f, B),\allowbreak (A, f', B'),\allowbreak ((A, A), q))$로 보내는 두 함수의 순서쌍은 범주의 동형 $(A \downarrow G) \to (J_A \downarrow G)$이다.
4. (보편 화살과 시작 대상) $(B, u)$가 $A$에서 $G$로의 보편 화살인 것은 정확히 $(B, u)$가 $(A \downarrow G)$의 시작 대상일 때이다.
5. (보편 화살은 동형사상 하나로 이어진다) $G : \mathscr{B} \to \mathscr{A}$가 함자이고 $A \in \operatorname{Ob}\mathscr{A}$라 하자.
   - (i) $(B, u)$와 $(B', u')$이 $A$에서 $G$로의 보편 화살이면 $G(q) \circ u = u'$인 $q \in \mathscr{B}(B, B')$이 정확히 하나 있고, 이 $q$는 동형사상이며, 그 역사상은 $G(q') \circ u' = u$인 하나뿐인 $q' \in \mathscr{B}(B', B)$이다. 특히 $B \cong B'$이다.
   - (ii) $(B, u)$가 $A$에서 $G$로의 보편 화살이고 $q \in \mathscr{B}(B, B')$이 동형사상이면 $(B', G(q) \circ u)$도 $A$에서 $G$로의 보편 화살이다.
6. (쌍대) $F : \mathscr{A} \to \mathscr{B}$가 함자이고 $B \in \operatorname{Ob}\mathscr{B}$라 하자. $(A, v)$가 $F$에서 $B$로의 보편 화살인 것은 정확히 $(A, v)$가 $\mathscr{B}^{\mathrm{op}}$의 대상 $B$에서 $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$로의 보편 화살일 때이다. 따라서 $(A, v)$와 $(A', v')$이 $F$에서 $B$로의 보편 화살이면 $v \circ F(p) = v'$인 $p \in \mathscr{A}(A', A)$가 정확히 하나 있고, 이 $p$는 동형사상이다.
:::

:::english
For functors $P : \mathscr{A} \to \mathscr{C}$ and $Q : \mathscr{B} \to \mathscr{C}$, the **comma category** $(P \downarrow Q)$ has objects $(A, h, B)$ with $h : P(A) \to Q(B)$, and morphisms $(X, X', (f, g))$ with $Q(g) \circ h = h' \circ P(f)$, composed componentwise. For $G : \mathscr{B} \to \mathscr{A}$ and $A \in \mathscr{A}$, the category $(A \downarrow G)$ has objects $(B, f)$ with $f : A \to G(B)$ and morphisms $q : B \to B'$ with $G(q) \circ f = f'$. An object $(B, u)$ is a **universal arrow** from $A$ to $G$ if every $f : A \to G(B')$ factors as $G(q) \circ u$ for exactly one $q$. Dually, $(A, v)$ with $v : F(A) \to B$ is a universal arrow from $F$ to $B$ if every $g : F(A') \to B$ is $v \circ F(p)$ for exactly one $p$.

1. $(P \downarrow Q)$ and $(A \downarrow G)$ are categories.
2. There are projection functors to $\mathscr{A}$ and $\mathscr{B}$, and $h$ gives a natural transformation $P \circ \operatorname{pr}_{\mathscr{A}} \to Q \circ \operatorname{pr}_{\mathscr{B}}$.
3. $(A \downarrow G)$ is isomorphic to the comma category $(J_A \downarrow G)$, where $J_A$ picks out $A$.
4. Universal arrows from $A$ to $G$ are exactly the initial objects of $(A \downarrow G)$.
5. Two universal arrows from $A$ to $G$ are related by exactly one morphism, which is an isomorphism; composing a universal arrow with $G$ of an isomorphism gives a universal arrow.
6. Universal arrows from $F$ to $B$ are the universal arrows from $B$ to $F^{\mathrm{op}}$; any two are related by a unique isomorphism.
:::

## 직관

쉼표 범주 $(P \downarrow Q)$는 "$P$에서 오는 대상과 $Q$에서 오는 대상 사이의 사상"을 대상으로 삼는 범주입니다. $\mathscr{C}$의 사상 $h : P(A) \to Q(B)$ 하나가 대상이고, 두 대상 사이의 사상은 양 끝을 옮기는 사상의 쌍 $(f, g)$로서 네모 $Q(g) \circ h = h' \circ P(f)$가 맞는 것입니다. 사상에 정의역과 공역 $X$, $X'$을 붙여 두는 것은, 같은 $(f, g)$가 서로 다른 $h$들 사이의 사상이 될 수 있어서 $(f, g)$만으로는 사상이 어느 사상 집합에 속하는지 정해지지 않기 때문입니다.

이 단원에서 쓰는 것은 한쪽이 대상 하나뿐인 경우 $(A \downarrow G)$입니다. 그 대상은 "$A$에서 $G$의 값으로 가는 사상" $f : A \to G(B)$이고, 그 사이의 사상은 $f$를 $f'$으로 옮기는 $q : B \to B'$입니다. 보편 화살 $(B, u)$는 이런 사상들 가운데 "다른 모든 것이 그것을 거쳐 정확히 한 가지 방법으로 나오는" 것, 곧 $(A \downarrow G)$의 시작 대상입니다((4)). 시작 대상이 동형사상 하나로 하나뿐인 것처럼, 보편 화살도 $B$를 바꾸는 동형사상 하나로 하나뿐입니다((5)).

보편 화살이 늘 있지는 않습니다. 아래 반례에서처럼 $(A \downarrow G)$가 빈 범주이거나, 대상은 있어도 시작 대상이 없을 수 있습니다.

:::remark[(1)–(3)의 증명]
(1) 합성이 사상인지 보이자. $(X, X', (f, g))$와 $(X', X'', (f', g'))$이 사상이고 $X'' = (A'', h'', B'')$이면 (F2)에 의해
$$
\begin{aligned}
Q(g' \circ g) \circ h &= Q(g') \circ Q(g) \circ h \\
&= Q(g') \circ h' \circ P(f) \\
&= h'' \circ P(f') \circ P(f) \\
&= h'' \circ P(f' \circ f)
\end{aligned}
$$
이다. 항등사상은 (F3)에 의해 $Q(1_B) \circ h = h = h \circ P(1_A)$이므로 사상이다. (C1), (C2)는 정의역과 공역의 정의에서 바로 나온다. (C3)과 (C4)는 셋째 성분이 성분마다 $\mathscr{A}$와 $\mathscr{B}$의 합성이므로 $\mathscr{A}$와 $\mathscr{B}$의 (C3), (C4)에서 나온다. 대상과 사상이 집합이라는 것은 정의에서 그 원소들이 적힌 곱집합에 속하기 때문이다. $(A \downarrow G)$도 같다. 합성은 $G(q' \circ q) \circ f = G(q') \circ f' = f''$이므로 사상이고, $G(1_B) \circ f = f$이므로 항등사상도 사상이다.

(2) (F1)–(F3)은 $(P \downarrow Q)$의 정의역, 공역, 항등사상, 합성이 성분마다 정해져 있으므로 바로 나온다. $(A, h, B)$에서의 값이 $h$인 함수의 $X = (A, h, B)$에서의 값은 $\mathscr{C}(P(A), Q(B)) = \mathscr{C}((P \circ \operatorname{pr}_{\mathscr{A}})(X), (Q \circ \operatorname{pr}_{\mathscr{B}})(X))$에 속하고, 사상 $(X, X', (f, g))$에서의 자연성 네모는 $Q(g) \circ h = h' \circ P(f)$, 곧 사상의 정의의 조건이다.

(3) [[adjunction|수반 함자]]의 (5)의 (i)에 의해 $J_A$는 함자이다. $(J_A \downarrow G)$의 대상은 $\mathscr{D}$의 하나뿐인 대상 $A$와 $h \in \mathscr{A}(J_A(A), G(B)) = \mathscr{A}(A, G(B))$로 된 $(A, h, B)$이다. 사상은 $(X, X', ((A, A), q))$로서 $G(q) \circ h = h' \circ J_A((A, A)) = h'$인 것이다. $\mathscr{D}$의 사상은 $(A, A)$ 하나뿐이기 때문이다. 따라서 주어진 두 함수는 대상의 집합 사이와 사상의 집합 사이의 전단사이고, 정의역, 공역, 항등사상, 합성을 지키므로 (F1)–(F3)을 만족한다. [[isomorphism-of-categories|범주의 동형]]의 (2)에 의해 범주의 동형이다.
:::

:::remark[(4)–(6)의 증명]
(4) $(B', f)$가 $(A \downarrow G)$의 대상이면 사상 집합 $(A \downarrow G)((B, u), (B', f))$는 $G(q) \circ u = f$인 $q \in \mathscr{B}(B, B')$마다 세쌍 $((B, u), (B', f), q)$를 모은 것이고, $q$를 이 세쌍으로 보내는 함수는 그런 $q$ 전체의 집합에서 이 사상 집합으로의 전단사이다. $(A \downarrow G)$의 대상은 정확히 이런 $(B', f)$들이므로, 모든 $(B', f)$에서 사상 집합의 원소가 정확히 하나인 것과 모든 $(B', f)$에서 그런 $q$가 정확히 하나인 것은 같은 말이다.

(5) (i) $(B, u)$가 보편 화살이므로 $G(q) \circ u = u'$인 $q \in \mathscr{B}(B, B')$이 정확히 하나 있고, $(B', u')$이 보편 화살이므로 $G(q') \circ u' = u$인 $q' \in \mathscr{B}(B', B)$이 정확히 하나 있다. (F2)에 의해 $G(q' \circ q) \circ u = G(q') \circ u' = u$이고, (F3)에 의해 $G(1_B) \circ u = u$이다. $(B, u)$가 보편 화살이므로 $f = u$에 대한 $q''$이 하나뿐이고, 따라서 $q' \circ q = 1_B$이다. 같은 길로 $q \circ q' = 1_{B'}$이다. (ii) $B'' \in \operatorname{Ob}\mathscr{B}$이고 $f \in \mathscr{A}(A, G(B''))$이라 하자. $G(s) \circ u = f$인 $s \in \mathscr{B}(B, B'')$이 정확히 하나 있다. $r = s \circ q^{-1}$로 두면 (F2)에 의해 $G(r) \circ G(q) \circ u = G(s) \circ u = f$이다. 거꾸로 $r' \in \mathscr{B}(B', B'')$이 $G(r') \circ G(q) \circ u = f$를 만족하면 $G(r' \circ q) \circ u = f$이므로 $r' \circ q = s$이고, 오른쪽에 $q^{-1}$을 합성하면 $r' = r$이다.

(6) [[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)에 의해 $\mathscr{B}^{\mathrm{op}}(B, F^{\mathrm{op}}(A)) = \mathscr{B}(F(A), B)$이고 $\mathscr{A}^{\mathrm{op}}(A, A') = \mathscr{A}(A', A)$이며, $p \in \mathscr{A}(A', A)$이면 $F^{\mathrm{op}}(p) \circ^{\mathrm{op}} v = v \circ F(p)$이다. 따라서 $B$에서 $F^{\mathrm{op}}$로의 보편 화살의 정의를 풀어 쓰면 $F$에서 $B$로의 보편 화살의 정의가 된다. 마지막 문장은 (5)의 (i)을 $F^{\mathrm{op}}$에 쓰고, 같은 항목의 (3)에 의해 $\mathscr{A}^{\mathrm{op}}$의 동형사상이 $\mathscr{A}$의 동형사상이라는 것을 쓰면 나온다.
:::

## 예시와 반례

:::example[시작 대상 1_A 를 갖는 쉼표 범주]
$G = 1_{\mathscr{A}}$로 두면 $(A \downarrow 1_{\mathscr{A}})$의 대상은 $A$에서 나가는 사상 $f : A \to B$와 그 공역의 쌍 $(B, f)$이고, $(B, f)$에서 $(B', f')$으로의 사상은 $q \circ f = f'$인 $q$입니다. $(A, 1_A)$는 $A$에서 $1_{\mathscr{A}}$로의 보편 화살입니다. $f \in \mathscr{A}(A, B')$이면 $q \circ 1_A = f$인 $q$는 (C4)에 의해 $q = f$ 하나뿐이기 때문입니다. (5)의 (ii)에 의해 $q : A \to B$가 동형사상이면 $(B, q)$도 보편 화살입니다.
:::

:::example[조각 범주]
$A \in \operatorname{Ob}\mathscr{A}$와 (3)의 $\mathscr{D}$, $J_A$를 쓰면, 쉼표 범주 $(1_{\mathscr{A}} \downarrow J_A)$의 대상은 $X \in \operatorname{Ob}\mathscr{A}$와 $h \in \mathscr{A}(X, A)$로 된 $(X, h, A)$이고, $(X, h, A)$에서 $(X', h', A)$로의 사상은 $J_A((A, A)) \circ h = h' \circ f$, 곧 $h = h' \circ f$인 $f \in \mathscr{A}(X, X')$에 정의역과 공역, 그리고 $\mathscr{D}$의 사상 $(A, A)$를 붙인 것입니다. 이것은 "$A$로 들어가는 사상들"을 대상으로 삼고 그 위의 삼각형을 사상으로 삼는 범주입니다. $(A, 1_A, A)$는 이 범주의 끝 대상입니다. $(X, h, A)$에서 오는 사상의 조건 $h = 1_A \circ f$를 만족하는 $f$가 $f = h$ 하나뿐이기 때문입니다.
:::

:::example[두 배 하는 함자에서의 보편 화살]
$(\mathbb{Z}, \le)$를 정수의 순서로 보고 $\mathscr{C}_{\le}$를 그것이 정하는 범주라 합시다. $n$을 $2n$으로 보내는 함수는 순서를 지키므로 [[examples-of-functors|함자의 예]]의 (6)에 의해 함자 $G : \mathscr{C}_{\le} \to \mathscr{C}_{\le}$를 줍니다. 사상 집합의 원소가 많아야 하나이므로([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (1)), $(a \downarrow G)$의 대상은 $a \le 2b$인 정수 $b$와 사상 $(a, 2b)$의 쌍이고, $(b, (a, 2b))$가 보편 화살인 것은 정확히 "$a \le 2b'$인 모든 $b'$에서 $b \le b'$"일 때, 곧 $b$가 $a \le 2b$인 가장 작은 정수일 때입니다. $a = 2k$이면 $b = k$, $a = 2k + 1$이면 $b = k + 1$입니다. 예를 들어 $3$에서 $G$로의 보편 화살은 $(2, (3, 4))$입니다. $3 \le 2b'$인 정수 $b'$은 $2b' \ge 3$, 곧 $b' \ge 2$인 것들이고 그 가운데 가장 작은 것이 $2$이기 때문입니다.
:::

:::counterexample[값이 0 뿐인 함자]
같은 범주 $\mathscr{C}_{\le}$에서 모든 정수를 $0$으로 보내는 함수도 순서를 지키므로 함자 $G$를 줍니다. $a > 0$이면 $a \le G(b) = 0$인 $b$가 없으므로 $(a \downarrow G)$는 빈 범주이고 시작 대상이 없습니다. $a \le 0$이면 모든 정수 $b$가 $(b, (a, 0))$으로 대상을 주지만, $b$를 하나 정하면 $b - 1$도 대상을 주고 $b \le b - 1$이 아니므로 $(b, (a, 0))$에서 $(b - 1, (a, 0))$으로의 사상이 없습니다. 따라서 어느 대상도 시작 대상이 아니고, (4)에 의해 $a$에서 $G$로의 보편 화살은 없습니다.
:::

## 확인 질문

:::check[(P ↓ Q) 에서 같은 쌍 (f, g) 가 두 사상의 셋째 성분일 수 있는가?]
그렇습니다. 예를 들어 $\mathscr{A} = \mathscr{B}$가 대상 하나와 항등사상 하나뿐인 범주이고 $\mathscr{C} = \mathscr{C}_{\mathbb{Z}}$(덧셈 모노이드 $(\mathbb{Z}, +)$의 범주)이며 $P$, $Q$가 그 대상을 $0$으로 보내는 함자이면, 정수 $h$마다 $(A, h, B)$가 대상이고 $(1_A, 1_B)$는 각 $h$에서 자기 자신으로의 항등사상의 셋째 성분입니다. 그래서 사상에 정의역과 공역을 붙여 둡니다.
:::

:::check[예시 '두 배 하는 함자에서의 보편 화살'에서 −3 에서 G 로의 보편 화살은 무엇인가?]
$-3 = 2 \cdot (-2) + 1$이므로 $b = -1$이고, 보편 화살은 $(-1, (-3, -2))$입니다. $-3 \le 2b'$인 정수 $b'$은 $2b' \ge -2$, 곧 $b' \ge -1$인 것들이고 그 가운데 가장 작은 것이 $-1$입니다.
:::
