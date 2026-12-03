---
title: 실계수 다항식의 인수분해
title_en: Factorization of Real Polynomials
aliases: [실수 위의 기약 다항식, 일차식과 기약 이차식의 곱, 실계수 다항식의 복소수 근, 복소수 근은 켤레로 나온다, factorization over the reals, irreducible polynomials over the reals]
kind: theorem
field: ring-theory
msc: ["12D05", "26C05"]
level: undergrad
summary: 실수 위의 모닉 기약 다항식은 X − r 과 b > 0 인 (X − a)² + b² 뿐이고, 차수가 1 이상인 실계수 다항식은 최고차계수와, 서로 다른 모닉 기약 다항식의 거듭제곱들의 곱으로 쓰이며 그 거듭제곱들은 둘씩 서로소이다. (X − a)² + b² 가 f 를 나누는 것은 a + bi 가 f 의 복소수 근인 것과 같다.
requires: [even-and-odd, strong-induction, mathematical-induction, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, ring, field, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, factor-theorem-for-polynomials, irreducible-polynomial, factorization-into-irreducible-polynomials, coprime-polynomials-and-bezout, complex-number, complex-field, complex-conjugate, polynomials-and-polynomial-functions, roots-of-real-polynomial-functions]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "2.2.3소절 Complex roots 의 첫 문단 (p.87); 2.3.2소절 Constant-coefficient higher-order ODEs 의 복소수 근 문단 (p.93)과 Example 2.3.5 (p.94); 6.1.3소절 The inverse transform 의 끝 문단 (p.298)"
    checked: original
    note: "출처 2.2.3소절(p.87)은 실수 계수 이차방정식 ar² + br + c = 0 의 근이 b² − 4ac < 0 일 때 α ± iβ 꼴의 쌍으로 나온다고 근의 공식으로 보이고, 2.3.2소절(p.93)은 n계 방정식에서 'Complex roots always come in pairs r = α ± iβ' 라고 증명 없이 적는다. 이 항목의 (4)의 (iv)가 그 문장이다. 출처 Example 2.3.5(p.94)는 특성방정식을 ((r − 1)² + 1)² = 0 으로 인수분해하고 근을 1 ± i(중복도 2)라 적는데, 이 항목의 (2)의 (X − a)² + b² 꼴의 거듭제곱이다. 출처 6.1.3소절(p.298)은 부분분수를 쓰려면 분모를 'linear and quadratic terms' 로 인수분해해야 한다고 적는다. 이 항목은 그 두 문장이 기대는 사실, 곧 실계수 다항식이 일차식과 근이 없는 이차식의 거듭제곱들의 곱이라는 것을 (2)와 (3)으로 진술하고 증명한다. 증명은 다항식환과 체 강의의 기약 다항식으로의 분해와 복소수체가 대수적으로 닫혀 있다는 것으로 한다."
  - ref: judson-abstract-algebra
    loc: "17.3절 Irreducible Polynomials, Example 17.11 (p.215); 21.1절 Extension Fields, Example 21.14 (p.264); 23.3절 Applications, Example 23.33 (p.306), Theorem 23.34 증명 뒤 문단 (p.307)"
    checked: original
    note: "출처 Example 17.11(p.215)과 Example 21.14(p.264)는 x² + 1 이 실수 위에서 기약이라고 적는다. 이 항목의 (1)은 그것을 b ≠ 0 인 (X − a)² + b² 로 넓혀 증명하고, (2)는 실수 위의 모닉 기약 다항식이 일차식과 이 꼴의 이차식뿐이라는 것을 진술한다. 출처 Example 23.33(p.306)은 실근이 셋인 유리수 계수 5차 다항식의 남은 두 근이 'must be complex conjugates' 라고 적는데, (4)의 (iv)를 쓰는 곳이다. Theorem 23.34(대수학의 기본정리) 증명 뒤 문단(p.307)은 'every polynomial of odd degree has a real root' 를 보이려면 해석학의 완비성 공리가 필요하다고 적는다. 차수가 홀수인 실계수 다항식이 근을 갖는지 묻는 이 항목의 둘째 확인 질문이 같은 사실을 묻는다. 출처는 다항식을 x 로, 이 사이트는 부정원을 X 로 쓴다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(그론월의 연속 가정과 L = 0 경우, 인수분해의 강한 귀납). 자기 검토에서 경계 경우의 문장과 메모를 고쳤다."
added: 2026-12-02
---

:::statement
$\mathbb{R}$는 [[field|가역원과 체]]의 (4)에 의해 체이다. 다항식환 $\mathbb{R}[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식과 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$, 최고차계수, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 대입한 값 $f(r)$, 근, 계수를 옮긴 다항식 $f^{\varphi}$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. 기약은 [[irreducible-polynomial|기약 다항식]]의 뜻이고, 서로소는 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 뜻이다. 다항식의 열의 곱과 거듭제곱 $g^e$는 환 $\mathbb{R}[X]$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]이다. 체 $\mathbb{C}$, 함수 $\iota : \mathbb{R} \to \mathbb{C}$, 실수를 복소수 자리에 쓰는 약속과 $a + bi$ 꼴은 [[complex-field|복소수체]]의 것이고, 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이다.

