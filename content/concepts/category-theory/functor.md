---
title: 함자
title_en: Functor
aliases: [공변 함자, 반변 함자, 항등 함자, 함자의 합성, functor, covariant functor, contravariant functor, identity functor, composite of functors]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 범주에서 범주로 가는 함자는 대상을 대상으로, 사상을 사상으로 보내는 두 함수로서 정의역과 공역, 합성, 항등사상을 지키는 것이다. 함자는 사상 집합 사이의 함수를 주고, 대상에서의 값은 사상에서의 값이 정한다. 항등 함자와 함자의 합성이 있고 합성은 결합법칙을 만족하며, 두 범주 사이의 함자 전체는 집합이다. 반변 함자는 반대 범주에서 나가는 함자로 정의하고, 풀어 쓰면 합성의 순서를 뒤집는 대응이다.
requires: [set, cartesian-product, power-set, function, function-composition, composition-is-associative, inverse-function, category, opposite-and-product-category, small-categories-as-structures, categories-of-structures, group, group-homomorphism]
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Definition 1.2.1, p.17, Remarks 1.2.2(a)(b), pp.17–18, Definition 1.2.10 과 그 뒤 문단, p.22. 2.1절 Definition and examples, Definition 2.1.7 뒤 문단, p.48. 4.1절 Definitions and examples, Example 4.1.6, p.85, 연습문제 4.1.31, p.93
    checked: original
    note: "정의는 출처 Definition 1.2.1(p.17)의 것이다. 출처는 대상의 함수 ob(A) → ob(B) 와 A, A′ 마다의 함수 A(A, A′) → B(F(A), F(A′)) 로 함자를 정하고, 공리로 F(f′ ∘ f) = F(f′) ∘ F(f) 와 F(1_A) = 1_{F(A)} 를 둔다. 이 항목은 사상의 함수를 Mor 위의 함수 하나로 두고 출처의 사상 집합 조건을 (F1)로 적었다. 두 꼴이 같다는 것이 (1)이다. 항등 함자 1_A 와 함자의 합성은 출처 Remarks 1.2.2(b)(p.18)에 'defined in the obvious way' 로 나온다. 출처 Remarks 1.2.2(a)(pp.17–18)는 사상의 열 A_0 → ⋯ → A_n 에서 F(A_0) → F(A_n) 인 사상이 정확히 하나만 만들어진다고 말한다. 반변 함자의 정의는 출처 Definition 1.2.10(p.22, 'A contravariant functor from A to B is a functor A^op → B')이고, 'a contravariant functor A → B' 대신 'a contravariant functor from A to B' 라 쓰는 약속과 이름 'covariant functor'(공변 함자)도 그 뒤 문단(p.22)의 것이다. 같은 문단의 'Functors C → D correspond one-to-one with functors C^op → D^op' 를 이 항목은 (5)에서 같은 두 함수의 순서쌍이라는 꼴로 적었다. 예시 '어느 범주에서나 대상도 사상도 하나인 범주로 가는 함자는 하나뿐이다'는 출처 2.1절(p.48)의 'The terminal object of CAT is the category 1' 과 같은 결론이다. 예시 '두 대상의 범주에서 나가는 함자는 사상 하나를 고르는 것과 같다'는 출처 Example 4.1.6(p.85)의 'A functor from 1 to a category B simply picks out an object of B' 와 같은 발상을 •→• 에 쓴 것이고, 출처 연습문제 4.1.31(p.93)이 사상 전체를 주는 함자가 표현가능함을 보이게 할 때 쓰이는 대응이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 대상, 사상, 사상 집합, 합성할 수 있는 쌍, 빈 범주는 [[category|범주]]의 것이고, 반대 범주 $\mathscr{A}^{\mathrm{op}}$와 그 합성 $\circ^{\mathrm{op}}$는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 함수, 합성, 항등함수 $i_X$는 [[function]], [[function-composition]], [[inverse-function]]의 것이고, $\mathscr{P}(X)$는 [[power-set|멱집합]]이다. 아래에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$, $\mathscr{D}$는 범주이다.

**함자.** $\mathscr{A}$에서 $\mathscr{B}$로의 **함자**(functor) $F$는 두 함수
$$
\begin{gathered}
F_{\mathrm{Ob}} : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}, \\
F_{\mathrm{Mor}} : \operatorname{Mor}\mathscr{A} \to \operatorname{Mor}\mathscr{B}
\end{gathered}
$$
의 순서쌍 $(F_{\mathrm{Ob}}, F_{\mathrm{Mor}})$로서 다음 세 조건을 만족하는 것이다. $A \in \operatorname{Ob}\mathscr{A}$에서의 값 $F_{\mathrm{Ob}}(A)$를 $F(A)$로, $f \in \operatorname{Mor}\mathscr{A}$에서의 값 $F_{\mathrm{Mor}}(f)$를 $F(f)$로 쓴다.

