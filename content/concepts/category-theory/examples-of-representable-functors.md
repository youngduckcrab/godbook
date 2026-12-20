---
title: 표현가능 함자의 예
title_en: Examples of Representable Functors
aliases: [시에르핀스키 공간, 열린집합 함자, 망각 함자의 표현, Sierpiński space, open sets functor]
kind: definition
field: category-theory
msc: ["18A05"]
level: undergrad
summary: 집합의 범주의 항등 함자는 원소 하나인 집합으로, 위상공간의 망각 함자는 점 하나인 공간으로, 군의 망각 함자는 정수의 덧셈군으로 표현된다. 사상이 원소 하나를 고르는 것과 같기 때문이다. 반변 함자로는 멱집합 함자가 원소 둘인 집합 {0, 1} 로, 위상공간에 열린집합 전체를 대응시키는 함자가 시에르핀스키 공간으로 표현된다. 부분집합과 열린집합이 {0, 1} 로 가는 함수와 연속함수로 짝지어지기 때문이다. 𝔘 가 공집합이면 집합의 범주의 항등 함자는 표현가능하지 않다.
requires: [set, subset, function, function-composition, inverse-function, injective-surjective-bijective, image-and-preimage, preimage-and-set-operations, number-of-functions, group, number-groups, group-homomorphism, topological-space, topology-examples, continuous-map, category, functor, categories-of-structures, isomorphisms-of-structures, examples-of-functors, natural-transformation, natural-isomorphism, hom-functors, representable-functor, integers-modulo-n]
sources:
  - ref: leinster-basic-category-theory
    loc: 4.1절 Definitions and examples, Example 4.1.4, p.85, Example 4.1.5, p.85, Example 4.1.18, p.89, Example 4.1.19, p.89, 연습문제 4.1.28, 연습문제 4.1.30, p.93. 4장 머리말, p.83
    checked: original
    note: "출처 Example 4.1.4(p.85)는 원소 하나인 집합 1 에 대하여 H^1(B) ≅ B 이고 'It is easily verified that this isomorphism is natural in B' 라 하여 1_Set 이 표현가능하다고 한다. 이것이 (1)의 (i)이고, 이 항목은 자연성을 증명한다. 출처 Example 4.1.5(p.85)는 망각 함자 Top → Set 이 H^1 = Top(1, −) 과, Grp → Set 이 Grp(ℤ, −) 와 동형이라고 증명 없이 적는다. 이것이 (2)와 (3)이다. 출처의 4장 머리말(p.83)은 'A map from 1 to a space X is essentially the same thing as a point of X' 와, 원소 g ∈ G 마다 φ(1) = g 인 준동형 φ : ℤ → G 가 하나뿐이라는 것을 적는다. 출처 Example 4.1.18(p.89)은 g : B′ → B 를 U 에서 g⁻¹U 로 보내는 함자 P : Set^op → Set 이 H_2 와 동형이라 하고, 그 근거로 3.1절에서 부분집합이 원소 둘인 집합으로 가는 사상과 같다는 것을 든다. 이것이 (4)이고, 함자 P 는 examples-of-functors 의 (8)의 (i)의 반변 함자이다. 출처 Example 4.1.19(p.89)는 공간 B 를 열린집합 전체로 보내는 함자 O : Top^op → Set 을 사상에 대한 정의 없이 들고, 두 한원소 부분집합 가운데 하나만 열린 두 점 공간 S 로 O ≅ H_S 라 하며 근거를 연습문제 4.1.30 으로 미룬다. 출처 연습문제 4.1.30(p.93)은 이 S 를 Sierpiński space 라 부르고 열린집합과 연속함수 X → S 사이의 'canonical bijection' 을 증명하게 한다. 이 항목의 (5)가 O 의 사상에서의 값을 역상으로 정하고 그 연습문제의 내용을 증명한다. 출처는 4장 머리말에서 두 점 집합 S 로 가는 함수가 부분집합에, 시에르핀스키 위상을 준 S 로 가는 연속함수가 열린집합에 대응한다고 적는다(p.83). 확인 질문 '(3)에서 (ℤ, +) 대신 (ℤ₂, +) 를 쓰면 군의 망각 함자를 표현하는가?' 는 출처 4장 머리말(p.83)과 Example 4.1.5 의 함자 U_p(위수가 1 이나 p 인 원소의 집합)와 연습문제 4.1.28(U_p ≅ Grp(Z/pZ, −))의 p = 2 인 경우와 같은 대상을 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
