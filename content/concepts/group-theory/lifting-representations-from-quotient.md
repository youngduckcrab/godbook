---
title: 몫군의 표현 끌어올리기
title_en: Lifting Representations from a Quotient
aliases: [끌어올린 표현, 준동형으로 끌어올린 표현의 기약성, 몫군의 기약 지표, lifting representations, pulling back representations, lift of a representation]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 군 준동형 φ 로 H 의 표현을 G 의 표현으로 끌어올리면 지표는 χ∘φ 이고, φ 가 전사이면 불변 부분공간이 그대로라서 기약성도 그대로이다. 정규부분군 N 위에서 항등사상인 G 의 표현은 정확히 몫군 G/N 의 표현을 끌어올린 것이고, 몫군의 기약 지표는 이렇게 G 의 서로 다른 기약 지표가 된다.
requires: [group, group-homomorphism, injective-surjective-bijective, normal-subgroup, quotient-group, canonical-homomorphism, homomorphism-through-a-quotient, general-linear-group-of-a-vector-space, representation-of-a-group, representation-examples, subrepresentation, irreducible-representation, character-of-a-representation, irreducible-characters, regular-representation-decomposition, symmetric-group, alternating-group, roots-of-unity, linear-characters, characters-of-finite-abelian-groups]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, 2.1절 Commutator Subgroup and One Dimensional Representations, Exercise 2.23 (p.15); 7장 Constructing New Representations, 7.5절 Lift of a Representation (p.33); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.7 (p.57–58), Example 12.10 (p.59–60)"
    checked: original
    note: "출처 7.5절(p.33)은 정규부분군 N 과 몫사상 π : G → G/N 에 대하여 G/N 의 표현이 합성 G → G/N → GL(V) 로 G 의 표현을 준다고 하고 \"if the representation of G/N is irreducible then the representation of G remains irreducible\" 라 적는다. 증명은 없다. 이 항목의 (3)의 (i)이 이 문장이고, (2)는 같은 것을 아무 전사 준동형에 대해 불변 부분공간이 같다는 것으로 보인다. 거꾸로 N 위에서 항등사상인 G 의 표현이 몫군의 표현에서 온다는 (3)의 (ii)와 기약 지표의 단사 대응 (4)는 출처의 이 절에 없다. 예시 'S₃의 두 1차원 지표는 S₃/A₃에서 온다' 는 7.5절 끝 문장의 N = [G, G] 를 Exercise 2.23 (5)(p.15)의 S_n 의 G′ = A_n 과 함께 S₃ 에 쓴 것과 같은 발상이다. Example 12.7(p.57–58)은 Q8 의 1차원 표현 넷을 Z/2Z × Z/2Z 에서 끌어올리고, Example 12.10(p.60)은 S4 의 2차원 기약 지표 χ5 가 S4/V4 ≅ S3 의 2차원 기약 표현에 대응한다고 적는다. 둘 다 (3)의 (i)을 쓰는 곳이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 3번과 4번 (p.36); 3.8절 Character tables, examples (p.41)"
    checked: original
    note: "출처 3.3절 Examples 의 3번(p.36)은 Q₈/Z(Q₈) ≅ ℤ₂ × ℤ₂ 의 1차원 기약 표현 넷을 Q₈ 로 \"pulled back\" 한다: q 가 몫사상이고 ρ 가 Q₈/Z(Q₈) 의 표현이면 ρ ∘ q 가 Q₈ 의 표현이라 적는다. 4번(p.36)은 S₃ ≅ S₄/ℤ₂ × ℤ₂ 로 S₃ 의 2차원 표현을 S₄ 의 2차원 표현 C₂ 로 끌어올린다. 3.8절(p.41)은 \"the 2-dimensional irreducible representation is obtained from the 2-dimensional irreducible representation of S3 via the surjective homomorphism S4 → S3, which allows to obtain its character from the character table of S3\" 라 적는다. 이 항목의 (1)이 이 지표의 계산이고 (2)가 기약성이다. 출처는 끌어올린 표현이 기약이라는 것을 따로 증명하지 않는다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Ex 2.23 (5) 의 D_n 오류 원문 확인, 7단원이 쓸 진술(아벨군 (5), 교환자 (6))을 더했다."
