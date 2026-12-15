---
title: 1차원 지표
title_en: One-Dimensional Characters
aliases: [1차원 표현의 지표, 함수의 점마다 곱, 부호 지표, one-dimensional character, linear character, character of a one-dimensional representation]
kind: definition
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군 G 에서 곱셈군 ℂ^× 로의 군 준동형을 G 의 1차원 지표라 한다. 1차원 지표는 정확히 1차원 표현의 지표이고, 기약 지표 가운데 항등원에서의 값이 1 인 것이다. 값은 1 의 거듭제곱근이고 역원에서의 값은 켤레이며, 두 1차원 지표의 점마다 곱과 1차원 지표의 켤레도 1차원 지표이다. 대칭군의 부호는 1차원 지표이다.
requires: [group, group-homomorphism, order-of-an-element, recursion-theorem, subset-of-finite-set, complex-field, complex-conjugate, unit-circle-parametrization, roots-of-unity, complex-orthonormal-examples, sign-of-a-permutation, symmetric-group, function-space-on-a-finite-set, representation-of-a-group, representation-examples, intertwining-map, irreducible-representation, permutation-representation, permutation-representation-splits, character-of-a-representation, character-of-permutation-representation, class-function, irreducible-characters, regular-representation-decomposition]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "2장 Representation of a Group, Example 2.17, Exercise 2.19 (p.14); 2.1절 Commutator Subgroup and One Dimensional Representations, Exercise 2.24 앞의 정의 (p.15); 5장 Representation Theory of Finite Abelian Groups over C, Exercise 5.6, Exercise 5.7 (2) (p.26); 21장 Representations of a Semidirect Product - Wigner’s Little Group Method, 첫 문단 (p.97)"
    checked: original
    note: "출처 Exercise 2.19(p.14)는 \"A representation of dimension 1 is a map ρ : G → k*\" 라 적는다. 2.1절(p.15)은 \"Let Ĝ be the set of all one-dimensional representations of G over C, i.e., the set of all group homomorphisms from G to C*\" 로 군 준동형 G → ℂ* 를 1차원 표현이라 부르고 χ 로 쓰며, χ1, χ2 ∈ Ĝ 의 곱을 (χ1χ2)(g) = χ1(g)χ2(g) 로 정하고 Exercise 2.24 에서 Ĝ 가 아벨군임을 묻는다. 이 항목은 같은 준동형을 1차원 지표라 부르고, 그것이 1차원 표현의 지표라는 것을 (2)로, 점마다 곱을 (5)로 둔다. Ĝ 와 그 군 구조는 싣지 않는다. Exercise 5.6(p.26)은 군 준동형 χ : G → ℂ* 에서 |χ(g)| = 1 이고 χ(g) 가 1 의 거듭제곱근임을 묻는다. 이 항목의 (4)가 이것이고, 증명은 χ(g)^{ord g} = χ(g^{ord g}) = 1 에서 바로 얻는다. 21장(p.97)은 아벨 정규부분군 A 에 대해 Â 를 \"the set of all characters (equivalently 1-dim irreducible representations) of A\" 라 부른다. Example 2.17(p.14)은 \"One-dimensional representation is always irreducible\" 이라 적는다. 이 항목의 (3)의 첫 문장이 이것이다. 예시 'ℤ₄의 1차원 지표 하나로 본 (4)와 (5)' 의 λ([j]) = ω₄^j 는 Exercise 5.7 (2)(p.26)의 χ₁(r) = e^{2πir/n} 을 n = 4 로 둔 것과 같은 대상이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "1.3절 Representations, Corollary 1.18 뒤의 Remark (p.9); 3.3절 Examples, 1번과 2번 (p.35)"
    checked: original
    note: "출처 1.3절의 Remark(p.9)는 \"a 1-dimensional representation of any algebra is automatically irreducible\" 라 적는다. 이 항목의 (3)의 첫 문장이 군의 경우의 이것이다. 3.3절 Examples 의 1번(p.35)은 유한 아벨군의 기약 표현을 ρ : G → ℂ^× 로 보고 \"if ρ1, ρ2 : G → C× are irreducible representations then so are ρ1(g)ρ2(g) and ρ1(g)^{−1}\" 라 적으며, 그 전체 G∨ 를 \"the dual or character group of G\" 라 부른다. 이 항목의 (5)는 아벨군이 아닌 G 에서도 점마다 곱과 켤레가 1차원 지표임을 진술하고, 켤레가 역수와 같다는 것은 (4)이다. 2번(p.35)은 S₃ 의 1차원 표현으로 자명한 표현 C+ 와 \"the sign representation C− given by ρ(σ) = (−1)^σ\" 를 든다. (6)이 아무 유한집합 X 의 S_X 에서의 이것이다. 같은 2번(p.35)이 이어서 적는 S₃ 의 2차원 기약 표현은 반례 'S₃의 2차원 기약 지표는 1차원 지표가 아니다' 의 표현과 같은 대상이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. Singh Ex 2.23 (5) 의 D_n 오류 원문 확인, 7단원이 쓸 진술(아벨군 (5), 교환자 (6))을 더했다."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 군 준동형은 [[group-homomorphism|군 준동형]], 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]]의 것이다. 곱셈군 $\mathbb{C}^{\times}$와 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 (1), (2)의 것이고, 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]], $\mu_m$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이다. 표현과 그 차원은 [[representation-of-a-group|군의 표현]], $1$차원 표현이 정하는 준동형과 부호 표현은 [[representation-examples|표현의 예]]의 (2), (3), 표현의 동형 $\cong$은 [[intertwining-map|얽힘 사상과 표현의 동형]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$와 $u_G$는 [[character-of-a-representation|표현의 지표]], 류함수는 [[class-function|류함수와 그 내적]], $\operatorname{Irr}(G)$는 [[irreducible-characters|기약 지표 전체]], $d_\chi$는 [[regular-representation-decomposition|정칙 표현의 분해]]의 것이다. $\mathbb{C}^G$와 그 연산, $\mathbb{C}^1$은 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]에서 $F = \mathbb{C}$로 둔 것이고, 값으로 정한 함수는 [[recursion-theorem|재귀 정리]]의 (1)의 것이다. 부호 $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]]의 것이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

