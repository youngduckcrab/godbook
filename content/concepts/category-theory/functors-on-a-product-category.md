---
title: 곱 범주 위의 함자
title_en: Functors on a Product Category
aliases: [두 변수 함자, 곱 범주에서 나가는 함자, 사영 함자, 함자의 곱, functor of two variables, bifunctor, projection functor, product of functors]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 곱 범주에서 나가는 함자 F 는 한 변수를 고정하면 다른 변수의 함자 F(A, −), F(−, B) 를 주고, 이 두 족은 대상에서 값이 맞고 사상에서 교환 조건을 만족한다. 거꾸로 이 두 조건을 만족하는 두 족에서 곱 범주 위의 함자가 정확히 하나 만들어진다. 사상에서의 값은 F(f, g) = F(A′, −)(g) ∘ F(−, B)(f) 로 정해진다. 첫째 자리가 반대 범주인 경우와 사영 함자, 함자의 곱도 함께 적는다.
requires: [function, cartesian-product, category, opposite-and-product-category, functor, functors-preserve-isomorphisms, faithful-and-full-functor, small-categories-as-structures, examples-of-functors, monoid, preorder]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Exercises, 연습문제 1.2.25, pp.26–27. 1.1절 Construction 1.1.11, p.16, 연습문제 1.1.14, p.17. 1.3절 Exercises, 연습문제 1.3.29, p.39. 4.1절 Definitions and examples, Remarks 4.1.23(b), Remark 4.1.24, p.91
    checked: original
    note: "(1)–(3)이 출처 연습문제 1.2.25(pp.26–27)의 진술이고, 증명은 출처에 없다(연습문제이다). 출처는 고정한 함자를 F^A : B → C, F_B : A → C 로 쓰고 F^A(B) = F(A, B), F^A(g) = F(1_A, g) 로 정하며, (b)의 두 조건 F^A(B) = F_B(A) 와 F^{A′}(g) ∘ F_B(f) = F_{B′}(f) ∘ F^A(g) 를 보이게 하고, (c)에서 두 조건을 만족하는 족 (F^A)_{A∈A}, (F_B)_{B∈B} 마다 (a)의 등식을 만족하는 함자가 하나뿐임을 존재까지 보이게 한다. 이 항목은 F^A, F_B 를 F(A, −), F(−, B) 로 쓴다. 출처 연습문제 1.2.25 는 이것이 쌍선형 사상과 선형 사상의 관계와 아주 닮았다고 적는다. 곱 범주의 정의는 출처 Construction 1.1.11(p.16)과 그 합성과 항등사상을 적게 하는 연습문제 1.1.14(p.17)이다. 출처 연습문제 1.3.29(p.39)는 곱 범주에서 나가는 두 함자 사이의 자연 변환을 다루며 연습문제 1.2.25 의 F^A, F_B 를 그대로 쓴다. (4)는 (2)에서 이 항목이 끌어낸 것이다. (5)의 첫째 자리가 반대 범주인 함자와 (6)의 사영과 함자의 곱은 출처에 명제로 없지만, 출처 Remarks 4.1.23(b)(p.91)는 Hom_𝒜 : 𝒜^op × 𝒜 → Set 을 연습문제 1.2.25 의 두 족에 대응하는 함자라 하고, Remark 4.1.24(p.91)는 함자의 곱 1 × G : 𝒜^op × ℬ → 𝒜^op × 𝒜 와 F^op × 1 을 쓴다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성할 수 있는 쌍은 [[category|범주]]의 것이고, 곱 범주 $\mathscr{A} \times \mathscr{B}$와 반대 범주 $\mathscr{A}^{\mathrm{op}}$은 [[opposite-and-product-category|반대 범주와 곱 범주]]의 것이다. 함자, 반변 함자, 함자의 합성과 같음은 [[functor|함자]]의 것이다. 아래에서 $\mathscr{A}$, $\mathscr{B}$, $\mathscr{C}$는 범주이다.

