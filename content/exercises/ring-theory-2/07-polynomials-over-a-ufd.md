---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, 소절 Factorization in D[x], Example 18.23 (p.232) — 문제 '정수 계수 삼차식의 원시 다항식 꼴과 기약원 분해'의 1과 같은 종류(정수 계수 다항식이 원시인지를 계수의 공약수로 가린다. 출처는 5x⁴ − 3x³ + x − 4 와 4x² − 6x + 8)"
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, 소절 Factorization in D[x], Lemma 18.25 와 그 증명 (p.233) — 문제 '곱의 상수 부분은 상수 부분의 곱이다'의 1과 같은 결론(p(x)q(x) 의 content 는 두 content 의 곱이다. 출처는 content 를 계수의 최대공약원으로 정의한다)"
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, 소절 Factorization in D[x], Corollary 18.28 (p.233); 17.3절 Irreducible Polynomials, Theorem 17.14 (p.216) — 문제 '모닉 다항식의 분수체 위의 모닉 분해'와 같은 종류의 결론(모닉 다항식이 분수체 위에서 쪼개지면 같은 차수의 D[x] 의 다항식으로 쪼개진다. Theorem 17.14 는 D = ℤ 이고 두 인수를 모닉으로 잡는다)"
  - ref: stacks-project-algebra
    loc: "Factorization 절, Lemma 0AFV 와 그 증명, algebra.tex:29600–29619 — 문제 '모닉 다항식의 분수체 안의 근과 Y² − X'의 1과 같은 결론(유일 인수분해 정역은 정규이다: 분수체의 원소가 계수가 R 에 있는 모닉 다항식의 근이면 R 의 원소이다. 출처의 증명은 기약원 분해의 지수를 비교한다)"
added: 2026-12-03
---

:::exercise[정수 계수 삼차식의 원시 다항식 꼴과 기약원 분해]
$\mathbb{Z}[X]$에서 $f = 18X^3 - 12X^2 + 6X - 4$로 두자.

1. $f = c f_1$이고 $f_1$이 원시 다항식인 $0$이 아닌 정수 $c$와 $f_1 \in \mathbb{Z}[X]$의 쌍 $(c, f_1)$을 모두 구하라.
2. $f$의 $\mathbb{Z}[X]$에서의 기약원 분해를 하나 구하고, 각 인수가 $\mathbb{Z}[X]$의 기약원임을 보여라.
3. $f$의 $\mathbb{Z}[X]$에서의 기약원 분해의 길이는 모두 같음을 보이고, 그 값을 구하라.
:::

