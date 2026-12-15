---
title: 1차원 지표와 교환자 부분군
title_en: One-Dimensional Characters and the Commutator Subgroup
aliases: [1차원 지표의 개수, 몫군의 1차원 지표, 대칭군의 1차원 지표, A₄의 1차원 지표, linear characters and the commutator subgroup, number of one-dimensional characters]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 1차원 지표는 교환자 부분군 위에서 늘 1 이다. 정규부분군 N 위에서 1 인 1차원 지표는 몫군의 1차원 지표와 하나씩 짝지어지고, 그래서 유한군의 1차원 지표의 개수는 교환자 부분군의 지표와 같다. 원소가 둘 이상인 집합의 대칭군에는 1차원 지표가 자명한 것과 부호 둘뿐이고, A₄ 에는 셋이 있다. 교환자 부분군은 정확히 모든 1차원 지표의 값이 1 인 원소 전체이다.
requires: [group, group-homomorphism, homomorphism-kernel-and-image, normal-subgroup, lagrange-theorem, quotient-group, canonical-homomorphism, homomorphism-through-a-quotient, commutator-subgroup, symmetric-group, cycle-permutation, order-of-an-element, order-of-cyclic-subgroup, laws-of-exponents, sign-of-a-permutation, alternating-group, commutator-subgroups-of-permutation-groups, complex-field, power-of-a-complex-number, roots-of-unity, character-of-a-representation, linear-characters, characters-of-finite-abelian-groups]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Exercise 2.19 (p.14), 2.1절 Commutator Subgroup and One Dimensional Representations, Exercise 2.23–2.26 과 그 사이 문단 (p.14–15); 7장 Constructing New Representations, 7.5절 Lift of a Representation (p.33); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.6 (p.57), Example 12.7 (p.57–58), Example 12.8, Example 12.9 (p.58), Example 12.10 (p.59–60), Example 12.11, Example 12.12 (p.60); 11장 Main Theorem of Character Theory, Exercise 11.28 과 그 힌트 (p.53); 21장 Representations of a Semidirect Product - Wigner’s Little Group Method, 21.1.1 Groups of order pq, Example 21.7 (p.98–99), 21.1.2 Groups of order p3 (p.99)"
    checked: original
    note: "출처 2.1절(p.14–15)은 교환자 부분군 G′ 를 정의하고, 1차원 표현 전체 Ĝ 를 'the set of all group homomorphisms from G to C∗' 로 둔 뒤 \"for a χ ∈ Ĝ we have G′ ⊂ ker(χ)\" 라 적고 Exercise 2.25 에서 Ĝ ≅ G/G′ 를 묻는다. 이 항목의 (1)이 앞의 문장이고, (2)와 (3)은 Exercise 2.25 의 동형 가운데 '원소의 개수가 같다'는 부분을 몫군을 거치는 준동형으로 보인 것이다. 이 항목은 1차원 지표 전체의 군 구조와 동형을 싣지 않는다. Exercise 2.26 은 ℤ/nℤ, S_n, D_n 의 Ĝ 를 직접 계산하라는 것이고, 이 항목의 (4)가 S_n 의 경우이다. Exercise 2.23 (5)(p.15)는 S_n 의 G′ = A_n 을 적는데, 같은 문항이 이면체군에 대해 적은 G′ = ⟨r⟩ ≅ ℤ/nℤ 는 n 이 짝수일 때 성립하지 않는다(그때 교환자 부분군은 ⟨r²⟩ 이고, 출처 Example 12.11(p.60)이 n 이 짝수이면 교환자 부분군이 a² 로 생성되고 1차원 표현이 넷이라 적는다). 7.5절(p.33)은 몫군의 표현을 G 로 끌어올리는 것을 적고 \"We use this technique to obtain 1-dimensional representations by taking N = [G, G]\" 라 한다. Example 12.9(p.58)는 A₄ 의 정규부분군 H = {1, (12)(34), (13)(24), (14)(23)} 와 A₄/H ≅ ℤ/3ℤ 로 ℤ/3ℤ 의 1차원 표현 셋을 A₄ 로 끌어올린다. 이 항목의 (5)가 이것이고, H 는 이 사이트의 V 이다. Exercise 11.28(p.53)은 모든 정규부분군이 몇 지표의 핵(ker χ = {g ∈ G | χ(g) = χ(1)}, Definition 11.26)의 교집합으로 얻어진다는 것을 묻고, 힌트는 G/N 위의 작용에서 오는 표현의 지표를 기약 지표로 나눈다. 이 항목의 (6)은 N = ⟨Comm(G)⟩ 이고 1차원 지표만 쓰는 경우이며, 증명은 몫군 G/N 이 아벨군이라는 것과 유한 아벨군의 지표의 (5)로 한다. Exercise 2.19(p.14)는 S_n 의 1차원 표현이 정확히 둘이라고 적는다. (4)가 원소가 둘 이상인 X 에서의 이것이다. Example 12.7(Q8), Example 12.8(D4), Example 12.12(n 이 홀수인 D_n)와 Example 21.7 (5)(p.98)는 교환자 부분군에 대한 몫군의 원소의 개수로 1차원 표현의 개수를 센다. (3)과 같은 셈이다. 21.1.2(p.99)도 [G, G] = Z 인 군에서 G/Z 의 1차원 표현을 끌어올려 1차원 표현이 p² 개라고 적는다. Example 12.10(p.59)은 S4 의 1차원 표현이 자명한 표현과 부호 표현 둘이라고 적는다. 예시 'S₄의 1차원 지표 둘과 A₄의 1차원 지표 셋' 의 S₄ 와 같은 결론이다. 예시 'ℤ₄에서는 교환자 부분군이 자명하다' 의 첫 문장은 Exercise 2.23 (4)(p.15)의 'G′ = 1 if and only if G is Abelian' 과 같은 결론이다. 확인 질문 '$A_4$의 1차원 지표 $\\lambda$에서 $\\lambda((1\\ 3)(2\\ 4))$는 무엇인가?' 의 답 1 은 Example 12.9 의 표의 χ1, χ2, χ3 의 (12)(34) 열의 값과 같다((12)(34) 와 (13)(24) 는 같은 켤레류이다). 반례 '교환자가 아닌 원소에서는 1차원 지표의 값이 1 이 아닐 수 있다' 의 부호 지표의 (1 2) 에서의 값 −1 은 Example 12.6(p.57)의 표의 χ2 의 (12) 열과 같다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 2번 (p.35), 4번 (p.36); 3.8절 Character tables, examples (p.40–41); 4.24절 Representations of GL₂(F_q), 4.24.2 1-dimensional representations, Proposition 4.70 과 그 뒤 (p.70)"
    checked: original
    note: "출처 3.3절 Examples 의 2번(p.35)은 S₃ 의 1차원 표현이 자명한 표현 C₊ 와 부호 표현 C₋ 라고 적고, 그 근거로 차원의 제곱의 합 d₁² + d₂² + d₃² = 6 을 쓴다. 이 항목의 (4)는 같은 결론을 모든 S_X 에 대해 교환자 부분군 A_X 의 지표로 보인다. 3.8절(p.40)은 \"There are three one-dimensional representations (as A4 has a normal subgroup Z2 ⊕ Z2, and A4/Z2 ⊕ Z2 = Z3)\" 라 적는다. 이 항목의 (5)가 이것이다. 4.24.2(p.70)는 GL₂(F_q) 에서 [G, G] = SL₂(F_q) 를 보이고 G/[G, G] ≅ F_q^× 로 1차원 표현을 ξ(det g) 꼴로 모두 적는다. 이 항목의 (3)과 같은 길이다. 3.3절 Examples 의 4번(p.36)은 S₄ 의 1차원 표현이 자명한 표현과 부호 표현 둘이라고 적는다. 예시 'S₄의 1차원 지표 둘과 A₄의 1차원 지표 셋' 의 S₄ 와 같은 결론이고, 그 예시의 A₄ 의 표는 3.8절(p.40–41)의 A4 지표표의 1차원 행 C, C_ε, C_{ε²} 와 같은 값이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Ex 2.23 (5) 의 D_n 오류 원문 확인, 7단원이 쓸 진술(아벨군 (5), 교환자 (6))을 더했다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 준동형과 핵 $\operatorname{Ker}$은 [[group-homomorphism|군 준동형]]과 [[homomorphism-kernel-and-image|준동형의 핵과 상]], 정규부분군은 [[normal-subgroup|정규부분군]], 지표 $[G : N]$은 [[lagrange-theorem|라그랑주 정리]], 몫군 $G/N$은 [[quotient-group|몫군]], 표준 준동형 $\pi_N : G \to G/N$은 [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 기호, 교환자 부분군 $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]]의 것이다. 대칭군 $S_X$와 항등치환 $i_X$는 [[symmetric-group|대칭군]], 순환치환은 [[cycle-permutation|순환치환]], 교대군 $A_X$, $A_4$와 그 부분군 $V$는 [[alternating-group|교대군]]의 것과 그 (5), (6)의 것이다. 1차원 지표, $u_G$, 함수 $\iota \circ \operatorname{sgn}$은 [[linear-characters|1차원 지표]]의 것과 그 (6)의 것이고, $\mu_3$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다.

