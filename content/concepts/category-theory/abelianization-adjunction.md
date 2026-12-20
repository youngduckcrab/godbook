---
title: "아벨화: 아벨군의 범주는 군의 범주의 반사 부분범주"
title_en: "Abelianization: Abelian Groups Form a Reflective Subcategory of Groups"
aliases: [아벨화, 교환자 부분군에 의한 몫, 아벨화의 보편 성질, abelianization, universal property of the abelianization, Ab is reflective in Grp]
kind: theorem
field: category-theory
msc: ["18A40", "20F14"]
level: undergrad
summary: 군 G 를 교환자 부분군으로 나눈 몫군은 아벨군이고, G 에서 아벨군으로 가는 준동형은 모두 몫 사상을 거쳐 정확히 한 가지 방법으로 나온다. 그래서 몫군에서 아벨군 A 로의 준동형과 G 에서 A 로의 준동형이 자연스럽게 짝지어진다. 𝔘 의 군마다 그 몫군과 동형인 아벨군이 𝔘 안에 주어지면, 아벨군을 군으로 보는 포함 함자는 왼쪽 수반 함자를 갖고 아벨군의 범주는 군의 범주의 반사 부분범주이다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, function-composition, cartesian-product, power-set, binary-operation, group, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, subgroup, normal-subgroup, left-coset, quotient-group, canonical-homomorphism, homomorphism-through-a-quotient, commutator, subgroup-generated-by-a-subset, commutator-subgroup, number-groups, integers-modulo-n, symmetric-group, order-of-symmetric-group, cycle-permutation, alternating-group, commutator-subgroups-of-permutation-groups, category, isomorphism-in-a-category, categories-of-structures, isomorphisms-of-structures, functor, examples-of-functors, subcategory, natural-transformation, adjunction, unit-counit-and-triangle-identities, comma-category, adjunction-from-universal-arrows, reflective-subcategory]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: 1.2절 Functors, Example 1.2.3(d), p.18 (bct.txt:932–934). 2.1절 Definition and examples, Example 2.1.3(c), p.45 (bct.txt:2141–2167), Example 2.1.3(d)의 마지막 문단, p.46 (bct.txt:2185–2188). 6.3절 Interactions between adjoint functors and limits, Example 6.3.12, p.163 (bct.txt:7503–7509)
    checked: original
    note: "출처 Example 2.1.3(c)는 포함 함자 U : Ab → Grp(Example 1.2.3(d))의 왼쪽 수반 F 를 F(G) = G^ab(아벨화)로 적고, G 에서 아벨군 A 로 가는 사상이 모두 몫 사상 η : G → G^ab 를 거쳐 하나뿐인 φ̄ 로 인수분해된다는 그림과, 전단사 Ab(G^ab, A) ≅ Grp(G, U(A)) 를 왼쪽에서 오른쪽으로는 ψ 를 ψ ∘ η 로, 오른쪽에서 왼쪽으로는 φ 를 φ̄ 로 보내는 것으로 적는다. 괄호 안에서 G′ 을 모든 xyx⁻¹y⁻¹ 을 품는 가장 작은 정규부분군으로 두고 G^ab = G/G′ 로 만들며 'The kernel of any homomorphism from G to an abelian group contains G′, and the universal property follows' 라고만 적는다. 이 항목의 (1)과 (3)이 그 보편 성질과 전단사이다. 이 항목은 출처의 G′, G^ab 대신 교환자 부분군 항목의 ⟨Comm(G)⟩ 와 몫군 G/⟨Comm(G)⟩ 를 쓰고, ⟨Comm(G)⟩ 가 정규부분군이라는 것은 그 항목의 (2)로 얻는다. 출처는 (3)의 자연성을 적지 않는다(이 예에서 'natural' 은 'the natural map from G to its quotient G^ab' 로만 나온다). 출처의 몫군은 𝔘 를 정하지 않은 범주 Grp 의 대상이고, 이 사이트에서는 G/⟨Comm(G)⟩ 의 원소가 잉여류라 바탕 집합이 𝔘 의 부분집합이라는 보장이 없어서 (5)를 동형인 아벨군이 주어진 꼴로 진술했다. Example 2.1.3(d)의 마지막 문단(p.46, bct.txt:2185–2188)은 'The previous example tells us that Ab is a reflective subcategory of Grp' 라 적고, 이것이 (5)(ii)의 마지막 문장이다. Example 6.3.12 는 일반 수반 함자 정리가 Ab → Grp 같은 망각 함자에 왼쪽 수반을 준다고 적는다."