added: 2026-12-15
---

:::statement
$G$와 $H$는 유한군이고 $e$가 $G$의 항등원이다. 준동형은 [[group-homomorphism|군 준동형]], 정규부분군은 [[normal-subgroup|정규부분군]], 몫군 $G/N$은 [[quotient-group|몫군]], 표준 준동형 $\pi_N : G \to G/N$은 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 기호의 것이다. 표현, $GL(V)$, $i_V$는 [[representation-of-a-group|군의 표현]], 준동형으로 끌어올린 표현 $(V, \rho \circ \varphi)$는 [[representation-examples|표현의 예]]의 (5), $G$-불변 부분공간은 [[subrepresentation|부분표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$와 $\chi_\rho$는 [[character-of-a-representation|표현의 지표]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]]의 것이다. 같은 공간 $V$ 위의 두 표현의 지표를 구별할 때는 $\chi_\rho$, $\chi_{\rho \circ \varphi}$처럼 준동형을 아래 첨자로 쓴다.

다음이 성립한다. (1)과 (2)에서 $\varphi : G \to H$는 군 준동형이고 $(V, \rho)$는 $H$의 표현이다.

1. (지표) $G$의 표현 $(V, \rho \circ \varphi)$의 지표는 $\chi_\rho \circ \varphi$이다. 곧 모든 $g \in G$에서 $\chi_{\rho \circ \varphi}(g) = \chi_\rho(\varphi(g))$이다.
2. (전사 준동형) $\varphi$가 전사라 하자.
   - (i) $V$의 부분공간 $W$가 $(V, \rho \circ \varphi)$에서 $G$-불변인 것은 정확히 $W$가 $(V, \rho)$에서 $H$-불변일 때이다.
   - (ii) $(V, \rho \circ \varphi)$가 $G$의 기약 표현인 것은 정확히 $(V, \rho)$가 $H$의 기약 표현일 때이다.
   - (iii) $\psi \in \operatorname{Irr}(H)$이면 $\psi \circ \varphi \in \operatorname{Irr}(G)$이고, $\psi$를 $\psi \circ \varphi$로 보내는 함수 $\operatorname{Irr}(H) \to \operatorname{Irr}(G)$는 단사이다.
3. (몫군) $N$이 $G$의 정규부분군이라 하자.
   - (i) $(V, \bar\rho)$가 $G/N$의 표현이면 $(V, \bar\rho \circ \pi_N)$은 $G$의 표현이고, 모든 $a \in N$에서 $(\bar\rho \circ \pi_N)(a) = i_V$이며, 그 지표는 $a \in G$에서의 값이 $\chi_{\bar\rho}(aN)$인 함수이다. $(V, \bar\rho \circ \pi_N)$이 기약 표현인 것은 정확히 $(V, \bar\rho)$가 기약 표현일 때이다.
   - (ii) $(V, \rho)$가 $G$의 표현이고 모든 $a \in N$에서 $\rho(a) = i_V$이면, 모든 $a \in G$에서 $\bar\rho(aN) = \rho(a)$인 함수 $\bar\rho : G/N \to GL(V)$가 정확히 하나 있다. $(V, \bar\rho)$는 $G/N$의 표현이고 $\bar\rho \circ \pi_N = \rho$이며, $(V, \rho)$가 기약 표현인 것은 정확히 $(V, \bar\rho)$가 기약 표현일 때이다.
4. (몫군의 기약 지표) $N$이 $G$의 정규부분군이면 $\psi \in \operatorname{Irr}(G/N)$을 $\psi \circ \pi_N$으로 보내는 함수 $\operatorname{Irr}(G/N) \to \operatorname{Irr}(G)$는 단사이다. $\chi \in \operatorname{Irr}(G)$가 이 함수의 상에 드는 것은 정확히 $\chi_V = \chi$이고 모든 $a \in N$에서 $\rho(a) = i_V$인 $G$의 표현 $(V, \rho)$가 있을 때이다. 이때 $\chi = \psi \circ \pi_N$인 $\psi$와 $\chi$는 $\psi(N) = \chi(e)$를 만족한다.
:::

:::english
Let $G$ and $H$ be finite groups and $e$ the identity of $G$. Homomorphisms, normal subgroups, quotient groups $G/N$, the canonical homomorphism $\pi_N : G \to G/N$, representations, $GL(V)$, $i_V$, the representation $(V, \rho \circ \varphi)$ lifted along a homomorphism, $G$-invariant subspaces, irreducible representations, characters $\chi_V$ and $\chi_\rho$, and $\operatorname{Irr}(G)$ are those of the corresponding entries. To distinguish characters of two representations on the same space $V$ we write the homomorphism as a subscript, as in $\chi_\rho$, $\chi_{\rho \circ \varphi}$.

The following hold. In (1) and (2), $\varphi : G \to H$ is a group homomorphism and $(V, \rho)$ is a representation of $H$.

1. (Character) The character of the representation $(V, \rho \circ \varphi)$ of $G$ is $\chi_\rho \circ \varphi$; that is, $\chi_{\rho \circ \varphi}(g) = \chi_\rho(\varphi(g))$ for all $g \in G$.
2. (Surjective homomorphisms) Suppose $\varphi$ is surjective.
   - (i) A subspace $W$ of $V$ is $G$-invariant for $(V, \rho \circ \varphi)$ if and only if it is $H$-invariant for $(V, \rho)$.
   - (ii) $(V, \rho \circ \varphi)$ is an irreducible representation of $G$ if and only if $(V, \rho)$ is an irreducible representation of $H$.
   - (iii) If $\psi \in \operatorname{Irr}(H)$, then $\psi \circ \varphi \in \operatorname{Irr}(G)$, and the map $\operatorname{Irr}(H) \to \operatorname{Irr}(G)$ sending $\psi$ to $\psi \circ \varphi$ is injective.
3. (Quotient groups) Let $N$ be a normal subgroup of $G$.
   - (i) If $(V, \bar\rho)$ is a representation of $G/N$, then $(V, \bar\rho \circ \pi_N)$ is a representation of $G$ with $(\bar\rho \circ \pi_N)(a) = i_V$ for all $a \in N$, and its character is the function whose value at $a \in G$ is $\chi_{\bar\rho}(aN)$. $(V, \bar\rho \circ \pi_N)$ is irreducible if and only if $(V, \bar\rho)$ is irreducible.
   - (ii) If $(V, \rho)$ is a representation of $G$ with $\rho(a) = i_V$ for all $a \in N$, then there is exactly one function $\bar\rho : G/N \to GL(V)$ with $\bar\rho(aN) = \rho(a)$ for all $a \in G$. $(V, \bar\rho)$ is a representation of $G/N$, $\bar\rho \circ \pi_N = \rho$, and $(V, \rho)$ is irreducible if and only if $(V, \bar\rho)$ is irreducible.
4. (Irreducible characters of a quotient) If $N$ is a normal subgroup of $G$, then the map $\operatorname{Irr}(G/N) \to \operatorname{Irr}(G)$ sending $\psi$ to $\psi \circ \pi_N$ is injective. An element $\chi \in \operatorname{Irr}(G)$ lies in its image if and only if there is a representation $(V, \rho)$ of $G$ with $\chi_V = \chi$ and $\rho(a) = i_V$ for all $a \in N$. In that case the $\psi$ with $\chi = \psi \circ \pi_N$ satisfies $\psi(N) = \chi(e)$.
:::

## 직관

$\varphi$로 끌어올린 표현은 $g$를 먼저 $\varphi(g) \in H$로 보내고 $H$의 표현으로 움직이는 것입니다. 그래서 $g$에서의 대각합은 $\varphi(g)$에서의 대각합이고((1)), $G$가 실제로 쓰는 선형사상은 $\{\rho(\varphi(g)) : g \in G\}$입니다. $\varphi$가 전사이면 이것은 $H$가 쓰는 선형사상 $\{\rho(h) : h \in H\}$와 같은 집합이므로, 어떤 부분공간이 불변인지도 같고 기약성도 같습니다((2)). $\varphi$가 전사가 아니면 $G$가 쓰는 선형사상이 적어져 불변 부분공간이 늘 수 있습니다(아래 반례).

몫군 $G/N$으로의 표준 준동형은 전사이므로 몫군의 기약 표현은 늘 $G$의 기약 표현이 됩니다. 어느 것이 이렇게 오는지는 "$N$이 아무 일도 하지 않는가", 곧 $N$의 원소가 항등사상으로 가는가로 알 수 있습니다((3), (4)). 작은 몫군의 지표표를 알면 $G$의 지표표의 일부가 공짜로 채워지는 셈입니다.

## 증명

:::idea
(1)은 대각합의 정의를 그대로 쓴 것입니다. (2)는 "모든 $g$에서 $\rho(\varphi(g))w \in W$"와 "모든 $h$에서 $\rho(h)w \in W$"가 $\varphi$가 전사이면 같은 조건이라는 것입니다. (3)의 (ii)는 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)을 공역 $GL(V)$에 쓴 것이고, (4)는 (2), (3)과 "기약 지표를 갖는 표현은 기약"을 합친 것입니다.
:::