다음이 성립한다.

1. (교환자 위의 값) $G$의 모든 1차원 지표 $\lambda$에서 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker} \lambda$이다. 곧 모든 $a \in \langle \operatorname{Comm}(G) \rangle$에서 $\lambda(a) = 1$이다.
2. (몫군의 1차원 지표) $N$이 $G$의 정규부분군이라 하자.
   - (i) $\mu$가 군 $G/N$의 1차원 지표이면 $\mu \circ \pi_N$은 $G$의 1차원 지표이고, 모든 $a \in G$에서 $(\mu \circ \pi_N)(a) = \mu(aN)$이며, 모든 $a \in N$에서 $(\mu \circ \pi_N)(a) = 1$이다.
   - (ii) $\lambda$가 $G$의 1차원 지표이고 모든 $a \in N$에서 $\lambda(a) = 1$이면, $\mu \circ \pi_N = \lambda$인 $G/N$의 1차원 지표 $\mu$가 정확히 하나 있다. 그것은 모든 $a \in G$에서 $\mu(aN) = \lambda(a)$인 것이다.
   - (iii) 따라서 $\mu$를 $\mu \circ \pi_N$으로 보내는 함수는 $G/N$의 1차원 지표 전체의 집합에서 "$N$ 위에서 값이 늘 $1$인 $G$의 1차원 지표" 전체의 집합으로의 전단사이다.