status: reviewed
added: 2026-12-20
updated: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
---

:::statement
군, 아벨군, 군 준동형, 군 동형사상은 [[group|군]], [[group-homomorphism|군 준동형]], [[group-isomorphism|군의 동형]]의 것이고, 핵 $\operatorname{Ker}$은 [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 것이다. 정규부분군은 [[normal-subgroup|정규부분군]], 몫군 $G/N$과 잉여류 $aN$은 [[quotient-group|몫군]]과 [[left-coset|잉여류]], 표준 준동형 $\pi_N$은 [[canonical-homomorphism|표준 준동형]], 유도하는 준동형은 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]], $\operatorname{Comm}(G)$와 교환자 부분군 $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]]의 것이다. 범주, 사상 집합, 동형사상은 [[category|범주]]와 [[isomorphism-in-a-category|범주의 동형사상]]의 것이고, 세쌍 $(S, T, f)$, $\mathbf{Grp}_{\mathfrak{U}}$, $\mathbf{Ab}_{\mathfrak{U}}$는 [[categories-of-structures|집합·군·위상공간의 범주]]의 것이다. 함자는 [[functor|함자]], 충만 부분범주와 포함 함자는 [[subcategory|부분범주]], 수반과 $F \dashv G$는 [[adjunction|수반 함자]], 단위는 [[unit-counit-and-triangle-identities|단위·쌍대단위와 삼각 항등식]], 보편 화살은 [[comma-category|쉼표 범주]], 보편 화살의 증인은 [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]], 반사 부분범주는 [[reflective-subcategory|반사 부분범주]]의 것이다.

**이 항목의 기호.** 군 $G$에 대하여 표준 준동형 $\pi_{\langle \operatorname{Comm}(G) \rangle} : G \to G/\langle \operatorname{Comm}(G) \rangle$를 $\pi_G$로 줄여 쓴다. 군 $G$, $A$에 대하여 $G$에서 $A$로의 군 준동형 전체의 집합을 $\operatorname{GrpHom}(G, A)$로 쓴다.

다음이 성립한다.

1. (보편 성질) $G$가 군이면 $G/\langle \operatorname{Comm}(G) \rangle$는 아벨군이고 $\pi_G$는 전사인 준동형이다. $A$가 아벨군이고 $\varphi : G \to A$가 준동형이면, $\psi \circ \pi_G = \varphi$인 준동형 $\psi : G/\langle \operatorname{Comm}(G) \rangle \to A$가 정확히 하나 있다. 그것은 모든 $a \in G$에서 $\psi(a\langle \operatorname{Comm}(G) \rangle) = \varphi(a)$인 함수, 곧 $\varphi$가 몫군에 유도하는 준동형이다.
2. (준동형 사이) $G$, $H$가 군이고 $h : G \to H$가 준동형이면, $h_\natural \circ \pi_G = \pi_H \circ h$인 함수
   $$
   h_\natural : G/\langle \operatorname{Comm}(G) \rangle \to H/\langle \operatorname{Comm}(H) \rangle
   $$
   가 정확히 하나 있다. $h_\natural$은 준동형이고 모든 $a \in G$에서 $h_\natural(a\langle \operatorname{Comm}(G) \rangle) = h(a)\langle \operatorname{Comm}(H) \rangle$이며, $h$가 전사이면 $h_\natural$도 전사이다. 또 $(i_G)_\natural$은 $G/\langle \operatorname{Comm}(G) \rangle$의 항등함수이고, $K$가 군이고 $k : H \to K$가 준동형이면 $(k \circ h)_\natural = k_\natural \circ h_\natural$이다.
3. (자연스러운 짝) $G$가 군이고 $A$가 아벨군이면, $\psi$에서의 값이 $\psi \circ \pi_G$인 함수
   $$
   \begin{aligned}
   \Pi_{G,A} :\ &\operatorname{GrpHom}(G/\langle \operatorname{Comm}(G) \rangle, A) \\
   &\to \operatorname{GrpHom}(G, A)
   \end{aligned}
   $$
   는 전단사이다. $G'$이 군, $A'$이 아벨군이고 $h : G' \to G$, $q : A \to A'$이 준동형이면 모든 $\psi$에서
   $$
   \begin{aligned}
   &\Pi_{G',A'}(q \circ \psi \circ h_\natural) \\
   &\quad = q \circ \Pi_{G,A}(\psi) \circ h
   \end{aligned}
   $$
   이다.