**점마다 곱과 켤레.** $f_1, f_2 \in \mathbb{C}^G$이면 $g \in G$에서의 값이 $f_1(g)f_2(g)$인 함수를 $f_1 f_2 \in \mathbb{C}^G$로 쓰고, $g$에서의 값이 $\overline{f_1(g)}$인 함수를 $\overline{f_1} \in \mathbb{C}^G$로 쓴다.

**1차원 지표.** 군 $G$에서 곱셈군 $\mathbb{C}^{\times}$로의 군 준동형 $\lambda : G \to \mathbb{C}^{\times}$를 $G$의 **1차원 지표**(one-dimensional character)라 한다. $\mathbb{C}^{\times} = \mathbb{C} - \{0\}$이므로 $\lambda$의 값은 모두 $\mathbb{C}$의 원소이고, 같은 함수를 $G$에서 $\mathbb{C}$로의 함수, 곧 $\mathbb{C}^G$의 원소로도 본다. $G$의 1차원 지표 전체의 집합에는 기호를 두지 않고 "$G$의 1차원 지표 전체"라 부른다. 이름의 "1차원"은 아래 (2)의 $1$차원 표현의 차원을 가리킨다.

다음이 성립한다.

1. (함수로 판정) $f \in \mathbb{C}^G$가 $G$의 1차원 지표인 것은 정확히 $f(e) = 1$이고 모든 $g, h \in G$에서 $f(gh) = f(g)f(h)$일 때이다.
2. ($1$차원 표현의 지표) $(V, \rho)$가 $G$의 $1$차원 표현이면 $\chi_V$는 $G$의 1차원 지표이고, 표현의 예의 (2)의 (ii)로 이 표현이 정하는 준동형 $\lambda$와 같다. 거꾸로 $\lambda$가 $G$의 1차원 지표이면, $g$에서의 값이 $\lambda(g)\,i_{\mathbb{C}^1}$인 $\rho$에 대하여 $(\mathbb{C}^1, \rho)$는 $G$의 $1$차원 표현이고 그 지표는 $\lambda$이다. $G$의 두 $1$차원 표현 $(V, \rho)$, $(W, \rho')$에 대하여 $(V, \rho) \cong (W, \rho')$인 것은 정확히 $\chi_V = \chi_W$일 때이다.
3. (기약 지표) $G$의 1차원 지표 $\lambda$는 $\operatorname{Irr}(G)$의 원소이고 $\lambda(e) = 1$, 곧 $d_\lambda = 1$이다. 거꾸로 $\chi \in \operatorname{Irr}(G)$이고 $\chi(e) = 1$이면 $\chi$는 $G$의 1차원 지표이다. 따라서 $G$의 1차원 지표 전체의 집합은
   $$
   \begin{aligned}
   &\{\chi \in \operatorname{Irr}(G) : \chi(e) = 1\} \\
   &\quad = \{\chi \in \operatorname{Irr}(G) : d_\chi = 1\}
   \end{aligned}
   $$
   이고, 유한집합이며 $u_G$를 원소로 갖는다.
