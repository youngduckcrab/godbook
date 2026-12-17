---
title: 디리클레 지표의 곱과 켤레
title_en: Products and Conjugates of Dirichlet Characters
aliases: [디리클레 지표의 군, 디리클레 지표의 켤레, 디리클레 지표의 거듭제곱, group of Dirichlet characters, conjugate Dirichlet character]
kind: theorem
field: number-theory
msc: ["11A25", "20C15"]
level: undergrad
summary: 법 q 의 두 디리클레 지표를 점마다 곱한 함수와 한 지표의 켤레는 다시 법 q 의 디리클레 지표이고, U(q) 의 1차원 지표의 곱과 켤레에서 온 것이다. 법 q 의 디리클레 지표 전체는 점마다 곱으로 아벨군이고 항등원은 주 지표, 역원은 켤레이며, U(q) 의 지표군과 동형이다. 지표를 곱하는 것과 켤레를 취하는 것은 지표 전체 위의 전단사여서 지표에 대한 합을 바꾸지 않는다.
requires: [function, injective-surjective-bijective, greatest-common-divisor, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, group, power-in-a-group, group-homomorphism, group-isomorphism, group-of-units-modulo-n, sum-over-a-finite-set-in-an-abelian-group, character-of-a-representation, linear-characters, dual-group-of-finite-abelian-group, characters-of-finite-abelian-groups, roots-of-unity, cyclic-subgroup, dirichlet-character]
proof: full
sources:
  - ref: avigad-morris-dirichlet-character
    loc: "3.2절 Group characters, main.tex:235–239 (p.15); 3.3절 Dirichlet characters and L-series, main.tex:306–308 (p.17); 4절 Modern aspects of contemporary proofs, main.tex:395 (p.21)"
    checked: original
    note: "출처(main.tex:235–239, p.15)는 유한 아벨군 위의 두 지표의 점마다 곱 (χ·ψ)(g) = χ(g)ψ(g) 와 켤레 χ̄(g) = conj χ(g) 를 정의하고, 이것으로 지표 전체가 χ⁻¹ = χ̄ 인 아벨군 Ĝ 를 이룬다고 한다. 출처(main.tex:306–308, p.17)는 (ℤ/kℤ)* 의 지표와 법 k 의 디리클레 지표 사이에 'one-to-one correspondence' 가 있으므로 둘을 같은 기호 χ 로 쓴다고 한다. 이 항목의 (1)–(3)은 그 대응이 점마다 곱과 켤레를 지켜 군의 동형이 된다는 것을 진술하고 증명한다. 출처(main.tex:395, p.21)는 현대의 증명이 지표를 다루는 방식을 늘어놓으며 'The characters modulo k are viewed as elements of an algebraic structure, namely, a group, with multiplication defined pointwise and the trivial character serving as identity.' 라고 적는다. 이 항목의 (2)가 그 군이다."
  - ref: mathlib4-dirichlet
    loc: "Mathlib/NumberTheory/DirichletCharacter/Orthogonality.lean:37 (mulEquiv_units), 42 (card_eq_totient_of_hasEnoughRootsOfUnity)"
    checked: original
    note: "출처(Orthogonality.lean:35–38)는 1 의 거듭제곱근이 넉넉한 환 R 에서 법 n 의 디리클레 지표의 군이 (ZMod n)ˣ 와 동형이라는 것을 'noncanonically' 라고 적어 진술하고(mulEquiv_units, 37줄), 42줄의 card_eq_totient_of_hasEnoughRootsOfUnity 는 그 원소의 개수가 n.totient 라는 것이다. 출처에서 디리클레 지표의 군 연산은 곱셈 지표의 점마다 곱이다. 이 항목의 (2)는 디리클레 지표의 군이 U(q) 의 지표군과 동형이라는 것이고, U(q) 자신과의 동형은 진술하지 않는다."
  - ref: metamath-set-mm
    loc: "set.mm:406105, dchrmul; set.mm:406112, dchrmulcl; set.mm:406186, dchrmullid; set.mm:406203, dchrinvcl; set.mm:406236, dchrabl; set.mm:406433, dchrinv"
    checked: original
    note: "출처에서 법 n 의 디리클레 지표는 ℤ/nℤ 위의 함수이다. dchrmul(set.mm:406105)은 군 연산이 점마다 곱이라는 것, dchrmulcl(set.mm:406112)은 두 지표의 곱이 다시 지표라는 것, dchrmullid(set.mm:406186)는 주석 'Left identity for the principal Dirichlet character' 대로 주 지표가 왼쪽 항등원이라는 것, dchrinvcl(set.mm:406203)은 단원에서 1/X(k), 단원이 아닌 곳에서 0 인 함수가 지표이고 X 와의 곱이 주 지표라는 것, dchrabl(set.mm:406236)은 지표 전체가 아벨군이라는 것이다. dchrinv(set.mm:406433)는 군의 역원이 켤레 * ∘ X 라는 것이고, 주석은 값의 절댓값이 1 이라 그것이 곱셈의 역수이기도 하다고 덧붙인다. 이 항목의 (1), (2)의 앞부분이 같은 내용이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 인용의 원문 대조, q = 1, 2 경계 확인"
