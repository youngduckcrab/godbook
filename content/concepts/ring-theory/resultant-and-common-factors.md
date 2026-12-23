---
title: 종결식과 공통인수
title_en: Resultants and Common Factors
aliases: [종결식이 0일 조건, 공통근의 판정, common root criterion, vanishing of the resultant]
kind: theorem
field: ring-theory
msc: ["13P15", "12D05"]
level: undergrad
proof: full
summary: 종결식은 두 다항식의 배수의 합으로 쓸 수 있는 상수이다. 이것으로 종결식이 0 인 것이 두 다항식에 차수가 1 이상인 공통인수가 있는 것과 언제 같은지를, 형식적 차수의 계수가 둘 다 0 인 경우를 빼놓지 않고 증명한다. 체 위에서는 공통근이 있다는 것, 두 다항식의 배수의 합으로 1 을 쓸 수 없다는 것과도 견준다.
requires: [function, ring, ring-homomorphism, integral-domain, field, field-of-fractions, universal-property-of-field-of-fractions, common-denominator-in-field-of-fractions, unique-factorization-domain, primitive-polynomials-over-field-of-fractions, principal-ideal-domain, ideal-generated-by-finitely-many-elements, finite-sums-in-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, splitting-field, polynomials-and-polynomial-functions, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, matrix-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, determinant-over-a-field, sylvester-matrix-and-resultant, resultant-and-roots]
sources:
  - ref: mathlib4-polynomial-discriminant
    loc: "Mathlib/RingTheory/Polynomial/Resultant/Basic.lean:604 (resultant_dvd_leadingCoeff_pow), 629 (resultant_ne_zero), 847–854 (adjSylvester), 878–888 (exists_mul_add_mul_eq_C_resultant), 890–912 (isUnit_resultant_iff_isCoprime), 914–926 (resultant_eq_zero_iff)"
    checked: original
    note: "출처의 exists_mul_add_mul_eq_C_resultant 는 차수가 각각 n, m 보다 작은 p, q 로 fp + gq 가 종결식인 상수가 된다는 것으로 (1)의 등식이다. 출처는 실베스터 행렬의 수반행렬로 p, q 를 만들고, 아무 가환환에서 진술하며 p, q 가 둘 다 0 이 아니라는 말은 하지 않는다. 이 항목은 정역 위에서 행을 바꾼 행렬식과 일차종속 관계로 만들고 (u, v) 가 (0, 0) 이 아니라는 것까지 진술한다. 출처의 resultant_eq_zero_iff 는 체 위에서 형식적 차수를 실제 차수로 두었을 때 종결식이 0 인 것이 '(f ≠ 0 ∨ g ≠ 0) ∧ ¬ IsCoprime f g' 와 같다는 것이고, (5)가 이에 해당한다. (2)는 정역 위에서 형식적 차수가 실제 차수보다 큰 경우까지 진술하며 증명은 이 사이트가 썼다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "Appendix A. The resultant, Proposition A.1 과 증명 (p.29), Proposition A.2, A.3, A.4 와 그 사이의 문단 (p.30)"
    checked: original
    note: "출처 Proposition A.4 는 deg u < deg f, deg v < deg g 이고 vf + ug = R(f, g) 인 u, v 가 있다는 것으로 (1)의 등식이다(출처의 u, v 는 이 항목의 v, u 이다). 출처는 두 다항식의 종결식이 0 인 것은 상수가 아닌 공통인수가 있거나 두 다항식 모두에서 최고차계수가 0 인 것과 같다고 적는다. 이것이 유일 인수분해 정역에서 (2)와 (3)을 합친 것이다. 출처의 증명은 유일 인수분해로 하고(Proposition A.1), 이 항목은 분수체 위의 등식 pf + qg = 1 로 한다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.8 Hilbert’s Nullstellensatz (HNS 1′: Classical Version) 의 증명 (p.9)"
    checked: original
    note: "출처는 종결식을 행렬식으로 적은 뒤, 첫째 열에 다른 열의 X_n 의 거듭제곱 배를 더해 종결식이 두 다항식의 배수의 합임을 보인다. (1)과 같은 결론이고 방법은 다르다. 이 항목은 열 대신 행을 바꾼 행렬식을 쓴다."
  - ref: stacks-project-algebra
    loc: "Étale ring maps 절, Example 00UA, algebra.tex:39650–39709 (2026-12-22 에 받은 파일의 줄)"
    checked: original
    note: "출처는 두 모닉 다항식 g, h 를 잉여체로 옮긴 것이 서로소인 것과 종결식이 그 소 아이디얼에 들지 않는 것이 같다고 적고, 실베스터 행렬의 핵이 0 이 아닌 것이 공통인수가 있는 것과 같다는 말로 까닭을 댄다. (2)에서 D 가 체이고 두 다항식이 모닉인 경우와 (5)에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D$가 [[integral-domain|정역]]이고 $K = \operatorname{Frac} D$와 단사 준동형 $\iota_D : D \to K$가 [[field-of-fractions|분수체]]의 것이라 하자. $m$, $n$은 $m + n \ge 1$인 $0$ 이상인 정수이고, $f, g \in D[X]$이며 $f$는 $0$이거나 차수가 $m$ 이하, $g$는 $0$이거나 차수가 $n$ 이하이다. 종결식 $\mathfrak{R}_{m,n}$과 $a_i = \operatorname{coef}_i(f)$, $b_i = \operatorname{coef}_i(g)$는 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 것이다. 나누어떨어짐 $h \mid f$와 상수 다항식은 [[polynomial-ring|다항식환]]의 것, 근과 계수를 옮긴 다항식 $f^\varphi$는 [[evaluation-homomorphism|대입 준동형]]의 것, "분해된다"는 [[splitting-field|분해체]]의 뜻이다. $h \mid f$이고 $h \mid g$인 다항식 $h$를 $f$와 $g$의 **공통인수**(common factor)라 한다. 다음이 성립한다.