3. (1차원 지표의 개수) $N = \langle \operatorname{Comm}(G) \rangle$이라 하면, $G$의 모든 1차원 지표 $\lambda$에 $\mu \circ \pi_N = \lambda$인 $G/N$의 1차원 지표 $\mu$가 정확히 하나 있다. $G/N$은 아벨군이고, $G$의 1차원 지표는 정확히 $[G : \langle \operatorname{Comm}(G) \rangle] = |G/\langle \operatorname{Comm}(G) \rangle|$개이다.
4. (대칭군) $X$가 유한집합이라 하자. $X$에 서로 다른 두 원소가 있으면 $S_X$의 1차원 지표는 정확히 $u_{S_X}$와 $\iota \circ \operatorname{sgn}$ 둘이다. $X$의 원소가 하나 이하이면 $S_X$의 1차원 지표는 $u_{S_X}$ 하나뿐이다.
5. ($A_4$) $A_4$의 1차원 지표는 정확히 셋이다. 모든 $\omega \in \mu_3$에 대하여 $\lambda((1\ 2\ 3)) = \omega$인 $A_4$의 1차원 지표 $\lambda$가 정확히 하나 있고, 이 $\lambda$는 $V$의 모든 원소에서 $1$이며 $\lambda((1\ 3\ 2)) = \omega^2$이다.
6. (1차원 지표 전체의 핵) $N = \langle \operatorname{Comm}(G) \rangle$이라 하면, $N$은 $G$의 모든 1차원 지표 $\lambda$에서 $\lambda(a) = 1$인 $a \in G$ 전체의 집합이다. 곧 $a \in G$이고 $a \notin N$이면 $\lambda(a) \ne 1$인 $G$의 1차원 지표 $\lambda$가 있다.
:::