4. (값) $\lambda$가 $G$의 1차원 지표이고 $g \in G$, $m = \operatorname{ord}(g)$이면 $\lambda(g) \in \mu_m$이고 $\lambda(g) \in \mathbb{T}$이며
   $$
   \lambda(g^{-1}) = \lambda(g)^{-1} = \overline{\lambda(g)}
   $$
   이다. 또 모든 $g, h \in G$에서 $\lambda(hgh^{-1}) = \lambda(g)$이다. 곧 $\lambda$는 류함수이다.
5. (곱과 켤레) $\lambda$, $\lambda'$이 $G$의 1차원 지표이면 $\lambda\lambda'$과 $\overline{\lambda}$는 $G$의 1차원 지표이고, 모든 $g \in G$에서 $\overline{\lambda}(g) = \lambda(g^{-1})$이며 $\lambda\overline{\lambda} = u_G$이다. $u_G$는 $G$의 1차원 지표이고, 모든 1차원 지표 $\lambda$에서 $u_G \lambda = \lambda$이다.
6. (부호) $X$가 유한집합이면 $\sigma \in S_X$에서의 값이 $\iota(\operatorname{sgn} \sigma)$인 함수 $\iota \circ \operatorname{sgn}$은 $S_X$의 1차원 지표이고, 부호 표현의 지표이다. $X$에 서로 다른 두 원소가 있으면 $\iota \circ \operatorname{sgn} \ne u_{S_X}$이고, 둘은 $\operatorname{Irr}(S_X)$의 서로 다른 원소이다. 복소수체의 (3)의 약속으로 $\iota \circ \operatorname{sgn}$을 $\operatorname{sgn}$으로도 쓴다.
:::

:::english
Let $G$ be a finite group with identity $e$. Homomorphisms, the order $\operatorname{ord}$, the multiplicative group $\mathbb{C}^{\times}$, the map $\iota : \mathbb{R} \to \mathbb{C}$, complex conjugates $\overline{z}$, the circle $\mathbb{T}$, $\mu_m$, representations and their dimensions, the homomorphism determined by a $1$-dimensional representation, the sign representation, isomorphism $\cong$ of representations, irreducible representations, characters $\chi_V$, $u_G$, class functions, $\operatorname{Irr}(G)$, $d_\chi$, $\mathbb{C}^G$ with its operations, $\mathbb{C}^1$, functions defined by their values and $\operatorname{sgn}$ are those of the corresponding entries. Real numbers in complex positions follow convention (3) of the entry on the complex field.