- (F1) 모든 $f \in \operatorname{Mor}\mathscr{A}$에서 $\operatorname{dom} F(f) = F(\operatorname{dom} f)$이고 $\operatorname{cod} F(f) = F(\operatorname{cod} f)$이다.
- (F2) $(g, f)$가 $\mathscr{A}$에서 합성할 수 있는 쌍이면 $F(g \circ f) = F(g) \circ F(f)$이다.
- (F3) 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $F(1_A) = 1_{F(A)}$이다.

(F1)에 의해 $\operatorname{dom} F(g) = F(\operatorname{dom} g) = F(\operatorname{cod} f) = \operatorname{cod} F(f)$이므로 (F2)의 오른쪽은 정해져 있다. 이것을 "$F : \mathscr{A} \to \mathscr{B}$는 함자이다"라고 쓴다. 함자를 말할 때는 언제나 $\mathscr{A}$와 $\mathscr{B}$를 함께 정해 두고, $\mathscr{A}$에서 $\mathscr{B}$로의 두 함자 $F$, $G$가 **같다**는 것은 $F_{\mathrm{Ob}} = G_{\mathrm{Ob}}$이고 $F_{\mathrm{Mor}} = G_{\mathrm{Mor}}$라는 뜻이다. 같은 원소가 대상이면서 사상일 수도 있으므로([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 $\mathscr{C}_M$에서 항등원 $e$), 어느 쪽 값인지 밝혀야 할 때는 $F_{\mathrm{Ob}}(A)$, $F_{\mathrm{Mor}}(f)$로 쓴다.

**항등 함자와 합성.** $\mathscr{A}$의 **항등 함자**(identity functor) $1_{\mathscr{A}}$는 $(i_{\operatorname{Ob}\mathscr{A}}, i_{\operatorname{Mor}\mathscr{A}})$이다. $F : \mathscr{A} \to \mathscr{B}$와 $G : \mathscr{B} \to \mathscr{C}$가 함자이면 그 **합성**(composite) $G \circ F$는 $(G_{\mathrm{Ob}} \circ F_{\mathrm{Ob}}, G_{\mathrm{Mor}} \circ F_{\mathrm{Mor}})$이다.

**반변 함자.** $\mathscr{A}$에서 $\mathscr{B}$로의 **반변 함자**(contravariant functor)는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathscr{B}$이다. 이것과 구별해 함자 $\mathscr{A} \to \mathscr{B}$를 $\mathscr{A}$에서 $\mathscr{B}$로의 **공변 함자**(covariant functor)라고도 한다. 반변 함자는 "반변 함자 $\mathscr{A} \to \mathscr{B}$"라 쓰지 않고 "$\mathscr{A}$에서 $\mathscr{B}$로의 반변 함자"라 쓴다.

다음이 성립한다.

1. (사상 집합 사이의 함수) $F : \mathscr{A} \to \mathscr{B}$가 함자이고 $A, A' \in \operatorname{Ob}\mathscr{A}$이면 모든 $f \in \mathscr{A}(A, A')$에서 $F(f) \in \mathscr{B}(F(A), F(A'))$이다. 따라서 $f$에서의 값이 $F(f)$인 함수
   $$
   \begin{aligned}
   &F_{A, A'} : \mathscr{A}(A, A') \\
   &\qquad \to \mathscr{B}(F(A), F(A'))
   \end{aligned}
   $$
   가 정해진다. 거꾸로 두 함수 $F_{\mathrm{Ob}} : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}$, $F_{\mathrm{Mor}} : \operatorname{Mor}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$가 모든 $A, A' \in \operatorname{Ob}\mathscr{A}$와 모든 $f \in \mathscr{A}(A, A')$에서 $F_{\mathrm{Mor}}(f) \in \mathscr{B}(F_{\mathrm{Ob}}(A), F_{\mathrm{Ob}}(A'))$를 만족하면 (F1)이 성립한다.
2. (대상에서의 값) $F : \mathscr{A} \to \mathscr{B}$가 함자이면 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $F(A) = \operatorname{dom} F(1_A)$이다. 따라서 $\mathscr{A}$에서 $\mathscr{B}$로의 두 함자 $F$, $G$가 $F_{\mathrm{Mor}} = G_{\mathrm{Mor}}$를 만족하면 $F = G$이다.
3. (항등 함자와 합성) $1_{\mathscr{A}} : \mathscr{A} \to \mathscr{A}$는 함자이다. $F : \mathscr{A} \to \mathscr{B}$와 $G : \mathscr{B} \to \mathscr{C}$가 함자이면 $G \circ F : \mathscr{A} \to \mathscr{C}$는 함자이고, 모든 대상 $A$와 사상 $f$에서 $(G \circ F)(A) = G(F(A))$, $(G \circ F)(f) = G(F(f))$이다. $H : \mathscr{C} \to \mathscr{D}$도 함자이면
   $$
   \begin{gathered}
   (H \circ G) \circ F = H \circ (G \circ F), \\
   F \circ 1_{\mathscr{A}} = F = 1_{\mathscr{B}} \circ F
   \end{gathered}
   $$
   이다.
4. (함자 전체는 집합이다) $\mathscr{A}$에서 $\mathscr{B}$로의 함자 전체는 집합
   $$
   \begin{aligned}
   &\mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B}) \\
   &\quad \times \mathscr{P}(\operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{B})
   \end{aligned}
   $$
   의 부분집합이다.
5. (반대 범주 사이의 함자) $F : \mathscr{A} \to \mathscr{B}$가 함자이면 같은 순서쌍 $(F_{\mathrm{Ob}}, F_{\mathrm{Mor}})$는 $\mathscr{A}^{\mathrm{op}}$에서 $\mathscr{B}^{\mathrm{op}}$로의 함자이다. 이것을 $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$로 쓴다. 거꾸로 두 함수의 순서쌍이 $\mathscr{A}^{\mathrm{op}}$에서 $\mathscr{B}^{\mathrm{op}}$로의 함자이면 그것은 $\mathscr{A}$에서 $\mathscr{B}$로의 함자이다. 또 $(F^{\mathrm{op}})^{\mathrm{op}} = F$, $(1_{\mathscr{A}})^{\mathrm{op}} = 1_{\mathscr{A}^{\mathrm{op}}}$이고, $G : \mathscr{B} \to \mathscr{C}$가 함자이면 $(G \circ F)^{\mathrm{op}} = G^{\mathrm{op}} \circ F^{\mathrm{op}}$이다.
6. (반변 함자를 풀어 쓰기) 두 함수 $G_{\mathrm{Ob}} : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}$, $G_{\mathrm{Mor}} : \operatorname{Mor}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$의 순서쌍 $G$가 $\mathscr{A}$에서 $\mathscr{B}$로의 반변 함자인 것은 정확히 다음 셋이 모두 성립할 때이다.
   - (i) 모든 $f \in \operatorname{Mor}\mathscr{A}$에서 $\operatorname{dom} G(f) = G(\operatorname{cod} f)$이고 $\operatorname{cod} G(f) = G(\operatorname{dom} f)$이다.
   - (ii) $(g, f)$가 $\mathscr{A}$에서 합성할 수 있는 쌍이면 $G(g \circ f) = G(f) \circ G(g)$이다.
   - (iii) 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $G(1_A) = 1_{G(A)}$이다.

   이때 $A, A' \in \operatorname{Ob}\mathscr{A}$이면 모든 $f \in \mathscr{A}(A, A')$에서 $G(f) \in \mathscr{B}(G(A'), G(A))$이다. 또 $F : \mathscr{A} \to \mathscr{B}$가 함자이고 $G$가 $\mathscr{B}$에서 $\mathscr{C}$로의 반변 함자이면 $G \circ F^{\mathrm{op}}$은 $\mathscr{A}$에서 $\mathscr{C}$로의 반변 함자이다. $G$가 $\mathscr{A}$에서 $\mathscr{B}$로의, $H$가 $\mathscr{B}$에서 $\mathscr{C}$로의 반변 함자이면 $H \circ G^{\mathrm{op}}$은 함자 $\mathscr{A} \to \mathscr{C}$이다.
7. (빈 범주) $\mathscr{A}$가 빈 범주이면 $\mathscr{A}$에서 $\mathscr{B}$로의 함자는 $(\emptyset, \emptyset)$ 하나뿐이다. $\mathscr{B}$가 빈 범주이고 $\mathscr{A}$에서 $\mathscr{B}$로의 함자가 있으면 $\mathscr{A}$도 빈 범주이다.
:::

:::english
Categories, objects, morphisms, hom-sets, composable pairs and the empty category are those of the item on categories, and the opposite category $\mathscr{A}^{\mathrm{op}}$ with its composition $\circ^{\mathrm{op}}$ is that of the item on opposite and product categories. Functions, composites and identity functions $i_X$ are as on this site, and $\mathscr{P}(X)$ is the power set. Below, $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$, $\mathscr{D}$ are categories.

**Functors.** A **functor** $F$ from $\mathscr{A}$ to $\mathscr{B}$ is an ordered pair $(F_{\mathrm{Ob}}, F_{\mathrm{Mor}})$ of functions $F_{\mathrm{Ob}} : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}$ and $F_{\mathrm{Mor}} : \operatorname{Mor}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$ satisfying the three conditions below. We write $F(A)$ for $F_{\mathrm{Ob}}(A)$ and $F(f)$ for $F_{\mathrm{Mor}}(f)$.

- (F1) For every $f \in \operatorname{Mor}\mathscr{A}$, $\operatorname{dom} F(f) = F(\operatorname{dom} f)$ and $\operatorname{cod} F(f) = F(\operatorname{cod} f)$.
- (F2) If $(g, f)$ is a composable pair in $\mathscr{A}$, then $F(g \circ f) = F(g) \circ F(f)$.
- (F3) For every $A \in \operatorname{Ob}\mathscr{A}$, $F(1_A) = 1_{F(A)}$.

By (F1), $\operatorname{dom} F(g) = F(\operatorname{cod} f) = \operatorname{cod} F(f)$, so the right side of (F2) is defined. We write "$F : \mathscr{A} \to \mathscr{B}$ is a functor". When speaking of a functor we always fix $\mathscr{A}$ and $\mathscr{B}$ along with it, and two functors $F$, $G$ from $\mathscr{A}$ to $\mathscr{B}$ are **equal** when $F_{\mathrm{Ob}} = G_{\mathrm{Ob}}$ and $F_{\mathrm{Mor}} = G_{\mathrm{Mor}}$. Since one element may be both an object and a morphism (the identity $e$ in the category $\mathscr{C}_M$ of a monoid), we write $F_{\mathrm{Ob}}(A)$ or $F_{\mathrm{Mor}}(f)$ when it must be said which value is meant.

**Identity functors and composites.** The **identity functor** $1_{\mathscr{A}}$ of $\mathscr{A}$ is $(i_{\operatorname{Ob}\mathscr{A}}, i_{\operatorname{Mor}\mathscr{A}})$. If $F : \mathscr{A} \to \mathscr{B}$ and $G : \mathscr{B} \to \mathscr{C}$ are functors, their **composite** $G \circ F$ is $(G_{\mathrm{Ob}} \circ F_{\mathrm{Ob}}, G_{\mathrm{Mor}} \circ F_{\mathrm{Mor}})$.

**Contravariant functors.** A **contravariant functor** from $\mathscr{A}$ to $\mathscr{B}$ is a functor $\mathscr{A}^{\mathrm{op}} \to \mathscr{B}$. To distinguish them, a functor $\mathscr{A} \to \mathscr{B}$ is also called a **covariant functor** from $\mathscr{A}$ to $\mathscr{B}$. We write "a contravariant functor from $\mathscr{A}$ to $\mathscr{B}$", not "a contravariant functor $\mathscr{A} \to \mathscr{B}$".

The following hold.

1. (Functions between hom-sets) If $F : \mathscr{A} \to \mathscr{B}$ is a functor and $A, A' \in \operatorname{Ob}\mathscr{A}$, then $F(f) \in \mathscr{B}(F(A), F(A'))$ for every $f \in \mathscr{A}(A, A')$, so there is a function $F_{A, A'} : \mathscr{A}(A, A') \to \mathscr{B}(F(A), F(A'))$ whose value at $f$ is $F(f)$. Conversely, if two functions $F_{\mathrm{Ob}} : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}$ and $F_{\mathrm{Mor}} : \operatorname{Mor}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$ satisfy $F_{\mathrm{Mor}}(f) \in \mathscr{B}(F_{\mathrm{Ob}}(A), F_{\mathrm{Ob}}(A'))$ for all $A, A'$ and all $f \in \mathscr{A}(A, A')$, then (F1) holds.
2. (Values on objects) If $F : \mathscr{A} \to \mathscr{B}$ is a functor, then $F(A) = \operatorname{dom} F(1_A)$ for every object $A$. Hence two functors $F$, $G$ from $\mathscr{A}$ to $\mathscr{B}$ with $F_{\mathrm{Mor}} = G_{\mathrm{Mor}}$ are equal.
3. (Identities and composites) $1_{\mathscr{A}} : \mathscr{A} \to \mathscr{A}$ is a functor. If $F : \mathscr{A} \to \mathscr{B}$ and $G : \mathscr{B} \to \mathscr{C}$ are functors, then $G \circ F : \mathscr{A} \to \mathscr{C}$ is a functor with $(G \circ F)(A) = G(F(A))$ and $(G \circ F)(f) = G(F(f))$. If also $H : \mathscr{C} \to \mathscr{D}$ is a functor, then $(H \circ G) \circ F = H \circ (G \circ F)$ and $F \circ 1_{\mathscr{A}} = F = 1_{\mathscr{B}} \circ F$.
4. (Functors form a set) The functors from $\mathscr{A}$ to $\mathscr{B}$ form a subset of $\mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B}) \times \mathscr{P}(\operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{B})$.
5. (Functors between opposites) If $F : \mathscr{A} \to \mathscr{B}$ is a functor, the same pair $(F_{\mathrm{Ob}}, F_{\mathrm{Mor}})$ is a functor from $\mathscr{A}^{\mathrm{op}}$ to $\mathscr{B}^{\mathrm{op}}$, written $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$. Conversely, a pair of functions that is a functor from $\mathscr{A}^{\mathrm{op}}$ to $\mathscr{B}^{\mathrm{op}}$ is a functor from $\mathscr{A}$ to $\mathscr{B}$. Also $(F^{\mathrm{op}})^{\mathrm{op}} = F$, $(1_{\mathscr{A}})^{\mathrm{op}} = 1_{\mathscr{A}^{\mathrm{op}}}$, and $(G \circ F)^{\mathrm{op}} = G^{\mathrm{op}} \circ F^{\mathrm{op}}$ for a functor $G : \mathscr{B} \to \mathscr{C}$.
6. (Contravariant functors spelled out) A pair $G$ of functions $G_{\mathrm{Ob}} : \operatorname{Ob}\mathscr{A} \to \operatorname{Ob}\mathscr{B}$, $G_{\mathrm{Mor}} : \operatorname{Mor}\mathscr{A} \to \operatorname{Mor}\mathscr{B}$ is a contravariant functor from $\mathscr{A}$ to $\mathscr{B}$ exactly when
   - (i) $\operatorname{dom} G(f) = G(\operatorname{cod} f)$ and $\operatorname{cod} G(f) = G(\operatorname{dom} f)$ for every $f \in \operatorname{Mor}\mathscr{A}$;
   - (ii) $G(g \circ f) = G(f) \circ G(g)$ whenever $(g, f)$ is a composable pair in $\mathscr{A}$;
   - (iii) $G(1_A) = 1_{G(A)}$ for every $A \in \operatorname{Ob}\mathscr{A}$.

   Then $G(f) \in \mathscr{B}(G(A'), G(A))$ for every $f \in \mathscr{A}(A, A')$. If $F : \mathscr{A} \to \mathscr{B}$ is a functor and $G$ is a contravariant functor from $\mathscr{B}$ to $\mathscr{C}$, then $G \circ F^{\mathrm{op}}$ is a contravariant functor from $\mathscr{A}$ to $\mathscr{C}$. If $G$ is a contravariant functor from $\mathscr{A}$ to $\mathscr{B}$ and $H$ one from $\mathscr{B}$ to $\mathscr{C}$, then $H \circ G^{\mathrm{op}}$ is a functor $\mathscr{A} \to \mathscr{C}$.
7. (Empty category) If $\mathscr{A}$ is the empty category, the only functor from $\mathscr{A}$ to $\mathscr{B}$ is $(\emptyset, \emptyset)$. If $\mathscr{B}$ is the empty category and there is a functor from $\mathscr{A}$ to $\mathscr{B}$, then $\mathscr{A}$ is the empty category.
:::

## 직관

범주가 "대상과 그 사이의 화살표"라면, 함자는 한 범주의 그림을 다른 범주에 옮겨 그리는 방법입니다. 점은 점으로, 화살표는 화살표로 보내되 화살표의 양 끝을 지키고((F1)), 이어 그린 화살표는 이어 그린 화살표로((F2)), 제자리 화살표는 제자리 화살표로((F3)) 보냅니다. 군 준동형이 곱과 항등원을 지키는 것과 같은 모양이고, 실제로 모노이드가 정하는 범주 사이의 함자는 모노이드 준동형과 같습니다([[examples-of-functors|함자의 예]]).

(F2)와 (F3)은 따로 요구해야 합니다. 합성을 지켜도 항등사상을 지키지 않는 대응이 있습니다(아래 반례). 반면 대상의 값은 따로 정할 것이 없습니다. (2)가 말하듯 $F(A)$는 $F(1_A)$의 정의역으로 이미 정해져 있습니다.

반변 함자는 화살표의 방향을 뒤집어 옮기는 대응입니다. 이 사이트는 따로 공리를 두지 않고 "반대 범주에서 나가는 함자"로 정의합니다. (6)은 이 정의를 풀어 쓰면 합성의 순서가 뒤집힌 조건 $G(g \circ f) = G(f) \circ G(g)$가 된다는 것입니다. 함수의 역상이 그 예입니다. $f : A \to B$는 $B$의 부분집합을 $A$의 부분집합으로 보냅니다([[examples-of-functors|함자의 예]]).

:::remark[(1)–(4)의 증명]
(1) $f \in \mathscr{A}(A, A')$이면 $\operatorname{dom} f = A$, $\operatorname{cod} f = A'$이므로 (F1)에 의해 $\operatorname{dom} F(f) = F(A)$, $\operatorname{cod} F(f) = F(A')$, 곧 $F(f) \in \mathscr{B}(F(A), F(A'))$이다. 거꾸로, $f \in \operatorname{Mor}\mathscr{A}$이면 [[category|범주]]의 (1)에 의해 $f \in \mathscr{A}(\operatorname{dom} f, \operatorname{cod} f)$이므로 가정에 의해 $F_{\mathrm{Mor}}(f) \in \mathscr{B}(F_{\mathrm{Ob}}(\operatorname{dom} f), F_{\mathrm{Ob}}(\operatorname{cod} f))$이고, 이것이 (F1)이다.

(2) (F3)에 의해 $F(1_A) = 1_{F(A)}$이고 [[category|범주]]의 (C1)에 의해 $\operatorname{dom} 1_{F(A)} = F(A)$이다. $F_{\mathrm{Mor}} = G_{\mathrm{Mor}}$이면 모든 $A$에서 $F(A) = \operatorname{dom} F(1_A) = \operatorname{dom} G(1_A) = G(A)$이므로 $F_{\mathrm{Ob}} = G_{\mathrm{Ob}}$이다.

(3) $1_{\mathscr{A}}$의 두 함수는 항등함수이므로 (F1)–(F3)의 양쪽은 글자 그대로 같다. $G \circ F$의 값의 식은 [[function-composition|함수의 합성]]의 정의이다. (F1): $\operatorname{dom} G(F(f)) = G(\operatorname{dom} F(f)) = G(F(\operatorname{dom} f))$이고 공역도 같다. (F2): $(g, f)$가 합성할 수 있으면 $F$의 (F1)에 의해 $(F(g), F(f))$가 $\mathscr{B}$에서 합성할 수 있으므로
$$
\begin{aligned}
&G(F(g \circ f)) \\
&\quad = G(F(g) \circ F(f)) \\
&\quad = G(F(g)) \circ G(F(f))
\end{aligned}
$$
이다. (F3): $G(F(1_A)) = G(1_{F(A)}) = 1_{G(F(A))}$이다. 결합법칙은 두 성분마다 [[composition-is-associative|함수의 합성은 결합법칙을 만족한다]]에서 나오고, 항등법칙은 두 성분마다 $h : X \to Y$이면 $h \circ i_X$, $i_Y \circ h$, $h$가 정의역이 같고 모든 점에서 값이 같다는 것([[function]]의 함수의 같음, [[inverse-function|항등함수]])에서 나온다.

(4) [[function]]의 정의에 의해 $F_{\mathrm{Ob}} \subseteq \operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B}$, 곧 $F_{\mathrm{Ob}} \in \mathscr{P}(\operatorname{Ob}\mathscr{A} \times \operatorname{Ob}\mathscr{B})$이고, 같은 방법으로 $F_{\mathrm{Mor}} \in \mathscr{P}(\operatorname{Mor}\mathscr{A} \times \operatorname{Mor}\mathscr{B})$이다. 따라서 함자 전체는 이 곱집합의 원소 가운데 (F1)–(F3)을 만족하는 것 전체, 곧 조건으로 정한 부분집합이다.
:::

:::remark[(5)–(7)의 증명]
(5) [[opposite-and-product-category|반대 범주와 곱 범주]]의 정의에서 $\mathscr{A}^{\mathrm{op}}$의 대상과 사상은 $\mathscr{A}$의 것이고, 사상 $f$의 $\mathscr{A}^{\mathrm{op}}$에서의 정의역은 $\operatorname{cod} f$, 공역은 $\operatorname{dom} f$이며, 항등사상은 $1_A$이다. (F1): $\mathscr{B}^{\mathrm{op}}$에서의 $F(f)$의 정의역은 $\operatorname{cod} F(f) = F(\operatorname{cod} f)$이고, 이것은 $\mathscr{A}^{\mathrm{op}}$에서의 $f$의 정의역의 $F$-값이다. 공역도 같다. (F2): $(g, f)$가 $\mathscr{A}^{\mathrm{op}}$에서 합성할 수 있으면 같은 항목의 (1)에 의해 $(f, g)$가 $\mathscr{A}$에서 합성할 수 있고
$$
\begin{aligned}
F(g \circ^{\mathrm{op}} f) &= F(f \circ g) \\
&= F(f) \circ F(g) \\
&= F(g) \circ^{\mathrm{op}} F(f)
\end{aligned}
$$
이다. (F3)은 두 범주에서 항등사상이 같으므로 그대로이다. 거꾸로는 방금의 것을 $\mathscr{A}^{\mathrm{op}}$, $\mathscr{B}^{\mathrm{op}}$에 쓰고 같은 항목의 (2) $(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}} = \mathscr{A}$를 쓴다. 나머지 세 등식은 두 함수의 순서쌍이 같다는 것이고, 정의에서 바로 나온다.