**한 변수를 고정한 함자.** $F : \mathscr{A} \times \mathscr{B} \to \mathscr{C}$가 함자이고 $A \in \operatorname{Ob}\mathscr{A}$, $B \in \operatorname{Ob}\mathscr{B}$라 하자. 대상 $B'$에서의 값이 $F(A, B')$이고 사상 $g$에서의 값이 $F(1_A, g)$인 두 함수의 순서쌍을 $F(A, -)$로 쓰고, 대상 $A'$에서의 값이 $F(A', B)$이고 사상 $f$에서의 값이 $F(f, 1_B)$인 두 함수의 순서쌍을 $F(-, B)$로 쓴다. 여기서 $F(A, B')$은 대상 $(A, B')$에서의 값 $F((A, B'))$을 줄여 쓴 것이다.

다음이 성립한다.

1. (한 변수의 함자) $F : \mathscr{A} \times \mathscr{B} \to \mathscr{C}$가 함자이면, 모든 $A \in \operatorname{Ob}\mathscr{A}$에서 $F(A, -)$는 함자 $\mathscr{B} \to \mathscr{C}$이고, 모든 $B \in \operatorname{Ob}\mathscr{B}$에서 $F(-, B)$는 함자 $\mathscr{A} \to \mathscr{C}$이다.
2. (두 조건) $F : \mathscr{A} \times \mathscr{B} \to \mathscr{C}$가 함자이면 다음이 성립한다.
   - (i) $A \in \operatorname{Ob}\mathscr{A}$, $B \in \operatorname{Ob}\mathscr{B}$이면 $F(A, -)(B) = F(-, B)(A) = F(A, B)$이다.
   - (ii) $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$이면
     $$
     \begin{aligned}
     F(f, g) &= F(A', -)(g) \\
     &\qquad \circ F(-, B)(f) \\
     &= F(-, B')(f) \\
     &\qquad \circ F(A, -)(g)
     \end{aligned}
     $$
     이다.
3. (두 족에서 함자 만들기) 각 $A \in \operatorname{Ob}\mathscr{A}$에 함자 $L^A : \mathscr{B} \to \mathscr{C}$가, 각 $B \in \operatorname{Ob}\mathscr{B}$에 함자 $R^B : \mathscr{A} \to \mathscr{C}$가 하나씩 대응된다고 하자. 곧 $A$에서의 값이 $L^A$인 함수와 $B$에서의 값이 $R^B$인 함수가 주어졌다고 하자(함자 전체는 [[functor|함자]]의 (4)에 의해 집합이므로 이런 함수를 말할 수 있다). 이 두 족이 다음 두 조건을 만족한다고 하자.
   - (a) $A \in \operatorname{Ob}\mathscr{A}$, $B \in \operatorname{Ob}\mathscr{B}$이면 $L^A(B) = R^B(A)$이다.
   - (b) $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$이면 $L^{A'}(g) \circ R^B(f) = R^{B'}(f) \circ L^A(g)$이다.

   그러면 모든 $A$에서 $F(A, -) = L^A$이고 모든 $B$에서 $F(-, B) = R^B$인 함자 $F : \mathscr{A} \times \mathscr{B} \to \mathscr{C}$가 정확히 하나 있다. 그것은 대상 $(A, B)$에서 $F(A, B) = L^A(B)$이고, $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$인 사상 $(f, g)$에서 $F(f, g) = L^{A'}(g) \circ R^B(f)$인 함자이다.
4. (같음의 판정) $F, G : \mathscr{A} \times \mathscr{B} \to \mathscr{C}$가 함자이고 모든 $A$에서 $F(A, -) = G(A, -)$, 모든 $B$에서 $F(-, B) = G(-, B)$이면 $F = G$이다.
5. (첫째 자리가 반대 범주인 함자) $F : \mathscr{A}^{\mathrm{op}} \times \mathscr{B} \to \mathscr{C}$가 함자이면, 모든 $A$에서 $F(A, -)$는 함자 $\mathscr{B} \to \mathscr{C}$이고, 모든 $B$에서 $F(-, B)$는 $\mathscr{A}$에서 $\mathscr{C}$로의 반변 함자이다. $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$이면 $F(f, g) \in \mathscr{C}(F(A', B), F(A, B'))$이고
   $$
   \begin{aligned}
   F(f, g) &= F(A, -)(g) \\
   &\qquad \circ F(-, B)(f) \\
   &= F(-, B')(f) \\
   &\qquad \circ F(A', -)(g)
   \end{aligned}
   $$
   이다.
6. (사영과 함자의 곱)
   - (i) 대상 $(A, B)$를 $A$로, 사상 $(f, g)$를 $f$로 보내는 두 함수의 순서쌍 $P_1$은 함자 $\mathscr{A} \times \mathscr{B} \to \mathscr{A}$이고, 대상 $(A, B)$를 $B$로, 사상 $(f, g)$를 $g$로 보내는 두 함수의 순서쌍 $P_2$는 함자 $\mathscr{A} \times \mathscr{B} \to \mathscr{B}$이다. 이것을 **사영 함자**라 한다.
   - (ii) $F : \mathscr{A} \to \mathscr{A}'$과 $G : \mathscr{B} \to \mathscr{B}'$이 함자이면, 대상 $(A, B)$를 $(F(A), G(B))$로, 사상 $(f, g)$를 $(F(f), G(g))$로 보내는 두 함수의 순서쌍 $F \times G$는 함자 $\mathscr{A} \times \mathscr{B} \to \mathscr{A}' \times \mathscr{B}'$이다. 이것을 $F$와 $G$의 **곱**이라 한다. $P_1 \circ (F \times G) = F \circ P_1$이고 $P_2 \circ (F \times G) = G \circ P_2$이다. 여기서 왼쪽의 $P_1$, $P_2$는 $\mathscr{A}' \times \mathscr{B}'$의 것이다.
:::

:::english
Product categories, opposite categories and functors are those of the earlier items. For a functor $F : \mathscr{A} \times \mathscr{B} \to \mathscr{C}$, write $F(A, -)$ for the pair sending $B'$ to $F(A, B')$ and $g$ to $F(1_A, g)$, and $F(-, B)$ for the pair sending $A'$ to $F(A', B)$ and $f$ to $F(f, 1_B)$.

1. (Functors of one variable) $F(A, -) : \mathscr{B} \to \mathscr{C}$ and $F(-, B) : \mathscr{A} \to \mathscr{C}$ are functors.
2. (Two conditions) $F(A, -)(B) = F(-, B)(A) = F(A, B)$, and for $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$ we have $F(f, g) = F(A', -)(g) \circ F(-, B)(f) = F(-, B')(f) \circ F(A, -)(g)$.
3. (Building a functor from two families) Given functors $L^A : \mathscr{B} \to \mathscr{C}$ ($A \in \operatorname{Ob}\mathscr{A}$) and $R^B : \mathscr{A} \to \mathscr{C}$ ($B \in \operatorname{Ob}\mathscr{B}$) with (a) $L^A(B) = R^B(A)$ and (b) $L^{A'}(g) \circ R^B(f) = R^{B'}(f) \circ L^A(g)$, there is exactly one functor $F$ with $F(A, -) = L^A$ and $F(-, B) = R^B$ for all $A$, $B$; it is given by $F(A, B) = L^A(B)$ and $F(f, g) = L^{A'}(g) \circ R^B(f)$.
4. (Equality) Two functors on $\mathscr{A} \times \mathscr{B}$ that agree on every $F(A, -)$ and every $F(-, B)$ are equal.
5. (Opposite in the first variable) For $F : \mathscr{A}^{\mathrm{op}} \times \mathscr{B} \to \mathscr{C}$, $F(A, -)$ is a functor, $F(-, B)$ is a contravariant functor from $\mathscr{A}$ to $\mathscr{C}$, and for $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$, $F(f, g) \in \mathscr{C}(F(A', B), F(A, B'))$ equals $F(A, -)(g) \circ F(-, B)(f) = F(-, B')(f) \circ F(A', -)(g)$.
6. (Projections and products of functors) The projections $P_1$, $P_2$ are functors, and for functors $F$, $G$ the pair $F \times G$ is a functor with $P_1 \circ (F \times G) = F \circ P_1$ and $P_2 \circ (F \times G) = G \circ P_2$.
:::

## 직관

곱 범주의 사상 $(f, g)$는 두 사상을 나란히 놓은 것이고, 한 자리에 항등사상을 넣으면 한 변수만 움직이는 사상이 됩니다. 그래서 두 변수의 함자는 "첫째 변수를 고정한 함자들"과 "둘째 변수를 고정한 함자들"로 쪼갤 수 있습니다. 두 변수의 함수 $h(x, y)$를 $x$를 고정한 함수들과 $y$를 고정한 함수들로 보는 것과 같습니다.

함수와 다른 점은 사상에 있습니다. $(f, g)$는 $(1_{A'}, g) \circ (f, 1_B)$로도, $(f, 1_{B'}) \circ (1_A, g)$로도 쪼개지므로, "먼저 $f$를 하고 $g$를 하는 것"과 "먼저 $g$를 하고 $f$를 하는 것"이 같아야 합니다. 이것이 (2)의 (ii)이고, 거꾸로 두 족이 이 교환 조건만 지키면 두 변수의 함자로 이어 붙일 수 있다는 것이 (3)입니다. 교환 조건이 없으면 $(f, g)$에서의 값을 두 방법으로 정할 수 있어 하나로 정해지지 않습니다.

## 증명

:::idea
곱 범주의 사상은 한 변수만 움직이는 두 사상의 합성 $(f, g) = (1_{A'}, g) \circ (f, 1_B)$로 쪼개지고, 함자는 (F2)로 이 쪼갬을 지킵니다. 거꾸로 만들 때는 이 쪼갬을 정의로 삼고, (F2)를 확인하는 자리에서 교환 조건 (b)를 한 번 씁니다.
:::

:::hint
$(f', g') \circ (f, g) = (f' \circ f, g' \circ g)$에서 $F$의 값을 (3)의 식으로 펼치면 가운데에 $L^{A''}(g) \circ R^B(f')$가 나타납니다. (b)를 $f' \in \mathscr{A}(A', A'')$와 $g$에 쓰면 이것을 $R^{B'}(f') \circ L^{A'}(g)$로 바꿀 수 있습니다.
:::

:::proof
(1) [[opposite-and-product-category|반대 범주와 곱 범주]]의 곱 범주의 정의에 의해 $(1_A, g)$의 정의역과 공역은 $(A, \operatorname{dom} g)$, $(A, \operatorname{cod} g)$이고, $F$의 (F1)에 의해 $F(1_A, g)$의 정의역과 공역은 $F(A, \operatorname{dom} g)$, $F(A, \operatorname{cod} g)$이다. 따라서 $F(A, -)$는 (F1)을 만족한다. $(g', g)$가 $\mathscr{B}$에서 합성할 수 있으면 $((1_A, g'), (1_A, g))$는 곱 범주에서 합성할 수 있고 그 합성은 $(1_A \circ 1_A, g' \circ g) = (1_A, g' \circ g)$이다([[category|범주]]의 (C4)). $F$의 (F2)에 의해 $F(1_A, g' \circ g) = F(1_A, g') \circ F(1_A, g)$이다. $B' \in \operatorname{Ob}\mathscr{B}$이면 $(1_A, 1_{B'})$은 $(A, B')$의 항등사상이므로 (F3)에 의해 $F(1_A, 1_{B'}) = 1_{F(A, B')}$이다. 따라서 $F(A, -)$는 함자이다. $F(-, B)$도 같다.

(2) (i)은 정의이다. (ii) $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$이면 $(f, 1_B)$는 $(A, B)$에서 $(A', B)$로, $(1_{A'}, g)$는 $(A', B)$에서 $(A', B')$으로 가는 사상이므로 합성할 수 있고, (C4)에 의해
$$
\begin{aligned}
&(1_{A'}, g) \circ (f, 1_B) \\
&\quad = (1_{A'} \circ f, g \circ 1_B) = (f, g)
\end{aligned}
$$
이다. (F2)에 의해 $F(f, g) = F(1_{A'}, g) \circ F(f, 1_B) = F(A', -)(g) \circ F(-, B)(f)$이다. 같은 방법으로 $(f, 1_{B'}) \circ (1_A, g) = (f, g)$이므로 $F(f, g) = F(-, B')(f) \circ F(A, -)(g)$이다.

(3) **식이 정해진다.** $f \in \mathscr{A}(A, A')$, $g \in \mathscr{B}(B, B')$이면 [[functor|함자]]의 (1)에 의해 $R^B(f) \in \mathscr{C}(R^B(A), R^B(A'))$이고 $L^{A'}(g) \in \mathscr{C}(L^{A'}(B), L^{A'}(B'))$이다. (a)에 의해 $R^B(A') = L^{A'}(B)$이므로 둘은 합성할 수 있고
$$
\begin{aligned}
&L^{A'}(g) \circ R^B(f) \\
&\quad \in \mathscr{C}(L^A(B), L^{A'}(B'))
\end{aligned}
$$
이다(정의역은 (a)에 의해 $R^B(A) = L^A(B)$). 곱 범주의 각 사상 $(f, g)$에서 $A = \operatorname{dom} f$, $A' = \operatorname{cod} f$, $B = \operatorname{dom} g$, $B' = \operatorname{cod} g$이므로 이 식은 $\operatorname{Mor}(\mathscr{A} \times \mathscr{B})$ 위의 함수를 정하고, 위 계산이 (F1)이다.

**(F2).** $(f, g) : (A, B) \to (A', B')$과 $(f', g') : (A', B') \to (A'', B'')$이라 하자. 함자 $L^{A''}$과 $R^B$의 (F2)에 의해
$$
\begin{aligned}
&F(f' \circ f, g' \circ g) \\
&= L^{A''}(g' \circ g) \circ R^B(f' \circ f) \\
&= L^{A''}(g') \circ L^{A''}(g) \\
&\qquad \circ R^B(f') \circ R^B(f)
\end{aligned}
$$
이다. 괄호는 [[category|범주]]의 (C3)으로 지웠다. (b)를 $f' \in \mathscr{A}(A', A'')$와 $g \in \mathscr{B}(B, B')$에 쓰면 $L^{A''}(g) \circ R^B(f') = R^{B'}(f') \circ L^{A'}(g)$이므로 위의 값은
$$
\begin{aligned}
&L^{A''}(g') \circ R^{B'}(f') \\
&\qquad \circ L^{A'}(g) \circ R^B(f) \\
&\quad = F(f', g') \circ F(f, g)
\end{aligned}
$$
이다. 곱 범주의 합성의 정의에 의해 왼쪽은 $F((f', g') \circ (f, g))$이다.

**(F3).** $L^A$와 $R^B$의 (F3)과 (a)에 의해
$$
\begin{aligned}
F(1_A, 1_B) &= L^A(1_B) \circ R^B(1_A) \\
&= 1_{L^A(B)} \circ 1_{R^B(A)} \\
&= 1_{F(A, B)}
\end{aligned}
$$
이다. 따라서 $F$는 함자이다.

**고정한 함자.** $g \in \mathscr{B}(B, B')$이면 $F(1_A, g) = L^A(g) \circ R^B(1_A) = L^A(g) \circ 1_{L^A(B)} = L^A(g)$이고, 대상에서도 $F(A, B') = L^A(B')$이므로 $F(A, -) = L^A$이다. $f \in \mathscr{A}(A, A')$이면 $F(f, 1_B) = L^{A'}(1_B) \circ R^B(f) = 1_{R^B(A')} \circ R^B(f) = R^B(f)$이고 $F(A', B) = L^{A'}(B) = R^B(A')$이므로 $F(-, B) = R^B$이다.

**하나뿐이다.** $G$도 이런 함자이면 (2)의 (ii)에 의해 $G(f, g) = G(A', -)(g) \circ G(-, B)(f) = L^{A'}(g) \circ R^B(f) = F(f, g)$이고, 대상에서도 $G(A, B) = G(A, -)(B) = L^A(B) = F(A, B)$이다. 따라서 $G = F$이다.

(4) (2)의 (i)과 (ii)에 의해 $F$의 대상과 사상에서의 값은 $F(A, -)$들과 $F(-, B)$들의 값으로 적히므로, 이것들이 같으면 $F$와 $G$의 두 함수가 같다.

(5) $F$를 $\mathscr{A}^{\mathrm{op}} \times \mathscr{B}$ 위의 함자로 보고 (1)을 쓰면 $F(A, -)$는 함자 $\mathscr{B} \to \mathscr{C}$이고 $F(-, B)$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathscr{C}$, 곧 $\mathscr{A}$에서 $\mathscr{C}$로의 반변 함자이다. $f \in \mathscr{A}(A, A')$이면 $f \in \mathscr{A}^{\mathrm{op}}(A', A)$이므로([[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)) $(f, g)$는 $\mathscr{A}^{\mathrm{op}} \times \mathscr{B}$에서 $(A', B)$에서 $(A, B')$으로 가는 사상이다. [[functor|함자]]의 (1)에 의해 $F(f, g) \in \mathscr{C}(F(A', B), F(A, B'))$이다. (2)의 (ii)를 $\mathscr{A}^{\mathrm{op}}$의 사상 $f : A' \to A$와 $g : B \to B'$에 쓰면 두 등식이 나온다.

(6) (i) $P_1$의 두 함수는 곱 범주의 정의에서 정의역, 공역, 항등사상, 합성의 첫째 성분이므로 (F1)–(F3)이 곱 범주의 정의 그대로이다. $P_2$도 같다. (ii) $(F \times G)(f, g)$의 정의역은 $(\operatorname{dom} F(f), \operatorname{dom} G(g)) = (F(\operatorname{dom} f), G(\operatorname{dom} g))$이고 공역도 같으므로 (F1)이 성립한다. 곱 범주의 합성과 항등사상이 성분마다이므로 $F$와 $G$의 (F2), (F3)에서 $F \times G$의 (F2), (F3)이 나온다. 두 등식은 대상과 사상에서 양쪽 값을 계산하면 $F(A)$, $F(f)$ 또는 $G(B)$, $G(g)$로 같다.
:::

## 예시와 반례

:::example[정수의 ≤ 가 정하는 두 범주의 곱에서 덧셈으로 가는 함자]
$\mathscr{Z}$를 정수의 $\le$가 정하는 범주라 합니다(대상은 정수, $m \le n$일 때 사상 $(m, n)$ 하나). 각 정수 $a$에 대하여 $n$을 $a + n$으로 보내는 함수는 순서를 지키므로 함자 $L^a : \mathscr{Z} \to \mathscr{Z}$를 주고([[examples-of-functors|함자의 예]]의 (6)), 같은 방법으로 $m$을 $m + b$로 보내는 함자 $R^b$가 있습니다. (a)는 $L^a(b) = a + b = R^b(a)$입니다. (b)의 양쪽은 $\mathscr{Z}$에서 $a + b$에서 $a' + b'$으로 가는 사상인데, $\mathscr{Z}$의 사상 집합은 원소가 많아야 하나이므로 같습니다. (3)에 의해 $(a, b)$를 $a + b$로 보내는 함자 $\mathscr{Z} \times \mathscr{Z} \to \mathscr{Z}$가 정확히 하나 있습니다. 그 사상의 값은 $a \le a'$, $b \le b'$에서 $(a + b, a' + b')$이고, 이것은 정수의 부등식 $a + b \le a' + b'$을 사상의 말로 적은 것입니다.
:::

:::counterexample[조건 (a)만 만족하고 (b)를 만족하지 않는 두 족]
$M = \{e, a, b\}$ 위의 이항연산 $\ast$를 $e \ast y = y$, $x \in \{a, b\}$이면 $x \ast y = x$로 정하면 $(M, \ast)$는 항등원이 $e$인 모노이드이고 $a \ast b = a \ne b = b \ast a$입니다(결합법칙은 $x \ast y \ast z$가 $x, y, z$ 가운데 처음으로 $e$가 아닌 것, 셋 다 $e$이면 $e$라는 것에서 나옵니다). $\mathscr{M} = \mathscr{C}_M$을 이 모노이드가 정하는 범주라 하고([[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]), 하나뿐인 대상 $e$에 대하여 $L^e = R^e = 1_{\mathscr{M}}$으로 둡니다. (a)는 $L^e(e) = e = R^e(e)$로 성립하지만, (b)를 $f = a$, $g = b$에 쓰면 왼쪽은 $L^e(b) \circ R^e(a) = b \ast a = b$이고 오른쪽은 $R^e(a) \circ L^e(b) = a \ast b = a$입니다.

이 두 족을 고정한 함자로 갖는 함자 $F : \mathscr{M} \times \mathscr{M} \to \mathscr{M}$은 없습니다. 있다면 (2)의 (ii)에 의해 $F(a, b)$가 $L^e(b) \circ R^e(a) = b$이면서 $R^e(a) \circ L^e(b) = a$여야 하기 때문입니다. 모노이드가 교환법칙을 만족하면 이런 일이 생기지 않습니다. 그때는 $\mathscr{C}_M$에서 (b)의 양쪽이 같은 두 원소의 곱을 순서만 바꾼 것이기 때문입니다.
:::

## 확인 질문

:::check[F : 𝒜 × ℬ → 𝒞 가 함자이고 f 가 𝒜 의 동형사상이면 F(−, B)(f) 는 𝒞 의 동형사상인가?]
그렇습니다. (1)에 의해 $F(-, B)$는 함자이므로 [[functors-preserve-isomorphisms|함자는 동형사상을 지킨다]]의 (1)에 의해 $F(-, B)(f)$는 동형사상이고 그 역사상은 $F(-, B)(f^{-1})$입니다.
:::

:::check[사영 함자 P₁ : 𝒜 × ℬ → 𝒜 은 충실한가?]
늘 그렇지는 않습니다. $\mathscr{A}$에 대상 $A$가 있고 $\mathscr{B}$의 한 사상 집합 $\mathscr{B}(B, B')$에 서로 다른 두 사상 $g_1$, $g_2$가 있으면 $(1_A, g_1) \ne (1_A, g_2)$는 같은 사상 집합 $(\mathscr{A} \times \mathscr{B})((A, B), (A, B'))$에 있는데 둘 다 $1_A$로 갑니다. 반대로 $\mathscr{B}$의 모든 사상 집합의 원소가 많아야 하나이면 $(P_1)_{(A, B), (A', B')}$은 $(f, g)$를 $f$로 보내는데 $g$는 하나로 정해지므로 단사이고, $P_1$은 [[faithful-and-full-functor|충실]]합니다. $\mathscr{A}$가 빈 범주이면 $\mathscr{A} \times \mathscr{B}$도 빈 범주이므로([[opposite-and-product-category|반대 범주와 곱 범주]]의 (6)) 단사여야 할 함수가 없어 $P_1$은 충실합니다.
:::
