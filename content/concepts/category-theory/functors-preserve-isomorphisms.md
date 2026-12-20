---
title: 함자는 동형사상을 지킨다
title_en: Functors Preserve Isomorphisms
aliases: [함자와 동형, 함자는 동형을 보존한다, functors preserve isomorphism]
kind: theorem
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 함자는 동형사상을 동형사상으로 보내고 역사상을 역사상으로 보낸다. 그래서 동형인 두 대상은 함자를 거쳐도 동형이다. 왼쪽 역과 오른쪽 역도 각각 지켜지고, 반변 함자도 동형사상을 동형사상으로 보낸다. 거꾸로는 성립하지 않는다. 동형사상이 아닌 사상이 동형사상으로 갈 수 있고, 모노사상이 모노사상이 아닌 사상으로 갈 수도 있다.
requires: [category, isomorphism-in-a-category, opposite-and-product-category, functor, examples-of-functors, small-categories-as-structures, monomorphism-and-epimorphism, categories-of-structures, isomorphisms-of-structures, monoid, induced-homomorphism, function, injective-surjective-bijective]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Exercises, 연습문제 1.2.21, p.26, 4.3절 Corollary 4.3.10 뒤 문단, p.104
    checked: original
    note: "(1)의 뒷부분(A ≅ A′ 이면 F(A) ≅ F(A′))이 출처 연습문제 1.2.21(p.26, 'Show that functors preserve isomorphism. That is, prove that if F : A → B is a functor and A, A′ ∈ A with A ≅ A′, then F(A) ≅ F(A′)')의 진술이고, 증명은 출처에 없다(연습문제이다). 출처 Corollary 4.3.10 뒤 문단(p.104)도 'functors always preserve isomorphism (Exercise 1.2.21)' 이라 이 연습문제를 인용한다. (1)의 앞부분과 (2), (3)은 이 항목이 그 연습문제를 사상 하나와 한쪽 역, 반변 함자로 넓혀 적은 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, 합성은 [[category|범주]]의 것이고, 동형사상, 역사상 $f^{-1}$, 왼쪽 역, 오른쪽 역, 동형 $\cong$은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이며, 함자와 반변 함자는 [[functor|함자]]의 것이다. $\mathscr{A}$와 $\mathscr{B}$가 범주이고 $F : \mathscr{A} \to \mathscr{B}$가 함자이며 $A, A' \in \operatorname{Ob}\mathscr{A}$, $f \in \mathscr{A}(A, A')$이라 하자.