1. (배수의 합) $u, v \in D[X]$가 있어, $u$는 $0$이거나 차수가 $n - 1$ 이하이고 $v$는 $0$이거나 차수가 $m - 1$ 이하이며, $u$와 $v$ 가운데 $0$이 아닌 것이 있고
   $$
   uf + vg = \mathfrak{R}_{m,n}(f, g)
   $$
   이다. 오른쪽은 상수 다항식이다.
2. (종결식이 $0$일 조건) $m \ge 1$이고 $n \ge 1$이라 하자. $\mathfrak{R}_{m,n}(f, g) = 0$인 것은 정확히 다음 가운데 하나 이상이 성립할 때이다.
   - (ㄱ) $a_m = b_n = 0$이다.
   - (ㄴ) $f = 0$이거나 $g = 0$이다.
   - (ㄷ) $K[X]$에서 $f^{\iota_D}$와 $g^{\iota_D}$가 차수가 $1$ 이상인 공통인수를 갖는다.
3. ($D[X]$의 공통인수) $D$가 [[unique-factorization-domain|유일 인수분해 정역]]이고 $f \ne 0$, $g \ne 0$이라 하자. $f^{\iota_D}$와 $g^{\iota_D}$가 $K[X]$에서 차수가 $1$ 이상인 공통인수를 갖는 것은 정확히 $f$와 $g$가 $D[X]$에서 차수가 $1$ 이상인 공통인수를 가질 때이다. 체는 유일 인수분해 정역이므로 $D$가 체일 때도 그렇다.
4. (공통근) $D$가 [[field|체]] $k$이고 $a_m \ne 0$이라 하자. $E$가 체, $\varphi : k \to E$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이고 $f^\varphi$가 $E$에서 분해되면, $\mathfrak{R}_{m,n}(f, g) = 0$인 것은 정확히 $f^\varphi$와 $g^\varphi$의 공통근이 $E$에 있을 때이다. $k = \mathbb{C}$이면 $E = \mathbb{C}$로, $\varphi$를 항등함수로 둘 수 있다.
5. ($1$을 배수의 합으로 쓰기) $D$가 체 $k$이고 $a_m \ne 0$ 또는 $b_n \ne 0$이라 하자. $\mathfrak{R}_{m,n}(f, g) \ne 0$인 것은 정확히 $pf + qg = 1$인 $p, q \in k[X]$가 있을 때이다.
:::