:::english
Let $G$ be a finite group with identity $e$. Homomorphisms, kernels $\operatorname{Ker}$, normal subgroups, the index $[G : N]$, quotient groups $G/N$, the canonical homomorphism $\pi_N : G \to G/N$, the commutator subgroup $\langle \operatorname{Comm}(G) \rangle$, the symmetric group $S_X$ with identity $i_X$, cycles, the alternating groups $A_X$, $A_4$ and its subgroup $V$, one-dimensional characters, $u_G$, the function $\iota \circ \operatorname{sgn}$, and $\mu_3$ are those of the corresponding entries.

The following hold.

1. (Values on commutators) For every one-dimensional character $\lambda$ of $G$, $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker} \lambda$; that is, $\lambda(a) = 1$ for all $a \in \langle \operatorname{Comm}(G) \rangle$.
2. (One-dimensional characters of a quotient) Let $N$ be a normal subgroup of $G$.
   - (i) If $\mu$ is a one-dimensional character of the group $G/N$, then $\mu \circ \pi_N$ is a one-dimensional character of $G$, $(\mu \circ \pi_N)(a) = \mu(aN)$ for all $a \in G$, and $(\mu \circ \pi_N)(a) = 1$ for all $a \in N$.
   - (ii) If $\lambda$ is a one-dimensional character of $G$ with $\lambda(a) = 1$ for all $a \in N$, then there is exactly one one-dimensional character $\mu$ of $G/N$ with $\mu \circ \pi_N = \lambda$, namely the one with $\mu(aN) = \lambda(a)$ for all $a \in G$.
   - (iii) Hence the map sending $\mu$ to $\mu \circ \pi_N$ is a bijection from the set of one-dimensional characters of $G/N$ onto the set of one-dimensional characters of $G$ that are identically $1$ on $N$.
3. (The number of one-dimensional characters) Put $N = \langle \operatorname{Comm}(G) \rangle$. For every one-dimensional character $\lambda$ of $G$ there is exactly one one-dimensional character $\mu$ of $G/N$ with $\mu \circ \pi_N = \lambda$. The group $G/N$ is abelian, and $G$ has exactly $[G : \langle \operatorname{Comm}(G) \rangle] = |G/\langle \operatorname{Comm}(G) \rangle|$ one-dimensional characters.
4. (Symmetric groups) Let $X$ be a finite set. If $X$ has two distinct elements, then the one-dimensional characters of $S_X$ are exactly the two characters $u_{S_X}$ and $\iota \circ \operatorname{sgn}$. If $X$ has at most one element, then $u_{S_X}$ is the only one-dimensional character of $S_X$.
5. ($A_4$) $A_4$ has exactly three one-dimensional characters. For every $\omega \in \mu_3$ there is exactly one one-dimensional character $\lambda$ of $A_4$ with $\lambda((1\ 2\ 3)) = \omega$; this $\lambda$ equals $1$ at every element of $V$, and $\lambda((1\ 3\ 2)) = \omega^2$.
6. (The common kernel of the one-dimensional characters) Put $N = \langle \operatorname{Comm}(G) \rangle$. Then $N$ is the set of all $a \in G$ with $\lambda(a) = 1$ for every one-dimensional character $\lambda$ of $G$. That is, if $a \in G$ and $a \notin N$, then there is a one-dimensional character $\lambda$ of $G$ with $\lambda(a) \ne 1$.
:::