---

:::statement
$q$는 자연수이다. $U(q)$, $\widehat{U(q)}$, $u_{U(q)}$, $\chi_\lambda$, $\mathfrak{X}_q$와 주 지표 $\chi_0$는 [[dirichlet-character|법 q 의 디리클레 지표]]의 것이고, $\widehat{U(q)}$ 위의 점마다 곱 $\lambda\lambda'$, 켤레 $\overline{\lambda}$와 그 군 구조는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 것이다. 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 복소수의 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]], 군의 거듭제곱은 [[power-in-a-group|군의 거듭제곱]], 동형사상은 [[group-isomorphism|군의 동형]], 합 $\sum_{\chi \in \mathfrak{X}_q}$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**점마다 곱과 켤레.** 함수 $f, g : \mathbb{Z} \to \mathbb{C}$에서, 정수 $n$에서의 값이 $f(n)g(n)$인 함수를 $fg$로, $\overline{f(n)}$인 함수를 $\overline{f}$로 쓴다.

다음이 성립한다.

1. (곱과 켤레) $\lambda, \lambda' \in \widehat{U(q)}$이면
   $$
   \chi_\lambda \chi_{\lambda'} = \chi_{\lambda\lambda'}, \qquad \overline{\chi_\lambda} = \chi_{\overline{\lambda}}
   $$
   이다. 따라서 $\chi, \chi' \in \mathfrak{X}_q$이면 $\chi\chi' \in \mathfrak{X}_q$이고 $\overline{\chi} \in \mathfrak{X}_q$이다.