4. (아벨군) 군 $G$에 대하여 다음 셋은 서로 같다: $G$가 아벨군이다, $\langle \operatorname{Comm}(G) \rangle = \{e\}$이다, $\pi_G$가 단사이다. 이때 $\pi_G$는 군 동형사상이다.
5. ($\mathfrak{U}$ 안의 동형인 아벨군이 주어지면) $\mathfrak{U}$가 집합이라 하자. [[subcategory|부분범주]]의 (8)의 (ii)에 의해 $\mathbf{Ab}_{\mathfrak{U}}$는 $\mathbf{Grp}_{\mathfrak{U}}$의 충만 부분범주이고, 그 포함 함자를 이 항목에서 $J : \mathbf{Ab}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$로 쓴다. 함수 $F_0 : \operatorname{Ob}\mathbf{Grp}_{\mathfrak{U}} \to \operatorname{Ob}\mathbf{Ab}_{\mathfrak{U}}$와, 정의역이 $\operatorname{Ob}\mathbf{Grp}_{\mathfrak{U}}$이고 $G$에서의 값 $\theta_G$가 군 동형사상 $G/\langle \operatorname{Comm}(G) \rangle \to F_0(G)$인 함수 $\theta$가 주어졌다고 하자. $G$에서의 값이 $(G, J(F_0(G)), \theta_G \circ \pi_G)$인 함수를 $\eta$로 쓰면 다음이 성립한다.
   - (i) $(F_0, \eta)$는 $J$의 보편 화살의 증인이다.
   - (ii) 사상 $(G, H, h)$를 $(F_0(G), F_0(H), \theta_H \circ h_\natural \circ \theta_G^{-1})$로 보내는 함수를 $F_{\mathrm{Mor}}$로 쓰면 $F = (F_0, F_{\mathrm{Mor}})$는 함자 $\mathbf{Grp}_{\mathfrak{U}} \to \mathbf{Ab}_{\mathfrak{U}}$이고, 단위가 $\eta$인 $F$와 $J$ 사이의 수반이 정확히 하나 있다. 따라서 $F \dashv J$이고, $\mathbf{Ab}_{\mathfrak{U}}$는 $\mathbf{Grp}_{\mathfrak{U}}$의 반사 부분범주이다.
   - (iii) 군 $G$에 대하여 $\eta_G$가 $\mathbf{Grp}_{\mathfrak{U}}$의 동형사상인 것은 정확히 $G$가 아벨군일 때이다.
:::

:::english
For a group $G$ write $\pi_G : G \to G/\langle \operatorname{Comm}(G) \rangle$ for the canonical homomorphism onto the quotient by the commutator subgroup, and $\operatorname{GrpHom}(G, A)$ for the set of group homomorphisms $G \to A$. (1) $G/\langle \operatorname{Comm}(G) \rangle$ is abelian and $\pi_G$ is a surjective homomorphism; for every abelian group $A$ and homomorphism $\varphi : G \to A$ there is exactly one homomorphism $\psi$ with $\psi \circ \pi_G = \varphi$, namely the homomorphism induced by $\varphi$. (2) For a homomorphism $h : G \to H$ there is exactly one function $h_\natural$ between the quotients with $h_\natural \circ \pi_G = \pi_H \circ h$; it is a homomorphism sending $a\langle \operatorname{Comm}(G) \rangle$ to $h(a)\langle \operatorname{Comm}(H) \rangle$, it is surjective when $h$ is, $(i_G)_\natural$ is the identity and $(k \circ h)_\natural = k_\natural \circ h_\natural$. (3) For abelian $A$, the function $\Pi_{G,A}$ with value $\psi \circ \pi_G$ at $\psi$ is a bijection from $\operatorname{GrpHom}(G/\langle \operatorname{Comm}(G) \rangle, A)$ to $\operatorname{GrpHom}(G, A)$, and $\Pi_{G',A'}(q \circ \psi \circ h_\natural) = q \circ \Pi_{G,A}(\psi) \circ h$ for homomorphisms $h : G' \to G$ and $q : A \to A'$ with $A'$ abelian. (4) $G$ is abelian, $\langle \operatorname{Comm}(G) \rangle = \{e\}$, and $\pi_G$ is injective are equivalent; then $\pi_G$ is an isomorphism. (5) Let $\mathfrak{U}$ be a set and $J : \mathbf{Ab}_{\mathfrak{U}} \to \mathbf{Grp}_{\mathfrak{U}}$ the inclusion functor. Suppose given $F_0 : \operatorname{Ob}\mathbf{Grp}_{\mathfrak{U}} \to \operatorname{Ob}\mathbf{Ab}_{\mathfrak{U}}$ and group isomorphisms $\theta_G : G/\langle \operatorname{Comm}(G) \rangle \to F_0(G)$, and put $\eta_G = (G, J(F_0(G)), \theta_G \circ \pi_G)$. Then (i) $(F_0, \eta)$ is a witness of universal arrows for $J$; (ii) sending $(G, H, h)$ to $(F_0(G), F_0(H), \theta_H \circ h_\natural \circ \theta_G^{-1})$ makes $F = (F_0, F_{\mathrm{Mor}})$ a functor, there is exactly one adjunction between $F$ and $J$ with unit $\eta$, so $F \dashv J$ and $\mathbf{Ab}_{\mathfrak{U}}$ is a reflective subcategory of $\mathbf{Grp}_{\mathfrak{U}}$; (iii) $\eta_G$ is an isomorphism exactly when $G$ is abelian.
:::