:::solution
[[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (4)에 의해 $\mathbb{Z}$는 유일 인수분해 정역이다. 정수 $c$와 다항식 $g$에 대하여 $cg$는 [[polynomial-ring|다항식환]]의 (3)의 (iv)의 읽는 약속대로 $\kappa(c)g$이고, 같은 항목의 (3)의 (iii)에 의해 그 계수는 $g$의 계수에 $c$를 곱한 것이다.

1. $f_1 = 9X^3 - 6X^2 + 3X - 2$로 두면 $18 = 2 \cdot 9$, $-12 = 2 \cdot (-6)$, $6 = 2 \cdot 3$, $-4 = 2 \cdot (-2)$이므로 $f = 2 f_1$이다. $f_1$은 영다항식이 아니고, 소수 $p$가 $f_1$의 모든 계수를 나눈다면 $p \mid 3$이므로 $p = 3$인데 $3 \nmid -2$이다. 따라서 [[primitive-polynomial|원시 다항식]]의 (6)에 의해 $f_1$은 원시 다항식이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (ii)에 의해 $-1 \in \mathbb{Z}^{\times}$이므로 원시 다항식의 (2)의 (iii)에 의해 $-f_1 = (-1)f_1$도 원시 다항식이고, $f = (-2)(-f_1)$이다. 그래서 $(2, f_1)$과 $(-2, -f_1)$은 조건을 만족한다.

   거꾸로 $(c, g_1)$이 조건을 만족하면 $2 f_1 = c\, g_1$이므로 원시 다항식의 (5)에 의해 $c = 2u$이고 $f_1 = u\, g_1$인 $u \in \mathbb{Z}^{\times} = \{1, -1\}$이 있다. $u = 1$이면 $(c, g_1) = (2, f_1)$이고, $u = -1$이면 $g_1 = -f_1$이므로 $(c, g_1) = (-2, -f_1)$이다. 따라서 그런 쌍은 정확히
   $$
   \begin{aligned}
   &(2,\ 9X^3 - 6X^2 + 3X - 2), \\
   &(-2,\ -9X^3 + 6X^2 - 3X + 2)
   \end{aligned}
   $$
   의 둘이다.

2. $(3X - 2)(3X^2 + 1) = 9X^3 + 3X - 6X^2 - 2 = f_1$이므로 $f = 2 \cdot (3X - 2) \cdot (3X^2 + 1)$이다. 세 인수가 기약원임을 보인다. 아래에서 $(\mathbb{Q}, j)$는 [[primitive-polynomials-over-field-of-fractions|분수체 위의 다항식과 원시 다항식]]의 (6)의 쌍이고, 그 (6)에 의해 $\mathbb{Z}[X]$의 원소 $g$에 대하여 $g^j = g$이다.
   - $2$는 소수이므로 정역의 나누어떨어짐과 기약원의 (9)의 (iii)에 의해 $\mathbb{Z}$의 기약원이고, [[irreducibles-of-polynomial-ring-over-ufd|UFD 위의 다항식환의 기약원]]의 (2)에 의해 상수 다항식 $2$는 $\mathbb{Z}[X]$의 기약원이다.
   - $3X - 2$는 영다항식이 아니고, $3$과 $-2$를 모두 나누는 소수는 1에서처럼 없으므로 원시 다항식의 (6)에 의해 원시 다항식이다. 차수가 $1$이므로 [[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)에 의해 $\mathbb{Q}$ 위에서 기약이다. 따라서 UFD 위의 다항식환의 기약원의 (4)의 (ii)에 의해 $\mathbb{Z}[X]$의 기약원이다.
   - $3X^2 + 1$은 계수 $1$을 나누는 소수가 없으므로 원시 다항식이고 차수가 $2$이다. $r/s$($s \ge 1$, $\gcd(r, s) = 1$)가 $3X^2 + 1$의 유리수 근이라면 [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 $r \mid 1$, $s \mid 3$이므로 $r/s$는 $1$, $-1$, $1/3$, $-1/3$ 가운데 하나이다. 그런데 이 네 수에서의 값은 차례로 $4$, $4$, $4/3$, $4/3$이고 모두 $0$이 아니므로 $3X^2 + 1$은 $\mathbb{Q}$ 안에 근이 없다. 기약 다항식의 (5)에 의해 $3X^2 + 1$은 $\mathbb{Q}$ 위에서 기약이고, UFD 위의 다항식환의 기약원의 (4)의 (ii)에 의해 $\mathbb{Z}[X]$의 기약원이다.

   따라서 열 $2,\ 3X - 2,\ 3X^2 + 1$은 [[factorization-into-irreducibles|기약원 분해]]의 뜻으로 $f$의 기약원 분해이다.

3. [[polynomial-ring-over-ufd-is-ufd|UFD 위의 다항식환은 UFD 이다]]의 (2)에 의해 $\mathbb{Z}[X]$는 유일 인수분해 정역이다. [[unique-factorization-domain|유일 인수분해 정역]]의 정의의 (ii)에 의해 $f$의 두 기약원 분해는 본질적으로 같고, 기약원 분해의 정의에 의해 본질적으로 같은 두 열은 길이가 같다. 2의 분해의 길이가 $3$이므로 $f$의 기약원 분해의 길이는 모두 $3$이다.
:::

:::exercise[곱의 상수 부분은 상수 부분의 곱이다]
$D$가 유일 인수분해 정역이고, $f, g \in D[X]$가 영다항식이 아니라 하자. $0$이 아닌 $c, d, e \in D$와 원시 다항식 $f_1, g_1, h_1 \in D[X]$가
$$f = c f_1, \qquad g = d g_1, \qquad fg = e h_1$$
을 만족한다고 하자.

1. $e = u\,cd$이고 $f_1 g_1 = u\, h_1$인 $u \in D^{\times}$가 있음을 보여라. 특히 $e$와 $cd$는 연관원이다.
2. $D = \mathbb{Z}$, $f = 4X + 6$, $g = 6X^2 + 3X - 9$일 때 $c$, $d$, $f_1$, $g_1$을 하나씩 구하고, $fg$를 전개해 $e$와 $h_1$을 하나 구한 뒤 1의 결론과 맞는지 확인하라.
:::

:::solution
1. [[polynomial-ring|다항식환]]의 (3)의 (i)에 의해 $\kappa$는 환 준동형이고 $D[X]$는 가환환이므로
   $$fg = (c f_1)(d g_1) = (cd)(f_1 g_1)$$
   이다. $D$는 정역이므로 $cd \ne 0$이고, [[gauss-lemma-for-ufd|UFD 위의 가우스 보조정리]]의 (2)에 의해 $f_1 g_1$은 원시 다항식이다. 이제 $(cd)(f_1 g_1) = e\, h_1$에 [[primitive-polynomial|원시 다항식]]의 (5)를 쓰면 $e = u\,cd$이고 $f_1 g_1 = u\, h_1$인 $u \in D^{\times}$가 있다. $e = u\,cd$이므로 $e$와 $cd$는 연관원이다.

2. $f = 2(2X + 3)$이고 $g = 3(2X^2 + X - 3)$이다. $2X + 3$의 모든 계수를 나누는 소수는 $2$의 약수이므로 $2$뿐인데 $2 \nmid 3$이고, $2X^2 + X - 3$의 계수 $1$을 나누는 소수는 없다. 따라서 원시 다항식의 (6)에 의해 $c = 2$, $f_1 = 2X + 3$, $d = 3$, $g_1 = 2X^2 + X - 3$으로 잡을 수 있다.

   $fg$를 전개하면
   $$
   \begin{aligned}
   fg &= 24X^3 + (12 + 36)X^2 \\
   &\quad + (-36 + 18)X \\
   &\quad - 54 \\
   &= 24X^3 + 48X^2 \\
   &\quad - 18X - 54
   \end{aligned}
   $$
   이고, 이것은 $6(4X^3 + 8X^2 - 3X - 9)$이다. $4X^3 + 8X^2 - 3X - 9$의 모든 계수를 나누는 소수는 $4$의 약수이므로 $2$뿐인데 $2 \nmid -3$이므로 이 다항식은 원시 다항식이다. 따라서 $e = 6$, $h_1 = 4X^3 + 8X^2 - 3X - 9$로 잡을 수 있다.

   1과 비교하면 $cd = 6 = e$이므로 $u = 1$이고, 실제로
   $$
   \begin{aligned}
   f_1 g_1 &= (2X + 3) \\
   &\quad \cdot (2X^2 + X - 3) \\
   &= 4X^3 + 8X^2 - 3X - 9 \\
   &= h_1
   \end{aligned}
   $$
   이다.
:::

:::exercise[모닉 다항식의 분수체 위의 모닉 분해]
$D$가 유일 인수분해 정역이고 $(K, j)$가 $D$의 분수체 꼴의 쌍이라 하자. $f \in D[X]$가 모닉이고, 모닉 다항식 $A, B \in K[X]$에 대하여 $f^j = AB$라 하자. $D[X]$의 모닉 다항식 $a$, $b$가 있어
$$a^j = A, \qquad b^j = B, \qquad f = ab$$
임을 보여라.
:::

:::solution
$A$, $B$는 모닉이므로 영다항식이 아니다. $m = \deg A$, $n = \deg B$로 두자. [[primitive-polynomials-over-field-of-fractions|분수체 위의 다항식과 원시 다항식]]의 (4)에 의해 $u \ne 0$인 $u \in K$와 $a_0, b_0 \in D[X]$가 있어
$$
\begin{aligned}
&u A = a_0^j, \qquad u^{-1} B = b_0^j, \\
&f = a_0 b_0, \\
&\deg a_0 = m, \quad \deg b_0 = n
\end{aligned}
$$
이다. $\alpha$, $\beta$를 $a_0$, $b_0$의 최고차계수라 하자.

**$u$와 $\alpha$의 관계.** [[polynomial-ring|다항식환]]의 (3)의 (iii)에 의해 $\operatorname{coef}_m(uA) = u \operatorname{coef}_m(A) = u$이다. 한편 [[evaluation-homomorphism|대입 준동형]]의 계수 사상의 정의에 의해 $\operatorname{coef}_m(a_0^j) = j(\operatorname{coef}_m(a_0)) = j(\alpha)$이다. $uA = a_0^j$이므로 $u = j(\alpha)$이다.

**$\alpha$는 가역원이다.** $D$는 정역이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $f = a_0 b_0$의 최고차계수는 $\alpha\beta$이다. $f$가 모닉이므로 $\alpha\beta = 1$이고, $\alpha \in D^{\times}$, $\alpha^{-1} = \beta$이다.

**$a$, $b$를 정하기.** $a = \alpha^{-1} a_0$, $b = \alpha\, b_0$으로 두자. 다항식환의 (3)의 (i)에 의해 $ab = (\alpha^{-1}\alpha)\, a_0 b_0 = a_0 b_0 = f$이다. 다항식환의 (3)의 (iii)에 의해 $\operatorname{coef}_k(a) = \alpha^{-1}\operatorname{coef}_k(a_0)$이므로 $k > m$이면 $\operatorname{coef}_k(a) = 0$이고 $\operatorname{coef}_m(a) = \alpha^{-1}\alpha = 1$이다. 다항식의 차수의 (1)에 의해 $a$는 차수가 $m$인 모닉 다항식이다. 같은 방법으로 $\operatorname{coef}_n(b) = \alpha\beta = 1$이고 $k > n$이면 $\operatorname{coef}_k(b) = 0$이므로 $b$는 차수가 $n$인 모닉 다항식이다.

**$a^j = A$, $b^j = B$.** [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (1)에 의해 $j(1) = 1$이므로 $j(\alpha^{-1}) j(\alpha) = j(1) = 1$이고, $j(\alpha^{-1}) = j(\alpha)^{-1} = u^{-1}$이다. 대입 준동형의 (3)에 의해 $j$의 계수 사상은 환 준동형이고 상수 다항식 $c$를 상수 다항식 $j(c)$로 보내므로
$$
\begin{aligned}
a^j &= j(\alpha^{-1})\, a_0^j = u^{-1}(uA) = A, \\
b^j &= j(\alpha)\, b_0^j = u\,(u^{-1}B) = B
\end{aligned}
$$
이다. 따라서 $a$, $b$는 구하는 모닉 다항식이다.
:::

:::exercise[모닉 다항식의 분수체 안의 근과 Y² − X]
1. $D$가 유일 인수분해 정역이고 $(K, j)$가 $D$의 분수체 꼴의 쌍이라 하자. $f \in D[X]$가 모닉이고 $x \in K$가 $f^j$의 근이면, $x = j(r)$이고 $f(r) = 0$인 $r \in D$가 있음을 보여라.
2. [[polynomial-ring-over-ufd-is-ufd|UFD 위의 다항식환은 UFD 이다]]의 (3)의 환 $\mathbb{Z}[X][Y]$에서 $g = Y^2 - X$로 두자. 여기서 $X$는 $\mathbb{Z}[X][Y]$의 상수 다항식(계수 환 $\mathbb{Z}[X]$의 원소 $X$)이다. $g$가 $\mathbb{Z}[X][Y]$의 소원임을 보여라.
:::

:::solution
1. **$f$의 차수.** $\deg f = 0$이면 [[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $f$는 상수 다항식이고, 모닉이므로 $f = 1$이다. 그러면 [[evaluation-homomorphism|대입 준동형]]의 (3)과 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (1)에 의해 $f^j = j(1) = 1$이고, 대입 준동형의 (1)에 의해 $f^j(x) = 1 \ne 0$이다. 이것은 $x$가 근이라는 가정에 어긋나므로 $n = \deg f \ge 1$이다. $j$는 단사이므로 대입 준동형의 (3)의 (i)에 의해 $f^j$는 차수가 $n$인 모닉 다항식이다.

   **일차 인수.** [[factor-theorem-for-polynomials|다항식의 인수 정리]]의 (1)에 의해 $f^j = (X - x)\,q + f^j(x) = (X - x)\,q$인 $q \in K[X]$가 있고, 그 (3)에 의해 $q$는 차수가 $n - 1$이고 최고차계수가 $f^j$의 최고차계수 $1$과 같은 모닉 다항식이다. 다항식의 차수의 (2)에 의해 $X - x$도 모닉이다. 문제 3을 $A = X - x$, $B = q$에 쓰면 $a^j = X - x$이고 $f = ab$인 모닉 다항식 $a, b \in D[X]$가 있다.

   **$a$의 꼴.** 대입 준동형의 (3)의 (i)에 의해 $\deg a = \deg a^j = 1$이므로, [[polynomial-ring|다항식환]]의 (5)의 (ii)에 의해 $a = \operatorname{coef}_0(a) + X$이다. $r = -\operatorname{coef}_0(a)$로 두면 $a = X - r$이고, 대입 준동형의 (3)에 의해 $a^j = X - j(r)$이다. 이것이 $X - x$와 같으므로 상수항을 비교하면 $-j(r) = -x$, 곧 $x = j(r)$이다. 또 대입 준동형의 (2)와 (1)에 의해
   $$
   \begin{aligned}
   f(r) &= a(r)\, b(r) \\
   &= (r - r)\, b(r) = 0
   \end{aligned}
   $$
   이다.

2. $\mathbb{Z}[X]$는 UFD 위의 다항식환은 UFD 이다의 (2)에 의해 유일 인수분해 정역이고, 분수체의 보편 성질의 (4)에 의해 $(\operatorname{Frac} \mathbb{Z}[X], \iota_{\mathbb{Z}[X]})$는 $\mathbb{Z}[X]$의 분수체 꼴의 쌍이다. $K' = \operatorname{Frac} \mathbb{Z}[X]$, $\iota = \iota_{\mathbb{Z}[X]}$로 쓴다.

   다항식의 차수의 (2), (3)에 의해 $g = Y^2 - X$는 차수가 $2$인 모닉 다항식이므로 [[primitive-polynomial|원시 다항식]]의 (2)의 (i)에 의해 원시 다항식이다. 대입 준동형의 (3)의 (i)에 의해 $g^{\iota}$는 $K'[Y]$의 차수가 $2$인 모닉 다항식이다.

   $g^{\iota}$가 $K'$ 안에 근 $x$를 갖는다고 하자. 1을 $D = \mathbb{Z}[X]$, 쌍 $(K', \iota)$, 부정원 $Y$에 쓰면 $g(r) = 0$인 $r \in \mathbb{Z}[X]$가 있다. 대입 준동형의 (1), (2)에 의해 $g(r) = r^2 - X$이므로 $\mathbb{Z}[X]$에서 $r^2 = X$이다. $r = 0$이면 $X = 0$이 되어 어긋나므로 $r \ne 0$이다. [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이므로 다항식의 차수의 (6)에 의해 $\deg(r^2) = 2\deg r$이고, 다항식의 차수의 (2)에 의해 $\deg X = 1$이다. 그러면 $2\deg r = 1$이 되어 어긋난다. 따라서 $g^{\iota}$는 $K'$ 안에 근이 없고, [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 $K'$ 위에서 기약이다.

   $g$는 원시 다항식이고 $\deg g = 2 \ge 1$이며 $g^{\iota}$가 $K'$ 위에서 기약이므로, [[irreducibles-of-polynomial-ring-over-ufd|UFD 위의 다항식환의 기약원]]의 (3)을 $D = \mathbb{Z}[X]$에 쓰면 $g$는 $\mathbb{Z}[X][Y]$의 소원이다.
:::

:::exercise[원시 다항식의 기약원 분해의 인수]
$D$가 유일 인수분해 정역이고 $f \in D[X]$가 원시 다항식이며 $n = \deg f \ge 1$이라 하자. $g_1, \dots, g_k$가 $D[X]$에서 $f$의 기약원 분해라 하자.

1. 모든 $i \in \{1, \dots, k\}$에서 $g_i$는 원시 다항식이고 $\deg g_i \ge 1$임을 보여라.
2. $k \le n$임을 보여라.
3. $\mathbb{Z}[X]$에서 $8X$는 길이가 $4$인 기약원 분해를 가짐을 보이고, 1과 2의 어느 가정이 $8X$에서 성립하지 않는지 말하라.
:::

:::solution
1. $i \in \{1, \dots, k\}$라 하자. [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 (3)에 의해 $D[X]$에서 $g_i \mid g_1 \cdots g_k = f$이다. $g_i$는 $D[X]$의 기약원이므로 [[irreducibles-of-polynomial-ring-over-ufd|UFD 위의 다항식환의 기약원]]의 (4)에 의해 (i) $D$의 기약원 $c$가 있어 $g_i = c$이거나, (ii) $g_i$가 원시 다항식이고 $\deg g_i \ge 1$이다. (i)이라 하자. 기약원은 $0$이 아니므로 $c \ne 0$이고, $c \mid f$이므로 [[primitive-polynomial|원시 다항식]]의 (1)에 의해 $c$는 $f$의 모든 계수를 나눈다. 원시 다항식의 (3)의 (i)에 의해 $c \in D^{\times}$인데, 기약원은 가역원이 아니므로 어긋난다. 따라서 (ii)가 성립한다.

2. $1 \le m \le k$인 정수 $m$에 대하여 "$g_1 \cdots g_m \ne 0$이고 $\deg(g_1 \cdots g_m) \ge m$"임을 $m$에 대한 귀납으로 보인다. $m = 1$이면 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (1)에 의해 곱은 $g_1$이고, 1에 의해 $g_1 \ne 0$, $\deg g_1 \ge 1$이다. $m < k$에서 성립하면, 가환환의 유한 곱의 (2)에 의해 $g_1 \cdots g_{m+1} = (g_1 \cdots g_m)\, g_{m+1}$이고, $D$는 정역이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 이것은 영다항식이 아니며
   $$
   \begin{aligned}
   &\deg(g_1 \cdots g_{m+1}) \\
   &\quad = \deg(g_1 \cdots g_m) \\
   &\qquad + \deg g_{m+1} \\
   &\quad \ge m + 1
   \end{aligned}
   $$
   이다. $m = k$이면 $n = \deg f = \deg(g_1 \cdots g_k) \ge k$이다.

3. $\mathbb{Z}[X]$에서 $8X = 2 \cdot 2 \cdot 2 \cdot X$이다. $2$는 소수이므로 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $\mathbb{Z}$의 기약원이고, UFD 위의 다항식환의 기약원의 (2)에 의해 상수 다항식 $2$는 $\mathbb{Z}[X]$의 기약원이다. $X$는 모닉이므로 원시 다항식의 (2)의 (i)에 의해 원시 다항식이고, 차수가 $1$이므로 [[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)에 의해 $\mathbb{Q}$ 위에서 기약이다. [[primitive-polynomials-over-field-of-fractions|분수체 위의 다항식과 원시 다항식]]의 (6)의 쌍 $(\mathbb{Q}, j)$에서 $X^j = X$이므로 UFD 위의 다항식환의 기약원의 (4)의 (ii)에 의해 $X$는 $\mathbb{Z}[X]$의 기약원이다. 따라서 열 $2, 2, 2, X$는 길이가 $4$인 $8X$의 기약원 분해이고, $4 > 1 = \deg(8X)$이다.

   $8X$의 계수는 $\operatorname{coef}_1(8X) = 8$이고 나머지는 $0$이므로 소수 $2$가 모든 계수를 나눈다. 곧 $8X$는 원시 다항식이 아니고, 그래서 1의 결론과 달리 상수 기약원 $2$가 인수로 나오며 2의 부등식도 성립하지 않는다.
:::

:::exercise[유일 인수분해 정역이 아닌 정역 위의 Y² − X²]
$F$가 체이고 $D = \{h \in F[X] : \operatorname{coef}_1(h) = 0\}$이 [[irreducible-not-prime-example|소원이 아닌 기약원]]의 정역이라 하자. $D$ 위의 다항식환을 부정원을 $Y$로 써서 $D[Y]$로 쓰고, $g = Y^2 - X^2 \in D[Y]$로 두자(여기서 $X^2$은 $D$의 원소이고 $D[Y]$의 상수 다항식이다).

1. $g$는 $D[Y]$의 원시 다항식이고 $D[Y]$의 기약원임을 보여라.
2. $K = \operatorname{Frac} D$, $\iota = \iota_D$, $x = \iota(X^3)\,\iota(X^2)^{-1} \in K$로 두자. $K[Y]$에서 $g^{\iota} = (Y - x)(Y + x)$임을 보이고, $g^{\iota}$는 $K$ 위에서 기약이 아니며 $x$는 $g^{\iota}$의 근이지만 $\iota(D)$에 속하지 않음을 보여라.
3. 1과 2는 [[primitive-polynomials-over-field-of-fractions|분수체 위의 다항식과 원시 다항식]]의 (5)와 문제 4의 1의 결론이 $D$에서는 성립하지 않음을 보여 준다. 두 결과의 어느 가정이 $D$에서 성립하지 않는가?
:::

:::solution
소원이 아닌 기약원의 (1)에 의해 $D$는 $1 \in D$인 $F[X]$의 부분환이고 정역이며, $X^2, X^3 \in D$이고 $X \notin D$이다. $D$의 원소의 합과 곱은 $F[X]$에서 계산한 것과 같다.

1. **원시.** [[degree-of-a-polynomial|다항식의 차수]]의 (2), (3)에 의해 $g$는 차수가 $2$인 모닉 다항식이므로 [[primitive-polynomial|원시 다항식]]의 (2)의 (i)에 의해 원시 다항식이다. 이 부분은 $D$가 정역이라는 것만 쓴다.

   **기약.** $g \ne 0$이고, 다항식의 차수의 (7)에 의해 $D[Y]$의 가역원은 상수 다항식이므로 차수가 $2$인 $g$는 가역원이 아니다. $g = ab$($a, b \in D[Y]$)라 하자. $g \ne 0$이므로 $a, b \ne 0$이고, 다항식의 차수의 (6)에 의해 $\deg a + \deg b = 2$이며 $a$, $b$의 최고차계수 $\alpha$, $\beta$의 곱은 $g$의 최고차계수 $1$이다. 따라서 $\alpha, \beta \in D^{\times}$이다.
   - $\deg a = 0$이면 다항식의 차수의 (2)에 의해 $a = \alpha$이고, 다항식의 차수의 (7)에 의해 $a$는 $D[Y]$의 가역원이다. $\deg b = 0$이면 같은 이유로 $b$가 가역원이다.
   - $\deg a = \deg b = 1$이라 하자. [[polynomial-ring|다항식환]]의 (5)의 (ii)에 의해 $a = \operatorname{coef}_0(a) + \alpha Y$이고, $r = -\alpha^{-1}\operatorname{coef}_0(a) \in D$로 두면 $a = \alpha(Y - r)$이다. [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해
     $$
     \begin{aligned}
     r^2 - X^2 &= g(r) = a(r)\, b(r) \\
     &= \alpha(r - r)\, b(r) \\
     &= 0
     \end{aligned}
     $$
     이다. 그러면 $F[X]$에서 $(r - X)(r + X) = r^2 - X^2 = 0$이고, 다항식의 차수의 (6)에 의해 $F[X]$는 정역이므로 $r = X$이거나 $r = -X$이다. 그런데 $\operatorname{coef}_1(X) = 1$, $\operatorname{coef}_1(-X) = -1$이 $0$이 아니므로 $X \notin D$, $-X \notin D$이고, 이것은 $r \in D$에 어긋난다.

   따라서 $g = ab$이면 $a$나 $b$가 가역원이므로 $g$는 $D[Y]$의 기약원이다.

2. $X^2$, $X^4$는 $D$의 $0$이 아닌 원소이므로 [[universal-property-of-field-of-fractions|분수체의 보편 성질]]의 (1)에 의해 $\iota(X^2) \ne 0$, $\iota(X^4) \ne 0$이고, 따라서 $x$가 정해진다. $X^6 = X^2 X^4$이고 $\iota$는 환 준동형이므로 $\iota(X^3)^2 = \iota(X^6)$, $\iota(X^2)^2 = \iota(X^4)$에서
   $$
   \begin{aligned}
   x^2 &= \iota(X^6)\, \iota(X^4)^{-1} \\
   &= \iota(X^2)\, \iota(X^4)\, \iota(X^4)^{-1} \\
   &= \iota(X^2)
   \end{aligned}
   $$
   이다. 대입 준동형의 (3)에 의해 $g^{\iota} = Y^2 - \iota(X^2) = Y^2 - x^2$이고, $(Y - x)(Y + x) = Y^2 - x^2$이므로 $g^{\iota} = (Y - x)(Y + x)$이다. 두 인수는 다항식의 차수의 (2)에 의해 차수가 $1$이므로 [[irreducible-polynomial|기약 다항식]]의 (2)에 의해 $g^{\iota}$는 $K$ 위에서 기약이 아니다. 대입 준동형의 (2), (1)에 의해 $g^{\iota}(x) = (x - x)(x + x) = 0$이므로 $x$는 $g^{\iota}$의 근이다.

   $x = \iota(r)$인 $r \in D$가 있다고 하자. 그러면 $\iota(X^3) = \iota(r)\,\iota(X^2) = \iota(rX^2)$이고, $\iota$는 단사이므로 $X^3 = rX^2$이다. $F[X]$에서 $(X - r)X^2 = 0$이고 $X^2 \ne 0$이므로 $r = X$인데, $X \notin D$이므로 어긋난다. 따라서 $x \notin \iota(D)$이다.

3. 1에 의해 $g$는 차수가 $1$ 이상인 원시 다항식이고 $D[Y]$의 기약원인데, 2에 의해 $g^{\iota}$는 $K$ 위에서 기약이 아니다. 이것은 분수체 위의 다항식과 원시 다항식의 (5)의 결론에 어긋난다. 또 $g$는 모닉이고 $x$는 $g^{\iota}$의 근인데 $x \notin \iota(D)$이므로 문제 4의 1의 결론에도 어긋난다. 두 결과의 다른 가정($D$가 정역, $(K, \iota)$가 분수체 꼴의 쌍, $g$가 원시 또는 모닉)은 모두 성립하므로, 성립하지 않는 가정은 "$D$가 유일 인수분해 정역이다"이다. 실제로 소원이 아닌 기약원의 (4)에 의해 $D$는 유일 인수분해 정역이 아니다.
:::
