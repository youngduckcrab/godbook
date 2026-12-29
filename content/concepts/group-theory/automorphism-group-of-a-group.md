---
title: 군의 자기동형군
title_en: The Automorphism Group of a Group
aliases: [자기동형군, 군의 자기동형, 내부자기동형, 내부자기동형군, Aut(G), Inn(G), automorphism group, inner automorphism]
kind: definition
field: group-theory
msc: ["20D45", "20F28"]
level: undergrad
summary: 군 G 에서 G 로의 동형사상 전체 Aut(G)는 합성으로 군이다. g 마다 켤레로 옮기는 함수 c_g 는 Aut(G)의 원소이고, 이런 것 전체 Inn(G)는 Aut(G)의 정규부분군이며 G/Z(G)와 동형이다. 생성 집합 위에서 같은 두 자기동형은 같고, G 가 원소 둘 이상인 유한군이면 |Aut(G)|는 (|G| − 1)!을 나눈다.
requires: [group, group-isomorphism, symmetric-group, group-action-examples, subgroup-examples, subgroup, inverse-function, group-homomorphism, homomorphism-kernel-and-image, normal-subgroup, subgroup-generated-by-a-subset, adding-or-removing-an-element, divisibility, subgroup-criteria, first-isomorphism-theorem, order-of-symmetric-group, lagrange-theorem, group-basic-properties, number-groups, alternating-group, cycle-permutation, order-of-an-element, center-of-symmetric-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.4절 Exercises, 연습문제 34, 37, 40, 41, 42 (p.123); 10.4절 Exercises, 연습문제 13 (d) (p.131); 11.5절 Additional Exercises: Automorphisms, 1–6 (p.139–140)"
    checked: original
    note: "출처 9.4절 연습문제 34 는 자기동형을 'An automorphism of a group G is an isomorphism with itself' 로 정하고, 37 과 11.5절의 1 이 Aut(G)가 S_G 의 부분군이라는 것((1)), 41, 42 와 11.5절의 2, 3 이 내부자기동형이 자기동형이고 Inn(G)가 Aut(G)의 부분군이라는 것, 11.5절의 5 가 G → Aut(G)가 상이 Inn(G)이고 핵이 Z(G)인 준동형이며 G/Z(G) ≅ Inn(G)라는 것((2))을 증명하게 하는 문제이다. 예시 '$S_3$의 자기동형군'은 11.5절의 6(Aut(S₃)와 Inn(S₃)를 구하는 문제)과 겹치고, 반례 '아벨군 $\\mathbb{Z}_3$의 내부가 아닌 자기동형'은 11.5절의 4(내부자기동형이 아닌 자기동형을 찾는 문제)와 같은 물음의 답이다. 9.4절의 연습문제 40 은 자기동형군이 동형이고 서로 동형이 아닌 두 군을 찾는 문제이고, 예시 '$\\operatorname{Aut}(\\{e\\})$와 $\\operatorname{Aut}(\\mathbb{Z}_2)$'의 두 군이 그 답의 하나이다. 10.4절의 연습문제 13 (d)는 G/Z(G)가 순환군이면 G 가 아벨군임을 보이는 문제이고, (2)의 동형으로 옮기면 확인 질문 '$\\operatorname{Inn}(G)$가 순환군이면 $G$는 어떤 군인가?'와 같은 내용이다."
  - ref: macdonald-modern-algebra
    loc: "Group Homomorphisms 절의 소절 Automorphism? I'm Am 'em! (subsec-automorphisms), Definition 'Group Automorphism' (def-gp-automorphism), Definition 'Automorphism Group' (def-gp-aut), Proposition 'The Automorphism Group' (prop-aut-is-group), Definition 'Inner Automorphism' (def-inner-automorphisms), Proposition 'Conjugation Automorphism' (prop-conjugation-automorphism), source/main.ptx:3162–3321; Normal Subgroups 절의 소절 The New Normal (subsec-normal)의 예, source/main.ptx:5349; Products and the Isomorphism Theorems 절의 소절 The First Isomorphism Theorem (subsec-isomorphism-thms), Exercise 'G/Z(G) ≅ Inn(G)' (exe-quotients-inner-automorphisms), source/main.ptx:5986–5992; Theorem 'Cyclic Center Quotients' (thm-gz-cyclic), 5792–5813; 부록 Qualifying Exams, May 2018, Section I: Group Theory, Problem 1, 28111–28171"
    checked: original
    note: "출처(main.ptx:3162–3230)는 자기동형과 자기동형군을 정의하고 자기동형 전체가 합성으로 군이라는 것을 증명한다. 내부자기동형 ψ_x(a) = xax⁻¹ 과 Inn(G)의 정의가 3268–3277줄에 있다. Inn(G)가 Aut(G)의 정규부분군이라는 것((3))은 5349줄의 목록에 증명 없이 적혀 있고, G/Z(G) ≅ Inn(G)((2))는 5986–5992줄의 연습문제이다. 이 항목의 c_g 는 출처의 ψ_g 이다. 3283–3321줄은 ψ_g 가 자기동형임을 증명한다((2)의 첫 부분). 5792–5813줄의 정리는 G/Z(G)가 순환군이면 G 가 아벨군이라는 것으로, 확인 질문 '$\\operatorname{Inn}(G)$가 순환군이면 $G$는 어떤 군인가?'와 같은 내용이다. 28156줄의 풀이는 Aut(ℤ₂) ≅ ℤ₂ 라고 적고, 28162줄에서 0 을 1 로, 1 을 0 으로 보내는 함수를 그 자기동형으로 든다. 이 함수는 항등원 0 을 옮기므로 준동형이 아니고, 예시 '$\\operatorname{Aut}(\\{e\\})$와 $\\operatorname{Aut}(\\mathbb{Z}_2)$'에서 보듯 Aut(ℤ₂)의 원소는 하나이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이라 하자. 동형사상과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이고, 대칭군 $S_G$와 그 곱(합성), 항등원 $i_G$는 [[symmetric-group|대칭군]]의 것이다. $g \in G$에 대하여 $c_g : G \to G$는 [[group-action-examples|군의 작용의 예]]의 (4)의 함수, 곧 모든 $x \in G$에서 $c_g(x) = gxg^{-1}$인 함수이다. 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5)의 것이다.

군 $G$에서 군 $G$로의 동형사상을 $G$의 **자기동형**(automorphism)이라 하고, $G$의 자기동형 전체의 집합을 $\operatorname{Aut}(G)$로 쓴다. 자기동형은 전단사이므로 $\operatorname{Aut}(G) \subseteq S_G$이다. 아래 (1)에 의해 $\operatorname{Aut}(G)$는 합성으로 군이고, 이 군을 $G$의 **자기동형군**(automorphism group)이라 한다.

다음이 성립한다.

1. (자기동형군) $\operatorname{Aut}(G)$는 $S_G$의 [[subgroup|부분군]]이다. 곧 $\varphi, \psi \in \operatorname{Aut}(G)$의 곱은 합성 $\varphi\psi = \varphi \circ \psi$이고, 항등원은 $i_G$이며, $\varphi$의 역원은 [[inverse-function|역함수]] $\varphi^{-1}$이다.
2. (내부자기동형) 모든 $g \in G$에서 $c_g \in \operatorname{Aut}(G)$이고, 각 $g$에 $c_g$를 대응시키는 함수 $c : G \to \operatorname{Aut}(G)$는 [[group-homomorphism|준동형]]이며 그 [[homomorphism-kernel-and-image|핵]]은 $Z(G)$이다. $c$의 상을
   $$\operatorname{Inn}(G) = \{c_g : g \in G\}$$
   로 쓰고, 그 원소를 $G$의 **내부자기동형**(inner automorphism)이라 한다. $\operatorname{Inn}(G)$는 $\operatorname{Aut}(G)$의 부분군이고 $G/Z(G) \cong \operatorname{Inn}(G)$이다.
3. (정규부분군) $\varphi \in \operatorname{Aut}(G)$이고 $g \in G$이면 $\varphi c_g \varphi^{-1} = c_{\varphi(g)}$이다. 따라서 $\operatorname{Inn}(G)$는 $\operatorname{Aut}(G)$의 [[normal-subgroup|정규부분군]]이다.
4. (아벨군) $\operatorname{Inn}(G) = \{i_G\}$인 것은 정확히 $G$가 아벨군일 때이다.
5. (동형인 군으로 옮기기) $G'$이 군이고 $\theta : G \to G'$이 동형사상이면, 각 $\varphi \in \operatorname{Aut}(G)$에 $\theta \circ \varphi \circ \theta^{-1}$을 대응시키는 함수는 $\operatorname{Aut}(G)$에서 $\operatorname{Aut}(G')$으로의 동형사상이다. 따라서 $G \cong G'$이면 $\operatorname{Aut}(G) \cong \operatorname{Aut}(G')$이다.
6. (생성 집합) $S$가 $G$의 [[subgroup-generated-by-a-subset|생성 집합]]이고 $\varphi, \psi \in \operatorname{Aut}(G)$가 모든 $s \in S$에서 $\varphi(s) = \psi(s)$이면 $\varphi = \psi$이다.
7. (유한군) $G$가 유한군이고 $G \ne \{e\}$라 하자. $X = G - \{e\}$로 두면 $\varphi \in \operatorname{Aut}(G)$마다 [[adding-or-removing-an-element|제한]] $\varphi|_X$는 $S_X$의 원소이고, 각 $\varphi$에 $\varphi|_X$를 대응시키는 함수 $\operatorname{Aut}(G) \to S_X$는 단사인 준동형이다. 따라서 $\operatorname{Aut}(G)$는 유한군이고 $|\operatorname{Aut}(G)|$는 $(|G| - 1)!$을 [[divisibility|나눈다]].
8. (역원을 취하는 함수) 각 $x \in G$에 $x^{-1}$을 대응시키는 함수 $G \to G$가 $\operatorname{Aut}(G)$에 속하는 것은 정확히 $G$가 아벨군일 때이다.
:::

:::english
Let $G$ be a group with identity $e$. Isomorphisms and $\cong$ are those of the entry on isomorphic groups, and the symmetric group $S_G$, its product (composition) and its identity $i_G$ are those of the entry on symmetric groups. For $g \in G$, $c_g : G \to G$ is the function of item (4) of the examples of group actions, that is, $c_g(x) = gxg^{-1}$ for every $x \in G$. The center $Z(G)$ is that of item (5) of the examples of subgroups.

An isomorphism from the group $G$ to the group $G$ is called an **automorphism** of $G$, and the set of all automorphisms of $G$ is written $\operatorname{Aut}(G)$. Automorphisms are bijections, so $\operatorname{Aut}(G) \subseteq S_G$. By (1) below $\operatorname{Aut}(G)$ is a group under composition, called the **automorphism group** of $G$.

The following hold.

1. (Automorphism group) $\operatorname{Aut}(G)$ is a subgroup of $S_G$. That is, the product of $\varphi, \psi \in \operatorname{Aut}(G)$ is the composition $\varphi\psi = \varphi \circ \psi$, the identity is $i_G$, and the inverse of $\varphi$ is the inverse function $\varphi^{-1}$.
2. (Inner automorphisms) For every $g \in G$, $c_g \in \operatorname{Aut}(G)$; the function $c : G \to \operatorname{Aut}(G)$ sending each $g$ to $c_g$ is a homomorphism with kernel $Z(G)$. The image of $c$ is written
   $$\operatorname{Inn}(G) = \{c_g : g \in G\}$$
   and its elements are called **inner automorphisms** of $G$. $\operatorname{Inn}(G)$ is a subgroup of $\operatorname{Aut}(G)$, and $G/Z(G) \cong \operatorname{Inn}(G)$.
3. (Normal subgroup) If $\varphi \in \operatorname{Aut}(G)$ and $g \in G$, then $\varphi c_g \varphi^{-1} = c_{\varphi(g)}$. Hence $\operatorname{Inn}(G)$ is a normal subgroup of $\operatorname{Aut}(G)$.
4. (Abelian groups) $\operatorname{Inn}(G) = \{i_G\}$ exactly when $G$ is abelian.
5. (Transport to an isomorphic group) If $G'$ is a group and $\theta : G \to G'$ is an isomorphism, then the function sending each $\varphi \in \operatorname{Aut}(G)$ to $\theta \circ \varphi \circ \theta^{-1}$ is an isomorphism from $\operatorname{Aut}(G)$ to $\operatorname{Aut}(G')$. Hence $G \cong G'$ implies $\operatorname{Aut}(G) \cong \operatorname{Aut}(G')$.
6. (Generating sets) If $S$ is a generating set of $G$ and $\varphi, \psi \in \operatorname{Aut}(G)$ satisfy $\varphi(s) = \psi(s)$ for every $s \in S$, then $\varphi = \psi$.
7. (Finite groups) Let $G$ be finite with $G \ne \{e\}$, and put $X = G - \{e\}$. For each $\varphi \in \operatorname{Aut}(G)$ the restriction $\varphi|_X$ is an element of $S_X$, and the function $\operatorname{Aut}(G) \to S_X$ sending each $\varphi$ to $\varphi|_X$ is an injective homomorphism. Hence $\operatorname{Aut}(G)$ is finite and $|\operatorname{Aut}(G)|$ divides $(|G| - 1)!$.
8. (Inversion) The function $G \to G$ sending each $x \in G$ to $x^{-1}$ belongs to $\operatorname{Aut}(G)$ exactly when $G$ is abelian.
:::

## 직관

자기동형은 군의 원소의 이름을 바꾸되 곱셈표가 그대로 남게 하는 방법입니다. 이름을 바꾸는 방법 둘을 이어서 해도, 되돌려도 다시 그런 방법이므로 자기동형 전체는 군이 됩니다((1)).

그 가운데 군 안의 원소 하나로 만들어지는 것이 내부자기동형 $c_g$입니다. $g$가 모든 원소와 교환되면 $c_g$는 아무것도 바꾸지 않습니다. 그래서 $G$에서 중심 $Z(G)$만큼을 뭉갠 것이 $\operatorname{Inn}(G)$입니다((2)). 아벨군에서는 내부자기동형이 항등함수뿐이므로((4)), 아벨군의 자기동형은 항등함수를 빼면 모두 내부자기동형이 아닙니다.

자기동형을 구할 때 쓰는 두 가지 제한이 있습니다. 하나는 생성 집합 위의 값만으로 자기동형이 정해진다는 것이고((6)), 다른 하나는 $\varphi(x)$의 위수가 $x$의 위수와 같다는 것입니다. 생성 집합의 원소를 위수가 같은 원소로만 보낼 수 있으므로 후보가 크게 줄어듭니다. 다만 이 두 조건을 지키는 대응이 모두 자기동형으로 늘어나는 것은 아니어서, 후보마다 실제로 준동형인지는 따로 확인합니다.

## 증명

:::idea
(1)–(3)은 동형사상의 합성과 역함수가 동형사상이라는 것과 $c_g \circ c_h = c_{gh}$에서 나온다. (7)은 자기동형이 $e$를 $e$로 보내므로 나머지 $|G| - 1$개의 원소를 치환한다는 것이다.
:::

:::hint
(3)은 $\varphi(c_g(\varphi^{-1}(x)))$를 준동형의 성질로 풀어 보라.
:::

:::hint
(8)에서 $(xy)^{-1}$은 $y^{-1}x^{-1}$이다. 이것이 모든 $x$, $y$에서 $x^{-1}y^{-1}$과 같으려면 무엇이 필요한가?
:::

:::proof
**(1)** [[group-isomorphism|군의 동형]]의 (2)에 의해 $i_G \in \operatorname{Aut}(G)$이고, $\varphi, \psi \in \operatorname{Aut}(G)$이면 $\varphi \circ \psi \in \operatorname{Aut}(G)$이다. 같은 항목의 (1)에 의해 $\varphi^{-1} \in \operatorname{Aut}(G)$이다. $S_G$의 곱은 합성, 항등원은 $i_G$, 역원은 역함수이므로([[symmetric-group|대칭군]]의 (1)) [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $\operatorname{Aut}(G)$는 $S_G$의 부분군이다. 부분군의 곱, 항등원, 역원은 $S_G$의 것이다([[subgroup|부분군]]의 (1)–(3)).

**(2)** [[group-action-examples|군의 작용의 예]]의 (4)의 (iii)에 의해 $c_g \in \operatorname{Aut}(G)$이고, (ii)에 의해 $c_g \circ c_h = c_{gh}$이므로 $c$는 준동형이다. $c_g = i_G$인 것은 정확히 모든 $x \in G$에서 $gxg^{-1} = x$일 때, 곧 모든 $x$에서 $gx = xg$일 때이고, 이것은 정확히 $g \in Z(G)$일 때이다. 따라서 $\operatorname{Ker} c = Z(G)$이다. [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (4)에 의해 상 $\operatorname{Inn}(G)$는 $\operatorname{Aut}(G)$의 부분군이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 $G/Z(G) \cong \operatorname{Inn}(G)$이다.

**(3)** 모든 $x \in G$에서
$$\begin{aligned} \varphi(c_g(\varphi^{-1}(x))) &= \varphi\bigl(g\,\varphi^{-1}(x)\,g^{-1}\bigr) \\ &= \varphi(g)\,x\,\varphi(g)^{-1} \\ &= c_{\varphi(g)}(x) \end{aligned}$$
이다. 둘째 등호는 $\varphi$가 준동형이고 $\varphi(g^{-1}) = \varphi(g)^{-1}$이라는 것([[group-homomorphism|군 준동형]]의 (2))이다. 따라서 $\varphi c_g \varphi^{-1} = c_{\varphi(g)} \in \operatorname{Inn}(G)$이고, 정규부분군의 정의에 의해 $\operatorname{Inn}(G)$는 $\operatorname{Aut}(G)$의 정규부분군이다.

**(4)** $\operatorname{Inn}(G) = \{i_G\}$인 것은 정확히 모든 $g \in G$에서 $c_g = i_G$일 때, 곧 (2)에 의해 $Z(G) = G$일 때이다. [[subgroup-examples|부분군의 예]]의 (5)에 의해 이것은 정확히 $G$가 아벨군일 때이다.

**(5)** 군의 동형의 (1), (2)에 의해 $\theta \circ \varphi \circ \theta^{-1}$은 $G'$에서 $G'$으로의 동형사상이다. 이 함수를 $\Theta : \operatorname{Aut}(G) \to \operatorname{Aut}(G')$이라 하자. $\theta^{-1} \circ \theta = i_G$이므로
$$\begin{aligned} &\Theta(\varphi) \circ \Theta(\psi) \\ &\quad = \theta \circ \varphi \circ \theta^{-1} \circ \theta \circ \psi \circ \theta^{-1} \\ &\quad = \theta \circ (\varphi \circ \psi) \circ \theta^{-1} \\ &\quad = \Theta(\varphi \circ \psi) \end{aligned}$$
이고 $\Theta$는 준동형이다. $\Theta(\varphi) = \Theta(\psi)$이면 양변의 왼쪽에 $\theta^{-1}$, 오른쪽에 $\theta$를 합성하여 $\varphi = \psi$를 얻으므로 $\Theta$는 단사이다. $\chi \in \operatorname{Aut}(G')$이면 $\varphi = \theta^{-1} \circ \chi \circ \theta \in \operatorname{Aut}(G)$이고 $\Theta(\varphi) = \chi$이므로 $\Theta$는 전사이다.

**(6)** $\varphi$와 $\psi$는 $G$에서 $G$로의 준동형이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)에 의해 $\varphi = \psi$이다.

**(7)** $\varphi \in \operatorname{Aut}(G)$라 하자. [[group-homomorphism|군 준동형]]의 (1)에 의해 $\varphi(e) = e$이다. $\varphi$는 단사이므로 $x \ne e$이면 $\varphi(x) \ne \varphi(e) = e$이고, 따라서 $\varphi|_X$는 $X$에서 $X$로의 단사인 함수이다. $y \in X$이면 $\varphi$가 전사이므로 $\varphi(x) = y$인 $x \in G$가 있고, $y \ne e = \varphi(e)$이므로 $x \ne e$, 곧 $x \in X$이다. 따라서 $\varphi|_X \in S_X$이다.

$\varphi, \psi \in \operatorname{Aut}(G)$이고 $x \in X$이면 $\psi(x) \in X$이므로 $(\varphi \circ \psi)|_X(x) = \varphi(\psi(x)) = (\varphi|_X \circ \psi|_X)(x)$이다. 곧 제한을 대응시키는 함수는 준동형이다. $\varphi|_X = \psi|_X$이면 $\varphi(e) = e = \psi(e)$와 함께 $\varphi = \psi$이므로 이 함수는 단사이다.

[[group-isomorphism|군의 동형]]의 (4)에 의해 $\operatorname{Aut}(G)$는 $S_X$의 어떤 부분군 $M$과 동형이다. $|G| \ge 2$이므로 $|X| = |G| - 1$은 자연수이고([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)), [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|S_X| = (|G| - 1)!$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $M$은 유한군이고 $|M|$은 $(|G| - 1)!$을 나눈다. 군의 동형의 (3)의 (iii)에 의해 $\operatorname{Aut}(G)$는 유한군이고 $|\operatorname{Aut}(G)| = |M|$이다.

**(8)** $j(x) = x^{-1}$이라 하자. [[group-basic-properties|군의 기본 성질]]의 (5)에 의해 $j \circ j = i_G$이므로 $j$는 전단사이다($j(x) = j(y)$이면 $x = j(j(x)) = j(j(y)) = y$이고, $y = j(j(y))$이다). 따라서 $j \in \operatorname{Aut}(G)$인 것은 정확히 $j$가 준동형일 때이다. 같은 항목의 (6)에 의해 $j(xy) = y^{-1}x^{-1}$이다. $G$가 아벨군이면 이것은 $x^{-1}y^{-1} = j(x)j(y)$이므로 $j$는 준동형이다. 거꾸로 $j$가 준동형이면 모든 $x, y \in G$에서 $y^{-1}x^{-1} = x^{-1}y^{-1}$이다. $x$, $y$ 대신 $x^{-1}$, $y^{-1}$을 넣으면 $yx = xy$이므로 $G$는 아벨군이다.
:::

## 예시와 반례

:::example[$\operatorname{Aut}(\{e\})$와 $\operatorname{Aut}(\mathbb{Z}_2)$]
원소가 하나인 군 $G = \{e\}$에서 $G$로의 함수는 $i_G$뿐이므로 $\operatorname{Aut}(G) = \{i_G\}$입니다. $G$가 [[number-groups|수로 이루어진 군]]의 $(\mathbb{Z}_2, +)$이면 (7)에 의해 $|\operatorname{Aut}(G)|$는 $1! = 1$을 나누므로 역시 $\operatorname{Aut}(G) = \{i_G\}$입니다. 원소가 둘인 군처럼 자명하지 않은 군도 자기동형군은 자명할 수 있습니다.
:::

:::example[$S_3$의 자기동형군]
$S_3$의 항등원을 $i$로 씁니다. $T = \{(1\ 2), (1\ 3), (2\ 3)\}$이라 합시다. [[alternating-group|교대군]]의 (7)에 의해 $S_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\} \cup T$이고, [[cycle-permutation|순환치환]]의 (4)에 의해 순환치환의 [[order-of-an-element|위수]]는 그 길이이므로 $T$는 위수가 $2$인 원소 전체입니다. $\varphi \in \operatorname{Aut}(S_3)$이면 [[group-isomorphism|군의 동형]]의 (3)의 (v)에 의해 $\varphi$는 위수가 $2$인 원소를 위수가 $2$인 원소로 보내고, $\varphi^{-1}$도 그렇습니다. 그래서 $\varphi|_T \in S_T$입니다.

$T$는 $S_3$을 생성합니다. 오른쪽 치환을 먼저 적용하면 $(1\ 2)(1\ 3) = (1\ 3\ 2)$이고, 이것의 역은 $(1\ 2\ 3)$이기 때문입니다. 따라서 (6)에 의해 $\varphi$에 $\varphi|_T$를 대응시키는 함수는 단사이고 $|\operatorname{Aut}(S_3)| \le |S_T| = 6$입니다.

한편 [[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $Z(S_3) = \{i\}$이므로 (2)의 $c$는 단사이고, $\operatorname{Inn}(S_3) \cong S_3$은 원소가 $6$개입니다. 두 어림을 합하면
$$\operatorname{Aut}(S_3) = \operatorname{Inn}(S_3) \cong S_3$$
입니다.
:::

:::counterexample[아벨군 $\mathbb{Z}_3$의 내부가 아닌 자기동형]
$G = (\mathbb{Z}_3, +)$는 아벨군이므로 (4)에 의해 $\operatorname{Inn}(G) = \{i_G\}$입니다. (8)에 의해 $x$를 $-x$로 보내는 함수 $j$는 $G$의 자기동형이고, $j([1]) = [2] \ne [1]$이므로 $j \ne i_G$입니다. 따라서 $j$는 내부자기동형이 아니고, 이 군에서 $\operatorname{Inn}(G) \ne \operatorname{Aut}(G)$입니다.
:::

:::remark[체의 자기동형과 같은 글자]
다항식환과 체 강의에서는 체 $E$에서 $E$로의 환 동형사상 전체를 $\operatorname{Aut}(E)$로 씁니다. 그것은 덧셈과 곱셈을 모두 지키는 함수들이고, 이 항목의 $\operatorname{Aut}(G)$는 군의 연산 하나를 지키는 함수들입니다. 괄호 안이 체이면 앞의 뜻이고 군이면 이 항목의 뜻입니다.
:::

## 확인 질문

:::check[$G$가 아벨군이고 $x^2 \ne e$인 $x \in G$가 있으면 $\operatorname{Aut}(G)$에 원소가 둘 이상 있는가?]
그렇습니다. (8)에 의해 역원을 취하는 함수 $j$는 $\operatorname{Aut}(G)$의 원소입니다. $j(x) = x$이면 $x^2 = xx = x x^{-1} = e$가 되므로, $x^2 \ne e$인 $x$에서 $j(x) \ne x$이고 $j \ne i_G$입니다.
:::

:::check[$\operatorname{Inn}(G)$가 순환군이면 $G$는 어떤 군인가?]
아벨군입니다. $\operatorname{Inn}(G)$의 생성원을 $c_g$라 합시다. $x \in G$이면 $c_x = (c_g)^k = c_{g^k}$인 정수 $k$가 있고, (2)에 의해 $z = g^{-k}x$는 $Z(G)$에 속합니다. $x = g^k z$이므로 $x$는 $g$와 교환됩니다. 모든 $x$가 $g$와 교환되므로 $g \in Z(G)$이고 $c_g = i_G$입니다. 따라서 $\operatorname{Inn}(G) = \{i_G\}$이고 (4)에 의해 $G$는 아벨군입니다. 곧 $\operatorname{Inn}(G)$는 원소가 둘 이상인 순환군이 될 수 없습니다.
:::