**Pointwise products and conjugates.** For $f_1, f_2 \in \mathbb{C}^G$ write $f_1 f_2 \in \mathbb{C}^G$ for the function with value $f_1(g)f_2(g)$ at $g \in G$, and $\overline{f_1} \in \mathbb{C}^G$ for the function with value $\overline{f_1(g)}$ at $g$.

**One-dimensional characters.** A group homomorphism $\lambda : G \to \mathbb{C}^{\times}$ is called a **one-dimensional character** of $G$. Since $\mathbb{C}^{\times} = \mathbb{C} - \{0\}$, all values of $\lambda$ lie in $\mathbb{C}$, and the same function is also regarded as a function from $G$ to $\mathbb{C}$, that is, as an element of $\mathbb{C}^G$. No symbol is given to the set of all one-dimensional characters of $G$. The word "one-dimensional" refers to the dimension of the $1$-dimensional representation in (2) below.

The following hold.

1. (A test on functions) An element $f \in \mathbb{C}^G$ is a one-dimensional character of $G$ if and only if $f(e) = 1$ and $f(gh) = f(g)f(h)$ for all $g, h \in G$.
2. (Characters of $1$-dimensional representations) If $(V, \rho)$ is a $1$-dimensional representation of $G$, then $\chi_V$ is a one-dimensional character of $G$, equal to the homomorphism $\lambda$ determined by this representation via (2)(ii) of the entry on examples of representations. Conversely, if $\lambda$ is a one-dimensional character of $G$ and $\rho$ has value $\lambda(g)\,i_{\mathbb{C}^1}$ at $g$, then $(\mathbb{C}^1, \rho)$ is a $1$-dimensional representation of $G$ with character $\lambda$. Two $1$-dimensional representations $(V, \rho)$, $(W, \rho')$ of $G$ satisfy $(V, \rho) \cong (W, \rho')$ if and only if $\chi_V = \chi_W$.
3. (Irreducible characters) A one-dimensional character $\lambda$ of $G$ is an element of $\operatorname{Irr}(G)$ with $\lambda(e) = 1$, i.e. $d_\lambda = 1$. Conversely, if $\chi \in \operatorname{Irr}(G)$ and $\chi(e) = 1$, then $\chi$ is a one-dimensional character of $G$. Hence the set of all one-dimensional characters of $G$ is
   $$
   \begin{aligned}
   &\{\chi \in \operatorname{Irr}(G) : \chi(e) = 1\} \\
   &\quad = \{\chi \in \operatorname{Irr}(G) : d_\chi = 1\},
   \end{aligned}
   $$
   a finite set containing $u_G$.
4. (Values) If $\lambda$ is a one-dimensional character of $G$, $g \in G$ and $m = \operatorname{ord}(g)$, then $\lambda(g) \in \mu_m$, $\lambda(g) \in \mathbb{T}$ and
   $$
   \lambda(g^{-1}) = \lambda(g)^{-1} = \overline{\lambda(g)}.
   $$
   Moreover $\lambda(hgh^{-1}) = \lambda(g)$ for all $g, h \in G$; that is, $\lambda$ is a class function.
5. (Products and conjugates) If $\lambda$, $\lambda'$ are one-dimensional characters of $G$, then so are $\lambda\lambda'$ and $\overline{\lambda}$; moreover $\overline{\lambda}(g) = \lambda(g^{-1})$ for all $g \in G$ and $\lambda\overline{\lambda} = u_G$. The function $u_G$ is a one-dimensional character of $G$, and $u_G \lambda = \lambda$ for every one-dimensional character $\lambda$.
6. (The sign) If $X$ is a finite set, the function $\iota \circ \operatorname{sgn}$ with value $\iota(\operatorname{sgn} \sigma)$ at $\sigma \in S_X$ is a one-dimensional character of $S_X$, namely the character of the sign representation. If $X$ has two distinct elements, then $\iota \circ \operatorname{sgn} \ne u_{S_X}$, and the two are distinct elements of $\operatorname{Irr}(S_X)$. By convention (3) of the entry on the complex field, $\iota \circ \operatorname{sgn}$ is also written $\operatorname{sgn}$.
:::

## 직관