:::proof
**1의 증명.** [[character-of-a-representation|표현의 지표]]의 정의에 의해 $g \in G$에서 $\chi_{\rho \circ \varphi}(g)$는 선형사상 $(\rho \circ \varphi)(g) = \rho(\varphi(g))$의 대각합이고, 이것은 $\chi_\rho$의 $\varphi(g)$에서의 값이다.

**2의 증명.** (i) $\varphi$가 전사이므로 $\{\varphi(g) : g \in G\} = H$이다. $W$가 $(V, \rho \circ \varphi)$에서 $G$-불변이라는 것은 [[subrepresentation|부분표현]]의 정의에 의해 모든 $g \in G$와 $w \in W$에서 $\rho(\varphi(g))w \in W$라는 것이고, 앞 등식에 의해 이것은 모든 $h \in H$와 $w \in W$에서 $\rho(h)w \in W$, 곧 $W$가 $(V, \rho)$에서 $H$-불변이라는 것과 같다.

(ii) [[irreducible-representation|기약 표현]]의 정의는 "$V \ne \{0_V\}$이고 불변 부분공간이 $\{0_V\}$와 $V$뿐"이다. 두 표현은 공간 $V$가 같고 (i)에 의해 불변 부분공간 전체도 같으므로, 한쪽이 기약인 것과 다른 쪽이 기약인 것은 같다.