:::english
Let $D$ be an integral domain, and let $K = \operatorname{Frac} D$ with the injective homomorphism $\iota_D : D \to K$ be its field of fractions. Let $m$, $n$ be integers $\ge 0$ with $m + n \ge 1$, and let $f, g \in D[X]$, where $f$ is zero or of degree at most $m$ and $g$ is zero or of degree at most $n$. The resultant $\mathfrak{R}_{m,n}$ and $a_i = \operatorname{coef}_i(f)$, $b_i = \operatorname{coef}_i(g)$ are those of the entry on the Sylvester matrix. Divisibility $h \mid f$, constant polynomials, roots, the polynomials $f^\varphi$ and the word "splits" are those of the corresponding entries. A polynomial $h$ with $h \mid f$ and $h \mid g$ is called a **common factor** of $f$ and $g$. The following hold.

1. (A sum of multiples) There are $u, v \in D[X]$ such that $u$ is zero or of degree at most $n - 1$, $v$ is zero or of degree at most $m - 1$, at least one of $u$ and $v$ is nonzero, and
   $$
   uf + vg = \mathfrak{R}_{m,n}(f, g).
   $$
   The right-hand side is a constant polynomial.
2. (When the resultant vanishes) Let $m \ge 1$ and $n \ge 1$. Then $\mathfrak{R}_{m,n}(f, g) = 0$ if and only if at least one of the following holds.
   - (ㄱ) $a_m = b_n = 0$.
   - (ㄴ) $f = 0$ or $g = 0$.
   - (ㄷ) $f^{\iota_D}$ and $g^{\iota_D}$ have a common factor of degree at least $1$ in $K[X]$.
3. (Common factors in $D[X]$) Let $D$ be a unique factorization domain, $f \ne 0$ and $g \ne 0$. Then $f^{\iota_D}$ and $g^{\iota_D}$ have a common factor of degree at least $1$ in $K[X]$ if and only if $f$ and $g$ have a common factor of degree at least $1$ in $D[X]$. Since a field is a unique factorization domain, this applies when $D$ is a field.
4. (Common roots) Let $D$ be a field $k$ and $a_m \ne 0$. Let $E$ be a field and $\varphi : k \to E$ a ring homomorphism with $\varphi(1) = 1$ such that $f^\varphi$ splits in $E$. Then $\mathfrak{R}_{m,n}(f, g) = 0$ if and only if $f^\varphi$ and $g^\varphi$ have a common root in $E$. If $k = \mathbb{C}$, one may take $E = \mathbb{C}$ and $\varphi$ the identity.
5. (Writing $1$ as a sum of multiples) Let $D$ be a field $k$ and let $a_m \ne 0$ or $b_n \ne 0$. Then $\mathfrak{R}_{m,n}(f, g) \ne 0$ if and only if there are $p, q \in k[X]$ with $pf + qg = 1$.
:::

## 직관

실베스터 행렬의 행은 $X^{n-j}f$와 $X^{m-i}g$의 계수입니다. 행의 일차결합은 $uf + vg$ 꼴의 다항식이고, 계수가 체의 원소이고 행이 일차독립이면 차수가 $m + n - 1$ 이하인 모든 다항식을, 특히 $1$을 이렇게 만들 수 있습니다. 행이 일차종속이면 $u$, $v$가 모두 $0$은 아닌데도 $uf + vg = 0$이 됩니다. 두 경우를 한 줄로 적은 것이 (1)입니다.

$uf = -vg$이면 무슨 일이 벌어질까요? $f$와 $g$에 공통인수가 없다면 $f$가 $v$를 나누어야 하는데, $v$의 차수는 $f$의 차수보다 작습니다. 그래서 공통인수가 있어야 합니다. 이 논법은 $f$의 차수가 실제로 $m$일 때만 통합니다. $f$와 $g$의 실제 차수가 둘 다 형식적 차수보다 작으면 공통인수가 없어도 종결식이 $0$이 되고, 그것이 (ㄱ)입니다. "근이 무한히 먼 곳으로 달아났다"고 읽을 수 있는 경우입니다.

## 증명

:::idea
(1)은 실베스터 행렬의 행 하나를 $(0, \dots, 0, 1)$로 바꾼 행렬식들을 계수로 쓰거나, 행들의 일차종속 관계를 쓴다. (2)에서 공통인수가 있으면 그 근을 (1)에 대입해 종결식이 $0$임을 보고, 공통인수가 없으면 $1 = pf + qg$로 $f \mid v$를 얻어 차수가 모순됨을 본다.
:::