## 직관

아벨군에서는 $ab = ba$, 곧 교환자 $aba^{-1}b^{-1}$이 항등원입니다. 그래서 군 $G$에서 아벨군으로 가는 준동형은 교환자를 모두 항등원으로 보내고, 교환자로 만든 부분군 전체도 핵에 들어갑니다. 그러면 그 준동형은 교환자 부분군으로 나눈 몫군 위에서 이미 정해져 있는 셈입니다. 몫군 $G/\langle \operatorname{Comm}(G) \rangle$는 $G$를 "억지로 아벨군으로 만든" 가장 큰 몫이고, $G$에서 아벨군으로 가는 준동형을 모두 대표합니다. 이것이 (1)과 (3)입니다.

출처는 이것을 포함 함자 $\mathbf{Ab} \to \mathbf{Grp}$의 왼쪽 수반 함자로 말합니다. 이 사이트에서는 범주의 대상의 바탕 집합이 정해 둔 집합 $\mathfrak{U}$ 안에 있어야 하는데, 몫군의 원소는 잉여류, 곧 $G$의 부분집합이어서 $\mathfrak{U}$ 안에 있다는 보장이 없습니다. 그래서 (5)는 "$\mathfrak{U}$ 안에 몫군과 동형인 아벨군이 주어지면"이라는 꼴입니다. 앞 단원의 가역원 군(오른쪽 수반)과 짝을 이루는 왼쪽 수반의 예이고, 단위는 $G$가 이미 아벨군일 때만 동형사상입니다.

## 증명

:::idea
(1)과 (2)는 교환자 부분군 항목의 (2), (3), (5)와 몫군을 거치는 준동형 항목의 (1), (4)를 그대로 씁니다. (3)은 (1)을 전단사로 읽고 (2)의 식으로 자연성을 계산합니다. (5)는 자유 모노이드 항목의 (5)와 같은 방법으로, 동형사상 $\theta_G$로 옮긴 (1)이 보편 화살이라는 것을 보이고 7단원의 "보편 화살로 수반 만들기"를 씁니다.
:::

:::proof
**(1)** [[commutator-subgroup|교환자 부분군]]의 (2)에 의해 $\langle \operatorname{Comm}(G) \rangle$는 $G$의 정규부분군이고, (3)에 의해 $G/\langle \operatorname{Comm}(G) \rangle$는 아벨군이다. [[canonical-homomorphism|표준 준동형]]의 (1)에 의해 $\pi_G$는 전사인 준동형이다. $A$가 아벨군이고 $\varphi : G \to A$가 준동형이면 교환자 부분군의 (5)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker} \varphi$이므로, [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)에 의해 모든 $a \in G$에서 $\psi(a\langle \operatorname{Comm}(G) \rangle) = \varphi(a)$인 함수 $\psi$가 정확히 하나 있고, 그것은 준동형이며 $\psi \circ \pi_G = \varphi$이다. 거꾸로 $\psi'$이 $\psi' \circ \pi_G = \varphi$인 준동형이면 모든 $a \in G$에서 $\psi'(a\langle \operatorname{Comm}(G) \rangle) = \psi'(\pi_G(a)) = \varphi(a)$이므로 그 유일성에 의해 $\psi' = \psi$이다.

