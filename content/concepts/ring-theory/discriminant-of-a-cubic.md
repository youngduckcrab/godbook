---
title: 삼차식의 판별식
title_en: Discriminant of a Cubic
aliases: [삼차방정식의 판별식, 모닉 삼차식의 판별식, cubic discriminant]
kind: proposition
field: ring-theory
msc: ["12D10", "05E05"]
level: undergrad
proof: full
summary: 세 근의 차를 두 개씩 모두 곱해 제곱한 값은 근의 대칭식이므로 계수로 쓸 수 있다. 모닉 삼차식에서 그 식을 대칭다항식의 기본정리로 구하고, 중근이 있을 조건과 실수 계수일 때 실근의 개수를 그 부호로 읽는다. 이차식의 판별식과 같은 방식의 식임을 함께 보인다.
requires: [injective-surjective-bijective, laws-of-exponents, ring, ring-basic-properties, ring-homomorphism, ring-examples, integral-domain, field, characteristic-of-a-ring, field-of-fractions, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, multiple-roots-and-derivative, splitting-field, polynomials-and-polynomial-functions, order-properties-of-reals, complex-field, complex-conjugate, number-of-subsets-of-given-size, product-over-a-finite-set-in-a-commutative-ring, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, total-degree-and-homogeneous-polynomials, standard-monomial-orders, leading-exponent, elementary-symmetric-polynomials, fundamental-theorem-of-symmetric-polynomials, roots-and-coefficients]
sources:
  - ref: judson-abstract-algebra
    loc: "23.5 Exercises, 연습문제 22 (p.309)"
    checked: original
    note: "출처는 표수가 0 인 체 위의 근이 서로 다른 다항식에서 ∆ = ∏_{i<j}(α_i − α_j) 의 제곱 ∆² 을 판별식이라 하고, x² + bx + c 이면 b² − 4c, x³ + px + q 이면 −4p³ − 27q² 임을 보이라는 연습문제를 낸다. 앞의 것이 (7), 뒤의 것이 (3)의 (i)과 (2)이다. 이 항목은 이차항이 있는 삼차식까지, 단위원을 갖는 가환환에서 진술한다. ∆² 이 밑체에 든다는 (c)는 (2)와 같은 내용이다."
  - ref: judson-abstract-algebra
    loc: "17.6 Additional Exercises: Solving the Cubic and Quartic Equations, 연습문제 1, 2 (p.222), 7, 8 (p.223)"
    checked: original
    note: "출처의 연습문제 7 은 y³ + py + q = 0 의 판별식을 ∆ = p³/27 + q²/4 로 정하고, ∆ = 0 이면 실근 셋 가운데 적어도 둘이 같고, ∆ > 0 이면 실근 하나와 켤레인 허근 둘, ∆ < 0 이면 서로 다른 실근 셋임을 보이라고 한다. 이것이 (6)이고, 출처의 ∆ 는 이 항목의 𝔇(f) 를 −108 로 나눈 수라 부호가 반대이다. 연습문제 2 는 x = y − b/3 을 대입해 이차항을 없애는 것으로 (5)의 (ii)이고, 연습문제 1 은 ax² + bx + c = 0 의 판별식 b² − 4ac 와 근의 종류를 적는다. 연습문제 8 의 (c)는 x³ − 3x + 2 = 0 을 풀게 하며, 예시 '부호가 다른 세 삼차식'의 둘째 식이다."
  - ref: mathlib4-polynomial-discriminant
    loc: "Mathlib/RingTheory/Polynomial/Resultant/Basic.lean:957–959 (discr_of_degree_eq_two), 1018–1024 (discr_of_degree_eq_three)"
    checked: original
    note: "출처는 f 와 그 도함수의 실베스터 행렬의 마지막 행을 고친 행렬의 행렬식에 부호를 붙여 판별식을 정하고, 그것이 차수가 3 인 다항식에서 a_2²a_1² − 4a_3a_1³ − 4a_2³a_0 − 27a_3²a_0² + 18a_3a_2a_1a_0 과 같다고 적는다(a_i 는 i차 계수). 최고차계수가 1 이면 이 항목의 𝔇(f) 와 같은 식이다. 이 항목은 그 행렬을 쓰지 않는다."
  - ref: chen-napkin
    loc: "More properties of the discriminant 장, 문제 [Root representation of Δ_K] alg-NT/discriminant.tex:51–64"
    checked: original
    note: "출처는 이차식의 판별식 B² − 4AC 를 적고, 더 일반적으로 차수가 n 이고 최고차계수가 c 인 다항식의 판별식을 c^{2n−2}∏_{i<j}(z_i − z_j)² 으로 정한다. (2)와 (7)의 오른쪽은 n = 3, 2 이고 c = 1 인 경우이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$R$이 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이고 $R[T]$가 부정원을 $T$로 쓴 [[polynomial-ring|다항식환]]이라 하자. 원소 앞의 정수는 정수배이다. 차수가 $3$인 모닉 다항식 $f = T^3 + aT^2 + bT + c \in R[T]$에 대하여