함수, 합성, 역상 $f^{-1}(Y)$는 [[function]], [[function-composition]], [[image-and-preimage|상과 역상]]의 것이고, $\{0, 1\}^A$와 함수 $c_S$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 것이다. 위상공간과 연속은 [[topological-space|위상공간]]과 [[continuous-map|위상공간 사이의 연속함수]]의 것이고, 군과 준동형은 [[group|군]]과 [[group-homomorphism|군 준동형]]의 것이다. $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$와 세쌍은 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이고, 망각 함자와 멱집합 함자 $\mathscr{P}^{\leftarrow}$, $f^{\leftarrow}$는 [[examples-of-functors|함자의 예]]의 (2)와 (8)의 것이다. 항등 함자와 반변 함자는 [[functor|함자]]의 것이고, 사상 집합 함자 $H^A$, $H_A$는 [[hom-functors|사상 집합 함자]]의 것이며, 함자의 표현과 표현가능은 [[representable-functor|표현가능 함자]]의 것이다. 이 항목에서 $\mathfrak{U}$는 집합이다. 표현의 성분 $\alpha_B$는 그 셋째 성분인 함수로도 쓴다.

**열린집합 함자.** $\mathbf{Top}_{\mathfrak{U}}$의 사상 $((X, \mathcal{T}), (Y, \mathcal{S}), h)$에 대하여 $V \in \mathcal{S}$에서의 값이 $h^{-1}(V)$인 함수 $\mathcal{S} \to \mathcal{T}$를 $h^{\leftarrow}_{\mathcal{S}}$로 쓴다($h$가 연속이므로 값은 $\mathcal{T}$의 원소이다). 대상 $(X, \mathcal{T})$를 $\mathcal{T}$로, 사상 $((X, \mathcal{T}), (Y, \mathcal{S}), h)$를 $(\mathcal{S}, \mathcal{T}, h^{\leftarrow}_{\mathcal{S}})$로 보내는 두 함수의 순서쌍을 $\mathcal{O}_{\mathrm{Top}}$으로 쓴다.

**시에르핀스키 공간.** $\{\emptyset, \{1\}, \{0, 1\}\}$은 $\{0, 1\}$ 위의 위상이다([[topology-examples|위상의 예]]의 (7)에서 $a = 1$, $b = 0$). 위상공간 $(\{0, 1\}, \{\emptyset, \{1\}, \{0, 1\}\})$을 **시에르핀스키 공간**(Sierpiński space)이라 하고 $\mathbb{S}$로 쓴다.

다음이 성립한다.

1. (원소 하나인 집합) $\mathbf{Set}_{\mathfrak{U}}$의 항등 함자 $1_{\mathbf{Set}_{\mathfrak{U}}}$에 대하여 다음이 성립한다.
   - (i) $x \in \mathfrak{U}$이면, 대상 $B$에서 $(\{x\}, B, h)$를 $h(x)$로 보내는 함수를 성분 $\alpha_B$로 하는 $\alpha$에 대하여 $(\{x\}, \alpha)$는 $1_{\mathbf{Set}_{\mathfrak{U}}}$의 표현이다. 특히 $\mathfrak{U} \ne \emptyset$이면 $1_{\mathbf{Set}_{\mathfrak{U}}}$는 표현가능하다.
   - (ii) $\mathfrak{U} = \emptyset$이면 $1_{\mathbf{Set}_{\mathfrak{U}}}$는 표현가능하지 않다.