2. (군) $\mathfrak{X}_q$는 점마다 곱, 곧 $(\chi, \chi')$에 $\chi\chi'$을 대응시키는 연산으로 아벨군이다. 항등원은 $\chi_0$이고 $\chi$의 역원은 $\overline{\chi}$이다. 곧 $\chi \in \mathfrak{X}_q$이면 $\chi_0\chi = \chi$이고 $\chi\overline{\chi} = \chi_0$이다. 또 $\overline{\chi_0} = \chi_0$이고, $\chi \in \mathfrak{X}_q$에서 $\overline{\chi} = \chi_0$인 것은 정확히 $\chi = \chi_0$일 때이다. $\lambda$에 $\chi_\lambda$를 대응시키는 함수는 군 $\widehat{U(q)}$에서 군 $\mathfrak{X}_q$로의 동형사상이다.
3. (거듭제곱) $\chi \in \mathfrak{X}_q$이고 $k$가 자연수이면, 군 $\mathfrak{X}_q$에서의 거듭제곱 $\chi^k$는 모든 정수 $n$에서 $\chi^k(n) = \chi(n)^k$인 함수이다. 특히 $\chi^{\varphi(q)} = \chi_0$이다.
4. (곱하기와 켤레는 전단사) $\chi' \in \mathfrak{X}_q$이면 $\chi \in \mathfrak{X}_q$에서의 값이 $\chi'\chi$인 함수 $\mathfrak{X}_q \to \mathfrak{X}_q$는 전단사이다. $\chi \in \mathfrak{X}_q$에서의 값이 $\overline{\chi}$인 함수 $\mathfrak{X}_q \to \mathfrak{X}_q$는 전단사이고 그 역함수는 자기 자신이다. 따라서 $A$가 덧셈 표기로 쓰는 아벨군이고 $F : \mathfrak{X}_q \to A$가 함수이면
   $$
   \begin{aligned}
   \sum_{\chi \in \mathfrak{X}_q} F(\chi'\chi) &= \sum_{\chi \in \mathfrak{X}_q} F(\chi), \\
   \sum_{\chi \in \mathfrak{X}_q} F(\overline{\chi}) &= \sum_{\chi \in \mathfrak{X}_q} F(\chi)
   \end{aligned}
   $$
   이다.
5. (지표군 위의 합으로 옮기기) $A$가 덧셈 표기로 쓰는 아벨군이고 $F : \mathfrak{X}_q \to A$가 함수이면
   $$
   \sum_{\chi \in \mathfrak{X}_q} F(\chi) = \sum_{\lambda \in \widehat{U(q)}} F(\chi_\lambda)
   $$
   이다.
:::

:::english
Let $q$ be a natural number. $U(q)$, $\widehat{U(q)}$, $u_{U(q)}$, $\chi_\lambda$, $\mathfrak{X}_q$ and $\chi_0$ are those of the entry on Dirichlet characters; the pointwise product, conjugate and group structure of $\widehat{U(q)}$, complex conjugation, powers, isomorphisms and sums over finite sets are those of the corresponding entries.

**Pointwise product and conjugate.** For $f, g : \mathbb{Z} \to \mathbb{C}$, $fg$ is the function with value $f(n)g(n)$ at $n$, and $\overline{f}$ the function with value $\overline{f(n)}$.

The following hold.

1. (Products and conjugates) For $\lambda, \lambda' \in \widehat{U(q)}$,
   $$
   \chi_\lambda \chi_{\lambda'} = \chi_{\lambda\lambda'}, \qquad \overline{\chi_\lambda} = \chi_{\overline{\lambda}}.
   $$
   Hence $\chi\chi' \in \mathfrak{X}_q$ and $\overline{\chi} \in \mathfrak{X}_q$ for $\chi, \chi' \in \mathfrak{X}_q$.
2. (Group) $\mathfrak{X}_q$ is an abelian group under the pointwise product, with identity $\chi_0$ and inverse $\overline{\chi}$ of $\chi$; that is, $\chi_0\chi = \chi$ and $\chi\overline{\chi} = \chi_0$. Moreover $\overline{\chi_0} = \chi_0$, and for $\chi \in \mathfrak{X}_q$ we have $\overline{\chi} = \chi_0$ exactly when $\chi = \chi_0$. The map sending $\lambda$ to $\chi_\lambda$ is an isomorphism from $\widehat{U(q)}$ to $\mathfrak{X}_q$.
3. (Powers) For $\chi \in \mathfrak{X}_q$ and a natural number $k$, the power $\chi^k$ in $\mathfrak{X}_q$ is the function with $\chi^k(n) = \chi(n)^k$ for all integers $n$. In particular $\chi^{\varphi(q)} = \chi_0$.
4. (Multiplication and conjugation are bijections) For $\chi' \in \mathfrak{X}_q$, the map $\mathfrak{X}_q \to \mathfrak{X}_q$ sending $\chi$ to $\chi'\chi$ is a bijection; the map sending $\chi$ to $\overline{\chi}$ is a bijection equal to its own inverse. Hence, for an abelian group $A$ written additively and $F : \mathfrak{X}_q \to A$,
   $$
   \begin{aligned}
   \sum_{\chi \in \mathfrak{X}_q} F(\chi'\chi) &= \sum_{\chi \in \mathfrak{X}_q} F(\chi), \\
   \sum_{\chi \in \mathfrak{X}_q} F(\overline{\chi}) &= \sum_{\chi \in \mathfrak{X}_q} F(\chi).
   \end{aligned}
   $$
5. (Moving to the character group) For an abelian group $A$ written additively and $F : \mathfrak{X}_q \to A$,
   $$
   \sum_{\chi \in \mathfrak{X}_q} F(\chi) = \sum_{\lambda \in \widehat{U(q)}} F(\chi_\lambda).
   $$
:::

## 직관

디리클레 지표 $\chi_\lambda$는 $U(q)$의 1차원 지표 $\lambda$를 정수로 옮긴 것이고, 이 옮김은 점마다 곱과 켤레를 그대로 지킵니다. $q$와 서로소인 정수에서는 두 쪽이 같은 값을 계산하고, 서로소가 아닌 정수에서는 두 쪽이 모두 $0$이기 때문입니다. 그래서 지표군 $\widehat{U(q)}$의 군 구조가 그대로 $\mathfrak{X}_q$로 넘어옵니다. 항등원은 $u_{U(q)}$에서 온 주 지표 $\chi_0$이고 역원은 켤레입니다.

$q \ge 2$이면 $\chi\overline{\chi} = \chi_0$은 모든 값이 $1$인 함수가 아닙니다. $q$와 서로소인 자리에서는 $|\chi(n)|^2 = 1$이지만 서로소가 아닌 자리, 예를 들어 $0$에서는 $0 \cdot 0 = 0$이고, 그것이 정확히 $\chi_0$의 값입니다. $q = 1$이면 서로소가 아닌 자리가 없어 $\chi_0$의 값이 모두 $1$입니다.

(4)와 (5)는 뒤에서 지표에 대한 합을 다룰 때 쓰는 도구입니다. 지표를 하나씩 곱하거나 켤레로 바꾸어도 $\mathfrak{X}_q$의 원소를 다시 늘어놓을 뿐이고, $\mathfrak{X}_q$ 위의 합은 $\widehat{U(q)}$ 위의 합으로 옮길 수 있으므로 지표군의 직교 관계를 그대로 쓸 수 있습니다.

## 증명

:::idea
(1)은 $n$이 $q$와 서로소인지로 나누어 값을 비교합니다. (2)는 $\mathfrak{X}_q$ 안에서 군의 조건을 직접 확인하고, 동형사상은 (1)과 디리클레 지표의 (1)의 전단사에서 옵니다. (3)은 $k$에 대한 귀납이고, (4), (5)는 전단사로 합을 옮깁니다.
:::

:::hint
- 지표군에서 $\lambda\lambda'$, $\overline{\lambda}$는 다시 지표군의 원소이고, $\overline{\lambda}(u) = \overline{\lambda(u)}$입니다([[linear-characters|1차원 지표]]의 정의).
- 군 준동형이 전단사이면 동형사상입니다.
- 전단사로 옮겨도 유한 합은 같습니다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)).
:::

:::proof
**1의 증명.** $n$이 정수라 하자. $\gcd(n, q) = 1$이면 정의에 의해
$$
\begin{aligned}
(\chi_\lambda \chi_{\lambda'})(n) &= \lambda([n])\lambda'([n]) \\
&= (\lambda\lambda')([n]) = \chi_{\lambda\lambda'}(n)
\end{aligned}
$$
이다. 여기서 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]]의 (1)에 의해 $\lambda\lambda' \in \widehat{U(q)}$이므로 $\chi_{\lambda\lambda'}$가 정해진다. 또 $\overline{\chi_\lambda}(n) = \overline{\lambda([n])} = \overline{\lambda}([n]) = \chi_{\overline{\lambda}}(n)$이고, 지표군의 (1)에 의해 $\overline{\lambda} \in \widehat{U(q)}$이다. $\gcd(n, q) \ne 1$이면 네 값 $(\chi_\lambda\chi_{\lambda'})(n) = 0 \cdot 0$, $\chi_{\lambda\lambda'}(n)$, $\overline{\chi_\lambda}(n) = \overline{0}$, $\chi_{\overline{\lambda}}(n)$이 모두 $0$이다([[complex-conjugate|켤레복소수]]의 (4)). 두 함수가 모든 정수에서 값이 같으므로 두 등식이 성립한다. $\chi = \chi_\lambda$, $\chi' = \chi_{\lambda'}$이면 $\chi\chi' = \chi_{\lambda\lambda'}$와 $\overline{\chi} = \chi_{\overline{\lambda}}$는 $\mathfrak{X}_q$의 원소이다.