(iii) $\psi \in \operatorname{Irr}(H)$이면 [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\psi = \chi_\rho$인 $H$의 기약 표현 $(V, \rho)$가 있다. [[representation-examples|표현의 예]]의 (5)에 의해 $(V, \rho \circ \varphi)$는 $G$의 표현이고, (ii)에 의해 기약이며, (1)에 의해 그 지표는 $\psi \circ \varphi$이다. 기약 지표 전체의 정의에 의해 $\psi \circ \varphi \in \operatorname{Irr}(G)$이다. $\psi, \psi' \in \operatorname{Irr}(H)$이고 $\psi \circ \varphi = \psi' \circ \varphi$라 하자. $h \in H$이면 $\varphi$가 전사이므로 $h = \varphi(g)$인 $g \in G$가 있고, $\psi(h) = (\psi \circ \varphi)(g) = (\psi' \circ \varphi)(g) = \psi'(h)$이다. 따라서 $\psi = \psi'$이다.

**3의 증명.** [[canonical-homomorphism|표준 준동형]]의 (1)에 의해 $\pi_N$은 전사인 준동형이다.

(i) 표현의 예의 (5)의 (ii)에 의해 $(V, \bar\rho \circ \pi_N)$은 $G$의 표현이고 $N$의 원소를 $i_V$로 보낸다. (1)에 의해 그 지표의 $a$에서의 값은 $\chi_{\bar\rho}(\pi_N(a)) = \chi_{\bar\rho}(aN)$이다. 기약성은 (2)의 (ii)를 $\varphi = \pi_N$에 쓴 것이다.

(ii) [[representation-of-a-group|군의 표현]]의 정의에 의해 $\rho$는 군 $G$에서 군 $GL(V)$로의 준동형이고, $GL(V)$의 항등원은 $i_V$이므로 가정은 $N \subseteq \operatorname{Ker} \rho$라는 말이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)을 $G' = GL(V)$, $\varphi = \rho$에 쓰면, 모든 $a \in G$에서 $\bar\rho(aN) = \rho(a)$인 함수 $\bar\rho : G/N \to GL(V)$가 정확히 하나 있고 $\bar\rho$는 준동형이며 $\bar\rho \circ \pi_N = \rho$이다. $G/N$은 [[quotient-group|몫군]]의 (5)에 의해 유한군이므로 $(V, \bar\rho)$는 $G/N$의 표현이다. $\rho = \bar\rho \circ \pi_N$이므로 기약성은 (i)의 마지막 문장이다.

**4의 증명.** 단사인 것은 (2)의 (iii)을 전사 준동형 $\varphi = \pi_N$에 쓴 것이다.

$\chi = \psi \circ \pi_N$이고 $\psi \in \operatorname{Irr}(G/N)$이라 하자. 기약 지표 전체의 정의에 의해 $\psi = \chi_{\bar\rho}$인 $G/N$의 기약 표현 $(V, \bar\rho)$가 있고, (3)의 (i)에 의해 $(V, \bar\rho \circ \pi_N)$은 $N$의 원소를 $i_V$로 보내는 $G$의 표현이며 그 지표는 $\chi_{\bar\rho} \circ \pi_N = \chi$이다.

거꾸로 $(V, \rho)$가 $G$의 표현이고 $\chi_V = \chi$이며 $N$의 원소를 $i_V$로 보낸다고 하자. $\chi \in \operatorname{Irr}(G)$이므로 기약 지표 전체의 (2)에 의해 $(V, \rho)$는 기약 표현이다. (3)의 (ii)의 $\bar\rho$에 대하여 $(V, \bar\rho)$는 $G/N$의 기약 표현이므로 $\psi = \chi_{\bar\rho} \in \operatorname{Irr}(G/N)$이고, $\rho = \bar\rho \circ \pi_N$이므로 (1)에 의해 $\chi = \chi_\rho = \psi \circ \pi_N$이다.

끝으로 $\chi = \psi \circ \pi_N$이면 $\chi(e) = \psi(eN) = \psi(N)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[S₃의 두 1차원 지표는 S₃/A₃에서 온다]
$G = S_3$, $N = A_3$이라 하면 [[alternating-group|교대군]]의 (1), (2)에 의해 $N$은 정규부분군이고 $S_3/A_3 = \{A_3, \tau A_3\}$는 원소가 둘입니다($\tau$는 호환). $\tau A_3 \ne A_3$이므로 $\tau A_3$이 생성하는 순환 부분군은 몫군 전체이고, [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (ii)($n = 2$)와 [[roots-of-unity|1 의 거듭제곱근]]의 (5)에 의해 이 몫군의 1차원 지표는 $\mu(\tau A_3) = 1$인 것과 $-1$인 것 둘입니다. (3)의 (i)에 의해 둘을 $\pi_{A_3}$와 합성하면 $S_3$의 기약 지표가 되고, 그 값은 짝치환($A_3$의 원소)에서 $1$, 홀치환($\tau A_3$의 원소)에서 각각 $1$과 $-1$입니다. 곧 $u_{S_3}$와 [[linear-characters|1차원 지표]]의 (6)의 $\iota \circ \operatorname{sgn}$입니다.
:::

:::counterexample[S₃의 기약 표현이 모두 몫군 S₃/A₃에서 오지는 않는다]
$S_3/A_3$는 원소가 둘인 군이라 아벨군이고, [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (1)에 의해 그 기약 지표 $\psi$는 모두 $\psi(A_3) = 1$입니다. (4)의 마지막 문장에 의해 (4)의 함수의 상에 드는 $\chi \in \operatorname{Irr}(S_3)$은 모두 $\chi(e) = 1$입니다. 한편 $(1\ 2)(1\ 3) = (1\ 3\ 2)$와 $(1\ 3)(1\ 2) = (1\ 2\ 3)$이 달라 $S_3$은 아벨군이 아니므로 같은 항목의 (1)에 의해 $d_\chi \ne 1$, 곧 $\chi(e) \ne 1$인 $\chi \in \operatorname{Irr}(S_3)$이 있습니다. 이 $\chi$는 상에 들지 않고, (4)에 의해 $\chi_V = \chi$인 어떤 표현에서도 $A_3$의 어떤 원소는 $i_V$가 아닌 사상으로 갑니다.
:::

:::counterexample[전사가 아닌 준동형으로 끌어올리면 기약성이 깨질 수 있다]
$G = \{e\}$가 자명군이고 $H$가 아벨군이 아닌 유한군(예를 들어 $S_3$)이라 하자. [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (1)에 의해 $H$에는 차원이 $2$ 이상인 기약 표현 $(V, \rho)$가 있습니다. $e_H$를 $H$의 항등원이라 하고 $\varphi : G \to H$를 $\varphi(e) = e_H$인 준동형이라 하면 $(\rho \circ \varphi)(e) = \rho(e_H) = i_V$이므로, $V$의 영벡터가 아닌 $v$ 하나가 생성하는 $1$차원 부분공간도 $G$-불변이고 $V$와 다릅니다. 그래서 $(V, \rho \circ \varphi)$는 기약이 아닙니다. (2)의 가정 "$\varphi$가 전사"가 필요합니다.
:::

## 확인 질문

:::check[(4)에서 $N = \{e\}$이면 무엇이 되는가?]
모든 표현에서 $\rho(e) = i_V$이므로 조건이 늘 성립하고, $\operatorname{Irr}(G)$의 모든 원소가 상에 듭니다. 단사이기도 하므로 $\psi$를 $\psi \circ \pi_{\{e\}}$로 보내는 함수는 $\operatorname{Irr}(G/\{e\})$에서 $\operatorname{Irr}(G)$로의 전단사입니다.
:::

:::check[(4)에서 $N = G$이면 무엇이 되는가?]
$G/G$는 원소가 하나인 군이므로([[quotient-group|몫군]]의 (7)) 아벨군이고, [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)에 의해 그 기약 지표는 $u_{G/G}$ 하나입니다. $u_{G/G} \circ \pi_G = u_G$이므로 상은 $\{u_G\}$입니다. 곧 $G$의 모든 원소를 $i_V$로 보내는 기약 표현의 지표는 $u_G$뿐입니다.
:::

:::check[(1)에서 $\varphi$가 $G$의 모든 원소를 $H$의 항등원으로 보내면 지표는 무엇인가?]
모든 $g$에서 $\chi_{\rho \circ \varphi}(g) = \chi_\rho(e_H)$이고, [[character-of-a-representation|표현의 지표]]의 (1)에 의해 이것은 $\iota(\dim_{\mathbb{C}} V)$입니다. 상수함수입니다.
:::
