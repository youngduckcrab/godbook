---
title: A₄ 의 지표표
title_en: Character Table of A₄
aliases: [A4 의 지표표, 교대군 A₄ 의 지표표, A₄ 의 켤레류, A₄ 의 기약 지표, character table of A4, character table of the alternating group on four letters]
kind: proposition
field: group-theory
msc: ["20C15", "20C30"]
level: undergrad
summary: 네 문자의 교대군 A₄ 의 켤레류는 항등치환, 두 호환의 곱 셋, 길이 3 인 순환치환 넷씩 두 묶음의 넷이다. (1 2 3) 과 (1 3 2) 는 S₄ 에서는 켤레이지만 A₄ 에서는 켤레가 아니다. 기약 지표는 몫군 A₄/V 에서 오는 1차원 지표 셋과 순열 지표에서 자명한 지표를 뺀 3차원 지표 하나이고, 1 + 1 + 1 + 9 = 12 로 이것이 전부이다.
requires: [set, finite-set, number-of-elements-is-unique, injective-surjective-bijective, group, power-in-a-group, order-of-an-element, complex-field, complex-conjugate, unit-circle-parametrization, roots-of-unity, symmetric-group, cycle-permutation, cycle-type-of-a-permutation, conjugacy-classes-of-symmetric-group, alternating-group, three-cycles-are-conjugate-in-alternating-group, conjugacy-class, stabilizer-and-fixed-points, permutation-representation, representation-of-a-group, representation-examples, irreducible-representation, character-of-a-representation, class-function, irreducible-characters, regular-representation-decomposition, column-orthogonality, linear-characters, linear-characters-and-commutator-subgroup, doubly-transitive-actions]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "12장 Examples, 12.2절 Character Table of Some Groups, Example 12.9 (pp.58–59); 14장 Restriction of a Representation, 14.1절 Character Table of A5, Exercise 14.6, Remark (p.68)"
    checked: original
    note: "출처 Example 12.9(pp.58–59)는 A₄ 의 원소 열둘을 적고 \"We note that the 3 cycles are not conjugate to their inverses\" 라고 한 뒤, H = {1, (12)(34), (13)(24), (14)(23)} ≅ ℤ/2ℤ × ℤ/2ℤ 가 정규부분군이고 A₄/H ≅ ℤ/3ℤ 이므로 ℤ/3ℤ 의 1차원 표현 셋이 A₄ 로 끌어올려진다고 한다. 1 + 1 + 1 + n₄² = 12 에서 n₄ = 3 을 얻고, 넷째 지표의 값 a, b, c 를 앞의 세 지표와의 직교 관계 세 식으로 풀어 표를 적는다. 표의 열은 1, (12)(34), (123), (132) 와 크기 1, 3, 4, 4 이고 넷째 행은 3, −1, 0, 0 이다. 14.1절 끝의 Remark(p.68)는 Sₙ 의 지표의 값은 정수이지만 Aₙ 에서는 그렇지 않다며 \"check A4 and A5\" 라고 적는데, 이 항목의 λ₁ 의 값 ω 가 그 예이다. 이 항목의 (1)은 두 켤레류의 원소를 적고 (1 2 3) 과 (1 3 2) 가 켤레가 아님을 1차원 지표의 값으로 보이며, (2)는 넷째 지표를 직교 관계로 풀지 않고 순열 지표에서 자명한 지표를 뺀 것으로 직접 적는다. 이 항목의 V 가 출처의 H 이다. 반례 'S₄에서 켤레인 (1 2 3)과 (1 3 2)가 A₄에서는 켤레가 아니다' 의 A₄ 쪽은 위의 \"the 3 cycles are not conjugate to their inverses\" 와 같은 결론이고, S₄ 쪽은 Exercise 14.6(p.68)이 보이게 하는 \"every element of Sn is conjugate to its own inverse\" 의 n = 4 인 경우이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.8절 Character tables, examples (pp.40–41)"
    checked: original
    note: "출처 3.8절(pp.40–41)은 A₄ 가 정규부분군 ℤ₂ ⊕ ℤ₂ 를 갖고 몫이 ℤ₃ 이므로 1차원 표현이 셋이며, 켤레류가 모두 넷이므로 3차원 기약 표현이 하나 더 있다고 한다. 표는 열 Id, (123), (132), (12)(34), 크기 1, 4, 4, 3, 행 C, C_ǫ, C_ǫ², C3 이고 ǫ = exp(2πi/3) 이다. 마지막 행은 행의 직교 관계로 계산하거나, C3 을 정사면체의 회전으로 보아 (123), (132) 가 한 면에 수직인 축에 대한 120°, 240° 회전이고 (12)(34) 가 마주 보는 두 모서리에 수직인 축에 대한 180° 회전이라는 것으로 대각합을 계산할 수 있다고 적는다. 이 항목의 (2)의 표는 열의 순서만 다르고 같은 값이다(이 항목의 λ₁, λ₂ 가 출처의 C_ǫ, C_ǫ² 이다)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(Singh 12.11·12.12 의 출처 주장 대조, S₄ 의 θ 의 상과 핵을 진술 (2)로 올림)"