**2의 증명.** (1)에 의해 점마다 곱은 $\mathfrak{X}_q$ 위의 이항연산이다. 체 $\mathbb{C}$의 곱셈이 결합법칙과 교환법칙을 만족하므로 점마다 곱도 그렇다. $\chi = \chi_\lambda$이면 지표군의 (1)에서 $u_{U(q)}\lambda = \lambda$이고 $\lambda\overline{\lambda} = u_{U(q)}$이므로, (1)에 의해 $\chi_0\chi = \chi_{u_{U(q)}\lambda} = \chi$이고 $\chi\overline{\chi} = \chi_{\lambda\overline{\lambda}} = \chi_0$이다. 교환법칙으로 $\chi\chi_0 = \chi$이고 $\overline{\chi}\chi = \chi_0$이다. 따라서 $\mathfrak{X}_q$는 항등원이 $\chi_0$이고 $\chi$의 역원이 $\overline{\chi}$인 아벨군이다([[group|군]]).

[[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\chi_0$의 값은 $0$이나 $1$이고 둘 다 실수인 복소수이므로 켤레복소수의 (4)에 의해 $\overline{\chi_0}(n) = \overline{\chi_0(n)} = \chi_0(n)$, 곧 $\overline{\chi_0} = \chi_0$이다. $\overline{\chi} = \chi_0$이면 켤레복소수의 (1)에 의해 $\chi = \overline{\overline{\chi}} = \overline{\chi_0} = \chi_0$이고, 거꾸로 $\chi = \chi_0$이면 방금 본 대로 $\overline{\chi} = \chi_0$이다.

$\lambda$에 $\chi_\lambda$를 대응시키는 함수를 $\Theta$라 하면 (1)에 의해 $\Theta(\lambda\lambda') = \Theta(\lambda)\Theta(\lambda')$이므로 $\Theta$는 [[group-homomorphism|군 준동형]]이고, [[dirichlet-character|법 q 의 디리클레 지표]]의 (1)에 의해 전단사이므로 [[group-isomorphism|군의 동형]]의 정의에 의해 동형사상이다.

**3의 증명.** $k$에 대한 귀납법으로 보인다. [[power-in-a-group|군의 거듭제곱]]의 정의에 의해 $\chi^1 = \chi$이고, [[power-of-a-complex-number|복소수의 거듭제곱]]의 (1)에 의해 $\chi(n)^1 = \chi(n)$이다. $\chi^k(n) = \chi(n)^k$가 모든 정수 $n$에서 성립하면 $\chi^{k+1} = \chi^k\chi$이므로 $\chi^{k+1}(n) = \chi^k(n)\chi(n) = \chi(n)^k\chi(n) = \chi(n)^{k+1}$이다.

$k = \varphi(q)$로 두자. $\gcd(n, q) = 1$이면 디리클레 지표의 (3)에 의해 $\chi^{\varphi(q)}(n) = \chi(n)^{\varphi(q)} = 1 = \chi_0(n)$이다. $\gcd(n, q) \ne 1$이면 $\chi(n) = 0$이고 $\varphi(q) \ge 1$이므로 복소수의 거듭제곱의 (3)의 (i)에 의해 $\chi^{\varphi(q)}(n) = 0^{\varphi(q)} = 0 = \chi_0(n)$이다(디리클레 지표의 (4)). 따라서 $\chi^{\varphi(q)} = \chi_0$이다.

**4의 증명.** $\chi$에 $\chi'\chi$를 대응시키는 함수는 $\chi$에 $\overline{\chi'}\chi$를 대응시키는 함수를 역함수로 갖는다. 군 $\mathfrak{X}_q$에서 $\overline{\chi'}(\chi'\chi) = (\overline{\chi'}\chi')\chi = \chi_0\chi = \chi$이고 $\chi'(\overline{\chi'}\chi) = \chi$이기 때문이다. 따라서 전단사이다([[injective-surjective-bijective|단사, 전사, 전단사]]). 켤레복소수의 (1)에 의해 $\overline{\overline{\chi}} = \chi$이므로 $\chi$에 $\overline{\chi}$를 대응시키는 함수는 자기 자신과의 합성이 항등함수이고, 따라서 전단사이며 그 역함수는 자기 자신이다. 두 등식은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3)을 이 두 전단사에 쓴 것이다.