**복소수 근.** [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 $1$을 $1$로 보내는 환 준동형이므로, $f \in \mathbb{R}[X]$의 계수를 $\iota$로 옮긴 다항식 $f^{\iota} \in \mathbb{C}[X]$가 있다. 복소수 $z$가 $f^{\iota}$의 근일 때, 곧 $f^{\iota}(z) = 0$일 때 $z$를 $f$의 **복소수 근**(complex root)이라 한다. "$f$의 근"은 지금까지처럼 $f(x) = 0$인 실수 $x$를 뜻하고, 복소수 근과 구별한다.

다음이 성립한다. 아래에서 $f \in \mathbb{R}[X]$이다.

1. (근이 없는 이차식) $a$, $b$가 실수이고 $b \ne 0$이며 $h = (X - a)^2 + b^2$이라 하자. 그러면 $h = X^2 - 2aX + (a^2 + b^2)$은 차수가 $2$인 모닉 다항식이고, 근이 없으며, $\mathbb{R}$ 위에서 기약이다. $\mathbb{C}[X]$에서
   $$
   h^{\iota} = \bigl(X - (a + bi)\bigr)\bigl(X - (a - bi)\bigr)
   $$
   이고, $h$의 복소수 근은 정확히 $a + bi$와 $a - bi$이며, 이 둘은 서로 다르다.
2. (모닉 기약 다항식) $g \in \mathbb{R}[X]$가 모닉이라 하자. $g$가 $\mathbb{R}$ 위에서 기약인 것은 정확히 다음 둘 가운데 하나가 성립할 때이다.
   - (i) 어떤 실수 $r$에 대하여 $g = X - r$이다.
   - (ii) $0 < b$인 어떤 실수 $a$, $b$에 대하여 $g = (X - a)^2 + b^2$이다.

   (i)의 $r$은 $g$로 하나로 정해지고, (ii)의 $a$와 $b$도 $g$로 하나로 정해지며, (i)과 (ii)는 함께 성립하지 않는다.
3. (분해) $f \ne 0$이고 $\deg f \ge 1$이며 $c$가 $f$의 최고차계수라 하자. 그러면 자연수 $s$, 모닉 기약 다항식의 열 $g_1, \dots, g_s$, 자연수의 열 $e_1, \dots, e_s$가 있어 다음이 성립한다.
   - (i) $f = c\,g_1^{e_1} \cdots g_s^{e_s}$이다. 오른쪽은 상수 다항식 $c$와, $j$번째 항이 $g_j^{e_j}$인 다항식의 열의 곱의 곱이다.
   - (ii) $i \ne j$이면 $g_i \ne g_j$이고, $g_i^{e_i}$와 $g_j^{e_j}$는 서로소이다.
   - (iii) 모든 $j$에서 $g_j \mid f$이다. 또 모닉 기약 다항식 $p \in \mathbb{R}[X]$가 $f$를 나누는 것은 정확히 $p = g_j$인 $j$가 있을 때이다.
   - (iv) $\deg f = e_1 \deg g_1 + \cdots + e_s \deg g_s$이다. 오른쪽은 $j$번째 항이 $e_j \deg g_j$인 정수의 열의 합이다.

   (2)에 의해 각 $g_j$는 어떤 실수 $r$에 대한 $X - r$이거나, $0 < b$인 어떤 실수 $a$, $b$에 대한 $(X - a)^2 + b^2$이다.
4. (복소수 근과 인수)
   - (i) 실수 $r$에 대하여, $X - r \mid f$인 것은 정확히 $r$이 $f$의 근일 때이고, 또 정확히 $\iota(r)$이 $f$의 복소수 근일 때이다.
   - (ii) $a$, $b$가 실수이고 $b \ne 0$이면, $(X - a)^2 + b^2 \mid f$인 것은 정확히 $a + bi$가 $f$의 복소수 근일 때이다.
   - (iii) $f$와 $g_1, \dots, g_s$가 (3)의 것이라 하자. 복소수 $z$가 $f$의 복소수 근인 것은 정확히, 어떤 $j$와 실수 $r$에 대하여 $g_j = X - r$이고 $z = \iota(r)$이거나, 어떤 $j$와 $0 < b$인 실수 $a$, $b$에 대하여 $g_j = (X - a)^2 + b^2$이고 $z$가 $a + bi$와 $a - bi$ 가운데 하나일 때이다.
   - (iv) $z$가 $f$의 복소수 근이면 $\overline{z}$도 $f$의 복소수 근이다.
5. (다항함수의 복소수 근과 같다) [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (1)의 다항함수 $\operatorname{ev}_{\mathbb{R}}(f)$에 대하여, 복소수 $z$가 $f$의 복소수 근인 것은 정확히 $z$가 [[roots-of-real-polynomial-functions|실계수 다항함수의 복소수 근]]의 뜻으로 $\operatorname{ev}_{\mathbb{R}}(f)$의 복소수 근일 때이다.
:::

:::english
$\mathbb{R}$ is a field. The polynomial ring $\mathbb{R}[X]$, the coefficients $\operatorname{coef}_n$, constant polynomials with the reading convention, the indeterminate $X$, and divisibility $g \mid f$ are as in the entry on polynomial rings; degree, leading coefficient, and monic are as in the entry on degrees; the value $f(r)$, roots, and the polynomial $f^{\varphi}$ with coefficients carried over are as in the entry on evaluation homomorphisms. Irreducibility and coprimality are as in their entries. Products of sequences of polynomials and powers $g^e$ are those of the ring $\mathbb{R}[X]$. The field $\mathbb{C}$, the map $\iota : \mathbb{R} \to \mathbb{C}$, the convention of writing real numbers in place of complex numbers, the form $a + bi$, and the conjugate $\overline{z}$ are as in their entries.

**Complex roots.** Since $\iota$ is a ring homomorphism sending $1$ to $1$, every $f \in \mathbb{R}[X]$ has the polynomial $f^{\iota} \in \mathbb{C}[X]$ obtained by carrying its coefficients over by $\iota$. A complex number $z$ is called a **complex root** of $f$ when $z$ is a root of $f^{\iota}$, that is, when $f^{\iota}(z) = 0$. "A root of $f$" still means a real number $x$ with $f(x) = 0$, as distinct from a complex root.

The following hold. Below, $f \in \mathbb{R}[X]$.

1. (Quadratics without roots) Let $a$, $b$ be real numbers with $b \ne 0$ and let $h = (X - a)^2 + b^2$. Then $h = X^2 - 2aX + (a^2 + b^2)$ is a monic polynomial of degree $2$, has no root, and is irreducible over $\mathbb{R}$. In $\mathbb{C}[X]$
   $$
   h^{\iota} = \bigl(X - (a + bi)\bigr)\bigl(X - (a - bi)\bigr),
   $$
   the complex roots of $h$ are exactly $a + bi$ and $a - bi$, and these two are distinct.
2. (Monic irreducible polynomials) Let $g \in \mathbb{R}[X]$ be monic. Then $g$ is irreducible over $\mathbb{R}$ precisely when one of the following holds.
   - (i) $g = X - r$ for some real number $r$.
   - (ii) $g = (X - a)^2 + b^2$ for some real numbers $a$, $b$ with $0 < b$.

   The $r$ in (i) is determined by $g$, the $a$ and $b$ in (ii) are determined by $g$, and (i) and (ii) do not hold together.
3. (Factorization) Let $f \ne 0$ with $\deg f \ge 1$ and let $c$ be the leading coefficient of $f$. Then there are a natural number $s$, a sequence $g_1, \dots, g_s$ of monic irreducible polynomials, and a sequence $e_1, \dots, e_s$ of natural numbers such that:
   - (i) $f = c\,g_1^{e_1} \cdots g_s^{e_s}$, where the right-hand side is the product of the constant polynomial $c$ and the product of the sequence of polynomials whose $j$th term is $g_j^{e_j}$;
   - (ii) if $i \ne j$, then $g_i \ne g_j$, and $g_i^{e_i}$ and $g_j^{e_j}$ are coprime;
   - (iii) $g_j \mid f$ for every $j$; moreover, a monic irreducible polynomial $p \in \mathbb{R}[X]$ divides $f$ precisely when $p = g_j$ for some $j$;
   - (iv) $\deg f = e_1 \deg g_1 + \cdots + e_s \deg g_s$, the sum of the sequence of integers whose $j$th term is $e_j \deg g_j$.

   By (2), each $g_j$ is $X - r$ for some real number $r$, or $(X - a)^2 + b^2$ for some real numbers $a$, $b$ with $0 < b$.
4. (Complex roots and factors)
   - (i) For a real number $r$, $X - r \mid f$ precisely when $r$ is a root of $f$, and also precisely when $\iota(r)$ is a complex root of $f$.
   - (ii) If $a$, $b$ are real numbers with $b \ne 0$, then $(X - a)^2 + b^2 \mid f$ precisely when $a + bi$ is a complex root of $f$.
   - (iii) Let $f$ and $g_1, \dots, g_s$ be as in (3). A complex number $z$ is a complex root of $f$ precisely when either $g_j = X - r$ and $z = \iota(r)$ for some $j$ and some real number $r$, or $g_j = (X - a)^2 + b^2$ and $z$ is one of $a + bi$ and $a - bi$ for some $j$ and some real numbers $a$, $b$ with $0 < b$.
   - (iv) If $z$ is a complex root of $f$, then so is $\overline{z}$.
5. (Agreement with complex roots of polynomial functions) For the polynomial function $\operatorname{ev}_{\mathbb{R}}(f)$, a complex number $z$ is a complex root of $f$ precisely when $z$ is a complex root of $\operatorname{ev}_{\mathbb{R}}(f)$ in the sense of the entry on complex roots of real polynomial functions.
:::

## 직관

복소수에서는 차수가 $1$ 이상인 다항식이 일차식들의 곱으로 완전히 쪼개집니다. 실수 계수 다항식을 복소수로 옮겨 쪼개면, 실수인 근은 실수 위의 일차식 $X - r$을 주고, 실수가 아닌 근은 켤레와 짝을 지어 나옵니다. 짝 $a \pm bi$의 두 일차식을 곱하면 $X^2 - 2aX + (a^2 + b^2)$, 곧 계수가 다시 실수인 이차식 $(X - a)^2 + b^2$이 됩니다. 그래서 실수 위에서는 일차식과 이런 이차식이 더는 쪼갤 수 없는 조각입니다.

$(X - a)^2 + b^2$은 실수 $x$를 넣으면 $(x - a)^2 \ge 0$에 양수 $b^2$을 더한 값이므로 $0$이 될 수 없습니다. 이차식은 근이 없으면 기약이라는 것이 그대로 쓰입니다. 그러나 차수가 $4$ 이상이면 근이 없어도 기약이 아닐 수 있습니다. 아래 반례 '근이 없지만 기약이 아닌 X⁴ + 4'가 그런 예입니다.

같은 기약 인수를 모아 거듭제곱으로 쓰면, 서로 다른 조각의 거듭제곱들은 공통인 모닉 약수가 $1$뿐인 서로소가 됩니다. 이 꼴은 서로소인 인수마다 따로 다루는 논법(예컨대 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]])에 바로 넣을 수 있습니다.