$1$차원 공간 위의 선형사상은 스칼라배뿐이므로, $1$차원 표현은 원소마다 $0$이 아닌 복소수 하나를 주는 것과 같고, 표현이라는 조건은 그 수들이 곱을 지킨다는 것, 곧 $G \to \mathbb{C}^{\times}$가 준동형이라는 것입니다. $1 \times 1$ 행렬의 대각합은 그 성분 자신이므로, 이 준동형이 곧 그 표현의 지표입니다((2)). 그래서 $1$차원 표현에서는 표현과 지표를 같은 대상처럼 다룰 수 있습니다.

$1$차원 표현은 늘 기약이므로 그 지표는 기약 지표이고, 항등원에서의 값(차원)이 $1$인 기약 지표가 정확히 이것들입니다((3)). 값은 $\lambda(g)^{\operatorname{ord} g} = \lambda(e) = 1$이라 $1$ 의 거듭제곱근이고 절댓값이 $1$이어서, 역원에서의 값이 역수이자 켤레입니다((4)). 두 준동형의 값을 점마다 곱해도 준동형이므로, 1차원 지표끼리는 곱할 수 있습니다((5)).

## 증명

:::idea
(1)은 준동형의 조건을 $\mathbb{C}^G$의 원소에 대해 다시 쓴 것입니다. (2)는 $1$차원 표현과 준동형 $G \to \mathbb{C}^{\times}$의 대응을 지표로 읽고, (3)은 차원과 $\chi(e)$의 관계로 기약 지표 전체에서 1차원 지표를 골라냅니다. (4), (5)는 $\mathbb{C}^{\times}$가 아벨군이고 $1$ 의 거듭제곱근이 원 $\mathbb{T}$ 위에 있다는 것으로 계산합니다.
:::

:::hint
- $1$차원 표현과 준동형 $G \to \mathbb{C}^{\times}$의 대응은 [[representation-examples|표현의 예]]의 (2), 그 지표는 [[character-of-a-representation|표현의 지표]]의 (5)의 (iii)입니다.
- $\chi(e) = \iota(\dim_{\mathbb{C}} V)$는 표현의 지표의 (1)이고, $\iota$는 단사입니다([[complex-field|복소수체]]의 (2)).
- $\mathbb{T}$의 원소의 역수는 켤레라는 것은 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)입니다.
:::

:::proof
**1의 증명.** $\lambda$가 1차원 지표이면 [[group-homomorphism|군 준동형]]의 (1)에 의해 $\lambda(e)$는 군 $\mathbb{C}^{\times}$의 항등원 $1$이고, 준동형의 정의에 의해 모든 $g, h$에서 $\lambda(gh) = \lambda(g)\lambda(h)$이다. [[complex-field|복소수체]]의 (1)에 의해 $\mathbb{C}^{\times}$의 곱은 $\mathbb{C}$의 곱이므로, $\mathbb{C}^G$의 원소로 본 $\lambda$가 두 조건을 만족한다.

거꾸로 $f \in \mathbb{C}^G$가 $f(e) = 1$이고 모든 $g, h$에서 $f(gh) = f(g)f(h)$라 하자. $g \in G$이면 $f(g)f(g^{-1}) = f(gg^{-1}) = f(e) = 1$이다. $f(g) = 0$이면 왼쪽은 $0$이어서 $0 = 1$이 되므로 $f(g) \ne 0$이고, 복소수체의 (1)에 의해 $f(g) \in \mathbb{C} - \{0\} = \mathbb{C}^{\times}$이다. 따라서 같은 집합 $f$는 $G$에서 $\mathbb{C}^{\times}$로의 함수이고, 둘째 조건에 의해 군 준동형이다.

**2의 증명.** $(V, \rho)$가 $1$차원 표현이면 [[representation-examples|표현의 예]]의 (2)의 (ii)에 의해 모든 $g$에서 $\rho(g) = \lambda(g)\,i_V$인 군 준동형 $\lambda : G \to \mathbb{C}^{\times}$가 있고, [[character-of-a-representation|표현의 지표]]의 (5)의 (iii)에 의해 모든 $g$에서 $\chi_V(g) = \lambda(g)$이다. 따라서 $\chi_V = \lambda$는 1차원 지표이다.