2. (위상공간의 점) $x \in \mathfrak{U}$라 하자. $(\{x\}, \{\emptyset, \{x\}\})$는 $\mathbf{Top}_{\mathfrak{U}}$의 대상이고, 대상 $(X, \mathcal{T})$에서 $((\{x\}, \{\emptyset, \{x\}\}), (X, \mathcal{T}), h)$를 $h(x)$로 보내는 함수를 성분으로 하는 $\alpha$에 대하여 $((\{x\}, \{\emptyset, \{x\}\}), \alpha)$는 망각 함자 $\mathbf{Top}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$의 표현이다.
3. (군의 원소) $\mathbb{Z} \subseteq \mathfrak{U}$라 하자. $(\mathbb{Z}, +)$는 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이고, 대상 $(G, \ast)$에서 $((\mathbb{Z}, +), (G, \ast), \varphi)$를 $\varphi(1)$로 보내는 함수를 성분으로 하는 $\alpha$에 대하여 $((\mathbb{Z}, +), \alpha)$는 망각 함자 $\mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$의 표현이다.
4. (멱집합) $\{0, 1\} \subseteq \mathfrak{U}$라 하자. 대상 $B$에서 $(B, \{0, 1\}, g)$를 $g^{-1}(\{1\})$로 보내는 함수를 성분으로 하는 $\alpha$에 대하여 $(\{0, 1\}, \alpha)$는 $\mathbf{Set}_{\mathfrak{U}}$에서 $\mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$로의 반변 함자 $\mathscr{P}^{\leftarrow}$의 표현이다.
5. (열린집합) $\mathcal{O}_{\mathrm{Top}}$은 $\mathbf{Top}_{\mathfrak{U}}$에서 $\mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$로의 반변 함자이다. $\{0, 1\} \subseteq \mathfrak{U}$이면 $\mathbb{S}$는 $\mathbf{Top}_{\mathfrak{U}}$의 대상이고, 대상 $(X, \mathcal{T})$에서 $((X, \mathcal{T}), \mathbb{S}, g)$를 $g^{-1}(\{1\})$로 보내는 함수를 성분으로 하는 $\alpha$에 대하여 $(\mathbb{S}, \alpha)$는 $\mathcal{O}_{\mathrm{Top}}$의 표현이다. 특히 위상공간 $(X, \mathcal{T})$의 열린집합 $U$마다 $c_U : X \to \{0, 1\}$은 $(X, \mathcal{T})$에서 $\mathbb{S}$로의 연속함수이고, $g$를 $g^{-1}(\{1\})$로 보내는 함수는 $(X, \mathcal{T})$에서 $\mathbb{S}$로의 연속함수 전체에서 $\mathcal{T}$로의 전단사이다.
:::

:::english
Functions, preimages, $\{0, 1\}^A$ and $c_S$, topological spaces and continuity, groups and homomorphisms, the categories $\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$, forgetful functors, the power set functor $\mathscr{P}^{\leftarrow}$, hom functors and representations of functors are as on this site. Let $\mathfrak{U}$ be a set; components $\alpha_B$ are also written as their underlying functions.

**Open sets functor.** For a morphism $((X, \mathcal{T}), (Y, \mathcal{S}), h)$ of $\mathbf{Top}_{\mathfrak{U}}$, $h^{\leftarrow}_{\mathcal{S}} : \mathcal{S} \to \mathcal{T}$ sends $V$ to $h^{-1}(V)$. $\mathcal{O}_{\mathrm{Top}}$ sends $(X, \mathcal{T})$ to $\mathcal{T}$ and $((X, \mathcal{T}), (Y, \mathcal{S}), h)$ to $(\mathcal{S}, \mathcal{T}, h^{\leftarrow}_{\mathcal{S}})$.

**Sierpiński space.** $\mathbb{S} = (\{0, 1\}, \{\emptyset, \{1\}, \{0, 1\}\})$.

The following hold.