:::hint
$\mathfrak{R}_{m,n}(f, g) \ne 0$이면 실베스터 행렬의 행들은 $K^{m+n}$의 기저입니다. $(0, \dots, 0, 1)$은 그 기저의 일차결합입니다. 계수를 행렬식으로 구해 보세요.
:::

:::hint
$uf = -vg$이고 $pf + qg = 1$이면 $v = v(pf + qg)$를 $f$의 배수로 쓸 수 있나요?
:::

:::proof
$N = m + n$, $\varrho = \mathfrak{R}_{m,n}(f, g)$, $A = \operatorname{Sylv}_{m,n}(f, g)$라 하고 $A$의 $t$번째 행을 $w_t \in D^N$이라 하자. "종결식 항목"은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]을, $\mathsf{c}_N$은 그 항목의 계수 행을 뜻한다. $\iota = \iota_D$로 줄여 쓰고, 행과 행렬을 성분마다 옮긴 것은 [[matrix-over-a-ring|환 위의 행렬]]의 (6)의 뜻이다. $\iota(\varrho) = \det \iota(A)$이다([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)).

**1의 증명.** 모두 $0$은 아닌 $x_1, \dots, x_N \in D$가 있어
$$
\sum_{t=1}^{N} x_t w_t = \varrho\, e_N \qquad (*)
$$
임을 보이면 된다. 그러면 $u = \sum_{j=1}^{n} x_j X^{n-j}$, $v = \sum_{i=1}^{m} x_{n+i} X^{m-i}$로 둔다. 둘 가운데 $0$이 아닌 것이 있고, 종결식 항목의 (1)의 (i)에 의해 $\mathsf{c}_N(uf + vg) = \sum_t x_tw_t = \varrho e_N = \mathsf{c}_N(\varrho)$이므로 $uf + vg = \varrho$이다.