**5의 증명.** 디리클레 지표의 (1)에 의해 $\Theta : \widehat{U(q)} \to \mathfrak{X}_q$는 전단사이므로, 아벨군 값의 유한집합 위의 합의 (3)에 의해 $\sum_{\lambda \in \widehat{U(q)}} F(\Theta(\lambda)) = \sum_{\chi \in \mathfrak{X}_q} F(\chi)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 5 의 지표 하나와 그 켤레]
$q = 5$이면 $U(5) = \{[1], [2], [3], [4]\}$이고 $[2]^2 = [4]$, $[2]^3 = [8] = [3]$, $[2]^4 = [16] = [1]$이므로 $U(5)$는 $[2]$로 생성되는 순환군입니다. $i^4 = 1$이므로 $i \in \mu_4$이고([[power-of-a-complex-number|복소수의 거듭제곱]]의 (6)), [[characters-of-finite-abelian-groups|유한 아벨군의 지표]]의 (3)의 (i)에 의해 모든 정수 $j$에서 $\lambda([2]^j) = i^j$인 $U(5)$의 1차원 지표 $\lambda$가 있습니다. 이 $\lambda$에서 온 $\chi = \chi_\lambda$의 값은 $n = 1, 2, 3, 4, 5$에서 $1, i, -i, -1, 0$입니다. 켤레 $\overline{\chi}$의 값은 $1, -i, i, -1, 0$이고, 이것은 $\overline{\lambda}([2]) = -i$인 지표에서 온 것입니다. 곱 $\chi\overline{\chi}$의 값은 $1, 1, 1, 1, 0$이고 (2)의 말대로 $\chi_0$입니다. $\chi^2$의 값은 $1, -1, -1, 1, 0$으로 실수뿐이고, (3)에 의해 $\chi^4 = \chi_0$입니다.
:::