1. (동형사상) $f$가 $\mathscr{A}$의 동형사상이면 $F(f)$는 $\mathscr{B}$의 동형사상이고 $F(f)^{-1} = F(f^{-1})$이다. 따라서 $\mathscr{A}$에서 $A \cong A'$이면 $\mathscr{B}$에서 $F(A) \cong F(A')$이다.
2. (한쪽 역) $g \in \mathscr{A}(A', A)$가 $f$의 왼쪽 역이면 $F(g)$는 $F(f)$의 왼쪽 역이다. $g$가 $f$의 오른쪽 역이면 $F(g)$는 $F(f)$의 오른쪽 역이다.
3. (반변 함자) $G$가 $\mathscr{A}$에서 $\mathscr{B}$로의 반변 함자이고 $f$가 $\mathscr{A}$의 동형사상이면, $G(f) \in \mathscr{B}(G(A'), G(A))$는 $\mathscr{B}$의 동형사상이고 $G(f)^{-1} = G(f^{-1})$이다. 따라서 $\mathscr{A}$에서 $A \cong A'$이면 $\mathscr{B}$에서 $G(A) \cong G(A')$이다.
:::

:::english
Categories, hom-sets and composites are those of the item on categories; isomorphisms, inverses $f^{-1}$, left and right inverses and $\cong$ are those of the item on isomorphisms in a category; functors and contravariant functors are those of the item on functors. Let $\mathscr{A}$, $\mathscr{B}$ be categories, $F : \mathscr{A} \to \mathscr{B}$ a functor, $A, A' \in \operatorname{Ob}\mathscr{A}$ and $f \in \mathscr{A}(A, A')$.

1. (Isomorphisms) If $f$ is an isomorphism of $\mathscr{A}$, then $F(f)$ is an isomorphism of $\mathscr{B}$ and $F(f)^{-1} = F(f^{-1})$. Hence if $A \cong A'$ in $\mathscr{A}$, then $F(A) \cong F(A')$ in $\mathscr{B}$.
2. (One-sided inverses) If $g \in \mathscr{A}(A', A)$ is a left inverse of $f$, then $F(g)$ is a left inverse of $F(f)$; if $g$ is a right inverse of $f$, then $F(g)$ is a right inverse of $F(f)$.
3. (Contravariant functors) If $G$ is a contravariant functor from $\mathscr{A}$ to $\mathscr{B}$ and $f$ is an isomorphism of $\mathscr{A}$, then $G(f) \in \mathscr{B}(G(A'), G(A))$ is an isomorphism of $\mathscr{B}$ with $G(f)^{-1} = G(f^{-1})$. Hence if $A \cong A'$ in $\mathscr{A}$, then $G(A) \cong G(A')$ in $\mathscr{B}$.
:::

## 직관

동형사상은 범주의 말로만 정의됩니다. "합성하면 항등사상이 되는 짝이 있다"는 것입니다. 함자는 합성과 항등사상을 지키므로, 그 짝을 함께 옮기면 옮긴 쪽에서도 짝이 됩니다. 그래서 동형사상의 성질은 함자를 거쳐 그대로 살아남습니다. 군의 동형을 집합으로 잊으면 전단사가 되고([[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]), 위상동형인 공간의 기본군이 동형인 것도([[induced-homomorphism|연속사상이 유도하는 준동형]]의 (4)) 같은 이치입니다.

이 정리는 두 대상이 동형이 **아님**을 보이는 도구가 됩니다. 어떤 함자로 옮긴 두 대상이 동형이 아니면 처음 두 대상도 동형이 아닙니다(대우). 밑점이 있는 두 공간의 기본군이 동형이 아니면, 밑점을 밑점으로 보내는 위상동형사상은 없습니다.

거꾸로는 되지 않습니다. 함자가 정보를 잃으면 동형사상이 아닌 것이 동형사상처럼 보일 수 있습니다(아래 반례).

## 증명

:::idea
동형사상이라는 것은 두 등식 $g \circ f = 1$, $f \circ g = 1$로 말해지고, 함자는 (F2)와 (F3)으로 이 등식을 그대로 옮깁니다.
:::

:::hint
$g \circ f = 1_A$의 양쪽에 $F$를 씌우면 왼쪽은 (F2)로 $F(g) \circ F(f)$, 오른쪽은 (F3)으로 $1_{F(A)}$입니다.
:::

:::hint
반변 함자 $G$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathscr{B}$입니다. $f$가 $\mathscr{A}^{\mathrm{op}}$에서도 동형사상인지는 [[opposite-and-product-category|반대 범주와 곱 범주]]의 (3)이 답합니다.
:::

:::proof
(2) [[functor|함자]]의 (1)에 의해 $F(f) \in \mathscr{B}(F(A), F(A'))$이고 $F(g) \in \mathscr{B}(F(A'), F(A))$이다. $g$가 $f$의 왼쪽 역, 곧 $g \circ f = 1_A$이면 $(g, f)$는 합성할 수 있는 쌍이므로 (F2)와 (F3)에 의해
$$
\begin{aligned}
F(g) \circ F(f) &= F(g \circ f) \\
&= F(1_A) = 1_{F(A)}
\end{aligned}
$$
이다. 따라서 $F(g)$는 $F(f)$의 왼쪽 역이다. $g$가 오른쪽 역, 곧 $f \circ g = 1_{A'}$이면 같은 방법으로 $F(f) \circ F(g) = F(f \circ g) = F(1_{A'}) = 1_{F(A')}$이므로 $F(g)$는 $F(f)$의 오른쪽 역이다.

(1) $f$가 동형사상이면 $f^{-1} \in \mathscr{A}(A', A)$는 $f$의 왼쪽 역이면서 오른쪽 역이다. (2)에 의해 $F(f^{-1})$은 $F(f)$의 왼쪽 역이면서 오른쪽 역, 곧 역사상이므로 $F(f)$는 동형사상이다. [[isomorphism-in-a-category|범주의 동형사상]]의 (1)에 의해 역사상은 하나뿐이므로 $F(f)^{-1} = F(f^{-1})$이다. $A \cong A'$이면 $\mathscr{A}(A, A')$에 동형사상 $f$가 있고, 방금 보인 것에 의해 $F(f) \in \mathscr{B}(F(A), F(A'))$은 동형사상이므로 $F(A) \cong F(A')$이다.

(3) $G$는 함자 $\mathscr{A}^{\mathrm{op}} \to \mathscr{B}$이고 $f \in \mathscr{A}^{\mathrm{op}}(A', A)$이다([[opposite-and-product-category|반대 범주와 곱 범주]]의 (1)). 같은 항목의 (3)에 의해 $f$는 $\mathscr{A}^{\mathrm{op}}$의 동형사상이고 그 역사상은 $\mathscr{A}$에서와 같은 $f^{-1}$이다. (1)을 함자 $G : \mathscr{A}^{\mathrm{op}} \to \mathscr{B}$와 $f \in \mathscr{A}^{\mathrm{op}}(A', A)$에 쓰면 $G(f) \in \mathscr{B}(G(A'), G(A))$는 동형사상이고 $G(f)^{-1} = G(f^{-1})$이다. 따라서 $\mathscr{B}$에서 $G(A') \cong G(A)$이고, [[isomorphism-in-a-category|범주의 동형사상]]의 (4)의 대칭성에 의해 $G(A) \cong G(A')$이다.
:::

## 예시와 반례

:::example[망각 함자가 주는 전단사]
[[categories-of-structures|집합·군·위상공간의 범주]]의 $\mathbf{Grp}_{\mathfrak{U}}$에서 사상 $((G, \ast), (H, \star), \varphi)$가 동형사상이라 합시다. 망각 함자 $\mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$([[examples-of-functors|함자의 예]]의 (2))는 이 사상을 $(G, H, \varphi)$로 보내므로, (1)에 의해 $(G, H, \varphi)$는 $\mathbf{Set}_{\mathfrak{U}}$의 동형사상입니다. 이것은 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 $\varphi$가 전단사라는 말입니다. 그래서 원소의 개수가 다른 두 군은 $\mathbf{Grp}_{\mathfrak{U}}$에서 동형이 아닙니다. 예를 들어 $\mathfrak{U} = \{0, 1\}$에서 원소가 하나인 군 $\{0\}$과 원소가 둘인 군 $\{0, 1\}$은 바탕 집합 사이에 전단사가 없으므로 동형이 아닙니다.
:::

:::counterexample[동형사상이 아닌 사상을 동형사상으로 보내는 함자]
$\mathscr{J}$를 [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (4)의 (iii)의 범주, 곧 정수의 $\le$를 $\{0, 1\}$로 제한한 부분순서가 정하는 범주라 하고, $\mathscr{T}$를 [[category|범주]]의 예시 '대상도 사상도 하나인 범주'($\operatorname{Ob} = \operatorname{Mor} = \{x\}$)라 합니다. 모든 대상과 사상을 $x$로 보내는 함자 $\mathscr{J} \to \mathscr{T}$는 사상 $(0, 1)$을 동형사상 $x = 1_x$로 보냅니다. 그러나 $(0, 1)$은 $\mathscr{J}$의 동형사상이 아닙니다. 같은 항목의 (2)에 의해 그러려면 $1 \le 0$이어야 하기 때문입니다. 또 $\mathscr{T}$에서 $x \cong x$이지만 $\mathscr{J}$에서 $0 \cong 1$은 아닙니다. (1)의 거꾸로는 성립하지 않습니다.
:::

:::counterexample[모노사상을 모노사상이 아닌 사상으로 보내는 함자]
$\mathscr{J}$는 위 반례의 범주이고 $\mathfrak{U} = \{0, 1\}$이라 합니다. $F(0) = \{0, 1\}$, $F(1) = \{0\}$으로 두고, $F(0, 0) = 1_{\{0, 1\}}$, $F(1, 1) = 1_{\{0\}}$, $F(0, 1) = (\{0, 1\}, \{0\}, c)$로 둡니다. 여기서 $c$는 $\{0, 1\}$에서 $\{0\}$으로의 하나뿐인 함수입니다. $\mathscr{J}$에서 합성할 수 있는 쌍은 모두 항등사상을 끼고 있으므로 (F2)는 [[category|범주]]의 (C4)로 확인되고, (F1)과 (F3)은 정한 값에서 바로 보입니다. 그래서 $F : \mathscr{J} \to \mathbf{Set}_{\mathfrak{U}}$는 함자입니다. $\mathscr{J}$의 사상 집합은 원소가 많아야 하나이므로 [[monomorphism-and-epimorphism|모노사상과 에피사상]]의 (5)에 의해 $(0, 1)$은 모노사상입니다. 그러나 $c(0) = c(1)$이므로 $c$는 [[injective-surjective-bijective|단사]]가 아니고, 같은 항목의 (7)에 의해 $F(0, 1)$은 $\mathbf{Set}_{\mathfrak{U}}$의 모노사상이 아닙니다. 함자가 지키는 것은 등식으로 말해지는 동형사상과 한쪽 역이고, "모든 $x$, $y$에 대하여"를 품은 모노사상은 일반적으로 지켜지지 않습니다.
:::

## 확인 질문

:::check[함자 F 와 사상 f 에서 F(f) 가 오른쪽 역을 가지면 f 도 오른쪽 역을 갖는가?]
그렇다고 할 수 없습니다. 반례 '동형사상이 아닌 사상을 동형사상으로 보내는 함자'에서 $F(0, 1) = 1_x$는 오른쪽 역 $1_x$를 갖지만, $\mathscr{J}(1, 0) = \emptyset$이므로 $(0, 1)$은 오른쪽 역을 갖지 않습니다. (2)는 $f$ 쪽에 한쪽 역이 있을 때 그것을 옮길 뿐입니다.
:::

:::check[모노이드 준동형 φ : M → N 과 M 의 가역원 a 에 대하여, (1)은 φ 에 대해 무엇을 말하는가?]
[[examples-of-functors|함자의 예]]의 (5)의 함자 $F_\varphi : \mathscr{C}_M \to \mathscr{C}_N$에 (1)을 쓰면, [[small-categories-as-structures|준순서와 모노이드가 정하는 범주]]의 (6)에 의해 $a$가 $\mathscr{C}_M$의 동형사상이므로 $\varphi(a)$는 $\mathscr{C}_N$의 동형사상, 곧 $N$의 가역원이고 $\varphi(a)^{-1} = \varphi(a^{-1})$입니다. 이것은 [[monoid|모노이드]]의 (5)의 (iv)와 같은 내용입니다.
:::