added: 2026-12-15
---

:::statement
$X = \{1, 2, 3, 4\}$이고, 교대군 $A_4 = A_X$, 항등치환 $i$, 그 부분집합 $C$, $D$와 부분군 $V = \{i\} \cup D$는 [[alternating-group|교대군]]의 (5), (6)의 것이다. 순환치환 $(a\ b\ c)$는 [[cycle-permutation|순환치환]], 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]]의 것이고, 이 항목에서 $\operatorname{cl}(a)$는 늘 군 $A_4$에서의 켤레류이다. $\omega = \omega_3$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. 표현과 지표, $u_G$는 [[representation-of-a-group|군의 표현]]과 [[character-of-a-representation|표현의 지표]], $\operatorname{Irr}(G)$와 지표표는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]], 1차원 지표는 [[linear-characters|1차원 지표]], 순열 표현 $(\mathbb{C}^X, \rho_X)$는 [[permutation-representation|순열 표현과 정칙 표현]], 고정점 전체 $X^\sigma$는 [[stabilizer-and-fixed-points|안정자와 고정점]]의 것이며, $A_4$는 $\sigma \cdot x = \sigma(x)$로 $X$에 작용한다.

$k = 0, 1, 2$마다 $\lambda_k((1\ 2\ 3)) = \omega^k$인 $A_4$의 1차원 지표를 $\lambda_k$로 쓴다([[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (5)에 의해 이것은 하나로 정해진다). 이 이름은 이 항목과 이 항목을 인용하는 항목에서 쓰고, [[representation-examples|표현의 예]]의 $\mathbb{Z}_n$ 위의 $\lambda_k$와는 정의역이 다른 함수이다.

1. (켤레류) $A_4$의 켤레류는 정확히
   $$
   \begin{aligned}
   &\{i\}, \qquad D, \\
   &\operatorname{cl}((1\ 2\ 3)) = \{(1\ 2\ 3), (1\ 4\ 2), \\
   &\qquad (1\ 3\ 4), (2\ 4\ 3)\}, \\
   &\operatorname{cl}((1\ 3\ 2)) = \{(1\ 3\ 2), (1\ 2\ 4), \\
   &\qquad (1\ 4\ 3), (2\ 3\ 4)\}
   \end{aligned}
   $$
   의 넷이고, 원소의 개수는 차례로 $1$, $3$, $4$, $4$이다. 특히 $(1\ 2\ 3)$과 $(1\ 3\ 2)$는 $A_4$에서 켤레가 아니다.
2. (기약 지표) $\chi = \chi_{\rho_X} - u_{A_4}$라 하면
   $$
   \operatorname{Irr}(A_4) = \{\lambda_0, \lambda_1, \lambda_2, \chi\}
   $$
   이고, 이 넷은 서로 다르며 $\lambda_0 = u_{A_4}$, $d_{\lambda_k} = 1$, $d_\chi = 3$이다. $A_4$의 1차원 지표는 정확히 $\lambda_0$, $\lambda_1$, $\lambda_2$이다. 지표표의 값은 다음과 같다(괄호 안은 켤레류의 원소의 개수이다).

   | | $\{i\}$ $(1)$ | $D$ $(3)$ | $\operatorname{cl}((1\ 2\ 3))$ $(4)$ | $\operatorname{cl}((1\ 3\ 2))$ $(4)$ |
   |---|---|---|---|---|
   | $\lambda_0$ | $1$ | $1$ | $1$ | $1$ |
   | $\lambda_1$ | $1$ | $1$ | $\omega$ | $\omega^2$ |
   | $\lambda_2$ | $1$ | $1$ | $\omega^2$ | $\omega$ |
   | $\chi$ | $3$ | $-1$ | $0$ | $0$ |
:::

:::english
Let $X = \{1, 2, 3, 4\}$; the alternating group $A_4 = A_X$, the identity $i$, its subsets $C$, $D$ and the subgroup $V = \{i\} \cup D$ are those of (5), (6) of the entry on the alternating group. Cycles, conjugacy classes $\operatorname{cl}(a)$ (always taken in the group $A_4$ in this entry), $\omega = \omega_3$, representations, characters and $u_G$, $\operatorname{Irr}(G)$ and the character table, $d_\chi$, one-dimensional characters, the permutation representation $(\mathbb{C}^X, \rho_X)$ and fixed-point sets $X^\sigma$ are those of the corresponding entries, and $A_4$ acts on $X$ by $\sigma \cdot x = \sigma(x)$.

For $k = 0, 1, 2$, let $\lambda_k$ be the one-dimensional character of $A_4$ with $\lambda_k((1\ 2\ 3)) = \omega^k$ (it is unique by (5) of the entry on one-dimensional characters and the commutator subgroup). These names are used in this entry and in entries citing it; this $\lambda_k$ has a different domain from the $\lambda_k$ on $\mathbb{Z}_n$ in the entry on examples of representations.

1. (Conjugacy classes) The conjugacy classes of $A_4$ are exactly $\{i\}$, $D$, $\operatorname{cl}((1\ 2\ 3)) = \{(1\ 2\ 3), (1\ 4\ 2), (1\ 3\ 4), (2\ 4\ 3)\}$ and $\operatorname{cl}((1\ 3\ 2)) = \{(1\ 3\ 2), (1\ 2\ 4), (1\ 4\ 3), (2\ 3\ 4)\}$, with $1$, $3$, $4$, $4$ elements. In particular $(1\ 2\ 3)$ and $(1\ 3\ 2)$ are not conjugate in $A_4$.
2. (Irreducible characters) With $\chi = \chi_{\rho_X} - u_{A_4}$, we have $\operatorname{Irr}(A_4) = \{\lambda_0, \lambda_1, \lambda_2, \chi\}$; these four are distinct, $\lambda_0 = u_{A_4}$, $d_{\lambda_k} = 1$ and $d_\chi = 3$. The one-dimensional characters of $A_4$ are exactly $\lambda_0$, $\lambda_1$, $\lambda_2$. On $\{i\}$, $D$, $\operatorname{cl}((1\ 2\ 3))$, $\operatorname{cl}((1\ 3\ 2))$ the rows take the values $(1, 1, 1, 1)$, $(1, 1, \omega, \omega^2)$, $(1, 1, \omega^2, \omega)$, $(3, -1, 0, 0)$ for $\lambda_0$, $\lambda_1$, $\lambda_2$, $\chi$.
:::

## 직관

$A_4$는 정사면체를 돌리는 회전들과 같은 모양의 군입니다. 한 꼭짓점과 마주 보는 면의 중심을 잇는 축으로 $120^\circ$ 돌리는 것과 $240^\circ$ 돌리는 것은, 거울에 비추지 않고 회전만으로는 서로 옮길 수 없습니다. 오른나사와 왼나사를 돌려서 같게 만들 수 없는 것과 같습니다. 그래서 $S_4$에서는 한 켤레류인 길이 $3$인 순환치환 여덟이 $A_4$에서는 넷씩 두 켤레류로 갈라집니다.

1차원 지표는 $V$ 위에서 $1$이므로 몫군 $A_4/V$(원소 셋인 순환군)의 지표이고, $(1\ 2\ 3)$에서의 값이 $1$, $\omega$, $\omega^2$ 가운데 하나로 정해집니다. 두 켤레류가 갈라진 것이 바로 여기서 보입니다. $\lambda_1$은 $(1\ 2\ 3)$에서 $\omega$, $(1\ 3\ 2)$에서 $\omega^2$로 값이 달라, 두 원소가 켤레일 수 없습니다. 남은 $12 - 3 = 9 = 3^2$은 네 점의 순열 표현에서 자명한 부분을 뺀 $3$차원 표현의 몫입니다.

## 증명

:::idea
(1)은 켤레를 순환치환의 문자를 바꿔 쓰는 것으로 계산해 각 켤레류가 적어도 적은 원소를 갖는다는 것을 보이고, 위수와 1차원 지표의 값으로 서로 다른 켤레류임을 보입니다. (2)는 1차원 지표 셋과 이중 추이적 작용에서 오는 $3$차원 기약 지표를 얻고 차원의 제곱의 합으로 마칩니다.
:::

:::hint
- $\pi(a_1\ a_2\ a_3)\pi^{-1} = (\pi(a_1)\ \pi(a_2)\ \pi(a_3))$는 [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)의 (iii)에서 $h = \pi^{-1}$로 둔 것입니다.
- 1차원 지표는 류함수이므로 켤레인 두 원소에서 값이 같습니다([[linear-characters|1차원 지표]]의 (4)).
:::

:::proof
**켤레의 식.** $\pi \in S_4$라 하자. [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)을 $Y = X$, $h = \pi^{-1}$에 쓰면 $\Phi_h(\sigma) = \pi \sigma \pi^{-1}$은 군 $S_4$의 동형사상이고, 서로 다른 $a_1, \dots, a_k$에서 $\pi (a_1\ \cdots\ a_k) \pi^{-1} = (\pi(a_1)\ \cdots\ \pi(a_k))$이다. 동형사상이므로 $\pi (a\ b)(c\ d) \pi^{-1} = (\pi(a)\ \pi(b))(\pi(c)\ \pi(d))$이다. 또 $(\pi\sigma\pi^{-1})^{-1} = \pi\sigma^{-1}\pi^{-1}$이다.

**1의 증명.** [[conjugacy-class|켤레류]]의 (3)에 의해 $\operatorname{cl}(i) = \{i\}$이다. $D$의 세 원소 $(1\ 2)(3\ 4)$, $(1\ 3)(2\ 4)$, $(1\ 4)(2\ 3)$을 $\pi$로 두고 켤레의 식을 쓰면 $(1\ 2\ 3)$은 차례로
$$
\begin{aligned}
(2\ 1\ 4) &= (1\ 4\ 2), \\
(3\ 4\ 1) &= (1\ 3\ 4), \\
(4\ 3\ 2) &= (2\ 4\ 3)
\end{aligned}
$$
로 간다(등호는 [[cycle-permutation|순환치환]]의 (3)으로 돌려 적은 것이다). 따라서 $\{(1\ 2\ 3), (1\ 4\ 2), (1\ 3\ 4), (2\ 4\ 3)\} \subseteq \operatorname{cl}((1\ 2\ 3))$이다. 켤레의 식의 마지막 등식과 순환치환의 (1)의 역원 $(a\ b\ c)^{-1} = (c\ b\ a) = (a\ c\ b)$에 의해, 이 네 원소의 역원 $(1\ 3\ 2)$, $(1\ 2\ 4)$, $(1\ 4\ 3)$, $(2\ 3\ 4)$는 $\operatorname{cl}((1\ 3\ 2))$의 원소이다. 또 $\pi = (1\ 2\ 3)$과 $\pi = (1\ 3\ 2)$로 두면 $(1\ 2)(3\ 4)$는 차례로 $(2\ 3)(1\ 4)$, $(3\ 1)(2\ 4)$로 가므로 $D \subseteq \operatorname{cl}((1\ 2)(3\ 4))$이다.

[[alternating-group|교대군]]의 (5)에 의해 $C$의 원소는 위수가 $3$, $D$의 원소는 위수가 $2$이고, 켤레류의 (4)에 의해 켤레인 원소는 위수가 같다. 따라서 $\operatorname{cl}((1\ 2)(3\ 4)) \subseteq D$이고 $\operatorname{cl}((1\ 2)(3\ 4)) = D$이며, 길이 $3$인 순환치환의 켤레류는 $C$에 들어 있다.

[[linear-characters-and-commutator-subgroup|1차원 지표와 교환자 부분군]]의 (5)에 의해 $\lambda_1((1\ 2\ 3)) = \omega$이고 $\lambda_1((1\ 3\ 2)) = \omega^2$이다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\operatorname{ord}(\omega) = 3$이므로 $\omega \ne 1$이고, $\omega^2 = \omega$이면 $\omega = 1$이 되므로 $\omega \ne \omega^2$이다. [[linear-characters|1차원 지표]]의 (4)에 의해 $\lambda_1$은 류함수이므로 $(1\ 2\ 3)$과 $(1\ 3\ 2)$는 켤레가 아니고, 켤레류의 (1)에 의해 $\operatorname{cl}((1\ 2\ 3))$과 $\operatorname{cl}((1\ 3\ 2))$는 서로소이다. 교대군의 (5)에 의해 $C$는 서로 다른 여덟 원소이고 앞에서 적은 두 네 원소 집합의 합집합이다. 두 켤레류는 $C$에 들어 있고 서로소이며 각각 적은 네 원소를 포함하므로, 둘 다 정확히 적은 네 원소이다. 네 집합 $\{i\}$, $D$, 두 켤레류의 합집합은 교대군의 (5)에 의해 $A_4$이고, 켤레류의 (1)에 의해 켤레류는 이 넷뿐이다.

**2의 증명.** 1차원 지표와 교환자 부분군의 (5)에 의해 $\lambda_0$, $\lambda_1$, $\lambda_2$는 하나씩 정해지고, $V$의 모든 원소에서 $1$이며 $\lambda_k((1\ 3\ 2)) = \omega^{2k}$이다. $u_{A_4}$는 1차원 지표이고 $(1\ 2\ 3)$에서 $1 = \omega^0$이므로 $\lambda_0 = u_{A_4}$이다. 1 의 거듭제곱근의 (1)에 의해 $1$, $\omega$, $\omega^2$는 서로 다르므로 세 1차원 지표는 서로 다르다. 1차원 지표의 (3)에 의해 이들은 $\operatorname{Irr}(A_4)$의 원소이고 $d = 1$이다. 류함수이므로 (1)의 켤레류 위에서 값은 $\{i\}$와 $D$에서 $1$, $\operatorname{cl}((1\ 2\ 3))$에서 $\omega^k$, $\operatorname{cl}((1\ 3\ 2))$에서 $\omega^{2k}$이고, $\omega^3 = 1$이므로 $k = 2$에서 $\omega^4 = \omega$이다.

$X$의 원소는 넷이므로 [[doubly-transitive-actions|이중 추이적 작용과 기약 표현]]의 (5)에 의해 $A_X$의 작용에서 그 (4)의 결론이 성립한다. 곧 $\chi \in \operatorname{Irr}(A_4)$, $d_\chi = 3$이고 $\chi(\sigma) = \iota(|X^\sigma| - 1)$이다. $i$는 네 점을 고정하고, $(1\ 2)(3\ 4)$는 $1$, $2$, $3$, $4$를 차례로 $2$, $1$, $4$, $3$으로 보내 고정점이 없으며, $(1\ 2\ 3)$과 $(1\ 3\ 2)$는 $4$만 고정한다([[stabilizer-and-fixed-points|안정자와 고정점]]의 정의). 따라서 $\chi$의 값은 $3$, $-1$, $0$, $0$이다.

$\chi(i) = 3$은 1차원 지표의 값 $1$과 다르므로 네 지표는 서로 다르고, $d$의 제곱의 합은 $1 + 1 + 1 + 9 = 12 = |A_4|$이다. [[regular-representation-decomposition|정칙 표현의 분해]]의 (4)에 의해 이 넷이 $\operatorname{Irr}(A_4)$ 전체이다. 1차원 지표의 (3)에 의해 1차원 지표 전체는 $d_\chi = 1$인 것, 곧 $\lambda_0$, $\lambda_1$, $\lambda_2$이다. $\blacksquare$
:::

## 예시와 반례

:::example[A₄의 1차원 지표 둘의 직교 확인]
[[class-function|류함수와 그 내적]]의 (5)와 (1)의 크기로 $\langle \lambda_1, \lambda_2 \rangle_{A_4}$를 계산합니다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\overline{\omega} = \omega^{-1} = \omega^2$, $\overline{\omega^2} = \omega$이므로
$$
\begin{aligned}
&\langle \lambda_1, \lambda_2 \rangle_{A_4} \\
&\quad = \tfrac{1}{12}\bigl(1 + 3 + 4\,\omega \cdot \omega + 4\,\omega^2 \cdot \omega^2\bigr) \\
&\quad = \tfrac{1}{12}(4 + 4\omega^2 + 4\omega) = 0
\end{aligned}
$$
입니다. 마지막 등호는 [[roots-of-unity|1 의 거듭제곱근]]의 (6)의 $1 + \omega + \omega^2 = 0$입니다. 또 [[linear-characters|1차원 지표]]의 (5)에 의해 $\lambda_1\lambda_1$은 $(1\ 2\ 3)$에서 $\omega^2$인 1차원 지표이므로 $\lambda_1\lambda_1 = \lambda_2$입니다.
:::

:::counterexample[S₄에서 켤레인 (1 2 3)과 (1 3 2)가 A₄에서는 켤레가 아니다]
$(1\ 2\ 3)$과 $(1\ 3\ 2)$는 둘 다 길이 $3$인 순환치환이라 순환형이 같으므로 [[conjugacy-classes-of-symmetric-group|대칭군의 켤레류]]의 (1)에 의해 $S_4$에서 켤레입니다. 예컨대 $(2\ 3)(1\ 2\ 3)(2\ 3)^{-1} = (1\ 3\ 2)$입니다. 그러나 (1)에 의해 $A_4$에서는 켤레가 아닙니다. 곧 $S_4$에서 $(1\ 2\ 3)$을 $(1\ 3\ 2)$로 옮기는 원소는 모두 홀치환입니다. [[three-cycles-are-conjugate-in-alternating-group|교대군에서 길이 3인 순환치환의 켤레]]의 (1)이 "$\pi\rho\pi^{-1} = \mu$이거나 $\pi\rho^{-1}\pi^{-1} = \mu$"라고 두 갈래로 진술하는 것이 이 때문이고, 원소가 다섯 이상인 집합에서는 그 (2)처럼 한 갈래로 됩니다.
:::

## 역사와 맥락

Singh 의 강의록은 길이 $3$인 순환치환이 그 역원과 켤레가 아니라고 적고, 몫군 $A_4/H \cong \mathbb{Z}/3\mathbb{Z}$의 1차원 표현 셋을 끌어올린 뒤 넷째 지표의 값을 직교 관계로 풀어 표를 얻습니다. Etingof 등의 교재는 같은 표를 적고, 넷째 행을 정사면체의 회전으로 실현한 $3$차원 표현의 대각합으로도 계산할 수 있다고 덧붙입니다.

## 확인 질문

:::check[$\chi((2\ 4\ 3))$와 $\lambda_1((2\ 4\ 3))$은 무엇인가?]
$(2\ 4\ 3) \in \operatorname{cl}((1\ 2\ 3))$이므로 표에서 $\chi((2\ 4\ 3)) = 0$, $\lambda_1((2\ 4\ 3)) = \omega$입니다. $\chi$의 값은 고정점 $\{1\}$의 개수에서 $1$을 뺀 것으로도 바로 확인됩니다.
:::

:::check[$A_4$의 지표표의 열 $D$에서 값의 제곱의 합은 무엇인가?]
$1 + 1 + 1 + (-1)^2 = 4$입니다. [[column-orthogonality|열 직교 관계]]의 (2)에 의해 이것은 $(1\ 2)(3\ 4)$의 $A_4$에서의 중심화 부분군의 원소의 개수입니다. [[conjugacy-class|켤레류]]의 (2)에 의해 켤레류 $D$의 원소의 개수 $3$이 그 부분군의 $A_4$에서의 잉여류의 개수이므로, 중심화 부분군의 원소의 개수가 $12/3 = 4$라는 것과도 맞습니다.
:::