1. (One-element sets) (i) If $x \in \mathfrak{U}$, then $(\{x\}, \alpha)$ with $\alpha_B(\{x\}, B, h) = h(x)$ is a representation of $1_{\mathbf{Set}_{\mathfrak{U}}}$; so $1_{\mathbf{Set}_{\mathfrak{U}}}$ is representable when $\mathfrak{U} \ne \emptyset$. (ii) If $\mathfrak{U} = \emptyset$, it is not representable.
2. (Points of spaces) For $x \in \mathfrak{U}$, $(\{x\}, \{\emptyset, \{x\}\})$ is an object of $\mathbf{Top}_{\mathfrak{U}}$, and with $\alpha$ sending a morphism $h$ from it to $h(x)$, the pair is a representation of the forgetful functor $\mathbf{Top}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$.
3. (Elements of groups) If $\mathbb{Z} \subseteq \mathfrak{U}$, then $((\mathbb{Z}, +), \alpha)$ with $\alpha_G(\varphi) = \varphi(1)$ is a representation of the forgetful functor $\mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$.
4. (Power sets) If $\{0, 1\} \subseteq \mathfrak{U}$, then $(\{0, 1\}, \alpha)$ with $\alpha_B(B, \{0, 1\}, g) = g^{-1}(\{1\})$ is a representation of the contravariant functor $\mathscr{P}^{\leftarrow}$.
5. (Open sets) $\mathcal{O}_{\mathrm{Top}}$ is a contravariant functor from $\mathbf{Top}_{\mathfrak{U}}$ to $\mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$. If $\{0, 1\} \subseteq \mathfrak{U}$, then $(\mathbb{S}, \alpha)$ with $\alpha_{(X, \mathcal{T})}(g) = g^{-1}(\{1\})$ is a representation of it; in particular $c_U$ is continuous $X \to \mathbb{S}$ for each open $U$, and the function sending $g$ to $g^{-1}(\{1\})$ is a bijection from the continuous maps $X \to \mathbb{S}$ onto $\mathcal{T}$.
:::

## 직관

다섯 예는 모두 "사상 하나가 정보 하나와 같다"는 관찰입니다.

원소 하나인 집합 $\{x\}$에서 $B$로 가는 함수는 $x$를 어디로 보내는지만 정하면 되므로 $B$의 원소 하나와 같습니다. 점 하나인 공간에서 나가는 함수는 무엇이든 연속이므로 위상공간에서도 마찬가지이고, 이것이 망각 함자가 점 하나인 공간으로 표현되는 까닭입니다. 군에서는 $(\mathbb{Z}, +)$에서 나가는 준동형이 $1$의 상으로 정해지고 그 상은 아무 원소나 될 수 있으므로, $\mathbb{Z}$가 "원소를 본다"고 할 수 있습니다.

들어오는 사상으로 보면 방향이 거꾸로입니다. $B$에서 $\{0, 1\}$로 가는 함수 $g$는 "$1$로 가는 원소들"의 부분집합 $g^{-1}(\{1\})$과 같은 정보이고, 함수를 앞에 붙이는 것은 부분집합의 역상을 잡는 것과 같습니다. 그래서 멱집합 함자는 반변이고 $\{0, 1\}$로 표현됩니다. 위상공간에서 같은 일을 하려면 $g^{-1}(\{1\})$이 열린집합이 되는 함수만 연속이어야 합니다. $\{1\}$만 열려 있고 $\{0\}$은 열려 있지 않은 시에르핀스키 위상이 바로 그 조건을 만듭니다. $\{0, 1\}$에 이산위상을 주면 $g^{-1}(\{0\})$도 열려야 하므로 연속함수는 열리고 닫힌 집합에만 대응하게 됩니다.

(1)의 (ii)는 크기 약속이 만드는 경계 경우입니다. $\mathfrak{U}$가 공집합이면 $\mathbf{Set}_{\mathfrak{U}}$의 대상은 공집합뿐이어서 원소 하나인 집합이 없고, 값이 모두 공집합인 함자는 표현가능하지 않습니다.