(6) 반대 범주의 (1)에 의해 $(g, f)$가 $\mathscr{A}$에서 합성할 수 있는 것은 정확히 $(f, g)$가 $\mathscr{A}^{\mathrm{op}}$에서 합성할 수 있을 때이고, 그때 $f \circ^{\mathrm{op}} g = g \circ f$이다. 따라서 함자 $\mathscr{A}^{\mathrm{op}} \to \mathscr{B}$의 (F2)는 (ii)와 같은 말이다. $\mathscr{A}^{\mathrm{op}}$에서 $f$의 정의역은 $\operatorname{cod} f$, 공역은 $\operatorname{dom} f$이므로 (F1)은 (i)이고, 항등사상이 같으므로 (F3)은 (iii)이다. 사상 집합의 포함은 (1)을 $\mathscr{A}^{\mathrm{op}}$에 쓰고 $\mathscr{A}^{\mathrm{op}}(A', A) = \mathscr{A}(A, A')$를 쓴 것이다. 합성: (5)에 의해 $F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}^{\mathrm{op}}$이므로 (3)에 의해 $G \circ F^{\mathrm{op}} : \mathscr{A}^{\mathrm{op}} \to \mathscr{C}$는 함자이다. $G : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}$에 (5)를 쓰면 $G^{\mathrm{op}} : \mathscr{A} \to \mathscr{B}^{\mathrm{op}}$이고($(\mathscr{A}^{\mathrm{op}})^{\mathrm{op}} = \mathscr{A}$), $H : \mathscr{B}^{\mathrm{op}} \to \mathscr{C}$이므로 (3)에 의해 $H \circ G^{\mathrm{op}} : \mathscr{A} \to \mathscr{C}$는 함자이다.