$$
\begin{aligned}
\mathfrak{D}(f) = {}& a^2b^2 - 4b^3 - 4a^3c \\
&+ 18abc - 27c^2
\end{aligned}
$$
를 $f$의 **판별식**(discriminant)이라 한다. $\mathfrak{D}(f) \in R$이다. 계수를 준동형 $\varphi$로 옮긴 다항식 $f^\varphi$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. 다음이 성립한다.

1. (다항식의 등식) $R[X, Y, Z]$의 [[elementary-symmetric-polynomials|기본대칭다항식]] $\mathfrak{e}_1, \mathfrak{e}_2, \mathfrak{e}_3$에 대하여
   $$
   \begin{aligned}
   &(X - Y)^2 (Y - Z)^2 (Z - X)^2 \\
   &\quad = \mathfrak{e}_1^2\mathfrak{e}_2^2 - 4\mathfrak{e}_2^3 - 4\mathfrak{e}_1^3\mathfrak{e}_3 \\
   &\qquad + 18\,\mathfrak{e}_1\mathfrak{e}_2\mathfrak{e}_3 - 27\,\mathfrak{e}_3^2
   \end{aligned}
   $$
   이다.
2. (근의 차로 쓴 판별식) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이며, $r_1, r_2, r_3 \in S$이고 $S[T]$에서 $f^\varphi = (T - r_1)(T - r_2)(T - r_3)$이라 하자. 그러면
   $$
   \begin{aligned}
   \varphi(\mathfrak{D}(f)) = {}& (r_1 - r_2)^2 (r_2 - r_3)^2 \\
   &\cdot (r_3 - r_1)^2
   \end{aligned}
   $$
   이다.
3. (간단해지는 경우)
   - (i) $a = 0$이면 $\mathfrak{D}(f) = -4b^3 - 27c^2$이다.
   - (ii) $R$의 [[characteristic-of-a-ring|표수]]가 $2$이면 $\mathfrak{D}(f) = (ab + c)^2$이다.
   - (iii) $R$의 표수가 $3$이면 $\mathfrak{D}(f) = a^2b^2 - b^3 - a^3c$이다.
4. (중근) $F$와 $E$가 [[field|체]]이고 $\varphi : F \to E$가 $1$을 $1$로 보내는 환 준동형이며, $f \in F[T]$이고 $E[T]$에서 $f^\varphi = (T - r_1)(T - r_2)(T - r_3)$이라 하자. $\mathfrak{D}(f) = 0$인 것은 정확히 $f^\varphi$가 $E$ 안에 [[multiple-roots-and-derivative|중근]]을 가질 때이고, 정확히 $r_1, r_2, r_3$ 가운데 같은 것이 있을 때이다. $F$와 $f$에 대하여 이런 $E$, $\varphi$, $r_1$, $r_2$, $r_3$은 늘 있다.
5. (옮기기) $F$가 체이고 $f \in F[T]$라 하자.
   - (i) 모든 $u \in F$에서 $\mathfrak{D}(f(T + u)) = \mathfrak{D}(f)$이다.
   - (ii) $F$의 표수가 $3$이 아니고 $f = T^3 + aT^2 + bT + c$이면 $f\bigl(T - \frac{a}{3}\bigr) = T^3 + pT + q$이고, 여기서 $p = b - \frac{a^2}{3}$, $q = \frac{2a^3}{27} - \frac{ab}{3} + c$이다. 따라서 $\mathfrak{D}(f) = -4p^3 - 27q^2$이다.
6. (실수 계수의 삼차식) $f \in \mathbb{R}[T]$라 하고 $\iota : \mathbb{R} \to \mathbb{C}$로 계수를 옮긴 다항식을 $f^\iota$라 하자.
   - (i) $\mathfrak{D}(f) > 0$인 것은 정확히 $f$가 서로 다른 실근을 셋 가질 때이다.
   - (ii) $\mathfrak{D}(f) = 0$인 것은 정확히 $f = (T - r_1)(T - r_2)(T - r_3)$이고 $r_1, r_2, r_3$ 가운데 같은 것이 있는 실수 $r_1, r_2, r_3$이 있을 때이다.
   - (iii) $\mathfrak{D}(f) < 0$인 것은 정확히 $f$의 실근이 하나이고, $f^\iota$가 실수가 아닌 복소수 $z$와 $\overline{z}$를 근으로 가질 때이다.