**(2)** 교환자 부분군의 (5)에 의해 $h(\langle \operatorname{Comm}(G) \rangle) \subseteq \langle \operatorname{Comm}(H) \rangle$이고, 두 교환자 부분군은 (2)에 의해 정규부분군이다. 몫군을 거치는 준동형의 (4)에 의해, 모든 $a \in G$에서 $a\langle \operatorname{Comm}(G) \rangle$를 $h(a)\langle \operatorname{Comm}(H) \rangle$로 보내는 함수가 정확히 하나 있고, 그것은 준동형이며 $h$가 전사이면 전사이다. 이 함수를 $h_\natural$이라 하면 모든 $a \in G$에서 $h_\natural(\pi_G(a)) = h(a)\langle \operatorname{Comm}(H) \rangle = \pi_H(h(a))$이므로 $h_\natural \circ \pi_G = \pi_H \circ h$이다. 거꾸로 함수 $g$가 $g \circ \pi_G = \pi_H \circ h$를 만족하면 모든 $a$에서 $g(a\langle \operatorname{Comm}(G) \rangle) = h(a)\langle \operatorname{Comm}(H) \rangle$이므로 그 유일성에 의해 $g = h_\natural$이다.

$(i_G)_\natural$은 $a\langle \operatorname{Comm}(G) \rangle$를 $a\langle \operatorname{Comm}(G) \rangle$로 보내고, $\pi_G$가 전사이므로 몫군의 모든 원소가 이 꼴이어서 항등함수이다. $k_\natural \circ h_\natural$은 $a\langle \operatorname{Comm}(G) \rangle$를 $k(h(a))\langle \operatorname{Comm}(K) \rangle$로 보내므로 $(k_\natural \circ h_\natural) \circ \pi_G = \pi_K \circ (k \circ h)$이고, $(k \circ h)_\natural$의 유일성에 의해 둘은 같다.