## 증명

:::idea
실수가 아닌 복소수 근 $z$가 있으면 $\overline{z}$도 근이고, $(X - a)^2 + b^2$로 나눈 나머지 $u + vX$는 $z$와 $\overline{z}$ 두 곳에서 $0$이 되므로 영다항식이다. 이것으로 모닉 기약 다항식을 분류하고, 기약 인수를 하나씩 가장 큰 거듭제곱으로 떼어 내는 강한 귀납으로 분해한다.
:::

:::hint
$b \ne 0$이고 $a + bi$가 $g$의 복소수 근이라 합시다. $g$를 $(X - a)^2 + b^2$로 나눈 나머지를 $u + vX$로 쓰고, $\iota$로 옮긴 식에 $a + bi$와 $a - bi$를 넣어 두 식을 빼 보세요.
:::

:::hint
모닉 기약 다항식 $g$의 복소수 근 $z$를 하나 잡습니다. $z$가 실수인 복소수이면 인수 정리, 아니면 첫째 힌트를 씁니다. 그 뒤 기약인 두 모닉 다항식의 한쪽이 다른 쪽을 나누면 같다는 것을 씁니다.
:::

:::hint
분해는 모닉 다항식의 차수에 대한 강한 귀납으로 합니다. 모닉 기약 인수 $h$를 하나 잡고 $h^k \mid F$인 가장 큰 $k$를 씁니다.
:::