7. (이차식) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $1$을 $1$로 보내는 환 준동형이며, $b, c \in R$이고 $r_1, r_2 \in S$에 대하여 $T^2 + \varphi(b)T + \varphi(c) = (T - r_1)(T - r_2)$이면
   $$
   \varphi(b^2 - 4c) = (r_1 - r_2)^2
   $$
   이다.
:::

:::english
Let $R$ be a commutative ring with identity $1$ and let $R[T]$ be the polynomial ring in the indeterminate $T$. Integers in front of elements are integer multiples. For a monic polynomial $f = T^3 + aT^2 + bT + c \in R[T]$ of degree $3$, the element
$$
\begin{aligned}
\mathfrak{D}(f) = {}& a^2b^2 - 4b^3 - 4a^3c \\
&+ 18abc - 27c^2
\end{aligned}
$$
of $R$ is called the **discriminant** of $f$. The polynomial $f^\varphi$ obtained by applying a homomorphism $\varphi$ to the coefficients is that of the entry on evaluation homomorphisms. The following hold.

1. (An identity of polynomials) For the elementary symmetric polynomials $\mathfrak{e}_1, \mathfrak{e}_2, \mathfrak{e}_3$ of $R[X, Y, Z]$,
   $$
   \begin{aligned}
   &(X - Y)^2 (Y - Z)^2 (Z - X)^2 \\
   &\quad = \mathfrak{e}_1^2\mathfrak{e}_2^2 - 4\mathfrak{e}_2^3 - 4\mathfrak{e}_1^3\mathfrak{e}_3 \\
   &\qquad + 18\,\mathfrak{e}_1\mathfrak{e}_2\mathfrak{e}_3 - 27\,\mathfrak{e}_3^2.
   \end{aligned}
   $$
2. (The discriminant in terms of the roots) Let $S$ be a commutative ring with identity, $\varphi : R \to S$ a ring homomorphism sending $1$ to $1$, and $r_1, r_2, r_3 \in S$ with $f^\varphi = (T - r_1)(T - r_2)(T - r_3)$ in $S[T]$. Then
   $$
   \begin{aligned}
   \varphi(\mathfrak{D}(f)) = {}& (r_1 - r_2)^2 (r_2 - r_3)^2 \\
   &\cdot (r_3 - r_1)^2.
   \end{aligned}
   $$
3. (Simpler cases)
   - (i) If $a = 0$, then $\mathfrak{D}(f) = -4b^3 - 27c^2$.
   - (ii) If $R$ has characteristic $2$, then $\mathfrak{D}(f) = (ab + c)^2$.
   - (iii) If $R$ has characteristic $3$, then $\mathfrak{D}(f) = a^2b^2 - b^3 - a^3c$.
4. (Multiple roots) Let $F$ and $E$ be fields, $\varphi : F \to E$ a ring homomorphism sending $1$ to $1$, $f \in F[T]$, and $f^\varphi = (T - r_1)(T - r_2)(T - r_3)$ in $E[T]$. Then $\mathfrak{D}(f) = 0$ if and only if $f^\varphi$ has a multiple root in $E$, and if and only if two of $r_1, r_2, r_3$ are equal. For all $F$ and $f$ such $E$, $\varphi$, $r_1$, $r_2$, $r_3$ exist.
5. (Translation) Let $F$ be a field and $f \in F[T]$.
   - (i) $\mathfrak{D}(f(T + u)) = \mathfrak{D}(f)$ for all $u \in F$.
   - (ii) If the characteristic of $F$ is not $3$ and $f = T^3 + aT^2 + bT + c$, then $f\bigl(T - \frac{a}{3}\bigr) = T^3 + pT + q$ with $p = b - \frac{a^2}{3}$ and $q = \frac{2a^3}{27} - \frac{ab}{3} + c$. Hence $\mathfrak{D}(f) = -4p^3 - 27q^2$.
6. (Real cubics) Let $f \in \mathbb{R}[T]$ and let $f^\iota$ be the polynomial obtained by applying $\iota : \mathbb{R} \to \mathbb{C}$ to the coefficients.
   - (i) $\mathfrak{D}(f) > 0$ if and only if $f$ has three distinct real roots.
   - (ii) $\mathfrak{D}(f) = 0$ if and only if $f = (T - r_1)(T - r_2)(T - r_3)$ for some real numbers $r_1, r_2, r_3$ of which two are equal.
   - (iii) $\mathfrak{D}(f) < 0$ if and only if $f$ has exactly one real root and $f^\iota$ has $z$ and $\overline{z}$ as roots for some complex number $z$ that is not real.
7. (Quadratics) Let $S$ be a commutative ring with identity, $\varphi : R \to S$ a ring homomorphism sending $1$ to $1$, $b, c \in R$, and $r_1, r_2 \in S$ with $T^2 + \varphi(b)T + \varphi(c) = (T - r_1)(T - r_2)$. Then
   $$
   \varphi(b^2 - 4c) = (r_1 - r_2)^2.
   $$