*$\varrho \ne 0$일 때.* $x_t$를 $A$의 $t$번째 행을 $e_N$으로 바꾼 행렬의 행렬식이라 하자. $\det \iota(A) \ne 0$이므로 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해 $\iota(A)$의 행들은 일차독립이고, $K^N$은 $N$차원이므로([[dimension-over-a-field|체 위의 차원]]의 (6)) $e_N = \sum_{t=1}^{N} c_t\, \iota(w_t)$인 $c_t \in K$가 있다. 그렇지 않으면 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (i)에 의해 행들의 열에 $e_N$을 덧붙인 길이 $N + 1$인 열도 일차독립이어서 체 위의 차원의 (5)의 (i)에 어긋난다. $\iota(A)$의 $t$번째 행을 이 $e_N$으로 바꾼 행렬의 행렬식은, [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (1)의 (iii)과 같은 두 행이 있는 행렬의 행렬식이 $0$이라는 것에 의해 $c_t \det \iota(A)$이다. 곧 $\iota(x_t) = c_t\, \iota(\varrho)$이다. 따라서 $\sum_t \iota(x_t)\iota(w_t) = \iota(\varrho)e_N$이고 $\iota$가 단사이므로 $(*)$를 얻는다. 오른쪽이 $0$이 아니므로 $x_t$가 모두 $0$일 수는 없다.

*$\varrho = 0$일 때.* $\det \iota(A) = 0$이므로 같은 항목의 (4)에 의해 $\iota(A)$의 행들은 일차종속이다. 곧 모두 $0$은 아닌 $c_t \in K$가 있어 $\sum_t c_t\, \iota(w_t) = 0$이다. [[common-denominator-in-field-of-fractions|분수체에서의 공분모]]의 (1)에 의해 $d \ne 0$인 $d \in D$와 $x_t \in D$가 있어 모든 $t$에서 $\iota(d)c_t = \iota(x_t)$이다. $c_t \ne 0$이면 $x_t \ne 0$이고, $\iota$가 단사이므로 $\sum_t x_tw_t = 0$이다. 이것이 $(*)$이다.

**2의 증명.** *충분하다.* (ㄱ)이나 (ㄴ)이면 종결식 항목의 (6)의 (iii)에 의해 $\varrho = 0$이다. (ㄷ)이 성립한다고 하고 $h \in K[X]$를 차수가 $1$ 이상인 공통인수라 하자. $h = 0$일 수는 없다. 분해체의 (10)과 (1)의 (ii)에 의해 체 $E$와 단사 준동형 $\psi : K \to E$, $h^\psi(r) = 0$인 $r \in E$가 있다. $\varphi = \psi \circ \iota$로 두면 대입 준동형의 (3)의 (iii)과 (4)에 의해 $h^\psi$는 $f^\varphi$와 $g^\varphi$를 나누므로 $f^\varphi(r) = g^\varphi(r) = 0$이다. (1)의 등식을 $\varphi$로 옮기고 $r$을 대입하면 $\varphi(\varrho) = u^\varphi(r)f^\varphi(r) + v^\varphi(r)g^\varphi(r) = 0$이고, $\varphi$는 단사이므로 $\varrho = 0$이다.

*필요하다.* $\varrho = 0$이고 (ㄱ), (ㄴ)이 성립하지 않는다고 하자. $a_m \ne 0$이거나 $b_n \ne 0$이다. 종결식 항목의 (3)에 의해 $\mathfrak{R}_{n,m}(g, f)$도 $0$이고 세 조건은 $f$와 $g$의 역할을 바꾸어도 같으므로, $a_m \ne 0$이라 해도 된다. $F = f^\iota$, $G = g^\iota$라 하면 $\deg F = m$이다. [[ideal-generated-by-finitely-many-elements|아이디얼]] $FK[X] + GK[X]$는 $\{0\}$이 아니므로 [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)에 의해 모닉 다항식 $w$의 배수 전체이다. $w$는 $F$와 $G$를 나눈다. $\deg w \ge 1$이면 (ㄷ)이 성립한다. $\deg w = 0$이라 하면 $w = 1$이고 $pF + qG = 1$인 $p, q \in K[X]$가 있다. (1)의 $u$, $v$를 $\iota$로 옮긴 것을 $U$, $V$라 하면 $UF + VG = 0$이므로
$$
\begin{aligned}
V &= V(pF + qG) \\
&= pVF - qUF = (pV - qU)F
\end{aligned}
$$
이다. $V$는 $0$이거나 차수가 $m - 1$ 이하이고 $\deg F = m$이므로 [[degree-of-a-polynomial|다항식의 차수]]의 곱의 차수에 의해 $V = 0$이다. 그러면 $UF = 0$이고 $F \ne 0$이므로 $U = 0$이다. $\iota$는 단사이므로 $u = v = 0$이 되어 (1)에 어긋난다.

**3의 증명.** $h \in D[X]$가 차수가 $1$ 이상인 공통인수이면 대입 준동형의 (3)의 (i), (iii)에 의해 $h^\iota$는 같은 차수의 공통인수이다. 거꾸로 $H \in K[X]$가 차수가 $1$ 이상인 공통인수라 하자. [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (4)에 의해 $(K, \iota)$는 $D$의 분수체 꼴의 쌍이다. [[primitive-polynomials-over-field-of-fractions|분수체 위의 다항식과 원시 다항식]]의 (1)에 의해 $H = xh^\iota$인 $0$이 아닌 $x \in K$와 원시 다항식 $h \in D[X]$가 있고 $\deg h = \deg H$이다. $h^\iota$는 $f^\iota$와 $g^\iota$를 나누므로 같은 항목의 (3)에 의해 $h \mid f$이고 $h \mid g$이다. 체가 유일 인수분해 정역이라는 것은 [[unique-factorization-domain|유일 인수분해 정역]]의 (1)이다.

**4의 증명.** $\deg f = m$이므로 분해체의 (1)의 (i)과 대입 준동형의 (3)의 (i)에 의해 $f^\varphi = \varphi(a_m)(X - r_1) \cdots (X - r_m)$이다. $\varphi$는 체에서 나가는 준동형이고 $\varphi(1) = 1$이므로 단사이다. 종결식 항목의 (5)와 [[resultant-and-roots|근으로 쓴 종결식]]의 (2)에 의해
$$
\varphi(\varrho) = \varphi(a_m)^n\, g^\varphi(r_1) \cdots g^\varphi(r_m)
$$
이고 $\varphi(a_m) \ne 0$이다. $E$는 체이므로 $\varrho = 0$인 것은 정확히 $g^\varphi(r_i) = 0$인 $i$가 있을 때이고, 분해체의 (1)의 (ii)에 의해 $f^\varphi$의 $E$ 안의 근은 정확히 $r_1, \dots, r_m$이다. $\mathbb{C}[X]$의 영이 아닌 다항식이 $\mathbb{C}$에서 분해된다는 것은 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (i)이다.

**5의 증명.** 종결식 항목의 (3)에 의해 두 다항식의 역할을 바꾸어도 되므로 $a_m \ne 0$이라 하자. $\varrho \ne 0$이면 (1)의 등식을 $\varrho$로 나누면 된다. 거꾸로 $pf + qg = 1$이라 하자. $m = 0$이면 $\varrho = a_0^n \ne 0$이다. $m \ge 1$이면 분해체의 (10)에 의해 $f^\varphi$가 분해되는 $E$와 $\varphi$가 있다. $r \in E$가 $f^\varphi$와 $g^\varphi$의 공통근이면 $1 = p^\varphi(r)f^\varphi(r) + q^\varphi(r)g^\varphi(r) = 0$이 되어 모순이므로 공통근은 없고, (4)에 의해 $\varrho \ne 0$이다.
:::

## 예시와 반례

:::example[종결식을 배수의 합으로 쓰기]
$f = X^2 - 3X + 2$, $g = X - 3$이면 $\mathfrak{R}_{2,1}(f, g) = g(1)g(2) = 2$입니다. $f = X(X - 3) + 2$이므로
$$
1 \cdot f + (-X) \cdot g = 2
$$
이고, $u = 1$의 차수는 $0$, $v = -X$의 차수는 $1$이라 (1)의 범위에 듭니다.
:::

:::example[실근은 없고 공통인수는 있는 경우]
$\mathbb{R}[X]$에서 $f = X^2 + 1$과 $g = X^4 - 1$은 실수인 공통근이 없지만 $f$ 자신이 공통인수입니다. $g(i) = g(-i) = 0$이므로 $\mathfrak{R}_{2,4}(f, g) = 0$입니다. $f$가 $\mathbb{R}$에서 분해되지 않으므로 (4)를 $E = \mathbb{R}$로 쓸 수 없고, $E = \mathbb{C}$로 쓰면 공통근 $i$, $-i$를 봅니다.
:::

:::counterexample[공통인수가 없어도 종결식이 0인 경우]
$\mathbb{Q}[X]$에서 $f = X$, $g = X - 1$이고 $m = n = 2$로 두면 $a_2 = b_2 = 0$이라 종결식은 $0$입니다. $f - g = 1$이므로 차수가 $1$ 이상인 공통인수는 없습니다. (2)의 (ㄱ)과, (5)의 가정 "$a_m \ne 0$ 또는 $b_n \ne 0$"을 뺄 수 없다는 것을 보여 줍니다.
:::

:::counterexample[상수인 공통인수]
$\mathbb{Z}[X]$에서 $f = 2X$, $g = 2$는 둘 다 $2$로 나누어떨어집니다. 그런데 $\mathfrak{R}_{1,1}(f, g) = 2 \cdot 2 - 0 \cdot 0 = 4 \ne 0$입니다. 종결식이 $0$인지는 차수가 $1$ 이상인 공통인수만 알아봅니다.
:::

## 확인 질문

:::check[$n = 0$이고 $g$가 $0$이 아닌 상수이면 (5)는 무엇을 말하는가?]
$m \ge 1$이고 $\mathfrak{R}_{m,0}(f, g) = b_0^m \ne 0$이며, $p = 0$, $q = b_0^{-1}$로 $1$을 씁니다. $f$가 무엇이든, $f = 0$이어도 성립합니다. $b_n = b_0 \ne 0$이므로 (5)의 가정이 채워집니다.
:::

:::check[(1)에서 $u$와 $v$의 차수를 제한하지 않으면 $D = k$일 때 어떤 상수를 $uf + vg$로 쓸 수 있는가?]
$a_m \ne 0$이나 $b_n \ne 0$이면, 종결식이 $0$이 아닐 때 (5)에 의해 $1$을 쓸 수 있으므로 모든 상수를 쓸 수 있습니다. 종결식이 $0$일 때는 (5)에 의해 $1$을 쓸 수 없고, 따라서 $0$이 아닌 상수도 쓸 수 없습니다.
:::
