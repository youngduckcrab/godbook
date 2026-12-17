---
title: 유한 아벨군의 지표군
title_en: The Character Group of a Finite Abelian Group
aliases: [지표군, 쌍대군, 1차원 지표의 군, character group, dual group, group of characters]
kind: definition
field: group-theory
msc: ["20C15", "43A40"]
level: undergrad
summary: 유한 아벨군 G 의 1차원 지표 전체의 집합 Ĝ 는 점마다 곱으로 아벨군이고, 항등원은 모든 값이 1 인 함수, 역원은 켤레이다. Ĝ 는 기약 지표 전체와 같은 집합이고 원소가 |G| 개이다. 1차원 지표의 값은 절댓값이 1 이고 |G| 제곱하면 1 이며, Ĝ 의 원소를 곱하거나 켤레를 취하는 것은 Ĝ 위의 전단사이다.
requires: [group, power-in-a-group, group-homomorphism, order-of-an-element, order-divides-group-order, sums-over-a-finite-group, sum-over-a-finite-set-in-an-abelian-group, complex-field, complex-conjugate, power-of-a-complex-number, unit-circle-parametrization, roots-of-unity, function-space-on-a-finite-set, character-of-a-representation, irreducible-characters, linear-characters, characters-of-finite-abelian-groups, linear-characters-and-commutator-subgroup, order-of-symmetric-group, factorial]
proof: full
sources:
  - ref: avigad-morris-dirichlet-character
    loc: "3.2절 Group characters, main.tex:233–249 (p.15), Theorem 3.3 (main.tex:242–245, p.15)"
    checked: original
    note: "출처(main.tex:233, p.15)는 유한 아벨군 G 위의 지표를 'a homomorphism from G to the nonzero complex numbers, ℂ*' 로 정의하고, χ(1) = 1 과 χ(g)^{o(g)} = 1 을 보인 뒤 모든 값이 1 인 지표를 'trivial character' 라 부르며 χ₀ 로 쓴다. 같은 줄에서 원소의 위수를 'the least n > 1 satisfying gⁿ = 1' 로 정의하는데, 항등원의 위수는 1 이므로 n ≥ 1 이어야 한다. 이 항목은 위수를 원소의 위수 항목의 것으로 쓴다. 출처(main.tex:235–239)는 점마다 곱 (χ·ψ)(g) = χ(g)ψ(g) 와 켤레 χ̄(g) = conj χ(g) 를 정의하고 χ·χ₀ = χ, χ·χ̄ = χ₀ 에서 'the set of characters on G forms an abelian group, with χ⁻¹ = χ̄. We will denote this group Ĝ' 라 한다. 이 항목의 (1)과 기호 Ĝ 가 이것이다. 출처는 모든 값이 1 인 지표에 χ₀ 를 쓰고, 이 항목은 표현의 지표 항목의 u_G 를 쓴다. Theorem 3.3(main.tex:242–245, p.15)은 'If G is any finite abelian group, Ĝ is isomorphic to G. In particular, |Ĝ| = |G|.' 이고, 증명(main.tex:247–249)은 순환군에서 생성원의 상으로 지표를 정한 뒤 유한 아벨군의 구조 정리로 순환군의 곱으로 넘어간다. 이 항목의 (2)는 그 가운데 |Ĝ| = |G| 를 진술하고, 증명은 구조 정리를 거치지 않고 유한 아벨군의 지표 항목의 (2)를 인용한다. 동형 Ĝ ≅ G 는 이 항목에 싣지 않는다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.3절 Examples, 1번과 2번 (p.35)"
    checked: original
    note: "출처 3.3절 Examples 의 1번(p.35)은 유한 아벨군 G 의 기약 표현 전체 G∨ 에서 |G∨| = |G| 이고 기약 표현이 모두 1차원이므로 ρ₁(g)ρ₂(g) 와 ρ₁(g)⁻¹ 로 G∨ 가 아벨군이 된다고 하고, 'G∨ is called the dual or character group of G' 라 한다. 이 항목의 이름 '지표군'(character group)이 이것이다. 출처는 이어서 (G₁ × ⋯ × G_n)∨ = G₁∨ × ⋯ × G_n∨ 와 비표준적인 동형 G∨ ≅ G, 표준적인 동형 G ≅ (G∨)∨ 를 적는다. 이 항목은 이 동형들을 싣지 않는다. 출처의 G∨ 는 기약 표현의 집합이고, 이 항목의 Ĝ 는 함수(1차원 지표)의 집합이다. 둘이 같은 것으로 대응한다는 것은 1차원 지표 항목의 (2), (3)이다. 예시 '원소가 셋인 순환군의 지표군'은 1번의 ℤ_n∨ = {ρ^k} 에서 n = 3 인 경우와 같은 대상이다. 반례 '원소가 셋인 집합의 대칭군에서는 1차원 지표가 둘뿐이다'는 같은 절 2번(p.35)이 S₃ 의 1차원 표현을 자명 표현 ℂ₊ 와 부호 표현 ℂ₋ 둘이라 적는 것과 같은 대상·같은 결론이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, 2.1절 Commutator Subgroup and One Dimensional Representations, Exercise 2.24 (p.15); 5장 Representation Theory of Finite Abelian Groups over C, Exercise 5.6, Exercise 5.7 (p.26); 12장 Examples, 12.2절 Character Table of Some Groups, Example 12.5, Example 12.6 (p.57)"
    checked: original
    note: "출처 2.1절(p.15)은 G 의 1차원 표현 전체, 곧 G 에서 ℂ* 로의 준동형 전체를 Ĝ 로 쓰고 점마다 곱 (χ₁χ₂)(g) = χ₁(g)χ₂(g) 를 정의한 뒤 Exercise 2.24 로 'Ĝ is an Abelian group' 을 증명하게 한다. 출처의 G 는 아벨군으로 한정되지 않는다. 이 항목의 (1)이 G 가 아벨군인 경우의 이것이다. Exercise 5.6(p.26)은 준동형 χ : G → ℂ* 에서 |χ(g)| = 1 이고 χ(g) 가 1 의 거듭제곱근임을 증명하게 한다. 이 항목의 (3)이 같은 내용이다. Exercise 5.7(p.26)은 (1) Ĝ₁ × Ĝ₂ ≅ (G₁ × G₂)^, (2) ℤ/nℤ 의 지표가 χ₁ 이 생성하는 위수 n 인 군 {χ_k} 라는 것, (3) 구조 정리로 G ≅ Ĝ, (4) G 와 Ĝ 의 지표군의 자연스러운 동형을 묻는다. 이 가운데 (2)는 지표군의 예 항목의 (1)과 같은 내용이다. 예시 '원소가 셋인 순환군의 지표군'은 출처 12.2절 Example 12.5(p.57)가 ℤ/nℤ 의 지표를 χ_r(s) = e^{2πirs/n} 으로 적는 것에서 n = 3 인 경우와 같은 대상이다. 반례 '원소가 셋인 집합의 대칭군에서는 1차원 지표가 둘뿐이다'는 Example 12.6(p.57)이 S₃ 의 1차원 표현을 자명 표현과 부호 표현이라 적는 것과 같은 대상·같은 결론이고, Exercise 2.26(p.15)이 S_n 의 Ĝ 를 직접 계산하게 하는 것과 같은 대상이다."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/MulChar/Duality.lean:63–75 (mulEquiv_units, card_eq_card_units_of_hasEnoughRootsOfUnity)"
    checked: original
    note: "출처(Duality.lean:63–75)는 유한 가환 모노이드 M 위의 R 값 곱셈 지표의 군 MulChar M R 이 R 에 1 의 거듭제곱근이 넉넉하면 Mˣ 와 동형이라는 것(mulEquiv_units, 66줄)과 그 원소의 개수가 Mˣ 의 원소의 개수와 같다는 것(card_eq_card_units_of_hasEnoughRootsOfUnity, 73줄)을 진술한다. M 이 군이고 R = ℂ 인 경우의 개수 등식이 이 항목의 (2)의 |Ĝ| = |G| 이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 꼬리 어림 증명 통독, 예의 수치와 출처 인용 대조"