(7) [[category|범주]]의 (5)에 의해 빈 범주는 $\operatorname{Ob} = \operatorname{Mor} = \emptyset$이다. 공집합에서 나가는 함수는 공집합 하나뿐이고, $(\emptyset, \emptyset)$에서는 (F1)–(F3)이 말하는 대상과 사상이 없으므로 세 조건이 성립한다. $\operatorname{Ob}\mathscr{B} = \emptyset$이고 $F_{\mathrm{Ob}} : \operatorname{Ob}\mathscr{A} \to \emptyset$이 함수이면, [[function]]의 (존재)에 의해 $\operatorname{Ob}\mathscr{A}$의 원소 $A$마다 $(A, b) \in F_{\mathrm{Ob}}$인 $b \in \emptyset$이 있어야 하므로 $\operatorname{Ob}\mathscr{A} = \emptyset$이고, 다시 범주의 (5)에 의해 $\mathscr{A}$는 빈 범주이다.
:::

## 예시와 반례

:::example[두 대상의 범주에서 나가는 함자는 사상 하나를 고르는 것과 같다]
$\mathscr{J}$를 [[category|범주]]의 예시 '대상이 둘이고 항등사상이 아닌 사상이 하나인 범주'라 합시다. 대상은 $0$, $1$, 사상은 $(0, 0)$, $(0, 1)$, $(1, 1)$입니다. 범주 $\mathscr{A}$의 사상 $f$ 하나가 주어지면
$$
\begin{gathered}
F(0) = \operatorname{dom} f, \quad F(1) = \operatorname{cod} f, \\
F(0, 0) = 1_{\operatorname{dom} f}, \quad F(0, 1) = f, \\
F(1, 1) = 1_{\operatorname{cod} f}
\end{gathered}
$$
로 정한 $F$는 함자 $\mathscr{J} \to \mathscr{A}$입니다. (F1)과 (F3)은 표에서 바로 보이고, (F2)는 합성할 수 있는 네 쌍(그 예시에 적혀 있습니다)이 모두 항등사상을 끼고 있으므로 [[category|범주]]의 (C4)로 확인됩니다. 예를 들어 $F((1, 1) \circ (0, 1)) = F(0, 1) = f = 1_{\operatorname{cod} f} \circ f$입니다. 거꾸로 함자 $G : \mathscr{J} \to \mathscr{A}$가 있으면 $f = G(0, 1)$로 두어 위와 같은 함자를 만들 때 그것은 $G$와 같습니다. $G$의 나머지 값은 (F3)과 (1)이 정하기 때문입니다. 그래서 $\mathscr{J}$에서 $\mathscr{A}$로의 함자와 $\mathscr{A}$의 사상은 하나씩 짝지어집니다.
:::