:::counterexample[군의 0제곱은 값의 0제곱이 아니다]
(3)은 $k$가 자연수일 때만 말합니다. 군 $\mathfrak{X}_q$에서 $\chi^0$은 항등원 $\chi_0$인데, $q \ge 2$이면 정수 $q$에서 $\chi_0(q) = 0$이고 [[power-of-a-complex-number|복소수의 거듭제곱]]의 정의에 의해 $\chi(q)^0 = 0^0 = 1$입니다. 따라서 $q \ge 2$이면 $n$에서의 값이 $\chi(n)^0$인 함수는 $\chi^0$과 다르고, [[dirichlet-character|법 q 의 디리클레 지표]]의 (5)의 (iv)를 어기므로 디리클레 지표도 아닙니다.
:::

## 확인 질문

:::check[$\chi \in \mathfrak{X}_q$이면 $\overline{\chi}$와 $\chi^{\varphi(q) - 1}$은 같은가?]
같습니다. (2)에 의해 $\overline{\chi}$는 군 $\mathfrak{X}_q$에서 $\chi$의 역원이고, (3)에 의해 $\chi\chi^{\varphi(q) - 1} = \chi^{\varphi(q)} = \chi_0$입니다. 군에서 역원은 하나뿐이므로 $\overline{\chi} = \chi^{\varphi(q) - 1}$입니다. $\varphi(q) = 1$이면 지수가 $0$이고 [[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\chi = \chi_0$이며 $\chi^0 = \chi_0 = \overline{\chi_0}$입니다.
:::

:::check[$q = 1$이면 (4)의 두 전단사는 무엇인가?]
[[dirichlet-character|법 q 의 디리클레 지표]]의 (4)에 의해 $\mathfrak{X}_1 = \{\chi_0\}$이고 $\chi_0$의 값은 모두 $1$이므로 $\chi_0\chi_0 = \chi_0$이고 $\overline{\chi_0} = \chi_0$입니다. 두 함수 모두 원소 하나를 자기 자신으로 보내는 함수입니다.
:::