updated: 2026-12-17
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 아벨군, $|G|$와 군의 곱 표기는 [[group|군]], 군의 거듭제곱은 [[power-in-a-group|군의 거듭제곱]], 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]]의 것이다. $\mathbb{C}^G$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이고, 곱셈군 $\mathbb{C}^{\times}$와 함수 $\iota$는 [[complex-field|복소수체]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 복소수의 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], $\mu_m$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. 상수함수 $u_G$는 [[character-of-a-representation|표현의 지표]]의 (5)의 (ii), $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], 1차원 지표와 $\mathbb{C}^G$ 위의 점마다 곱 $\lambda\lambda'$, 켤레 $\overline{\lambda}$는 [[linear-characters|1차원 지표]]의 것이다. 합 $\sum_{\lambda \in \widehat{G}}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**지표군.** $G$가 유한 아벨군이면 $G$의 1차원 지표 전체의 집합을
$$
\widehat{G} = \{\lambda \in \mathbb{C}^G : \lambda \text{는 } G \text{의 1차원 지표}\}
$$
로 쓴다. 아래 (1)에 의해 $\widehat{G}$는 점마다 곱, 곧 $(\lambda, \lambda')$에 $\lambda\lambda'$을 대응시키는 연산으로 아벨군이고, 이 군을 $G$의 **지표군**(character group)이라 한다. $\widehat{G}$의 원소는 $G$에서 $\mathbb{C}$로의 함수이고, 군 $\widehat{G}$에서의 곱, 역원, 거듭제곱은 이 점마다 곱으로 계산한 것이다. 기호 $\widehat{G}$의 모자는 군 위에 씌운 것이며, 함수에 씌우는 다른 기호와 같은 뜻이 아니다.

다음이 성립한다. 아래에서 $G$는 유한 아벨군이다.

1. (군) $\lambda, \lambda' \in \widehat{G}$이면 $\lambda\lambda' \in \widehat{G}$이고 $\overline{\lambda} \in \widehat{G}$이다. $\widehat{G}$는 점마다 곱으로 아벨군이고, 항등원은 $u_G$이며 $\lambda$의 역원은 $\overline{\lambda}$이다. 곧 군 $\widehat{G}$에서 $\lambda^{-1} = \overline{\lambda}$이다.
2. (원소의 개수) $\widehat{G} = \operatorname{Irr}(G)$이다. 따라서 $\widehat{G}$는 유한집합이고 $|\widehat{G}| = |G|$이다. 특히 $u_G \in \widehat{G}$이다.
3. (값) $\lambda \in \widehat{G}$이고 $g \in G$이면 다음이 성립한다.
   - (i) $\lambda(e) = 1$이고 $\lambda(g) \ne 0$이며 $\lambda(g) \in \mathbb{T}$, 곧 $|\lambda(g)| = 1$이다.
   - (ii) 모든 정수 $k$에서 $\lambda(g^k) = \lambda(g)^k$이다. 특히 $\lambda(g^{-1}) = \lambda(g)^{-1} = \overline{\lambda(g)} = \overline{\lambda}(g)$이다.
   - (iii) $\lambda(g) \in \mu_{\operatorname{ord}(g)}$이고 $\lambda(g)^{|G|} = 1$이다.
4. (거듭제곱) $\lambda \in \widehat{G}$이고 $k$가 정수이면, 군 $\widehat{G}$에서의 거듭제곱 $\lambda^k$는 모든 $g \in G$에서 $\lambda^k(g) = \lambda(g)^k$인 함수이다. 특히 $\lambda^{|G|} = u_G$이다.
5. (곱하기와 켤레는 전단사) $\lambda' \in \widehat{G}$이면 $\lambda \in \widehat{G}$에서의 값이 $\lambda'\lambda$인 함수 $\widehat{G} \to \widehat{G}$는 전단사이다. $\lambda \in \widehat{G}$에서의 값이 $\overline{\lambda}$인 함수 $\widehat{G} \to \widehat{G}$는 전단사이고 그 역함수는 자기 자신이다. 따라서 $A$가 덧셈 표기로 쓰는 아벨군이고 $F : \widehat{G} \to A$가 함수이면
   $$
   \begin{aligned}
   \sum_{\lambda \in \widehat{G}} F(\lambda'\lambda) &= \sum_{\lambda \in \widehat{G}} F(\lambda), \\
   \sum_{\lambda \in \widehat{G}} F(\overline{\lambda}) &= \sum_{\lambda \in \widehat{G}} F(\lambda)
   \end{aligned}
   $$
   이다.
6. (자명군) $G = \{e\}$이면 $\widehat{G} = \{u_G\}$이다.
:::

:::english
Let $G$ be a finite group with identity $e$. Abelian groups, $|G|$, powers, the order $\operatorname{ord}$, $\mathbb{C}^G$, $\mathbb{C}^{\times}$, $\iota$, complex conjugation, powers of complex numbers, the circle $\mathbb{T}$, $\mu_m$, the constant function $u_G$, $\operatorname{Irr}(G)$, one-dimensional characters with their pointwise product $\lambda\lambda'$ and conjugate $\overline{\lambda}$, and sums over finite sets are those of the corresponding entries.

**Character group.** If $G$ is a finite abelian group, the set of all one-dimensional characters of $G$ is denoted
$$
\begin{aligned}
\widehat{G} = \{\lambda \in \mathbb{C}^G : {}&\lambda \text{ is a one-dimensional} \\
&\text{character of } G\}.
\end{aligned}
$$
By (1) below, $\widehat{G}$ is an abelian group under the pointwise product, called the **character group** of $G$. Products, inverses and powers in $\widehat{G}$ are computed with this pointwise product. The hat in $\widehat{G}$ is placed over a group and does not mean any other hat placed over a function.

The following hold, where $G$ is a finite abelian group.

1. (Group) If $\lambda, \lambda' \in \widehat{G}$, then $\lambda\lambda' \in \widehat{G}$ and $\overline{\lambda} \in \widehat{G}$. Under the pointwise product $\widehat{G}$ is an abelian group with identity $u_G$, and the inverse of $\lambda$ is $\overline{\lambda}$; that is, $\lambda^{-1} = \overline{\lambda}$ in $\widehat{G}$.
2. (Number of elements) $\widehat{G} = \operatorname{Irr}(G)$. Hence $\widehat{G}$ is finite and $|\widehat{G}| = |G|$. In particular $u_G \in \widehat{G}$.
3. (Values) For $\lambda \in \widehat{G}$ and $g \in G$:
   - (i) $\lambda(e) = 1$, $\lambda(g) \ne 0$ and $\lambda(g) \in \mathbb{T}$, that is, $|\lambda(g)| = 1$.
   - (ii) $\lambda(g^k) = \lambda(g)^k$ for every integer $k$. In particular $\lambda(g^{-1}) = \lambda(g)^{-1} = \overline{\lambda(g)} = \overline{\lambda}(g)$.
   - (iii) $\lambda(g) \in \mu_{\operatorname{ord}(g)}$ and $\lambda(g)^{|G|} = 1$.
4. (Powers) For $\lambda \in \widehat{G}$ and an integer $k$, the power $\lambda^k$ in the group $\widehat{G}$ is the function with $\lambda^k(g) = \lambda(g)^k$ for all $g \in G$. In particular $\lambda^{|G|} = u_G$.
5. (Multiplication and conjugation are bijections) For $\lambda' \in \widehat{G}$, the map $\widehat{G} \to \widehat{G}$ sending $\lambda$ to $\lambda'\lambda$ is a bijection. The map $\widehat{G} \to \widehat{G}$ sending $\lambda$ to $\overline{\lambda}$ is a bijection and is its own inverse. Hence, for an abelian group $A$ written additively and a function $F : \widehat{G} \to A$,
   $$
   \begin{aligned}
   \sum_{\lambda \in \widehat{G}} F(\lambda'\lambda) &= \sum_{\lambda \in \widehat{G}} F(\lambda), \\
   \sum_{\lambda \in \widehat{G}} F(\overline{\lambda}) &= \sum_{\lambda \in \widehat{G}} F(\lambda).
   \end{aligned}
   $$
6. (Trivial group) If $G = \{e\}$, then $\widehat{G} = \{u_G\}$.
:::

## 직관

1차원 지표는 군 $G$에서 $\mathbb{C}^{\times}$로의 준동형입니다. 두 준동형을 점마다 곱하면 다시 준동형이고, 이것은 값이 놓인 $\mathbb{C}^{\times}$가 곱셈에 대해 아벨군이기 때문입니다. 그래서 준동형 전체가 다시 군이 되고, 이것이 지표군 $\widehat{G}$입니다. 항등원은 모든 값이 $1$인 함수이고, 값이 모두 절댓값 $1$인 복소수라서 역수가 곧 켤레이므로 역원은 켤레 $\overline{\lambda}$입니다.

$\widehat{G}$의 원소의 개수가 $|G|$라는 것은 표현론에서 이미 얻은 것입니다. 아벨군의 기약 지표는 모두 1차원 지표이고 기약 지표는 $|G|$개입니다. 이 항목은 그 집합에 군의 구조를 얹은 것이고, 새로 증명하는 것은 거의 없습니다.

(5)는 이 단원의 계산에서 가장 자주 쓰는 도구입니다. $\widehat{G}$ 위의 합에서 $\lambda$를 $\lambda'\lambda$나 $\overline{\lambda}$로 바꾸어도 합이 변하지 않습니다. 둘 다 $\widehat{G}$의 원소를 빠짐없이 한 번씩 다시 늘어놓을 뿐이기 때문입니다. $G$ 위의 합에서 $g$를 $hg$로 바꾸어도 되는 것과 같은 이치이고, 실제로 증명도 그 사실을 군 $\widehat{G}$에 쓰는 것입니다.

## 증명

:::idea
군 공리는 1차원 지표의 곱과 켤레가 다시 1차원 지표라는 것에서 나오고, 나머지 공리는 값마다 $\mathbb{C}$의 계산입니다. 원소의 개수는 유한 아벨군의 지표 항목에서 옮겨 옵니다. 값의 성질은 준동형의 성질과 $a^{|G|} = e$입니다. 거듭제곱은 "$g$에서의 값을 읽는 함수"가 $\widehat{G}$에서 $\mathbb{C}^{\times}$로의 준동형이라는 것으로 얻습니다.
:::

:::hint
- 1차원 지표의 곱과 켤레, $\lambda\overline{\lambda} = u_G$는 [[linear-characters|1차원 지표]]의 (5)입니다.
- 아벨군의 기약 지표 전체가 1차원 지표 전체이고 원소가 $|G|$개라는 것은 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)입니다.
- 유한군 위의 합에서 $g$를 $hg$나 $g^{-1}$로 바꾸어도 된다는 것은 [[sums-over-a-finite-group|유한군 위의 합]]의 (1), (2)입니다.
:::

:::proof
$\mathbb{C}^G$의 두 원소가 같은 것은 정확히 모든 $g \in G$에서 값이 같을 때이다([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]). 아래에서 이것을 "값마다 비교한다"고 줄여 쓴다.

**1의 증명.** $\lambda, \lambda' \in \widehat{G}$이면 [[linear-characters|1차원 지표]]의 (5)에 의해 $\lambda\lambda'$과 $\overline{\lambda}$는 $G$의 1차원 지표이므로 $\widehat{G}$의 원소이다. 따라서 점마다 곱은 $\widehat{G}$ 위의 연산이다. 군의 공리를 차례로 확인한다([[group|군]]).

- (결합) $\lambda, \lambda', \lambda'' \in \widehat{G}$와 $g \in G$에서 $\bigl((\lambda\lambda')\lambda''\bigr)(g) = \bigl(\lambda(g)\lambda'(g)\bigr)\lambda''(g) = \lambda(g)\bigl(\lambda'(g)\lambda''(g)\bigr) = \bigl(\lambda(\lambda'\lambda'')\bigr)(g)$이다. 가운데 등호는 체 $\mathbb{C}$의 곱셈의 결합법칙이다([[complex-field|복소수체]]의 (1)). 값마다 비교해 $(\lambda\lambda')\lambda'' = \lambda(\lambda'\lambda'')$이다.
- (교환) 같은 방법으로 $\mathbb{C}$의 곱셈의 교환법칙에서 $\lambda\lambda' = \lambda'\lambda$이다.
- (항등원) 1차원 지표의 (5)에 의해 $u_G$는 1차원 지표이므로 $u_G \in \widehat{G}$이고, 모든 $\lambda \in \widehat{G}$에서 $u_G\lambda = \lambda$이다. 교환에 의해 $\lambda u_G = \lambda$이다.
- (역원) 1차원 지표의 (5)에 의해 $\lambda\overline{\lambda} = u_G$이고, 교환에 의해 $\overline{\lambda}\lambda = u_G$이다.

따라서 $\widehat{G}$는 아벨군이고, 항등원은 $u_G$, $\lambda$의 역원은 $\overline{\lambda}$이다.

**2의 증명.** $G$가 아벨군이므로 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (2)에 의해 $\operatorname{Irr}(G)$는 $G$의 1차원 지표 전체의 집합, 곧 $\widehat{G}$이고, $G$의 1차원 지표는 정확히 $|G|$개이다. $u_G \in \widehat{G}$는 (1)에서 보았다.

**3의 증명.** (i) $\lambda$는 $G$에서 $\mathbb{C}^{\times}$로의 준동형이므로 [[group-homomorphism|군 준동형]]의 (1)에 의해 $\lambda(e) = 1$이고, 값이 $\mathbb{C}^{\times} = \mathbb{C} - \{0\}$에 있으므로 $\lambda(g) \ne 0$이다. 1차원 지표의 (4)에 의해 $\lambda(g) \in \mathbb{T}$이고, $\mathbb{T}$의 정의에 의해 $|\lambda(g)| = 1$이다.

(ii) 군 준동형의 (3)에 의해 모든 정수 $k$에서 $\lambda(g^k)$는 군 $\mathbb{C}^{\times}$에서의 거듭제곱 $\lambda(g)^k$이고, $\lambda(g) \ne 0$이므로 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (2)에 의해 이것은 복소수의 거듭제곱 $\lambda(g)^k$와 같다. 1차원 지표의 (4)에 의해 $\lambda(g^{-1}) = \lambda(g)^{-1} = \overline{\lambda(g)}$이고, 1차원 지표 항목의 켤레의 정의에 의해 $\overline{\lambda(g)} = \overline{\lambda}(g)$이다.

(iii) 1차원 지표의 (4)를 $m = \operatorname{ord}(g)$에 써서 $\lambda(g) \in \mu_{\operatorname{ord}(g)}$이다. [[order-divides-group-order|위수는 군의 위수를 나눈다]]의 (2)에 의해 $g^{|G|} = e$이므로, (ii)와 (i)에 의해 $\lambda(g)^{|G|} = \lambda(g^{|G|}) = \lambda(e) = 1$이다.

**4의 증명.** $g \in G$를 하나 정하고, $\lambda \in \widehat{G}$에서의 값이 $\lambda(g)$인 함수 $\varepsilon_g : \widehat{G} \to \mathbb{C}^{\times}$를 생각한다((3)의 (i)에 의해 값이 $\mathbb{C}^{\times}$에 있다). 점마다 곱의 정의에 의해 $\varepsilon_g(\lambda\lambda') = \lambda(g)\lambda'(g) = \varepsilon_g(\lambda)\varepsilon_g(\lambda')$이므로 $\varepsilon_g$는 군 $\widehat{G}$에서 군 $\mathbb{C}^{\times}$로의 준동형이다. 군 준동형의 (3)에 의해 모든 정수 $k$에서 $\lambda^k(g) = \varepsilon_g(\lambda^k) = \varepsilon_g(\lambda)^k = \lambda(g)^k$이다. 오른쪽은 군 $\mathbb{C}^{\times}$에서의 거듭제곱이고, 복소수의 거듭제곱의 (2)에 의해 복소수의 거듭제곱과 같다. $g$는 아무것이었으므로 첫 문장이 성립한다. $k = |G|$이면 (3)의 (iii)에 의해 모든 $g$에서 $\lambda^{|G|}(g) = 1 = u_G(g)$이고, 값마다 비교해 $\lambda^{|G|} = u_G$이다.

**5의 증명.** (2)에 의해 $\widehat{G}$는 유한집합이고, (1)에 의해 군이다. $\lambda'\lambda$를 보내는 함수는 $\overline{\lambda'}\mu$를 보내는 함수를 역함수로 갖는다: (1)의 결합과 역원에 의해 $\overline{\lambda'}(\lambda'\lambda) = (\overline{\lambda'}\lambda')\lambda = \lambda$이고 $\lambda'(\overline{\lambda'}\mu) = \mu$이다. 따라서 전단사이다. 켤레를 보내는 함수는 [[complex-conjugate|켤레복소수]]의 (1)의 $\overline{\overline{z}} = z$를 값마다 써서 $\overline{\overline{\lambda}} = \lambda$이므로, 자기 자신이 역함수이고 전단사이다.

합의 두 등식은 [[sums-over-a-finite-group|유한군 위의 합]]의 (1)과 (2)를 유한군 $\widehat{G}$와 함수 $F$에 쓴 것이다. 첫째는 (1)에서 $h = \lambda'$, $k$를 항등원 $u_G$로 둔 것이고, 둘째는 (2)의 $\sum_{\lambda} F(\lambda^{-1}) = \sum_{\lambda} F(\lambda)$에 (1)의 $\lambda^{-1} = \overline{\lambda}$를 넣은 것이다.

**6의 증명.** $G = \{e\}$이면 $|G| = 1$이므로 (2)에 의해 $\widehat{G}$는 원소가 하나인 집합이고 $u_G$를 원소로 갖는다. 따라서 $\widehat{G} = \{u_G\}$이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 셋인 순환군의 지표군]
$G = \mathbb{Z}_3$이면 [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (iii)에 의해 $\widehat{G} = \operatorname{Irr}(\mathbb{Z}_3) = \{\lambda_0, \lambda_1, \lambda_2\}$이고 $\lambda_k([j]) = \omega_3^{jk}$입니다. 점마다 곱으로 $(\lambda_1\lambda_1)([j]) = \omega_3^{j}\omega_3^{j} = \omega_3^{2j} = \lambda_2([j])$이므로 군 $\widehat{G}$에서 $\lambda_1^2 = \lambda_2$입니다. 또 $\lambda_1\lambda_2 = \lambda_0 = u_G$이므로 $\lambda_1$의 역원은 $\lambda_2$이고, (1)에 의해 이것은 $\overline{\lambda_1}$이어야 합니다. 실제로 $\omega_3 \in \mathbb{T}$이므로 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{\omega_3^{j}} = (\omega_3^{j})^{-1} = \omega_3^{-j} = \omega_3^{2j}$입니다. (4)에 의해 $\lambda_1^3 = u_G$이고, $\lambda_1^3([j]) = \omega_3^{3j} = 1$과 맞습니다.
:::

:::counterexample[원소가 셋인 집합의 대칭군에서는 1차원 지표가 둘뿐이다]
지표군은 유한 아벨군에서만 정의했습니다. 아벨군이 아닌 유한군에서도 1차원 지표의 곱과 켤레는 1차원 지표이지만([[linear-characters|1차원 지표]]의 (5)), (2)의 개수는 성립하지 않을 수 있습니다. $X$가 원소를 $3$개 갖는 집합이면 [[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (4)에 의해 $S_X$의 1차원 지표는 정확히 $u_{S_X}$와 $\iota \circ \operatorname{sgn}$ 둘이고, [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|S_X| = 3! = 6$입니다. 1차원 지표가 $2$개, 원소가 $6$개이므로 (2)의 등식 "1차원 지표의 개수 $= |G|$"가 깨집니다. (2)의 증명에서 아벨군이라는 가정은 기약 지표가 모두 1차원 지표라는 데 쓰였습니다.
:::

## 확인 질문

:::check[$\lambda \in \widehat{G}$이면 $\lambda$의 역원 $\overline{\lambda}$를 $\lambda$의 거듭제곱으로 쓸 수 있는가?]
있습니다. (4)에 의해 $\lambda^{|G|} = u_G$이므로 $\lambda \cdot \lambda^{|G| - 1} = u_G$이고, 군에서 역원은 하나뿐이므로 $\overline{\lambda} = \lambda^{-1} = \lambda^{|G| - 1}$입니다. $|G| = 1$이면 $\lambda = u_G$이고 $\lambda^0 = u_G = \overline{u_G}$입니다.
:::

:::check[(5)의 첫 등식에서 $\lambda' = u_G$이면 무엇이 되는가?]
$u_G\lambda = \lambda$이므로 양변이 같은 합이 되어 아무것도 말하지 않습니다. 쓸모가 있는 것은 $\lambda' \ne u_G$일 때이고, 다음 항목의 직교 관계를 이렇게 증명하는 길도 있습니다.
:::

:::check[$G$가 아벨군이고 $\lambda, \lambda' \in \widehat{G}$에서 $\lambda(g) = \lambda'(g)$가 모든 $g$에서 성립하면 $\lambda = \lambda'$인가?]
그렇습니다. $\widehat{G}$의 원소는 $\mathbb{C}^G$의 원소, 곧 $G$에서 $\mathbb{C}$로의 함수이고, 두 함수는 모든 점에서 값이 같으면 같습니다. 지표군의 원소를 표현이 아니라 함수로 정의했기 때문에 따로 증명할 것이 없습니다.
:::