**(3)** $\psi \in \operatorname{GrpHom}(G/\langle \operatorname{Comm}(G) \rangle, A)$이면 [[group-homomorphism|군 준동형]]의 (4)에 의해 $\psi \circ \pi_G$는 준동형이므로 $\Pi_{G,A}$는 $\operatorname{GrpHom}(G, A)$로 가는 함수이다. $\varphi \in \operatorname{GrpHom}(G, A)$이면 (1)에 의해 $\Pi_{G,A}(\psi) = \varphi$인 $\psi$가 있으므로 $\Pi_{G,A}$는 전사이고, $\Pi_{G,A}(\psi) = \Pi_{G,A}(\psi') = \varphi$이면 (1)의 유일성에 의해 $\psi = \psi'$이므로 단사이다. 자연성: $q \circ \psi \circ h_\natural$은 준동형의 합성이므로 $\operatorname{GrpHom}(G'/\langle \operatorname{Comm}(G') \rangle, A')$의 원소이고, (2)에서
$$
\begin{aligned}
&\Pi_{G',A'}(q \circ \psi \circ h_\natural) \\
&\quad = q \circ \psi \circ h_\natural \circ \pi_{G'} \\
&\quad = q \circ \psi \circ \pi_G \circ h \\
&\quad = q \circ \Pi_{G,A}(\psi) \circ h
\end{aligned}
$$
이다.

**(4)** 교환자 부분군의 (4)에 의해 $G$가 아벨군인 것은 정확히 $\langle \operatorname{Comm}(G) \rangle = \{e\}$일 때이다. 표준 준동형의 (2)에 의해 $\operatorname{Ker} \pi_G = \langle \operatorname{Comm}(G) \rangle$이고, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 $\pi_G$가 단사인 것은 정확히 $\operatorname{Ker} \pi_G = \{e\}$일 때이다. 이때 $\pi_G$는 (1)에 의해 전사이기도 하므로 전단사인 준동형, 곧 군 동형사상이다.

**(5)** [[categories-of-structures|집합·군·위상공간의 범주]]의 (1)에 의해 $\mathbf{Grp}_{\mathfrak{U}}(G, G')$은 $f$가 군 준동형인 세쌍 $(G, G', f)$ 전체이고 합성은 함수의 합성이다. 포함 함자 $J$는 대상과 사상을 그대로 보낸다. 

(i) $\theta_G \circ \pi_G$는 준동형의 합성이므로 $\eta_G \in \mathbf{Grp}_{\mathfrak{U}}(G, J(F_0(G)))$이다. [[comma-category|쉼표 범주]]의 보편 화살의 정의대로, $B$가 $\mathbf{Ab}_{\mathfrak{U}}$의 대상이고 $(G, J(B), \varphi) \in \mathbf{Grp}_{\mathfrak{U}}(G, J(B))$일 때 $J(q) \circ \eta_G = (G, J(B), \varphi)$인 $q \in \mathbf{Ab}_{\mathfrak{U}}(F_0(G), B)$가 정확히 하나 있음을 보이면 된다. $q = (F_0(G), B, g)$이면 $J(q) \circ \eta_G = (G, B, g \circ \theta_G \circ \pi_G)$이므로, 보일 것은 $g \circ \theta_G \circ \pi_G = \varphi$인 준동형 $g : F_0(G) \to B$가 정확히 하나라는 것이다. (1)의 하나뿐인 $\psi$에 대해, [[group-isomorphism|군의 동형]]의 (1)에 의해 $\theta_G^{-1}$이 준동형이므로 $g = \psi \circ \theta_G^{-1}$은 준동형이고 이 등식을 만족한다. 거꾸로 $g$가 그런 준동형이면 $g \circ \theta_G$는 $(g \circ \theta_G) \circ \pi_G = \varphi$인 준동형이므로 (1)의 유일성에 의해 $g \circ \theta_G = \psi$, 곧 $g = \psi \circ \theta_G^{-1}$이다.

(ii) [[adjunction-from-universal-arrows|보편 화살로 수반 만들기]]의 (3)에 의해, 사상 $p = (G, H, h)$마다 $J(q) \circ \eta_G = \eta_H \circ p$인 $q \in \mathbf{Ab}_{\mathfrak{U}}(F_0(G), F_0(H))$을 값으로 하는 함수와 $F_0$의 순서쌍이 함자이고, 단위가 $\eta$인 수반이 정확히 하나 있다. 남은 것은 그 $q$가 $(F_0(G), F_0(H), \theta_H \circ h_\natural \circ \theta_G^{-1})$이라는 것이다. 이 함수는 준동형의 합성이므로 준동형이고, (2)에서
$$
\begin{aligned}
&\theta_H \circ h_\natural \circ \theta_G^{-1} \circ \theta_G \circ \pi_G \\
&\quad = \theta_H \circ h_\natural \circ \pi_G \\
&\quad = \theta_H \circ \pi_H \circ h
\end{aligned}
$$
이므로 $J(q) \circ \eta_G = \eta_H \circ p$를 만족한다. 그런 $q$는 하나뿐이므로 그것이다. $J$가 왼쪽 수반 함자 $F$를 가지므로 [[reflective-subcategory|반사 부분범주]]의 정의에 의해 $\mathbf{Ab}_{\mathfrak{U}}$는 반사 부분범주이다.

(iii) [[isomorphisms-of-structures|집합·군·위상공간의 범주의 동형사상]]의 (3)의 (ii)에 의해 $\eta_G$가 동형사상인 것은 정확히 $\theta_G \circ \pi_G$가 군 동형사상, 곧 전단사일 때이다. $\theta_G$는 전단사이므로 이것은 $\pi_G = \theta_G^{-1} \circ (\theta_G \circ \pi_G)$가 전단사인 것과 같고, (1)에 의해 $\pi_G$는 전사이므로 $\pi_G$가 단사인 것과 같다. (4)에 의해 이것은 정확히 $G$가 아벨군일 때이다.
:::

## 예시와 반례

:::example[대칭군에서 아벨군으로 가는 준동형]
$X$에 서로 다른 두 원소가 있고 $\tau \in S_X$가 호환이라 합시다. [[commutator-subgroups-of-permutation-groups|대칭군과 교대군의 교환자 부분군]]의 (1)에 의해 $\langle \operatorname{Comm}(S_X) \rangle = A_X$이고, [[alternating-group|교대군]]의 (2)에 의해 $S_X/A_X = \{A_X, \tau A_X\}$이며 $A_X \ne \tau A_X$입니다. [[cycle-permutation|순환치환]]의 (5)에 의해 호환 $\tau$는 자기 자신이 역원이므로 몫군에서 $(\tau A_X)(\tau A_X) = \tau^2 A_X = A_X$입니다.

$A$가 아벨군이면, (3)에 의해 준동형 $S_X \to A$는 준동형 $\psi : S_X/A_X \to A$와 하나씩 짝지어집니다. 그런 $\psi$는 항등원 $A_X$를 $A$의 항등원 $e$로 보내므로 $a = \psi(\tau A_X)$ 하나로 정해지고, $a^2 = \psi(A_X) = e$입니다. 거꾸로 $a^2 = e$인 $a \in A$를 잡고 $A_X$에서의 값이 $e$, $\tau A_X$에서의 값이 $a$인 함수를 잡으면 네 곱 $A_X A_X$, $A_X(\tau A_X)$, $(\tau A_X)A_X$, $(\tau A_X)(\tau A_X)$에서 값의 곱과 곱의 값이 같아 준동형입니다. 따라서 $S_X$에서 아벨군 $A$로의 준동형은 $a^2 = e$인 $A$의 원소와 하나씩 짝지어집니다. 예를 들어 $(\mathbb{Z}_4, +)$에서 $2a = [0]$인 원소는 $[0]$과 $[2]$뿐이므로 $S_X$에서 $(\mathbb{Z}_4, +)$로의 준동형은 둘이고, 그 가운데 자명하지 않은 것은 홀치환을 $[2]$로 보냅니다.
:::

:::counterexample[S₃ 의 항등사상은 몫군 S₃/A₃ 을 거치지 않는다]
(1)은 공역이 아벨군일 때만 말합니다. $S_3$에서 $S_3$ 자신으로 가는 항등 준동형 $i_{S_3}$을 봅시다. $\chi \circ \pi_{S_3} = i_{S_3}$인 함수 $\chi : S_3/A_3 \to S_3$가 있다면 $\pi_{S_3}$은 단사여야 합니다($\pi_{S_3}(\sigma) = \pi_{S_3}(\sigma')$이면 $\sigma = \chi(\pi_{S_3}(\sigma)) = \chi(\pi_{S_3}(\sigma')) = \sigma'$). 그러나 위 예시처럼 $S_3/A_3$의 원소는 둘이고 $S_3$의 원소는 [[order-of-symmetric-group|대칭군의 위수]]의 (3)에 의해 $3! = 6$개이므로 $\pi_{S_3}$은 단사가 아닙니다. (4)와도 맞습니다: $S_3$은 아벨군이 아니어서($(1\ 2)(1\ 3) \ne (1\ 3)(1\ 2)$) $\pi_{S_3}$이 단사가 아닙니다.
:::

## 확인 질문

:::check[G 가 아벨군이면 몫군 G/⟨Comm(G)⟩ 는 어떤 군인가?]
(4)에 의해 $\langle \operatorname{Comm}(G) \rangle = \{e\}$이고, [[quotient-group|몫군]]의 (7)에 의해 $G/\{e\} = \{\{a\} : a \in G\}$이며 $\{a\}\{b\} = \{ab\}$입니다. $\pi_G$는 $a$를 $\{a\}$로 보내는 군 동형사상입니다. 집합으로는 $G$와 다르지만(원소가 한원소 집합) 군으로는 동형이고, (1)의 $\psi$는 $\{a\}$를 $\varphi(a)$로 보내는 함수입니다.
:::

:::check[𝔘 = ∅ 이면 (5)는 무엇을 말하는가?]
[[categories-of-structures|집합·군·위상공간의 범주]]의 (6)에 의해 $\mathbf{Grp}_{\emptyset}$과 $\mathbf{Ab}_{\emptyset}$은 빈 범주입니다. $F_0$과 $\theta$는 빈 함수로 주어지고, (i)과 (ii)는 모두 "모든 대상에서"의 조건이라 성립합니다. 곧 빈 범주의 포함 함자 $J$는 빈 함자를 왼쪽 수반 함자로 갖고, $\mathbf{Ab}_{\emptyset}$은 $\mathbf{Grp}_{\emptyset}$의 반사 부분범주입니다.
:::