:::remark[(1)–(3)의 증명]
세 경우 모두 [[representable-functor|표현가능 함자]]의 정의대로, 정의역의 범주를 $\mathscr{A}$($\mathbf{Set}_{\mathfrak{U}}$, $\mathbf{Top}_{\mathfrak{U}}$, $\mathbf{Grp}_{\mathfrak{U}}$), 표현할 함자를 $X$, 표현하는 대상을 $A$라 하고 $\mathfrak{V} = \mathfrak{U}$, $\mathfrak{V}' = \mathfrak{U} \cup \operatorname{Mor}\mathscr{A}$에서 $\alpha$가 자연 동형 $H^A \to I \circ X$임을 보인다. [[hom-functors|사상 집합 함자]]의 (5)의 (i)에 의해 $I \circ X$는 $X$와 같은 순서쌍이다. [[natural-isomorphism|자연 동형]]의 (1)과 [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (2)에 의해 성분의 셋째 성분이 모두 전단사이고 (N1), (N2)가 성립하면 된다. 각 성분은 $H^A(B) \subseteq \operatorname{Mor}\mathscr{A} \subseteq \mathfrak{V}'$에서 $X(B) \subseteq \mathfrak{U} \subseteq \mathfrak{V}'$로 가는 함수이므로 (N1)이 성립한다.