:::proof
**(1)의 증명.** 환 $\mathbb{R}[X]$에서 $(X - a)^2 = X^2 - 2aX + a^2$이므로 $h = X^2 - 2aX + (a^2 + b^2)$이다. [[polynomial-ring|다항식환]]의 (5)의 (i)에 의해 $h$의 계수는 $\operatorname{coef}_2(h) = 1$, $\operatorname{coef}_1(h) = -2a$, $\operatorname{coef}_0(h) = a^2 + b^2$이고 $n > 2$이면 $0$이므로, [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 $h$는 차수가 $2$인 모닉 다항식이다.

실수 $x$에 대하여 [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 $h(x) = (x - a)^2 + b^2$이다. [[order-properties-of-reals]]의 (5)의 (iii)에 의해 $0 \le (x - a)^2$이고, $b \ne 0$이므로 (5)의 (i)에 의해 $0 < b^2$이며, (2)의 (iv)에 의해 $0 < h(x)$이다. 따라서 $h$는 근이 없고, [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $\mathbb{R}$ 위에서 기약이다.

$z = a + bi$라 하면 [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{z} = a - bi$이고, 그 항목의 (3), (5)에 의해 $z + \overline{z} = 2a$, $z\overline{z} = a^2 + b^2$이다(실수는 [[complex-field|복소수체]]의 (3)의 약속대로 $\iota$로 옮겨 읽는다). 따라서 환 $\mathbb{C}[X]$에서
$$
\begin{aligned}
&(X - z)(X - \overline{z}) \\
&\quad = X^2 - (z + \overline{z})X + z\overline{z} \\
&\quad = X^2 - 2aX + (a^2 + b^2)
\end{aligned}
$$
이다. 한편 [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 $\iota$의 계수 사상은 $X$를 $X$로, 상수 다항식 $c$를 $\iota(c)$로 보내는 환 준동형이므로 $h^{\iota} = X^2 - \iota(2a)X + \iota(a^2 + b^2)$이고, 이것은 위 식의 마지막 다항식과 같다. 복소수 $w$에 대하여 [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $h^{\iota}(w) = (w - z)(w - \overline{z})$이고, $\mathbb{C}$는 체이므로([[complex-field|복소수체]]의 (1)) [[field|가역원과 체]]의 (3)에 의해 이 곱이 $0$인 것은 정확히 $w = z$이거나 $w = \overline{z}$일 때이다. 곧 $h$의 복소수 근은 정확히 $z$와 $\overline{z}$이다. $\operatorname{Im} z = b$이고 $\operatorname{Im} \overline{z} = -b$이며 $b \ne 0$이므로 $b \ne -b$이고, [[complex-field|복소수체]]의 (4)에 의해 $z \ne \overline{z}$이다.

**보조 사실 (가).** $g \in \mathbb{R}[X]$이고 $a$, $b$가 실수, $b \ne 0$이며 $a + bi$가 $g$의 복소수 근이면 $(X - a)^2 + b^2 \mid g$이다.

증명: $h = (X - a)^2 + b^2$, $z = a + bi$라 하자. [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (6)의 (iii)과 (ii)에 의해 $\overline{z}$도 $g^{\iota}$의 근이다. $h \ne 0$이므로 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (2)에 의해 $g = hq + \rho$이고 $\rho = 0$이거나 $\deg \rho < 2$인 $q, \rho \in \mathbb{R}[X]$가 있다. [[degree-of-a-polynomial|다항식의 차수]]의 (1)에 의해 실수 $u = \operatorname{coef}_0(\rho)$, $v = \operatorname{coef}_1(\rho)$에 대하여 $\rho = u + vX$이다. 계수 사상은 환 준동형이므로 $g^{\iota} = h^{\iota}q^{\iota} + \rho^{\iota}$이고, $w \in \{z, \overline{z}\}$에서 [[evaluation-homomorphism|대입 준동형]]의 (2)와 (1)에 의해 $0 = g^{\iota}(w) = h^{\iota}(w)q^{\iota}(w) + \rho^{\iota}(w) = \rho^{\iota}(w)$이다. [[evaluation-homomorphism|대입 준동형]]의 (6)에 의해 $\rho^{\iota}(w) = \iota(u) + \iota(v)w$이므로 $\iota(u) + \iota(v)z = 0$이고 $\iota(u) + \iota(v)\overline{z} = 0$이다. 두 식을 빼면 $\iota(v)(z - \overline{z}) = 0$이고, [[complex-conjugate|켤레복소수]]의 (3)에 의해 $z - \overline{z} = 2bi \ne 0$이므로 [[field|가역원과 체]]의 (3)에 의해 $\iota(v) = 0$이다. [[complex-field|복소수체]]의 (2)에 의해 $\iota$는 단사이고 $\iota(0) = 0$이므로 $v = 0$이다. 그러면 $\iota(u) = 0$이므로 $u = 0$이다. 따라서 $\rho = 0$이고 $g = hq$, 곧 $h \mid g$이다.

**보조 사실 (나).** $p$, $g$가 서로 다른 모닉 기약 다항식이면 $p$와 $g$는 서로소이다.

증명: $d$가 $p$와 $g$를 함께 나누는 모닉 다항식이라 하자. $p = de$인 $e \in \mathbb{R}[X]$가 있고, $p \ne 0$이므로 $d \ne 0$, $e \ne 0$이며, $d$가 모닉이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $\deg d + \deg e = \deg p$이다. $\deg d = 0$이면 그 항목의 (2)에 의해 $d$는 상수 다항식이고, 모닉이므로 $d = 1$이다. $\deg d \ge 1$이라 하자. $\deg e \ge 1$이면 $\deg d < \deg p$, $\deg e < \deg p$이므로 $p$가 기약이라는 것에 어긋난다. 따라서 $\deg e = 0$이고 $e$는 영이 아닌 상수 다항식 $e_0$이며, 최고차계수를 비교하면 ($p$와 $d$는 모닉) $1 = e_0$이므로 $p = d$이다. 그러면 $p \mid g$이고, [[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)에 의해 $p = g$가 되어 가정에 어긋난다. 따라서 $d = 1$이고, $p$와 $g$는 서로소이다.

**(2)의 증명.** (i)이 성립하면 [[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $X - r$은 차수가 $1$인 모닉 다항식이므로 [[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)에 의해 기약이다. (ii)가 성립하면 (1)에 의해 기약이다.

거꾸로 $g$가 모닉이고 기약이라 하자. 기약의 정의에 의해 $d = \deg g \ge 1$이다. $\iota$는 단사이므로 [[evaluation-homomorphism|대입 준동형]]의 (3)의 (i)에 의해 $g^{\iota} \ne 0$이고 $\deg g^{\iota} = d \ge 1$이며, [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (ii)에 의해 $g^{\iota}$는 근 $z \in \mathbb{C}$를 갖는다.

- $\operatorname{Im} z = 0$이면 [[complex-field|복소수체]]의 (2)의 (iii)에 의해 $z = \iota(r)$이고 $r = \operatorname{Re} z$이다. [[evaluation-homomorphism|대입 준동형]]의 (5)에 의해 $\iota(g(r)) = g^{\iota}(\iota(r)) = 0$이고 $\iota$는 단사이므로 $g(r) = 0$이다. [[factor-theorem-for-polynomials|인수 정리]]의 (2)에 의해 $X - r \mid g$이고, $X - r$과 $g$는 모닉 기약 다항식이므로 [[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)에 의해 $g = X - r$이다.
- $\operatorname{Im} z \ne 0$이면 $a = \operatorname{Re} z$, $b = |\operatorname{Im} z|$로 두자. [[absolute-value]]의 (2)에 의해 $0 < b$이고, 그 항목의 (1)에 의해 $\operatorname{Im} z$는 $b$이거나 $-b$이다. $\operatorname{Im} z = b$이면 $z = a + bi$가 $g$의 복소수 근이고, $\operatorname{Im} z = -b$이면 $z = a - bi$이므로 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (6)의 (iii), (ii)에 의해 $\overline{z} = a + bi$가 $g$의 복소수 근이다. 어느 쪽이든 (가)에 의해 $(X - a)^2 + b^2 \mid g$이다. (1)에 의해 $(X - a)^2 + b^2$은 모닉 기약 다항식이므로 [[irreducible-polynomial|기약 다항식]]의 (3)의 (iv)에 의해 $g = (X - a)^2 + b^2$이다.

하나로 정해진다는 것: [[degree-of-a-polynomial|다항식의 차수]]에 의해 (i)의 꼴은 차수가 $1$이고 (ii)의 꼴은 (1)에 의해 차수가 $2$이므로 둘은 함께 성립하지 않는다. $X - r = X - r'$이면 상수항을 비교해 $r = r'$이다. $0 < b$, $0 < b'$이고 $(X - a)^2 + b^2 = (X - a')^2 + (b')^2$이면 (1)의 계수를 비교해 $-2a = -2a'$, $a^2 + b^2 = (a')^2 + (b')^2$이므로 $a = a'$이고 $b^2 = (b')^2$이며, [[order-properties-of-reals]]의 (7)의 (iv)에 의해 $b = b'$이다.

**(3)의 증명.** 먼저 다음을 쓴다. [[degree-of-a-polynomial|다항식의 차수]]의 (5)와 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2), (6)의 (i)에 의해, 곱할 다항식의 개수에 대한 [[mathematical-induction|수학적 귀납법]]으로 다음 (다)가 성립한다.

- (다) 모닉 다항식 $g$와 $0$ 이상인 정수 $k$에 대하여 $g^k$는 모닉이고 $\deg g^k = k \deg g$이다. 모닉 다항식의 열 $u_1, \dots, u_s$의 곱은 모닉이고 그 차수는 $\deg u_1 + \cdots + \deg u_s$(환 $\mathbb{Z}$에서의 [[finite-sums-in-a-ring|환의 유한 합]])이다.

$N$이 $0$ 이상인 정수일 때 명제 $S_N$을 다음과 같이 둔다: 차수가 $N$인 모든 모닉 다항식 $F$에 대하여, $0$ 이상인 정수 $s$, 서로 다른 항으로 이루어진 모닉 기약 다항식의 열 $g_1, \dots, g_s$, 자연수의 열 $e_1, \dots, e_s$가 있어 $F = g_1^{e_1} \cdots g_s^{e_s}$이고, 모든 $j$에서 $g_j \mid F$이며, $N \ge 1$이면 $s \ge 1$이다. [[strong-induction|강한 귀납법]]으로 모든 $N \ge 0$에서 $S_N$을 보인다.

$N = 0$이면 [[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $F$는 상수 다항식이고 모닉이므로 $F = 1$이다. $s = 0$으로 두면 빈 곱이 $1$이므로 $S_0$이 성립한다.

$N \ge 0$이고 $S_0, \dots, S_N$이 성립한다고 하자. $F$가 차수 $N + 1$인 모닉 다항식이라 하자. [[factorization-into-irreducible-polynomials|기약 다항식으로의 분해]]의 (1)에 의해 $h \mid F$인 모닉 기약 다항식 $h$가 있고, $\deg h \ge 1$이다. 자연수 $k$ 가운데 $h^k \mid F$인 것 전체의 집합 $E$를 생각한다. $1 \in E$이다. $k \in E$이면 $F = h^k G$인 $G$가 있고, $F \ne 0$이므로 $G \ne 0$이며 (다)와 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $N + 1 = k\deg h + \deg G \ge k$이다. 곧 $E$는 공집합이 아니고 위로 유계이므로 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 최대 원소 $e$를 갖는다. $F = h^e Q$라 하자. 최고차계수를 비교하면($F$와 $h^e$는 모닉) $Q$는 모닉이고 $\deg Q = N + 1 - e\deg h \le N$이다. $h \mid Q$이면 $Q = hQ'$이고 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (6)의 (i)에 의해 $F = h^{e+1}Q'$이 되어 $e$가 $E$의 최대 원소라는 것에 어긋나므로, $h \nmid Q$이다.

귀납 가정 $S_{\deg Q}$에 의해 $Q = g_1^{e_1} \cdots g_s^{e_s}$이고 모든 $j$에서 $g_j \mid Q$인 서로 다른 모닉 기약 다항식 $g_1, \dots, g_s$와 자연수 $e_1, \dots, e_s$가 있다. $h \nmid Q$이므로 모든 $j$에서 $h \ne g_j$이다. $g_{s+1} = h$, $e_{s+1} = e$로 덧붙이면 열 $g_1, \dots, g_{s+1}$의 항은 서로 다르고, [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (2)와 곱의 교환법칙에 의해 $F = Qh^e = g_1^{e_1} \cdots g_{s+1}^{e_{s+1}}$이다. $g_j \mid Q$이고 $Q \mid F$이므로 [[polynomial-ring|다항식환]]의 (6)의 (ii)에 의해 $j \le s$에서 $g_j \mid F$이고, $g_{s+1} = h \mid F$이다. $s + 1 \ge 1$이다. 따라서 $S_{N+1}$이 성립한다.

이제 $f \ne 0$, $\deg f \ge 1$이고 $c$가 그 최고차계수라 하자. $c \ne 0$이므로 $F = c^{-1}f$는 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 차수가 $\deg f$인 모닉 다항식이고 $f = cF$이다. $S_{\deg f}$를 $F$에 쓰면 $s \ge 1$이고 (i)이 성립한다. $g_j \mid F$이고 $F \mid f$이므로 $g_j \mid f$이다.

(ii) $i \ne j$이면 $g_i \ne g_j$이므로 (나)에 의해 $g_i$와 $g_j$는 서로소이다. [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (3)에 의해 $g_i^{e_i}$와 $g_j$가 서로소이고, 그 항목의 (2)의 (i)과 (3)을 다시 쓰면 $g_j^{e_j}$와 $g_i^{e_i}$가, 따라서 $g_i^{e_i}$와 $g_j^{e_j}$가 서로소이다.

(iii) 앞 문장은 위에서 보였다. $p = g_j$이면 $p \mid f$이다. 거꾸로 $p$가 $f$를 나누는 모닉 기약 다항식이고 모든 $j$에서 $p \ne g_j$라 하자. (나)와 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (2)의 (i), (3)에 의해 $p$는 모든 $g_j^{e_j}$와 서로소이고, 다시 (3)에 의해 그 곱 $F$와 서로소이다. 한편 $p \mid f$이고 $F = c^{-1}f$이므로 $p \mid F$이다. 그러면 모닉 다항식 $p$는 $p$와 $F$를 함께 나누므로 서로소의 정의에 의해 $p = 1$이 되어 $\deg p \ge 1$에 어긋난다. 따라서 $p = g_j$인 $j$가 있다.

(iv) (다)에 의해 $\deg F = e_1 \deg g_1 + \cdots + e_s \deg g_s$이고, [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $\deg f = \deg(cF) = \deg F$이다.

**(4)의 증명.** (i) [[factor-theorem-for-polynomials|인수 정리]]의 (2)에 의해 $X - r \mid f$인 것은 정확히 $f(r) = 0$일 때이다. [[evaluation-homomorphism|대입 준동형]]의 (5)에 의해 $\iota(f(r)) = f^{\iota}(\iota(r))$이고, $\iota$는 단사이며 $\iota(0) = 0$이므로 $f(r) = 0$인 것은 정확히 $f^{\iota}(\iota(r)) = 0$일 때이다.

(ii) $h = (X - a)^2 + b^2$이라 하자. $h \mid f$이면 $f = hq$이고, 계수 사상과 대입은 환 준동형이므로 $f^{\iota}(a + bi) = h^{\iota}(a + bi)q^{\iota}(a + bi) = 0$이다((1)). 거꾸로 $a + bi$가 $f$의 복소수 근이면 (가)에 의해 $h \mid f$이다.

(iii) $z$가 둘째 문장의 조건을 만족한다고 하자. $g_j = X - r$이면 $g_j \mid f$이므로 (i)에 의해 $\iota(r)$은 $f$의 복소수 근이다. $g_j = (X - a)^2 + b^2$이면 $g_j \mid f$이므로 (ii)에 의해 $a + bi$가 $f$의 복소수 근이고, $(-b)^2 = b^2$이므로 $g_j = (X - a)^2 + (-b)^2$에 (ii)를 쓰면 $a - bi$도 $f$의 복소수 근이다. 거꾸로 $z$가 $f$의 복소수 근이라 하자. $\operatorname{Im} z = 0$이면 $z = \iota(r)$, $r = \operatorname{Re} z$이고 (i)에 의해 $X - r \mid f$이다. $X - r$은 모닉 기약이므로 (3)의 (iii)에 의해 $X - r = g_j$인 $j$가 있다. $\operatorname{Im} z \ne 0$이면 $a = \operatorname{Re} z$, $b = |\operatorname{Im} z|$로 두고 (2)의 증명에서처럼 $0 < b$, $z$는 $a + bi$나 $a - bi$이며 $a + bi$가 $f$의 복소수 근이다. (ii)에 의해 $(X - a)^2 + b^2 \mid f$이고, 이것은 (1)에 의해 모닉 기약이므로 (3)의 (iii)에 의해 어떤 $g_j$와 같다.

(iv) [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (6)의 (iii)과 (ii)이다.

**(5)의 증명.** [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (3)의 (v)에 의해 $\operatorname{ev}_{\mathbb{C}}(f^{\iota})$는 다항함수 $\operatorname{ev}_{\mathbb{R}}(f)$의 계수로 만든 복소 다항함수 $P$이다. [[roots-of-real-polynomial-functions|실계수 다항함수의 복소수 근]]의 정의에 의해 $\operatorname{ev}_{\mathbb{R}}(f)$의 복소수 근은 $P(z) = 0$인 복소수 $z$이고, $\operatorname{ev}_{\mathbb{C}}$의 정의에 의해 $P(z) = f^{\iota}(z)$이다. 따라서 두 뜻의 복소수 근은 같다.
:::

## 예시와 반례

:::example[X⁵ − X⁴ + 2X³ − 2X² + X − 1 의 분해]
$f = X^5 - X^4 + 2X^3 - 2X^2 + X - 1$이라 합시다. $f(1) = 1 - 1 + 2 - 2 + 1 - 1 = 0$이므로 (4)의 (i)에 의해 $X - 1 \mid f$이고, 나누면 $f = (X - 1)(X^4 + 2X^2 + 1) = (X - 1)(X^2 + 1)^2$입니다. $X - 1$은 (2)의 (i)의 꼴이고 $X^2 + 1 = (X - 0)^2 + 1^2$은 (2)의 (ii)의 꼴이므로 둘 다 모닉 기약입니다. 차수는 $1 \cdot 1 + 2 \cdot 2 = 5$로 $\deg f$와 같습니다. $(X^2 + 1)^2$에 $1$을 넣은 값은 $4 \ne 0$이므로 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (2)의 (iv)에 의해 $(X^2 + 1)^2$과 $X - 1$은 서로소입니다.

복소수 근을 구하면, 계수 사상과 대입은 환 준동형이므로 복소수 $z$에서 $f^{\iota}(z) = (z - 1)(zz + 1)(zz + 1)$이고, $\mathbb{C}$는 체이므로 이것이 $0$인 것은 정확히 $z = 1$이거나 $zz = -1$일 때입니다. [[complex-field|복소수체]]의 (5)에 의해 $f$의 복소수 근은 정확히 $1$, $i$, $-i$입니다.
:::

:::counterexample[근이 없지만 기약이 아닌 X⁴ + 4]
$f = X^4 + 4$는 실수 $x$를 넣으면 $x^4 + 4 \ge 4 > 0$이므로 근이 없습니다. 그러나
$$
\begin{aligned}
&(X^2 - 2X + 2)(X^2 + 2X + 2) \\
&\quad = (X^2 + 2)^2 - (2X)^2 = X^4 + 4
\end{aligned}
$$
이므로 $f$는 차수가 $2$인 두 다항식의 곱이고 $\mathbb{R}$ 위에서 기약이 아닙니다. 두 인수는 $(X - 1)^2 + 1^2$과 $(X - (-1))^2 + 1^2$로 (2)의 (ii)의 꼴입니다. $f^{\iota}$는 두 인수를 $\iota$로 옮긴 것의 곱이므로, (1)과 $\mathbb{C}$가 체라는 것에 의해 $f$의 복소수 근은 정확히 $1 + i$, $1 - i$, $-1 + i$, $-1 - i$입니다. [[irreducible-polynomial|기약 다항식]]의 (5)의 "근이 없으면 기약"은 차수가 $2$나 $3$일 때의 판정이고, 차수가 $4$인 이 $f$에는 쓸 수 없습니다.
:::

## 확인 질문

:::check[$X^2 + 2X + 5$는 $\mathbb{R}$ 위에서 기약인가? 복소수 근은 무엇인가?]
$X^2 + 2X + 5 = (X + 1)^2 + 4 = (X - (-1))^2 + 2^2$이므로 (1)에 의해 기약이고, 복소수 근은 정확히 $-1 + 2i$와 $-1 - 2i$입니다.
:::

:::check[$f \in \mathbb{R}[X]$의 차수가 홀수이면 $f$는 근을 갖는가?]
갖습니다. 차수가 홀수이면 $\deg f \ge 1$이므로 (3)을 쓸 수 있고, (3)의 (iv)에서 $\deg f = e_1 \deg g_1 + \cdots + e_s \deg g_s$입니다. 모든 $g_j$가 (2)의 (ii)의 꼴이면 각 $\deg g_j = 2$이므로 $\deg f = 2(e_1 + \cdots + e_s)$는 [[even-and-odd|짝수]]이고, 짝수이면서 홀수인 정수는 없습니다. 따라서 $\deg f$가 홀수이면 어떤 $g_j$가 $X - r$이고, $g_j \mid f$이므로 (4)의 (i)에 의해 $r$은 $f$의 근입니다.
:::