:::

## 직관

이차식 $T^2 + bT + c$의 $b^2 - 4c$는 두 근의 차의 제곱입니다((7)). 두 근이 같으면 $0$이 되고, 근의 차례를 바꾸어도 제곱이라 달라지지 않습니다. 삼차식에서도 같은 일을 합니다. 세 근에서 두 개씩 고른 차를 모두 곱하고 제곱하면, 같은 근이 있을 때 $0$이 되고 근의 차례에 상관없는 값이 됩니다. 대칭다항식의 기본정리에 의해 이 값은 계수의 식이 되고, 그 식이 $\mathfrak{D}(f)$입니다.

실수 계수일 때 부호가 근의 모양을 알려 주는 까닭도 근의 차에서 보입니다. 세 근이 모두 실수이면 실수의 제곱이므로 $0$ 이상입니다. 실수가 아닌 근 $z$가 있으면 $\overline{z}$도 근이고, $z - \overline{z}$는 $i$의 실수배라서 제곱이 음수가 됩니다. 나머지 두 차는 서로 켤레여서 그 곱의 제곱은 양수입니다.

## 증명

:::idea
(1)의 왼쪽은 정수 계수의 6차 동차 대칭다항식이다. 기본정리의 (6)이 나타날 수 있는 항을 다섯으로 줄여 주므로, 계수는 수를 몇 번 대입해 정할 수 있다.
:::

:::hint
$\mathfrak{e}_1^{\gamma_1}\mathfrak{e}_2^{\gamma_2}\mathfrak{e}_3^{\gamma_3}$이 나타나려면 $\gamma_1 + 2\gamma_2 + 3\gamma_3$은 얼마이고, $\gamma_1 + \gamma_2 + \gamma_3$은 얼마 이하여야 하나요?
:::

:::proof
"기본정리 (6)"은 [[fundamental-theorem-of-symmetric-polynomials|대칭다항식의 기본정리]]의 (6), "선두 (3)"은 [[leading-exponent|선두 지수와 선두계수]]의 (3), "근과 계수 (2)"는 [[roots-and-coefficients|근과 계수의 관계]]의 (2)를 뜻한다.