(1) (i) [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)에 의해 $\mathbf{Set}_{\mathfrak{U}}(\{x\}, B)$는 $h : \{x\} \to B$가 함수인 세쌍 $(\{x\}, B, h)$ 전체이다. 그런 $h$는 $h(x)$ 하나로 정해지고, $b \in B$마다 $\{(x, b)\}$는 $x$에서의 값이 $b$인 함수이므로 $\alpha_B$는 전단사이다. (N2): $k : B \to B'$에 대하여 $1(B, B', k) \circ \alpha_B$는 $(\{x\}, B, h)$를 $k(h(x))$로, $\alpha_{B'} \circ H^{\{x\}}(B, B', k)$는 $(\{x\}, B', k \circ h)$를 거쳐 $(k \circ h)(x)$로 보내므로 같다. (ii) 같은 항목의 (6)에 의해 $\mathbf{Set}_{\emptyset}$의 대상은 $\emptyset$ 하나뿐이고 $1_{\mathbf{Set}_{\emptyset}}(\emptyset) = \emptyset$이므로, [[representable-functor|표현가능 함자]]의 (8)에 의해 표현가능하지 않다.

(2) [[topology-examples|위상의 예]]의 (1)에 의해 $\{\emptyset, \{x\}\} = \mathscr{P}(\{x\})$는 $\{x\}$ 위의 이산위상이고 $\{x\} \subseteq \mathfrak{U}$이므로 이 공간은 $\mathbf{Top}_{\mathfrak{U}}$의 대상이다. [[continuous-map|위상공간 사이의 연속함수]]의 (3)에 의해 $\{x\}$에서 $X$로의 함수는 모두 연속이므로, 사상 집합은 $h : \{x\} \to X$가 함수인 세쌍 전체이고 (1)과 같은 까닭으로 $\alpha_{(X, \mathcal{T})}$는 $X$로의 전단사이다. 망각 함자는 사상 $((X, \mathcal{T}), (Y, \mathcal{T}'), k)$를 $(X, Y, k)$로 보내므로([[examples-of-functors|함자의 예]]의 (2)) (N2)는 (1)과 같은 계산 $k(h(x)) = (k \circ h)(x)$이다.

(3) $(\mathbb{Z}, +)$는 [[number-groups|수로 이루어진 군]]의 군이고 $\mathbb{Z} \subseteq \mathfrak{U}$이므로 $\mathbf{Grp}_{\mathfrak{U}}$의 대상이다. $\alpha_{(G, \ast)}$는 단사이다. [[group-homomorphism|군 준동형]]의 (7)의 (iii)에 의해 준동형 $\varphi : \mathbb{Z} \to G$는 모든 정수 $n$에서 $\varphi(n) = \varphi(1)^n$이므로 $\varphi(1)$로 정해지기 때문이다. 전사이다. $a \in G$이면 같은 항목의 (7)의 (ii)에 의해 $n$을 $a^n$으로 보내는 함수는 준동형이고 $1$에서의 값이 $a^1 = a$이기 때문이다. (N2): 준동형 $\psi : G \to G'$에 대하여 두 쪽은 $((\mathbb{Z}, +), (G, \ast), \varphi)$를 각각 $\psi(\varphi(1))$과 $(\psi \circ \varphi)(1)$로 보내므로 같다.
:::

:::remark[(4)와 (5)의 증명]
(4) 반변 함자의 표현이므로 $\alpha$가 함자 $\mathbf{Set}_{\mathfrak{U}}^{\mathrm{op}} \to \mathbf{Set}_{\mathfrak{V}'}$ 사이의 자연 동형 $H_{\{0, 1\}} \to I \circ \mathscr{P}^{\leftarrow}$임을 보인다. 여기서 $\mathfrak{V} = \mathscr{P}(\mathfrak{U})$, $\mathfrak{V}' = \mathscr{P}(\mathfrak{U}) \cup \operatorname{Mor}\mathbf{Set}_{\mathfrak{U}}$이다. $H_{\{0, 1\}}(B) = \mathbf{Set}_{\mathfrak{U}}(B, \{0, 1\})$은 $g \in \{0, 1\}^B$인 세쌍 $(B, \{0, 1\}, g)$ 전체이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (i)에 의해 $g$를 $g^{-1}(\{1\})$로 보내는 함수 $\{0, 1\}^B \to \mathscr{P}(B)$는 전단사이므로 $\alpha_B$는 $\mathscr{P}^{\leftarrow}(B) = \mathscr{P}(B)$로의 전단사이다. (N2): $\mathbf{Set}_{\mathfrak{U}}^{\mathrm{op}}$의 사상 $f = (B, B', h)$, 곧 $\mathbf{Set}_{\mathfrak{U}}(B, B')$의 원소에서 $\mathscr{P}^{\leftarrow}(f) \circ \alpha_{B'} = \alpha_B \circ H_{\{0, 1\}}(f)$를 보이면 된다. 두 쪽은 $(B', \{0, 1\}, g)$를 각각 $h^{-1}(g^{-1}(\{1\}))$과 $(g \circ h)^{-1}(\{1\})$로 보내고, [[preimage-and-set-operations|역상과 집합의 연산]]의 (4)에 의해 둘은 같다.

(5) $\mathcal{O}_{\mathrm{Top}}$: $\mathcal{T} \subseteq \mathscr{P}(X) \subseteq \mathscr{P}(\mathfrak{U})$이므로 $\mathcal{T}$는 $\mathbf{Set}_{\mathscr{P}(\mathfrak{U})}$의 대상이다. $h$가 연속이므로 연속의 정의에 의해 $V \in \mathcal{S}$에서 $h^{-1}(V) \in \mathcal{T}$이고, $h^{\leftarrow}_{\mathcal{S}}$는 함수 $\mathcal{S} \to \mathcal{T}$이다. 따라서 사상의 값은 $\mathcal{S} = \mathcal{O}_{\mathrm{Top}}(Y)$에서 $\mathcal{T} = \mathcal{O}_{\mathrm{Top}}(X)$로 가는 사상이고, 이것이 [[functor|함자]]의 (6)의 (i)이다. (ii)는 [[preimage-and-set-operations|역상과 집합의 연산]]의 (4)의 $(k \circ h)^{-1}(W) = h^{-1}(k^{-1}(W))$이고, (iii)은 [[continuous-map|위상공간 사이의 연속함수]]의 (1)의 $i_X^{-1}(V) = V$이다.

표현: $\{0, 1\} \subseteq \mathfrak{U}$이므로 $\mathbb{S}$는 $\mathbf{Top}_{\mathfrak{U}}$의 대상이다. $g : (X, \mathcal{T}) \to \mathbb{S}$가 연속이면 $\{1\}$이 $\mathbb{S}$의 열린집합이므로 $g^{-1}(\{1\}) \in \mathcal{T}$이고, 따라서 $\alpha_{(X, \mathcal{T})}$는 $H_{\mathbb{S}}(X, \mathcal{T})$에서 $\mathcal{T}$로 가는 함수이다. 단사: [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (i)에 의해 $g \in \{0, 1\}^X$는 $g^{-1}(\{1\})$로 정해진다. 전사: $U \in \mathcal{T}$이면 같은 항목의 (5)의 (i)에 의해 $c_U^{-1}(\{1\}) = U$이고, $\mathbb{S}$의 세 열린집합의 역상은
$$
\begin{gathered}
c_U^{-1}(\emptyset) = \emptyset, \quad c_U^{-1}(\{1\}) = U, \\
c_U^{-1}(\{0, 1\}) = X
\end{gathered}
$$
로 모두 $\mathcal{T}$의 원소이므로 $c_U$는 연속이다. 이것이 마지막 문장이다. (N2)는 (4)와 같은 계산이다. $\mathbf{Top}_{\mathfrak{U}}$의 사상 $((X, \mathcal{T}), (Y, \mathcal{S}), h)$에서 두 쪽은 $((Y, \mathcal{S}), \mathbb{S}, g)$를 각각 $h^{-1}(g^{-1}(\{1\}))$과 $(g \circ h)^{-1}(\{1\})$로 보낸다.
:::

## 예시와 반례

:::example[시에르핀스키 공간에서 자기 자신으로 가는 연속함수]
(5)를 $(X, \mathcal{T}) = \mathbb{S}$에 써 봅시다. $\mathbb{S}$의 열린집합은 $\emptyset$, $\{1\}$, $\{0, 1\}$ 셋이므로 $\mathbb{S}$에서 $\mathbb{S}$로의 연속함수도 정확히 셋입니다. $c_{\emptyset}$은 모든 점을 $0$으로, $c_{\{0, 1\}}$은 모든 점을 $1$로 보내는 상수함수이고, $c_{\{1\}}$은 항등함수 $i_{\{0, 1\}}$입니다. 함수 $\{0, 1\} \to \{0, 1\}$은 넷이므로 연속이 아닌 것이 하나 있고, 그것은 $0$과 $1$을 맞바꾸는 함수입니다. 실제로 그 함수에 의한 $\{1\}$의 역상은 $\{0\}$이고 $\{0\}$은 $\mathbb{S}$의 열린집합이 아닙니다.
:::

:::example[원소 둘인 집합의 부분집합과 {0, 1} 로 가는 함수]
(4)를 $B = \{0, 1\}$에서 계산합니다. $B$에서 $\{0, 1\}$로의 함수 $g$를 값의 쌍 $(g(0), g(1))$로 적으면 넷이고, $\alpha_B$는
$$
\begin{gathered}
(0, 0) \text{에서 } \emptyset, \quad (0, 1) \text{에서 } \{1\}, \\
(1, 0) \text{에서 } \{0\}, \\
(1, 1) \text{에서 } \{0, 1\}
\end{gathered}
$$
로 보냅니다. 네 부분집합이 한 번씩 나오므로 전단사입니다. 자연성도 하나 확인해 봅시다. $h : \{0\} \to B$를 $h(0) = 1$인 함수라 하면, 사상 $(\{0\}, B, h)$에서 자연성 네모의 한쪽은 $g$를 $h^{-1}(g^{-1}(\{1\}))$로, 다른 쪽은 $(g \circ h)^{-1}(\{1\})$로 보냅니다. 둘 다 $g(1) = 1$이면 $\{0\}$이고 $g(1) = 0$이면 $\emptyset$입니다.
:::

:::counterexample[원소가 둘인 이산 공간은 위상공간의 망각 함자를 표현하지 않는다]
$\{0, 1\} \subseteq \mathfrak{U}$이고 $D = (\{0, 1\}, \mathscr{P}(\{0, 1\}))$이라 합시다. $D$가 망각 함자 $\mathbf{Top}_{\mathfrak{U}} \to \mathbf{Set}_{\mathfrak{U}}$를 표현한다면 [[representable-functor|표현가능 함자]]의 (7)에 의해 대상 $D$에서의 성분은 $\mathbf{Top}_{\mathfrak{U}}(D, D)$에서 $D$의 바탕 집합 $\{0, 1\}$로의 전단사여야 합니다. 그런데 [[continuous-map|위상공간 사이의 연속함수]]의 (3)에 의해 $\{0, 1\}$에서 $\{0, 1\}$로의 함수 네 개가 모두 연속이므로 $\mathbf{Top}_{\mathfrak{U}}(D, D)$는 원소가 넷이고, 원소가 넷인 집합에서 둘인 집합으로의 전단사는 없습니다. 따라서 어떤 $\alpha$로도 $(D, \alpha)$는 표현이 아닙니다. (2)의 증명에서 성분이 전단사인 것은 점이 하나여서 함수가 그 점의 상 하나로 정해지기 때문이고, 이 예에서는 그것이 무너집니다.
:::

## 확인 질문

:::check[(3)에서 (ℤ, +) 대신 (ℤ₂, +) 를 쓰면 군의 망각 함자를 표현하는가?]
$\mathfrak{U}$가 $\mathbb{Z}_2$와 $\mathbb{Z}_3$을 품을 때 표현하지 않습니다. $\varphi : \mathbb{Z}_2 \to \mathbb{Z}_3$이 준동형이면 $a = \varphi([1])$에서 $a + a = \varphi([1] + [1]) = \varphi([0]) = [0]$이고(준동형은 항등원을 항등원으로 보낸다), $\mathbb{Z}_3$에서 $a + a = [0]$인 것은 $a = [0]$뿐이므로 준동형은 자명한 것 하나입니다. 따라서 $\mathbf{Grp}_{\mathfrak{U}}((\mathbb{Z}_2, +), (\mathbb{Z}_3, +))$는 원소가 하나이고 $\mathbb{Z}_3$은 원소가 셋이어서 [[representable-functor|표현가능 함자]]의 (7)의 전단사가 있을 수 없습니다.
:::

:::check[(4)의 {0, 1} 을 원소가 셋인 집합 T 로 바꾸면 𝒫← 를 표현할 수 있는가?]
없습니다. $T \subseteq \mathfrak{U}$이고 $x \in \mathfrak{U}$라 하면 $\mathbf{Set}_{\mathfrak{U}}(\{x\}, T)$는 원소가 셋이고 $\mathscr{P}(\{x\})$는 원소가 둘이므로, [[representable-functor|표현가능 함자]]의 (7)의 전단사 $\alpha_{\{x\}}$가 없습니다.
:::

:::check[(1)에서 x 와 y 가 다르면 ({x}, α) 와 ({y}, β) 는 같은 함자의 두 표현인가?]
그렇습니다. 둘 다 $1_{\mathbf{Set}_{\mathfrak{U}}}$의 표현이고, 표현하는 대상 $\{x\}$와 $\{y\}$는 서로 다른 대상입니다. $g = (\{x\}, \{y\}, \{(x, y)\})$는 $\mathbf{Set}_{\mathfrak{U}}$의 동형사상이고, 함수 $h : \{y\} \to B$에서 $(\alpha \circ H^g)_B(h) = \alpha_B(h \circ g) = h(g(x)) = h(y) = \beta_B(h)$이므로 $\beta = \alpha \circ H^g$입니다. 곧 [[representable-functor|표현가능 함자]]의 (4)가 $(\{x\}, \alpha)$에서 만드는 표현이 $(\{y\}, \beta)$입니다.
:::