## 직관

1차원 지표는 값이 곱셈이 교환되는 수 $\mathbb{C}^{\times}$에 있는 준동형이므로, 교환자 $aba^{-1}b^{-1}$에서의 값은 $\lambda(a)\lambda(b)\lambda(a)^{-1}\lambda(b)^{-1} = 1$입니다. 그래서 1차원 지표는 교환자 부분군을 "보지 못하고", 몫군 $G/\langle \operatorname{Comm}(G) \rangle$의 1차원 지표로 내려갑니다((1), (3)). 거꾸로 몫군의 1차원 지표는 $\pi_N$과 합성하면 $G$의 것이 됩니다((2)). 몫군은 아벨군이므로 그 1차원 지표의 개수는 원소의 개수이고, 이것이 $G$의 1차원 지표의 개수입니다.

교환자 부분군이 클수록 1차원 지표는 적습니다. $S_X$에서는 교환자 부분군이 $A_X$로 절반을 차지해 1차원 지표가 둘뿐이고, $A_4$에서는 원소 넷인 $V$라서 $12/4 = 3$개입니다. 거꾸로 교환자 부분군 밖의 원소는 어떤 1차원 지표가 $1$이 아닌 값으로 알아봅니다. 몫군은 아벨군이고 아벨군의 1차원 지표는 원소를 구별하기 때문입니다((6)). 1차원 지표가 아닌 기약 지표를 찾을 때는 이 개수를 먼저 빼 두고 차원의 제곱의 합을 맞추면 됩니다.

## 증명

:::idea
(1)은 교환자 부분군 항목의 "값이 아벨군에 있는 준동형의 핵은 교환자 부분군을 품는다"입니다. (2)는 몫군을 거치는 준동형의 존재와 유일성을 공역 $\mathbb{C}^{\times}$에 쓴 것입니다. (3)은 (1)과 (2)를 합치고 몫군이 아벨군이라는 것과 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)를 씁니다. (4), (5)는 교환자 부분군이 이미 계산되어 있으므로 (3)에 넣기만 하면 됩니다. (6)은 몫군에서 유한 아벨군의 지표의 (5)를 쓰고 (2)의 (i)로 끌어올립니다.
:::

:::hint
- $G'$이 아벨군이면 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker}\varphi$라는 것은 [[commutator-subgroup|교환자 부분군]]의 (5)이고, $\mathbb{C}^{\times}$가 아벨군이라는 것은 [[complex-field|복소수체]]의 (1)입니다.
- $\langle \operatorname{Comm}(S_X) \rangle = A_X$와 $\langle \operatorname{Comm}(A_4) \rangle = V$는 [[commutator-subgroups-of-permutation-groups|순열군의 교환자 부분군]]의 (1)과 (3)입니다.
:::

:::proof
**1의 증명.** 1차원 지표 $\lambda$는 군 $G$에서 군 $\mathbb{C}^{\times}$로의 준동형이고, [[complex-field|복소수체]]의 (1)에 의해 $\mathbb{C}^{\times}$는 아벨군이다. [[commutator-subgroup|교환자 부분군]]의 (5)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker} \lambda$이고, $\mathbb{C}^{\times}$의 항등원은 $1$이므로 이것은 모든 $a \in \langle \operatorname{Comm}(G) \rangle$에서 $\lambda(a) = 1$이라는 말이다.

**2의 증명.** (i) [[canonical-homomorphism|표준 준동형]]의 (1)에 의해 $\pi_N$은 준동형이므로 [[group-homomorphism|군 준동형]]의 (4)에 의해 $\mu \circ \pi_N : G \to \mathbb{C}^{\times}$은 준동형, 곧 $G$의 1차원 지표이다. $(\mu \circ \pi_N)(a) = \mu(\pi_N(a)) = \mu(aN)$이다. $a \in N$이면 표준 준동형의 (2)에 의해 $\pi_N(a)$는 $G/N$의 항등원이고, 군 준동형의 (1)에 의해 $\mu$는 항등원을 $1$로 보내므로 $(\mu \circ \pi_N)(a) = 1$이다.