**1의 증명.** *1단계: $R = \mathbb{Z}$일 때 나타날 수 있는 항.* $\mathbb{Z}[X, Y, Z]$에서 $D = (X - Y)^2(Y - Z)^2(Z - X)^2$이라 하자. 세 부정원을 $X_1, X_2, X_3$으로 쓰면 $D$는 $\{1, 2, 3\}$의 원소 $2$개짜리 부분집합 $\{i, j\}$ 전체([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 $\mathscr{P}_2(\{1, 2, 3\})$)에 걸쳐 $(X_i - X_j)^2$을 곱한 것이고, 제곱이므로 $i$와 $j$의 차례에 상관없다. 전단사 $\sigma$에 대하여 $\sigma D$는 $(X_{\sigma(i)} - X_{\sigma(j)})^2$을 모두 곱한 것이고, $\{i, j\}$에 $\{\sigma(i), \sigma(j)\}$를 대응시키는 함수는 이 부분집합들 사이의 전단사이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (3)에 의해 $\sigma D = D$이므로 $D$는 대칭다항식이다. 또 $D$는 $1$차 동차다항식 여섯 개의 곱이므로 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (2)에 의해 $6$차 동차다항식이다.

[[standard-monomial-orders|사전식 순서]]에 관한 선두 지수를 구한다. $X - Y$, $Y - Z$, $Z - X$의 선두 지수는 차례로 $(1, 0, 0)$, $(0, 1, 0)$, $(1, 0, 0)$이고 선두계수는 $1$, $1$, $-1$이다. $\mathbb{Z}$는 정역이므로 선두 (3)의 (ii)에 의해 세 다항식의 곱의 선두 지수는 $(2, 1, 0)$, 선두계수는 $-1$이고, 그 제곱 $D$의 선두 지수는 $(4, 2, 0)$, 선두계수는 $1$이다.

기본정리 (3)에 의해 $D = h(\mathfrak{e}_1, \mathfrak{e}_2, \mathfrak{e}_3)$인 $h \in \mathbb{Z}[X_1, X_2, X_3]$이 있다. $D \ne 0$이므로 $h \ne 0$이다. $\gamma \in \operatorname{supp} h$라 하자. 기본정리 (6)의 (ii)에 의해 $\gamma_1 + 2\gamma_2 + 3\gamma_3 = 6$이다. 기본정리 (6)의 (i)에 의해 첫 성분이 $\gamma_1 + \gamma_2 + \gamma_3$인 지수 벡터 $\overline{\gamma}$는 사전식 순서로 $(4, 2, 0)$ 이하이므로 $\gamma_1 + \gamma_2 + \gamma_3 \le 4$이다. 앞의 식에서 이 합을 두 배 한 것을 빼면 $\gamma_3 - \gamma_1 \ge -2$, 곧 $\gamma_1 \le \gamma_3 + 2$이다. $3\gamma_3 \le 6$이므로 $\gamma_3 \in \{0, 1, 2\}$이다.

- $\gamma_3 = 0$이면 $\gamma_1 + 2\gamma_2 = 6$이고 $\gamma_1 \le 2$이므로 $(2, 2, 0)$이거나 $(0, 3, 0)$이다.
- $\gamma_3 = 1$이면 $\gamma_1 + 2\gamma_2 = 3$이고 $\gamma_1 \le 3$이므로 $(3, 0, 1)$이거나 $(1, 1, 1)$이다.
- $\gamma_3 = 2$이면 $(0, 0, 2)$이다.

$\overline{\gamma} = (4, 2, 0)$인 $\gamma$는 $(2, 2, 0)$이므로 기본정리 (6)의 (i)에 의해 그 계수는 $D$의 선두계수 $1$이다. 따라서 정수 $k_1, k_2, k_3, k_4$가 있어
$$
\begin{aligned}
D = {}& \mathfrak{e}_1^2\mathfrak{e}_2^2 + k_1\mathfrak{e}_2^3 + k_2\mathfrak{e}_1^3\mathfrak{e}_3 \\
&+ k_3\mathfrak{e}_1\mathfrak{e}_2\mathfrak{e}_3 + k_4\mathfrak{e}_3^2
\end{aligned}
$$
이다.

*2단계: 계수 정하기.* 정수를 대입한다.

- $(1, -1, 0)$: $\mathfrak{e}_1, \mathfrak{e}_2, \mathfrak{e}_3$의 값은 $0, -1, 0$이고 $D$의 값은 $2^2 \cdot (-1)^2 \cdot (-1)^2 = 4$이다. $4 = -k_1$이므로 $k_1 = -4$이다.
- $(2, -1, -1)$: 값은 $0, -3, 2$이고 둘째와 셋째가 같으므로 $D$의 값은 $0$이다. $0 = -27k_1 + 4k_4 = 108 + 4k_4$이므로 $k_4 = -27$이다.
- $(2, 2, -1)$: 값은 $3, 0, -4$이고 $D$의 값은 $0$이다. $0 = -108k_2 + 16k_4 = -108k_2 - 432$이므로 $k_2 = -4$이다.
- $(1, 1, 1)$: 값은 $3, 3, 1$이고 $D$의 값은 $0$이다. $0 = 81 + 27k_1 + 27k_2 + 9k_3 + k_4 = 9k_3 - 162$이므로 $k_3 = 18$이다.

이것으로 $\mathbb{Z}[X, Y, Z]$에서 등식이 성립한다.

*3단계: 일반의 $R$.* 정수 $q$에 정수배 $q \cdot 1 \in R$를 대응시키는 함수 $\eta : \mathbb{Z} \to R$는 [[laws-of-exponents|지수법칙]]의 (6)과 [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $1$을 $1$로 보내는 환 준동형이다. [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (3)에 의해 $\eta$의 계수 사상 $\mathbb{Z}[X, Y, Z] \to R[X, Y, Z]$는 부정원을 부정원으로 보내는 환 준동형이고, 기본대칭다항식의 (4)의 (iii)에 의해 $\mathfrak{e}_k$를 $\mathfrak{e}_k$로 보낸다. $\mathbb{Z}[X, Y, Z]$에서의 등식에 이것을 적용하면 $R[X, Y, Z]$에서의 등식을 얻는다.

**2의 증명.** 근과 계수 (2)를 $S$에서 $f^\varphi = T^3 + \varphi(a)T^2 + \varphi(b)T + \varphi(c)$에 쓰면 $r = (r_1, r_2, r_3)$에 대하여 $\mathfrak{e}_1(r) = -\varphi(a)$, $\mathfrak{e}_2(r) = \varphi(b)$, $\mathfrak{e}_3(r) = -\varphi(c)$이다. (1)을 $S$에 쓰고 $r$을 대입하면
$$
\begin{aligned}
&(r_1 - r_2)^2(r_2 - r_3)^2(r_3 - r_1)^2 \\
&\quad = \varphi(a)^2\varphi(b)^2 - 4\varphi(b)^3 \\
&\qquad - 4\varphi(a)^3\varphi(c) \\
&\qquad + 18\varphi(a)\varphi(b)\varphi(c) - 27\varphi(c)^2
\end{aligned}
$$
이다. $\mathfrak{e}_1^3\mathfrak{e}_3$과 $\mathfrak{e}_1\mathfrak{e}_2\mathfrak{e}_3$에서는 음의 부호가 짝수 번 곱해지기 때문이다. 오른쪽은 $\varphi(\mathfrak{D}(f))$이다.

**3의 증명.** (i)은 정의에 $a = 0$을 넣은 것이다. (ii) 표수가 $2$이면 [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 짝수 배는 $0$이고 홀수 배는 자기 자신이며 $-c^2 = c^2$이다. 따라서 $\mathfrak{D}(f) = a^2b^2 + c^2$이고, $(ab + c)^2 = a^2b^2 + 2abc + c^2$도 같다. (iii) 표수가 $3$이면 $3$의 배수 배는 $0$이고 $-4b^3 = -b^3$, $-4a^3c = -a^3c$이다.

**4의 증명.** $\varphi$는 단사이다. 실제로 $x \in F$, $x \ne 0$이면 $\varphi(x)\varphi(x^{-1}) = \varphi(1) = 1 \ne 0$이므로 $\varphi(x) \ne 0$이고, 환 준동형의 (2)에 의해 단사이다. 따라서 $\mathfrak{D}(f) = 0$인 것은 정확히 $\varphi(\mathfrak{D}(f)) = 0$일 때이다. 체 $E$는 정역이므로(가역원과 체의 (3)) (2)에 의해 이것은 정확히 $r_1, r_2, r_3$ 가운데 같은 것이 있을 때이다.

$r_i = r_j$이고 $i \ne j$이면 $(T - r_i)^2$이 $f^\varphi$를 나누므로 $r_i$는 $f^\varphi$의 중근이다. 거꾸로 $s \in E$가 $f^\varphi$의 중근이면 $f^\varphi = (T - s)^2 g$인 $g \in E[T]$가 있다. $f^\varphi(s) = 0$이므로 어떤 $i$에서 $s = r_i$이다. 나머지 둘을 $r_j$, $r_k$라 하면 $(T - s)^2g = (T - s)(T - r_j)(T - r_k)$이고, $E[T]$는 정역이므로([[degree-of-a-polynomial|다항식의 차수]]의 (6)) $(T - s)g = (T - r_j)(T - r_k)$이다. $s$를 대입하면 $0 = (s - r_j)(s - r_k)$이므로 $s = r_j$이거나 $s = r_k$이다. 어느 경우나 $r_1, r_2, r_3$ 가운데 같은 것이 있다.

$E$, $\varphi$와 세 원소가 있다는 것은 [[splitting-field|분해체]]의 (10)이다. $f^\varphi$는 $E$에서 분해되고 모닉이며 차수가 $3$이므로 그 (1)의 (i)에 의해 $(T - r_1)(T - r_2)(T - r_3)$ 꼴이다.

**5의 증명.** (i) $f(T + u)$는 대입 준동형의 (9)의 $\tau_u(f)$이고, 그 (9)의 (ii)에 의해 차수가 $3$인 모닉 다항식이다. (4)의 $E$, $\varphi$, $r_1$, $r_2$, $r_3$을 잡고 $v = \varphi(u)$라 하자. $g \in F[T]$에 $(\tau_u(g))^\varphi$를 대응시키는 함수와 $\tau_v(g^\varphi)$를 대응시키는 함수는 둘 다 $1$을 $1$로 보내는 환 준동형 $F[T] \to E[T]$이고, 상수 $x$를 $\varphi(x)$로, $T$를 $T + v$로 보낸다. 대입 준동형의 (7)에 의해 둘은 같다. 따라서
$$
\begin{aligned}
&(\tau_u(f))^\varphi \\
&\quad = \tau_v\bigl((T - r_1)(T - r_2)(T - r_3)\bigr) \\
&\quad = (T - r_1')(T - r_2')(T - r_3')
\end{aligned}
$$
이고, 여기서 $r_i' = r_i - v$이다. $r_i' - r_j' = r_i - r_j$이므로 (2)에 의해 $\varphi(\mathfrak{D}(\tau_u(f))) = \varphi(\mathfrak{D}(f))$이고, $\varphi$는 단사이다.

(ii) 표수가 $3$이 아니면 환의 표수의 (1)과 (3)에 의해 $F$에서 $3 \cdot 1 \ne 0$이다. $m = \frac{a}{3}$이라 하면 $a = 3m$이다. 전개하면
$$
\begin{aligned}
&(T - m)^3 \\
&\quad = T^3 - 3mT^2 + 3m^2T - m^3, \\
&3m(T - m)^2 \\
&\quad = 3mT^2 - 6m^2T + 3m^3, \\
&b(T - m) = bT - bm
\end{aligned}
$$
이고, 세 식과 $c$를 더하면 $T^2$의 계수는 $0$, $T$의 계수는 $b - 3m^2 = b - \frac{a^2}{3}$, 상수항은 $2m^3 - bm + c = \frac{2a^3}{27} - \frac{ab}{3} + c$이다. (i)과 (3)의 (i)에서 마지막 등식이 나온다.

**6의 증명.** $f^\iota$는 차수가 $3$인 모닉 다항식이므로 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (i)에 의해 $f^\iota = (T - z_1)(T - z_2)(T - z_3)$인 복소수 $z_1, z_2, z_3$이 있고, 그 (4)의 (ii)에 의해 $f^\iota$의 근은 정확히 $z_1, z_2, z_3$이다. 실수 $x$가 $f$의 근인 것은 정확히 $\iota(x)$가 $f^\iota$의 근일 때이다(대입 준동형의 (5), $\iota$는 단사이다). 두 경우로 나눈다.

*경우 A: 셋 모두 실수인 복소수이다.* $z_i = \iota(r_i)$인 실수 $r_i$가 있다. $\iota$의 계수 사상은 단사이므로(대입 준동형의 (3)의 (ii)) $f = (T - r_1)(T - r_2)(T - r_3)$이다. (2)를 $\mathbb{R}$의 항등함수에 쓰면 $\mathfrak{D}(f)$는 세 실수 $r_1 - r_2$, $r_2 - r_3$, $r_3 - r_1$의 곱의 제곱이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)에 의해 $r_1, r_2, r_3$이 서로 다르면 $\mathfrak{D}(f) > 0$이고, 같은 것이 있으면 $\mathfrak{D}(f) = 0$이다. 이 경우 $f^\iota$의 근은 모두 실수인 복소수이다.

*경우 B: 실수가 아닌 것이 있다.* 번호를 다시 매겨 $z = z_1$이 실수가 아니라 하자. 다항식과 다항함수의 (6)에 의해 $\overline{z}$도 $f^\iota$의 근이고 $\overline{z} \ne z$이다. 그러므로 $\overline{z}$는 $z_2$나 $z_3$이고, 번호를 바꾸어 $z_2 = \overline{z}$라 해도 된다. 근과 계수 (2)에 의해 $z + \overline{z} + z_3$은 $f$의 $T^2$의 계수 $a$에 대한 $\iota(-a)$이고, [[complex-conjugate|켤레복소수]]의 (3)에 의해 $z + \overline{z}$는 실수인 복소수이므로 $z_3$도 실수인 복소수이다. $z_3 = \iota(w)$라 하자. $f$의 실근은 $w$ 하나이다. $\overline{z_3} = z_3$이므로 $z_3 - z = -\overline{(\overline{z} - z_3)}$이고, 켤레복소수의 (3)과 (5)에 의해
$$
\begin{aligned}
(z - \overline{z})^2 &= \iota\bigl(-4 (\operatorname{Im} z)^2\bigr), \\
\bigl((\overline{z} - z_3)(z_3 - z)\bigr)^2 &= \iota(t^2)
\end{aligned}
$$
이다. 여기서 $t = (\operatorname{Re} z - w)^2 + (\operatorname{Im} z)^2$이다. (2)에 의해 $\iota(\mathfrak{D}(f))$는 두 수의 곱이고 $\iota$는 단사이므로 $\mathfrak{D}(f) = -4(\operatorname{Im} z)^2 t^2$이다. $\operatorname{Im} z \ne 0$이므로 $(\operatorname{Im} z)^2 > 0$이고 $t > 0$이다. 따라서 $\mathfrak{D}(f) < 0$이다.

경우 A와 B 가운데 정확히 하나가 일어난다. 경우 A에서 $r_1, r_2, r_3$이 서로 다르면 (i)의 근에 관한 조건만, 같은 것이 있으면 (ii)의 조건만, 경우 B에서는 (iii)의 조건만 성립한다. 실제로 (i)의 조건이 성립하면 $f^\iota$의 서로 다른 세 근이 모두 실수인 복소수이므로 경우 A이고 $r_1, r_2, r_3$이 서로 다르다. (ii)의 조건이 성립하면 $f^\iota$의 근이 모두 실수인 복소수이므로 경우 A이고, $f$의 실근은 많아야 두 개이므로 $r_1, r_2, r_3$ 가운데 같은 것이 있다. (iii)의 조건은 경우 B에서만 성립한다. $\mathfrak{D}(f)$의 부호도 세 경우에서 차례로 양수, $0$, 음수이므로 세 동치가 모두 성립한다.

**7의 증명.** 근과 계수 (2)에 의해 $r_1 + r_2 = -\varphi(b)$이고 $r_1r_2 = \varphi(c)$이다. $(r_1 - r_2)^2 = (r_1 + r_2)^2 - 4r_1r_2 = \varphi(b)^2 - 4\varphi(c)$이다.
:::

:::remark[이차식의 판별식과 이름]
이차방정식 $ax^2 + bx + c = 0$의 판별식 $b^2 - 4ac$에서 $a = 1$로 둔 것이 (7)의 $b^2 - 4c$이다. 차수가 $2$이든 $3$이든 모닉 다항식의 판별식은 근을 두 개씩 고른 차의 제곱을 모두 곱한 값이다. 실수를 성분으로 갖는 $2 \times 2$ 행렬 $A$의 판별식 $(\operatorname{tr} A)^2 - 4\det A$는 $b = -\operatorname{tr} A$, $c = \det A$인 이차식의 것이다. 기호 $\mathfrak{D}$는 차수가 $3$인 모닉 다항식에만 쓴다. 이차 수체의 판별식은 다항식이 아니라 수체에 정하는 정수이고, 이 항목의 것과 다른 정의이다.
:::

## 예시와 반례

:::example[부호가 다른 세 삼차식]
모두 $a = 0$이므로 (3)의 (i)을 씁니다.

- $T^3 - 3T + 1$: $-4(-27) - 27 = 81 > 0$이므로 서로 다른 실근이 셋입니다.
- $T^3 - 3T + 2$: $108 - 108 = 0$입니다. $(T - 1)^2(T + 2)$로 인수분해되고 $1$이 중근입니다.
- $T^3 - 2$: $-27 \cdot 4 = -108 < 0$이므로 실근은 하나이고, 나머지 두 근은 실수가 아닌 켤레복소수입니다.
:::

:::example[이차항이 있을 때]
$f = T^3 - 6T^2 + 11T - 6 = (T - 1)(T - 2)(T - 3)$이라 합시다. 근의 차로 계산하면 $(-1)^2 \cdot (-1)^2 \cdot 2^2 = 4$입니다. 정의로 계산하면
$$
\begin{aligned}
&36 \cdot 121 - 4 \cdot 1331 - 4(-216)(-6) \\
&\quad + 18(-6)(11)(-6) - 27 \cdot 36 \\
&= 4356 - 5324 - 5184 \\
&\quad + 7128 - 972 = 4
\end{aligned}
$$
입니다. (5)의 (ii)로는 $f(T + 2) = (T + 1)T(T - 1) = T^3 - T$이므로 $-4(-1)^3 = 4$입니다.
:::

:::counterexample[중근이 계수의 체에 들지 않는 경우]
체 $\mathbb{Z}_2$ 위의 다항식환 $\mathbb{Z}_2[u]$의 [[field-of-fractions|분수체]]를 $F$라 하면, 판별식이 $0$이어도 중근이 $F$ 안에 없는 $f$가 있습니다. $f = T^3 + uT = T(T^2 + u)$는 $a = 0$, $b = u$, $c = 0$이고 표수가 $2$이므로 (3)의 (ii)에 의해 $\mathfrak{D}(f) = 0$입니다. $E$ 안에서 $s^2 = u$이면 $T^2 + u = (T - s)^2$이므로 $s$가 중근입니다. 그러나 $s$는 $F$에 없습니다. $s = p/q$라면 $p^2 = uq^2$인데 왼쪽의 차수는 짝수, 오른쪽의 차수는 홀수입니다. (4)가 $E$ 안의 중근을 말하는 까닭입니다.
:::

:::counterexample[정역이 아닌 환에서 판별식이 0인 경우]
$\mathbb{Z}_4$에서 $f = T(T - [1])(T - [2])$라 하면 (2)에 의해 $\mathfrak{D}(f) = [-1]^2[-1]^2[2]^2 = [4] = [0]$입니다. 그러나 $[0], [1], [2]$는 서로 다릅니다. (4)에서 $E$가 체라는 가정은 곱이 $0$이면 인수 가운데 $0$이 있다는 데 쓰입니다.
:::

## 확인 질문

:::check[$T^3 + pT + q$가 실수 계수이고 $p > 0$이면 실근은 몇 개인가?]
하나입니다. $-4p^3 < 0$이고 $-27q^2 \le 0$이므로 $\mathfrak{D}(f) < 0$이고, (6)의 (iii)을 쓰면 됩니다. $p = 0$이면 $-27q^2$이므로 $q \ne 0$일 때 실근이 하나이고, $q = 0$이면 $f = T^3$이고 $0$이 세 번 겹칩니다.
:::

:::check[$4p^3 + 27q^2$의 부호로 판정하면 어떻게 되는가?]
부호가 뒤집힙니다. $\mathfrak{D}(f) = -(4p^3 + 27q^2)$이므로 $4p^3 + 27q^2 > 0$일 때 실근이 하나입니다. $4p^3 + 27q^2$을 $108$로 나눈 $\frac{p^3}{27} + \frac{q^2}{4}$을 판별식이라 부르는 책도 있으므로, 다른 책의 판정과 비교할 때는 부호의 약속을 먼저 확인해야 합니다.
:::