:::example[어느 범주에서나 대상도 사상도 하나인 범주로 가는 함자는 하나뿐이다]
$\mathscr{T}$를 [[category|범주]]의 예시 '대상도 사상도 하나인 범주'($\operatorname{Ob} = \operatorname{Mor} = \{x\}$)라 합시다. 범주 $\mathscr{A}$에서 $\mathscr{T}$로 가는 두 함수는 모든 대상과 사상을 $x$로 보내는 상수함수뿐이고, (F1)–(F3)의 양쪽은 모두 $x$입니다. 따라서 $\mathscr{A}$에서 $\mathscr{T}$로의 함자는 정확히 하나입니다. 이 함자는 $\mathscr{A}$에서 합성할 수 없는 쌍 $(g, f)$도 $\mathscr{T}$에서 합성할 수 있는 쌍 $(x, x)$로 보냅니다.
:::

:::counterexample[합성은 지키지만 항등사상을 지키지 않는 대응]
$\mathfrak{U} = \{0, 1\}$로 두고 [[categories-of-structures|집합·군·위상공간의 범주]]의 $\mathbf{Grp}_{\mathfrak{U}}$를 봅니다. $\mathbf{Grp}_{\mathfrak{U}}$의 대상은 자기 자신으로 보내고, 사상 $(G, H, \varphi)$는 $(G, H, \varepsilon)$로 보내는 대응을 생각합니다. 여기서 $\varepsilon : G \to H$는 [[group-homomorphism|군 준동형]]의 (4)의 자명한 준동형, 곧 모든 값이 $H$의 항등원인 함수입니다. (F1)은 세쌍의 첫째·둘째 성분이 그대로이므로 성립하고, (F2)도 성립합니다. 자명한 준동형 $G \to H$ 다음에 자명한 준동형 $H \to K$를 합성하면 모든 값이 $K$의 항등원이므로 자명한 준동형 $G \to K$이기 때문입니다. 그러나 (F3)은 깨집니다. $G = \{0, 1\}$에 $0$을 항등원으로, $1 \ast 1 = 0$으로 정한 군을 두면 $1_G = (G, G, i_G)$가 $(G, G, \varepsilon)$로 가는데, $i_G(1) = 1 \ne 0 = \varepsilon(1)$이므로 이것은 $1_G$가 아닙니다. (F2)에서 (F3)이 따라 나오지 않습니다.
:::