(ii) 가정은 $N \subseteq \operatorname{Ker} \lambda$라는 말이다. [[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)을 $G' = \mathbb{C}^{\times}$, $\varphi = \lambda$에 쓰면, 모든 $a \in G$에서 $\mu(aN) = \lambda(a)$인 함수 $\mu : G/N \to \mathbb{C}^{\times}$이 정확히 하나 있고, $\mu$는 준동형, 곧 $G/N$의 1차원 지표이며 $\mu \circ \pi_N = \lambda$이다. $\mu'$이 $\mu' \circ \pi_N = \lambda$인 $G/N$의 1차원 지표이면 모든 $a \in G$에서 $\mu'(aN) = \lambda(a)$이므로, 앞 문장의 유일성에 의해 $\mu' = \mu$이다.

(iii) (i)에 의해 이 함수의 값은 "$N$ 위에서 늘 $1$인 $G$의 1차원 지표"이고, (ii)의 존재에 의해 전사, 유일성에 의해 단사이다.

**3의 증명.** 교환자 부분군의 (2)에 의해 $N$은 $G$의 정규부분군이다. (1)에 의해 $G$의 모든 1차원 지표는 $N$ 위에서 늘 $1$이므로 (2)의 (ii)에서 첫 문장이 나오고, (2)의 (iii)에 의해 $G$의 1차원 지표의 개수는 $G/N$의 1차원 지표의 개수와 같다. 교환자 부분군의 (3)에 의해 $G/N$은 아벨군이고, [[quotient-group|몫군]]의 (5)에 의해 $G/N$은 유한군이며 $|G/N| = [G : N]$이다. [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)에 의해 $G/N$의 1차원 지표는 정확히 $|G/N|$개이다.

**4의 증명.** $X$가 유한집합이므로 $S_X$는 유한군이다. [[commutator-subgroups-of-permutation-groups|순열군의 교환자 부분군]]의 (1)에 의해 $\langle \operatorname{Comm}(S_X) \rangle = A_X$이므로, (3)에 의해 $S_X$의 1차원 지표는 정확히 $[S_X : A_X]$개이다.

$X$에 서로 다른 두 원소가 있으면 [[alternating-group|교대군]]의 (2)에 의해 $[S_X : A_X] = 2$이다. [[linear-characters|1차원 지표]]의 (6)에 의해 $u_{S_X}$와 $\iota \circ \operatorname{sgn}$은 $S_X$의 서로 다른 두 1차원 지표이므로, 1차원 지표는 이 둘이 전부이다.

$X$의 원소가 하나 이하이면 교대군의 (3)에 의해 $A_X = S_X$이므로 $[S_X : A_X] = 1$이고, 1차원 지표의 (5)에 의해 $u_{S_X}$가 1차원 지표이므로 그것이 유일한 1차원 지표이다.

**5의 증명.** 순열군의 교환자 부분군의 (3)에 의해 $\langle \operatorname{Comm}(A_4) \rangle = V$이다. 교대군의 (5), (6)에 의해 $|A_4| = 12$, $|V| = 4$이므로 몫군의 (5)에 의해 $|A_4 / V| = 3$이고, (3)에 의해 $A_4$의 1차원 지표는 정확히 셋이다.

$\sigma = (1\ 2\ 3)$이라 하자. 직접 따라가 보면 $\sigma^2 = (1\ 3\ 2)$이고, 교대군의 (5)에 의해 $\sigma$의 위수는 $3$이므로 $\sigma^3 = i$이다. $\sigma$와 $\sigma^2$은 교대군의 (5)의 $C$의 원소이므로 $V = \{i\} \cup D$에 들지 않는다. 몫군의 (3)에 의해 군 $A_4/V$에서 $(\sigma V)^k = \sigma^k V$이고, [[canonical-homomorphism|표준 준동형]]의 (4)를 $\sigma^k$와 $i$에 쓰면 $\sigma^k V = iV = V$인 것은 $(\sigma^k)^{-1} \in V$, 곧 ($V$가 부분군이므로) $\sigma^k \in V$일 때이다. 따라서 $(\sigma V)^1 \ne V$, $(\sigma V)^2 \ne V$, $(\sigma V)^3 = V$이다. 따라서 [[order-of-an-element|원소의 위수]]의 정의에 의해 $\sigma V$의 위수는 $3 = |A_4/V|$이고, [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 $A_4/V = \langle \sigma V \rangle$이다.

$\omega \in \mu_3$이라 하자. 유한 아벨군의 지표의 (3)의 (i)에 의해 $\mu(\sigma V) = \omega$인 $A_4/V$의 1차원 지표 $\mu$가 정확히 하나 있다. (2)의 (i)에 의해 $\lambda = \mu \circ \pi_V$는 $A_4$의 1차원 지표이고 $\lambda(\sigma) = \mu(\sigma V) = \omega$이다. $\lambda'$이 $\lambda'(\sigma) = \omega$인 $A_4$의 1차원 지표이면 (3)에 의해 $\lambda' = \mu' \circ \pi_V$인 $A_4/V$의 1차원 지표 $\mu'$이 있고, $\mu'(\sigma V) = \lambda'(\sigma) = \omega$이므로 앞의 유일성에 의해 $\mu' = \mu$, 따라서 $\lambda' = \lambda$이다.

(1)에 의해 이 $\lambda$는 $V$의 모든 원소에서 $1$이다. 군 준동형의 (3)에 의해 $\lambda((1\ 3\ 2)) = \lambda(\sigma^2) = \lambda(\sigma)^2 = \omega^2$이다.

**6의 증명.** $a \in N$이면 (1)에 의해 모든 1차원 지표 $\lambda$에서 $\lambda(a) = 1$이다. 거꾸로 $a \in G$이고 $G$의 모든 1차원 지표 $\lambda$에서 $\lambda(a) = 1$이라 하자. (3)에 의해 $G/N$은 아벨군이고, [[quotient-group|몫군]]의 (5)에 의해 유한군이다. $\pi_N$은 준동형이므로 [[group-homomorphism|군 준동형]]의 (1)에 의해 $\pi_N(e) = eN = N$이 $G/N$의 항등원이다. $\mu$가 $G/N$의 1차원 지표이면 (2)의 (i)에 의해 $\mu \circ \pi_N$은 $G$의 1차원 지표이므로, 가정에 의해 $\mu(aN) = (\mu \circ \pi_N)(a) = 1$이다. 곧 $G/N$의 모든 1차원 지표가 $aN$에서 $1$이므로, [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (5)를 아벨군 $G/N$에 쓰면 $aN = N$, 곧 $\pi_N(a)$는 $G/N$의 항등원이다. [[canonical-homomorphism|표준 준동형]]의 (2)에 의해 $a \in \operatorname{Ker} \pi_N = N$이다.

둘째 문장은 첫째 문장의 대우이다. $a \notin N$이면 "모든 1차원 지표 $\lambda$에서 $\lambda(a) = 1$"이 성립하지 않으므로 $\lambda(a) \ne 1$인 1차원 지표 $\lambda$가 있다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₄에서는 교환자 부분군이 자명하다]
$(\mathbb{Z}_4, +)$는 아벨군이므로 [[commutator-subgroup|교환자 부분군]]의 (4)에 의해 교환자 부분군은 $\{[0]\}$이고, [[quotient-group|몫군]]의 (5)에 의해 몫군 $\mathbb{Z}_4/\{[0]\}$은 원소가 넷입니다. (3)에 의해 1차원 지표는 $4$개이고, 이것은 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)의 $\lambda_0, \lambda_1, \lambda_2, \lambda_3$입니다. 아벨군에서는 (3)이 새로운 것을 말하지 않습니다. (3)이 힘을 쓰는 것은 아래처럼 아벨군이 아닌 군입니다.
:::

:::example[S₄의 1차원 지표 둘과 A₄의 1차원 지표 셋]
$X = \{1, 2, 3, 4\}$이면 (4)에 의해 $S_4$의 1차원 지표는 $u_{S_4}$와 $\iota \circ \operatorname{sgn}$ 둘입니다. $(1\ 2\ 3)$은 [[alternating-group|교대군]]의 (5)에 의해 $A_4$의 원소, 곧 짝치환이므로 두 지표 모두 거기서 $1$이고, 호환 $(1\ 2)$에서는 [[sign-of-a-permutation|치환의 부호]]의 (4)에 의해 $1$과 $-1$입니다.

같은 집합 위의 $A_4$는 원소가 $12$개로 $S_4$의 절반이지만, (5)에 의해 1차원 지표가 $3$개로 $S_4$보다 많습니다. $\omega = \omega_3$이라 하면 [[roots-of-unity|1 의 거듭제곱근]]의 (1), (2)에 의해 $\mu_3 = \{1, \omega, \omega^2\}$이고, 세 지표 $\lambda$의 세 원소에서의 값은 (5)에 의해 다음과 같습니다(행 하나가 지표 하나입니다).

| $(1\ 2\ 3)$ | $(1\ 3\ 2)$ | $(1\ 2)(3\ 4)$ |
|---|---|---|
| $1$ | $1$ | $1$ |
| $\omega$ | $\omega^2$ | $1$ |
| $\omega^2$ | $\omega$ | $1$ |

셋째 행의 가운데 값은 $(\omega^2)^2 = \omega^4 = \omega$입니다. 이 예는 부분군의 1차원 지표가 전체 군의 것보다 많을 수 있다는 것을 보여 줍니다.
:::

:::counterexample[교환자가 아닌 원소에서는 1차원 지표의 값이 1 이 아닐 수 있다]
(1)은 교환자 부분군 위에서만 값이 $1$이라고 말합니다. $S_3$의 호환 $(1\ 2)$는 홀치환이므로 $A_3 = \langle \operatorname{Comm}(S_3) \rangle$에 들지 않고, 거기서 $\iota \circ \operatorname{sgn}$의 값은 $-1$입니다. 그래서 (1)의 포함 $\langle \operatorname{Comm}(G) \rangle \subseteq \operatorname{Ker} \lambda$를 "$\operatorname{Ker}\lambda = G$"로 넓힐 수는 없습니다. 거꾸로 (6)에 의해, 교환자 부분군 밖의 원소마다 그곳에서 값이 $1$이 아닌 1차원 지표가 있습니다.
:::

## 확인 질문

:::check[$G$가 아벨군이면 (3)은 무엇을 말하는가?]
교환자 부분군의 (4)에 의해 $\langle \operatorname{Comm}(G) \rangle = \{e\}$이고 $[G : \{e\}] = |G|$이므로, 1차원 지표가 $|G|$개라는 말입니다. [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)와 같습니다.
:::

:::check[(2)에서 $N = G$이면 무엇이 되는가?]
$G/G$는 원소가 하나인 군이므로 그 1차원 지표는 자명한 것 하나이고, $\mu \circ \pi_G = u_G$입니다. "$G$ 위에서 늘 $1$인 1차원 지표"도 $u_G$ 하나이므로 (2)의 (iii)의 전단사는 원소 하나끼리의 짝입니다.
:::

:::check[$A_4$의 1차원 지표 $\lambda$에서 $\lambda((1\ 3)(2\ 4))$는 무엇인가?]
$(1\ 3)(2\ 4) \in D \subseteq V = \langle \operatorname{Comm}(A_4) \rangle$이므로 (1) 또는 (5)에 의해 $1$입니다.
:::