거꾸로 $\lambda$가 1차원 지표라 하자. [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (5), (4)에 의해 $\mathbb{C}^1$은 $\mathbb{C}$ 위의 $1$차원 벡터공간이다. 표현의 예의 (2)의 (iii)에 의해 $(\mathbb{C}^1, \rho)$는 $G$의 $1$차원 표현이고, 이 표현이 그 (ii)로 정하는 준동형은 $\lambda$이다. 앞 문단에 의해 그 지표는 $\lambda$이다.

$(V, \rho)$, $(W, \rho')$이 $1$차원 표현이고 $\lambda$, $\lambda'$이 표현의 예의 (2)의 (ii)로 정해지는 준동형이면, [[intertwining-map|얽힘 사상과 표현의 동형]]의 (5)의 (i)에 의해 $(V, \rho) \cong (W, \rho')$인 것은 정확히 $\lambda = \lambda'$일 때이고, 첫 문단에 의해 $\lambda = \chi_V$, $\lambda' = \chi_W$이다.

**3의 증명.** $\lambda$가 1차원 지표이면 (2)에 의해 $\lambda$를 지표로 갖는 $1$차원 표현 $(\mathbb{C}^1, \rho)$가 있다. [[irreducible-representation|기약 표현]]의 (1)에 의해 이 표현은 기약 표현이므로, [[irreducible-characters|기약 지표 전체]]의 정의에 의해 $\lambda \in \operatorname{Irr}(G)$이다. (1)에 의해 $\lambda(e) = 1 = \iota(1)$이므로, 기약 지표 전체의 (4)의 "정확히 하나"에 의해 $d_\lambda = 1$이다.

거꾸로 $\chi \in \operatorname{Irr}(G)$이고 $\chi(e) = 1$이라 하자. 기약 지표 전체의 정의에 의해 $\chi = \chi_V$인 기약 표현 $(V, \rho)$가 있고, 표현의 지표의 (1)에 의해 $\iota(\dim_{\mathbb{C}} V) = \chi(e) = 1 = \iota(1)$이다. 복소수체의 (2)에 의해 $\iota$는 단사이므로 $\dim_{\mathbb{C}} V = 1$이고, (2)에 의해 $\chi = \chi_V$는 1차원 지표이다.

[[regular-representation-decomposition|정칙 표현의 분해]]의 기호 약속에 의해 $\chi \in \operatorname{Irr}(G)$에서 $\chi(e) = \iota(d_\chi)$이므로, $\iota$가 단사라는 것에서 $\chi(e) = 1$인 것은 정확히 $d_\chi = 1$일 때이다. 따라서 두 집합은 같고, 앞 두 문단에 의해 이것이 1차원 지표 전체의 집합이다. 이 집합은 유한집합 $\operatorname{Irr}(G)$(기약 지표 전체의 (3))의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]에 의해 유한집합이다. $u_G$가 1차원 지표라는 것은 (5)에서 보인다.

**4의 증명.** [[order-of-an-element|원소의 위수]]의 (6)에 의해 $m$은 자연수이고, 같은 항목의 정의에 의해 $g^m = e$이다. 군 준동형의 (3), (1)에 의해 $\lambda(g)^m = \lambda(g^m) = \lambda(e) = 1$이므로, $\mu_m$의 정의에 의해 $\lambda(g) \in \mu_m$이다. [[roots-of-unity|1 의 거듭제곱근]]의 (2)에 의해 $\mu_m \subseteq \mathbb{T}$이다. 군 준동형의 (2)에 의해 $\lambda(g^{-1}) = \lambda(g)^{-1}$이고, [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (1)에 의해 $\mathbb{T}$의 원소의 역수는 그 켤레이므로 $\lambda(g)^{-1} = \overline{\lambda(g)}$이다.

$g, h \in G$이면 복소수체의 (1)에 의해 $\mathbb{C}^{\times}$는 아벨군이므로
$$
\begin{aligned}
\lambda(hgh^{-1}) &= \lambda(h)\lambda(g)\lambda(h)^{-1} \\
&= \lambda(g)
\end{aligned}
$$
이다. 따라서 $\lambda$는 [[class-function|류함수와 그 내적]]의 정의의 류함수이다.

**5의 증명.** (1)의 판정을 쓴다. $(\lambda\lambda')(e) = 1 \cdot 1 = 1$이고, $g, h \in G$이면 $\mathbb{C}$의 곱셈이 교환법칙과 결합법칙을 만족하므로
$$
\begin{aligned}
(\lambda\lambda')(gh) &= \lambda(g)\lambda(h)\lambda'(g)\lambda'(h) \\
&= (\lambda\lambda')(g)\,(\lambda\lambda')(h)
\end{aligned}
$$
이다. 따라서 $\lambda\lambda'$은 1차원 지표이다.

(4)에 의해 모든 $g$에서 $\overline{\lambda}(g) = \overline{\lambda(g)} = \lambda(g^{-1})$이다. [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\overline{1} = 1$이므로 $\overline{\lambda}(e) = 1$이고, 켤레복소수의 (2)에 의해 $\overline{\lambda}(gh) = \overline{\lambda(g)\lambda(h)} = \overline{\lambda(g)}\,\overline{\lambda(h)}$이다. 따라서 $\overline{\lambda}$는 1차원 지표이다. 또 (4)에 의해 모든 $g$에서 $\lambda(g)\overline{\lambda(g)} = \lambda(g)\lambda(g)^{-1} = 1$이므로 $\lambda\overline{\lambda} = u_G$이다.

$u_G$는 [[character-of-a-representation|표현의 지표]]의 (5)의 (ii)에 의해 모든 값이 $1$인 함수이므로 $u_G(e) = 1$이고 $u_G(gh) = 1 = u_G(g)u_G(h)$이다. (1)에 의해 $u_G$는 1차원 지표이고, 모든 $g$에서 $(u_G\lambda)(g) = 1 \cdot \lambda(g) = \lambda(g)$이다.

**6의 증명.** [[representation-examples|표현의 예]]의 (3)에 의해 $\iota \circ \operatorname{sgn}$은 $S_X$에서 $\mathbb{C}^{\times}$로의 군 준동형이므로 $S_X$의 1차원 지표이다. 부호 표현은 그 준동형으로 (2)의 둘째 문장처럼 만든 $(\mathbb{C}^1, \rho)$이므로, (2)에 의해 그 지표는 $\iota \circ \operatorname{sgn}$이다.

$X$에 서로 다른 두 원소가 있으면 [[sign-of-a-permutation|치환의 부호]]의 (5)에 의해 $\operatorname{sgn} \sigma = -1$인 $\sigma \in S_X$가 있다. 복소수체의 (2)에 의해 $\iota$는 단사인 환 준동형이므로 $\iota(-1) = -1 \ne 1$이고, 따라서 $(\iota \circ \operatorname{sgn})(\sigma) \ne u_{S_X}(\sigma)$이다. (5)와 (3)에 의해 둘 다 $\operatorname{Irr}(S_X)$의 원소이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₄의 1차원 지표 하나로 본 (4)와 (5)]
$G = \mathbb{Z}_4$에서 [[representation-examples|표현의 예]]의 (4)의 $\lambda_1$, 곧 $\lambda([j]) = \omega_4^{j}$인 1차원 지표 $\lambda$를 봅시다. [[complex-orthonormal-examples|복소 정규직교 기저의 예]]의 (2)에 의해 $\omega_4 = i$이므로 $\lambda([j]) = i^j$입니다. 값은 차례로
$$
\begin{aligned}
&\lambda([0]) = 1, \quad \lambda([1]) = i, \\
&\lambda([2]) = -1, \quad \lambda([3]) = -i
\end{aligned}
$$
입니다. $\operatorname{ord}([2]) = 2$이고 $\lambda([2]) = -1 \in \mu_2$이며, $\operatorname{ord}([1]) = 4$이고 $\lambda([1]) = i \in \mu_4$입니다((4)). $[1]$의 역원은 $[3]$이고 $\lambda([3]) = -i = \overline{i}$입니다. 점마다 곱 $\lambda\lambda$의 값은 $1, -1, 1, -1$이고, 이것은 $\lambda_2$입니다. 켤레 $\overline{\lambda}$의 값은 $1, -i, -1, i$이고, 이것은 $\lambda_3$입니다((5)).
:::

:::counterexample[영함수는 곱을 지키지만 1차원 지표가 아니다]
모든 값이 $0$인 함수 $f \in \mathbb{C}^G$는 모든 $g, h$에서 $f(gh) = 0 = f(g)f(h)$를 만족합니다. 그러나 $f(e) = 0 \ne 1$이므로 (1)의 판정에서 걸리고, 값이 $\mathbb{C}^{\times}$에 들지 않으므로 $G \to \mathbb{C}^{\times}$인 준동형도 아닙니다. 곱을 지키는 $f$에서는 $f(e) = f(e)^2$이므로 $f(e)$가 $0$이나 $1$이고, $f(e) = 0$이면 $f(g) = f(g)f(e) = 0$이 되어 $f$가 영함수입니다. 그래서 (1)의 조건 $f(e) = 1$은 바로 이 함수 하나를 걸러 냅니다.
:::

:::counterexample[S₃의 2차원 기약 지표는 1차원 지표가 아니다]
$S_3$이 $X = \{1, 2, 3\}$ 위의 순열 표현으로 $\mathbb{C}^3$에 작용할 때, 합이 $0$인 부분 $W$([[permutation-representation-splits|순열 표현의 상수 부분과 합이 0인 부분]]의 (3))의 지표 $\chi_W$를 봅시다. 그 (3)과 [[character-of-a-representation|표현의 지표]]의 (4)의 (i), (5)의 (ii)에 의해 $\chi_W = \chi_{\rho_X} - u_{S_3}$이고, [[character-of-permutation-representation|순열 표현의 지표]]의 (2)로 고정점의 개수를 세면 $\chi_W(e) = 3 - 1 = 2$, $\chi_W((1\ 2)) = 1 - 1 = 0$입니다. $\chi_W(e) \ne 1$이므로 (1)의 판정에서 걸리고, 곱으로도 $\chi_W((1\ 2))\chi_W((1\ 2)) = 0 \ne 2 = \chi_W((1\ 2)(1\ 2))$입니다. 지표는 차원이 $2$ 이상이면 곱을 지키지 않을 수 있습니다.
:::

## 확인 질문

:::check[$G$가 자명군이면 1차원 지표는 몇 개인가?]
하나입니다. $G = \{e\}$이면 (1)에 의해 1차원 지표 $\lambda$는 $\lambda(e) = 1$이어야 하므로 $\lambda = u_G$뿐이고, $u_G$는 (5)에 의해 1차원 지표입니다.
:::

:::check[(4)에서 $g = e$이면 무엇이 되는가?]
$\operatorname{ord}(e) = 1$이고 $\mu_1 = \{1\}$이므로 $\lambda(e) = 1$입니다. 이것은 (1)의 조건 $\lambda(e) = 1$과 같은 말이고, $e^{-1} = e$이므로 켤레에 대한 등식은 $\overline{1} = 1$입니다.
:::

:::check[$X$의 원소가 하나뿐이면 (6)의 함수는 무엇인가?]
[[sign-of-a-permutation|치환의 부호]]의 (5)에 의해 $S_X = \{i_X\}$이고 $\operatorname{sgn} i_X = 1$이므로 $\iota \circ \operatorname{sgn} = u_{S_X}$입니다. (6)의 둘째 문장이 "서로 다른 두 원소"를 가정하는 까닭입니다.
:::