## 확인 질문

:::check[함자 F 에서 (F(g), F(f)) 가 합성할 수 있는 쌍이면 (g, f) 도 합성할 수 있는 쌍인가?]
아닙니다. 예시 '어느 범주에서나 대상도 사상도 하나인 범주로 가는 함자는 하나뿐이다'의 함자는 모든 쌍을 합성할 수 있는 쌍 $(x, x)$로 보냅니다. 그러나 예를 들어 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)(ii)의 $\{0, 1\}$ 위의 이산 범주에서 $(1_1, 1_0)$은 $\operatorname{dom} 1_1 = 1 \ne 0 = \operatorname{cod} 1_0$이므로 합성할 수 없습니다. (F2)는 합성할 수 있는 쌍에서 출발할 때만 무언가를 말합니다.
:::

:::check[𝒜 에서 ℬ 로의 반변 함자 G 와 ℬ 에서 𝒞 로의 반변 함자 H 를 이어 붙인 것은 공변인가 반변인가?]
공변입니다((6)). 함수로는 $H \circ G^{\mathrm{op}}$이고 두 성분은 $H_{\mathrm{Ob}} \circ G_{\mathrm{Ob}}$, $H_{\mathrm{Mor}} \circ G_{\mathrm{Mor}}$입니다. 합성의 순서를 두 번 뒤집으므로 $H(G(g \circ f)) = H(G(f) \circ G(g)) = H(G(g)) \circ H(G(f))$가 되어 처음 순서로 돌아옵니다.
:::

:::check[함자 F 에서 F(f) 가 항등사상이면 f 도 항등사상인가?]
아닙니다. 예시 '어느 범주에서나 대상도 사상도 하나인 범주로 가는 함자는 하나뿐이다'의 함자는 모든 사상을 $x = 1_x$로 보냅니다. [[category|범주]]의 예시 '대상이 둘이고 항등사상이 아닌 사상이 하나인 범주'에서 나가는 이 함자는 항등사상이 아닌 $(0, 1)$도 $1_x$로 보냅니다. (F3)은 항등사상을 항등사상으로 보낸다는 한 방향만 말합니다.
:::
