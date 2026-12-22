---
written_by: Claude
status: reviewed
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, Example 2 의 뒷부분, p.3 — 문제 '한 곳만 빼고 모두 풀리는 x⁸ = 16'과 겹친다(출처는 16 이 모든 소수를 법으로 8제곱이고 X⁸ − 16Y⁸ = 0 이 법 32 에서 풀리지 않는다고 적는다)"
  - ref: aitken-lemmermeyer-hasse
    loc: "6. Counterexamples to the Hasse principle, Lemma 6, p.11–12, Theorem 4 와 Example 4, p.12 — 문제 '17 의 자리에 다른 소수를 넣은 x⁴ − qy⁴ = 2z²'과 겹친다(출처는 같은 가정의 q 를 U² − qW² = 2Z², UW = V² 의 꼴로 다룬다)"
added: 2026-12-22
---

:::exercise[3x² + 10y² = 7z² 이 풀리지 않는 곳]
방정식
$$
3x^2 + 10y^2 = 7z^2
$$
이 풀리는지를 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 판정하라. $\mathbb{Q}_2$에서의 판정은 [[local-global-for-ternary-diagonal-forms|세 변수 대각형의 국소–대역 원리]]의 (3)이 말해 주지 않으므로 직접 해야 한다.
:::

:::solution
$a = 3$, $b = 10$, $c = -7$로 두자. 셋은 저마다 제곱 인수가 없는 정수이고 둘씩 서로소이다.

**실수.** 부호가 모두 같지 않으므로 세 변수 대각형의 국소–대역 원리의 (2)에 의해 $\mathbb{R}$에서 풀린다.

**$p \ne 2, 3, 5, 7$.** $p$는 홀수이고 $a$, $b$, $c$를 나누지 않으므로 [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)에 의해 $\mathbb{Q}_p$에서 풀린다.

**$p = 3, 5, 7$.** 같은 국소–대역 원리의 (3)을 쓴다.

- $3 \mid a$이고 $-bc = 70 \equiv 1 = 1^2 \pmod 3$은 법 $3$의 이차잉여이다. $\mathbb{Q}_3$에서 풀린다.
- $5 \mid b$이고 $-ca = 21 \equiv 1 = 1^2 \pmod 5$는 법 $5$의 이차잉여이다. $\mathbb{Q}_5$에서 풀린다.
- $7 \mid c$이고 $-ab = -30 \equiv 5 \pmod 7$이다. $1^2$, $2^2$, $3^2$은 법 $7$로 $1$, $4$, $2$이므로 [[quadratic-residue|이차잉여]]의 (6)의 (ii)에 의해 $5$는 이차비잉여이다. $\mathbb{Q}_7$에서 풀리지 않는다.

**$p = 2$.** $\mathbb{Q}_2$에서 풀린다고 하자. [[local-solvability|국소에서 풀린다는 것]]의 (3)의 (ii)에 의해
$$
3x^2 + 10y^2 \equiv 7z^2 \pmod 8
$$
이고 셋 가운데 적어도 하나가 홀수인 정수 $x$, $y$, $z$가 있다. 법 $2$로 보면 $x^2 \equiv z^2$이므로 $x$와 $z$는 둘 다 짝수이거나 둘 다 홀수이다.

- 둘 다 짝수이면 $4 \mid 10y^2$이므로 $y$는 짝수이다. 셋이 모두 짝수가 되어 모순이다.
- 둘 다 홀수이면 $x^2 \equiv z^2 \equiv 1 \pmod 8$이므로 $10y^2 \equiv 4 \pmod 8$이다. $y$가 짝수이면 $10y^2 \equiv 0$이고, $y$가 홀수이면 $10y^2 \equiv 10 \equiv 2 \pmod 8$이므로 어느 쪽도 아니다.

따라서 $\mathbb{Q}_2$에서 풀리지 않는다.

이 방정식이 풀리지 않는 곳은 정확히 $\mathbb{Q}_2$와 $\mathbb{Q}_7$이고, $\mathbb{R}$와 나머지 모든 $\mathbb{Q}_p$에서는 풀린다.
:::

:::exercise[5x² + 3y² = 15qz² 이 풀리는 소수 q]
$q$가 $5$보다 큰 소수라 하자. 방정식
$$
5x^2 + 3y^2 = 15q\,z^2
$$
을 생각한다.

1. 이 방정식이 $\mathbb{Q}$에서 풀리는 것은 정확히 방정식 $3X^2 + 5Y^2 = qZ^2$이 $\mathbb{Q}$에서 풀릴 때임을 보이고, 해끼리의 대응을 적어라.
2. 이 방정식이 $\mathbb{Q}$에서 풀리는 것은 정확히 $q \equiv 2 \pmod{15}$이거나 $q \equiv 8 \pmod{15}$일 때임을 보여라.
3. $q = 17$일 때 $(0, 0, 0)$이 아닌 정수해를 하나 구하라.
4. $q = 7$일 때, 이 방정식이 $\mathbb{Q}_p$에서 풀리지 않는 홀수인 소수 $p$를 모두 구하라.
:::

:::solution
**1.** $s = 15$, $u = \tfrac13$, $v = \tfrac15$, $w = 1$로 두면
$$
\begin{gathered}
5 = s \cdot 3u^2, \quad 3 = s \cdot 5v^2, \\
-15q = s \cdot (-q)w^2
\end{gathered}
$$
이다. $3$, $5$, $-q$는 서로 다른 소수이거나 소수에 $-1$을 곱한 수이므로 저마다 제곱 인수가 없는 정수이고 둘씩 서로소이다. 따라서 [[reduction-of-ternary-diagonal-forms|세 변수 대각형의 계수 정리하기]]의 (3)을 쓸 수 있다. $(x, y, z)$에 $(X, Y, Z) = \left(\tfrac{x}{3}, \tfrac{y}{5}, z\right)$를 대응시키는 것은 앞 방정식의 해 전체에서 뒤 방정식의 해 전체로 가는 전단사이고, $(0, 0, 0)$에는 $(0, 0, 0)$이 대응한다.

**2.** $3X^2 + 5Y^2 - qZ^2 = 0$에 [[legendre-theorem|르장드르 정리]]를 쓴다. 계수의 부호가 모두 같지는 않으므로 그 정리의 (1)의 (i)은 성립한다. 따라서 (1)과 (2)의 (ii), (3)에 의해 이 방정식이 $\mathbb{Q}$에서 풀리는 것은 정확히 다음 셋이 모두 성립할 때이다.

- (가) $5q$는 법 $3$의 이차잉여이다. 법 $3$의 이차잉여는 $1$과 합동인 수이고 $5q \equiv 2q$이므로, 이것은 $q \equiv 2 \pmod 3$과 같다.
- (나) $3q$는 법 $5$의 이차잉여이다. 법 $5$의 이차잉여는 $1$이나 $4$와 합동인 수이므로, 이것은 $q \equiv 2$이거나 $q \equiv 3 \pmod 5$라는 것과 같다.
- (다) $-15$는 법 $q$의 이차잉여이다.

(가)와 (나)가 성립하면 (다)도 성립함을 보인다. [[quadratic-reciprocity|이차 상호법칙]]의 (2)를 $p = 3$에 쓰면 $p^* = -3$이므로 $\left(\frac{-3}{q}\right) = \left(\frac{q}{3}\right)$이고, $5 \equiv 1 \pmod 4$이므로 그 항목의 (3)에 의해 $\left(\frac{5}{q}\right) = \left(\frac{q}{5}\right)$이다. [[legendre-symbol|르장드르 기호]]의 (4)에 의해
$$
\left(\frac{-15}{q}\right) = \left(\frac{-3}{q}\right)\left(\frac{5}{q}\right) = \left(\frac{q}{3}\right)\left(\frac{q}{5}\right)
$$
이다. (가)와 (나)가 성립하면 $\left(\frac{q}{3}\right) = -1$이고 $\left(\frac{q}{5}\right) = -1$이므로 이 값은 $1$이다.

그러므로 조건은 (가)와 (나)뿐이다. $0$부터 $14$까지의 정수 가운데 법 $3$으로 $2$와 합동인 것은 $2, 5, 8, 11, 14$이고, 이 가운데 법 $5$로 $2$나 $3$과 합동인 것은 $2$와 $8$이다. 곧 조건은 $q \equiv 2$이거나 $q \equiv 8 \pmod{15}$이다.

**3.** $17 \equiv 2 \pmod{15}$이다. $3 \cdot 2^2 + 5 \cdot 1^2 = 17$이므로 $(X, Y, Z) = (2, 1, 1)$이 뒤 방정식의 해이고, 1의 대응으로 $(x, y, z) = (6, 5, 1)$을 얻는다. 실제로
$$
5 \cdot 36 + 3 \cdot 25 = 255 = 15 \cdot 17
$$
이다.

**4.** 1의 전단사는 $K = \mathbb{Q}_p$에서도 있으므로 $3X^2 + 5Y^2 = 7Z^2$을 보면 된다. $p$가 홀수이고 $p \ne 3, 5, 7$이면 [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (2)에 의해 풀린다. $p = 3, 5, 7$에서는 [[local-global-for-ternary-diagonal-forms|세 변수 대각형의 국소–대역 원리]]의 (3)에 의해 차례로 (가), (나), (다)가 풀리는 조건이다.

- $7 \equiv 1 \pmod 3$이므로 (가)가 성립하지 않는다.
- $7 \equiv 2 \pmod 5$이므로 (나)는 성립한다.
- $\left(\frac{-15}{7}\right) = \left(\frac{7}{3}\right)\left(\frac{7}{5}\right) = 1 \cdot (-1) = -1$이므로 (다)가 성립하지 않는다.

따라서 답은 $p = 3$과 $p = 7$이다.
:::

:::exercise[ax² + by² = 1 의 유리수해와 정수해]
$a$, $b$가 $0$이 아닌 유리수라 하자.

1. $K$가 $\mathbb{Q}$, $\mathbb{R}$이거나 어떤 소수 $p$에 대한 $\mathbb{Q}_p$라 하자. $ax^2 + by^2 = 1$인 $x, y \in K$가 있는 것은 정확히 방정식 $ax^2 + by^2 - z^2 = 0$이 $K$에서 풀릴 때임을 보여라. ($z = 0$인 해만 있는 것처럼 보이는 경우를 빠뜨리지 않는다.)
2. $ax^2 + by^2 = 1$인 유리수 $x$, $y$가 있는 것은 정확히, $\mathbb{R}$와 모든 $\mathbb{Q}_p$에 그런 $x$, $y$가 있을 때임을 보여라.
3. 2에서 유리수를 정수로, $\mathbb{Q}_p$를 $\widehat{\mathbb{Z}}_p$로 바꾼 말은 거짓이다. $5x^2 + 11y^2 = 1$이 $\mathbb{R}$와 모든 $\widehat{\mathbb{Z}}_p$에서 해를 갖지만 정수해는 갖지 않음을 보여라.
:::

:::solution
**1.** $ax^2 + by^2 = 1$이면 $(x, y, 1)$이 $(0, 0, 0)$이 아닌 해이다.

거꾸로 $(x_0, y_0, z_0) \ne (0, 0, 0)$이고 $ax_0^2 + by_0^2 = z_0^2$이라 하자. $z_0 \ne 0$이면 $x = x_0/z_0$, $y = y_0/z_0$이 $ax^2 + by^2 = 1$을 만족한다.

$z_0 = 0$이라 하자. $x_0 = 0$이면 $by_0^2 = 0$에서 $y_0 = 0$이 되어 모순이므로 $x_0 \ne 0$이다. $t \in K$에 대하여 $x = tx_0 + 1$, $y = ty_0$으로 두면
$$
\begin{aligned}
ax^2 + by^2 &= t^2(ax_0^2 + by_0^2) \\
&\quad + 2atx_0 + a \\
&= 2atx_0 + a
\end{aligned}
$$
이다. $K$에서 $2ax_0 \ne 0$이므로 $t = \dfrac{1 - a}{2ax_0}$로 두면 이 값은 $1$이다.

**2.** $a$, $b$, $-1$은 $0$이 아닌 유리수이다. 1에 의해 두 조건은 각각 "$ax^2 + by^2 - z^2 = 0$이 $\mathbb{Q}$에서 풀린다"와 "모든 곳에서 국소에서 풀린다"이고, 이 둘은 [[local-global-for-ternary-diagonal-forms|세 변수 대각형의 국소–대역 원리]]의 (1)에 의해 같다.

**3.** 먼저 유리수해가 둘 있다.
$$
\begin{gathered}
5 \cdot \left(\tfrac14\right)^2 + 11 \cdot \left(\tfrac14\right)^2 = \tfrac{16}{16} = 1, \\
5 \cdot \left(\tfrac17\right)^2 + 11 \cdot \left(\tfrac27\right)^2 = \tfrac{5 + 44}{49} = 1
\end{gathered}
$$
이 수들은 실수이므로 $\mathbb{R}$에 해가 있다. [[p-adic-integers|p진 정수환]]의 (6)의 (i)에 의해, $p$가 홀수이면 $\tfrac14 \in \widehat{\mathbb{Z}}_p$이므로 앞의 해가 $\widehat{\mathbb{Z}}_p$의 해이고, $\tfrac17, \tfrac27 \in \widehat{\mathbb{Z}}_2$이므로 뒤의 해가 $\widehat{\mathbb{Z}}_2$의 해이다.

정수 $x$, $y$에 대하여 $x = y = 0$이면 $5x^2 + 11y^2 = 0$이고, 그렇지 않으면 $5x^2 + 11y^2 \ge 5$이다. 어느 쪽도 $1$이 아니므로 정수해는 없다.
:::

:::exercise[두 홀수인 소수로 만든 (X² − p)(X² − q)(X² − pq)]
$p$와 $q$가 서로 다른 홀수인 소수이고
$$
f = (X^2 - p)(X^2 - q)(X^2 - pq)
$$
라 하자. "풀린다"는 [[local-solvability|국소에서 풀린다는 것]]의 뜻이다.

1. $f(x) = 0$은 $\mathbb{Q}$에서 풀리지 않음을 보여라.
2. $f(x) = 0$이 모든 곳에서 국소에서 풀리는 것은 정확히 다음 두 조건이 성립할 때임을 보여라.
   - (가) $\left(\frac{p}{q}\right) = \left(\frac{q}{p}\right) = 1$이다.
   - (나) $p$, $q$, $pq$ 가운데 적어도 하나가 법 $8$로 $1$과 합동이다.
3. $p \equiv q \equiv 3 \pmod 4$이면 2의 두 조건이 함께 성립할 수 없음을 보여라.
4. $p$와 $q$가 둘 다 법 $8$로 $1$과 합동이 아니면서 2의 두 조건을 만족하는 예로 $p = 5$, $q = 29$를 확인하라.
:::

:::solution
체 $K$가 $\mathbb{Q}$, $\mathbb{R}$나 $\mathbb{Q}_\ell$($\ell$은 소수)이면, $K$에서 곱이 $0$인 것은 인수 가운데 $0$이 있을 때뿐이므로 $f$의 근이 $K$에 있는 것은 정확히 $p$, $q$, $pq$ 가운데 $K$의 원소의 제곱인 것이 있을 때이다.

**1.** $p$와 $pq$에서 소수 $p$의 지수는 $1$이고, $q$에서 소수 $q$의 지수는 $1$이다. $1$은 홀수이므로 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (6)의 (ii)에 의해 셋 다 유리수의 제곱이 아니다.

**2.** 곳마다 조건을 구한다.

- $\mathbb{R}$: $\sqrt{p}$가 근이므로 늘 풀린다.
- $\mathbb{Q}_\ell$, $\ell \ne 2, p, q$: $p$와 $q$는 $\ell$로 나누어떨어지지 않으므로 [[polynomial-with-local-roots-but-no-rational-root|국소에서 근이 있으나 유리근이 없는 다항식]]의 (1)에 의해 $p$, $q$, $pq$ 가운데 하나가 제곱이다. 늘 풀린다.
- $\mathbb{Q}_p$: $p$와 $pq$는 $p$로 나누어떨어지고 $p^2$으로 나누어떨어지지 않으므로 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (ii)에 의해 제곱이 아니다. 따라서 풀리는 것은 정확히 $q$가 제곱일 때, 곧 같은 항목의 (2)의 (i)에 의해 $\left(\frac{q}{p}\right) = 1$일 때이다.
- $\mathbb{Q}_q$: $p$와 $q$를 맞바꾸면 조건은 $\left(\frac{p}{q}\right) = 1$이다.
- $\mathbb{Q}_2$: $p$, $q$, $pq$는 홀수이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 조건은 (나)이다.

모든 곳에서 풀리는 것은 이 조건이 모두 성립할 때이고, 그것이 (가)와 (나)이다.

**3.** [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 $\left(\frac{p}{q}\right) = -\left(\frac{q}{p}\right)$이므로 둘이 함께 $1$일 수 없다. (가)가 성립하지 않는다.

**4.** $29$는 $2$, $3$, $4$, $5$로 나누어떨어지지 않고 $6^2 > 29$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (ii)에 의해 소수이다. $5$도 $2$로 나누어떨어지지 않고 $3^2 > 5$이므로 소수이다. $5 \equiv 29 \equiv 5 \pmod 8$이므로 둘 다 법 $8$로 $1$과 합동이 아니다.

$29 \equiv 4 = 2^2 \pmod 5$이므로 $\left(\frac{29}{5}\right) = 1$이고, $5 \equiv 1 \pmod 4$이므로 이차 상호법칙의 (3)에 의해 $\left(\frac{5}{29}\right) = 1$이다. (가)가 성립한다. $5 \cdot 29 = 145 = 8 \cdot 18 + 1$이므로 (나)도 성립한다. 따라서 $(X^2 - 5)(X^2 - 29)(X^2 - 145)$는 모든 곳에서 국소에서 근을 갖고 유리근은 갖지 않는다.
:::

:::exercise[한 곳만 빼고 모두 풀리는 x⁸ = 16]
1. $\mathbb{Z}[X]$에서 $X^8 - 16$을 이차식 네 개의 곱으로 써라.
2. 방정식 $x^8 = 16$이 $\mathbb{R}$와, 모든 홀수인 소수 $p$에 대한 $\mathbb{Q}_p$에서 풀림을 보여라.
3. $x^8 = 16$이 $\mathbb{Q}_2$에서도 $\mathbb{Q}$에서도 풀리지 않음을 보여라.
4. 다음 추론에서 잘못된 곳을 찾아라. "[[local-global-for-ternary-diagonal-forms|세 변수 대각형의 국소–대역 원리]]의 (5)에 의해 $\mathbb{Q}_2$의 조건은 빼도 된다. 그러므로 2에서 $x^8 = 16$은 $\mathbb{Q}$에서 풀린다."
:::

:::solution
**1.** $X^8 - 16 = (X^4 - 4)(X^4 + 4)$이고 $X^4 - 4 = (X^2 - 2)(X^2 + 2)$이다. 또
$$
\begin{aligned}
X^4 + 4 &= (X^2 + 2)^2 - (2X)^2 \\
&= (X^2 + 2X + 2) \\
&\quad \cdot (X^2 - 2X + 2)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
X^8 - 16 = {}&(X^2 - 2)(X^2 + 2) \\
&\cdot ((X + 1)^2 + 1) \\
&\cdot ((X - 1)^2 + 1)
\end{aligned}
$$
이다.

**2.** 체에서는 곱이 $0$이면 인수 가운데 $0$이 있다. 그러므로 $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{Q}_p$ 가운데 하나인 체 $K$에서 $x^8 = 16$이 풀리는 것은 정확히 $2$, $-2$, $-1$ 가운데 $K$의 원소의 제곱인 것이 있을 때이다. (뒤의 두 인수의 근은 $y^2 = -1$인 $y$에 대한 $y - 1$과 $y + 1$이다.)

$\mathbb{R}$에서는 $2 = (\sqrt{2})^2$이다. $p$가 홀수인 소수이면 $2$와 $-1$은 $p$로 나누어떨어지지 않으므로, [[polynomial-with-local-roots-but-no-rational-root|국소에서 근이 있으나 유리근이 없는 다항식]]의 (1)을 $a = 2$, $b = -1$에 쓰면 $2$, $-1$, $-2$ 가운데 적어도 하나가 $\mathbb{Q}_p$의 제곱이다.

**3.** [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)를 쓴다. $2 = 2^1 \cdot 1$과 $-2 = 2^1 \cdot (-1)$은 $2$의 지수가 홀수이므로 $\mathbb{Q}_2$의 제곱이 아니고, $-1 \equiv 7 \pmod 8$이므로 $-1$도 제곱이 아니다. 따라서 $\mathbb{Q}_2$에서 풀리지 않는다. [[local-solvability|국소에서 풀린다는 것]]의 (1)에 의해 $\mathbb{Q}$에서도 풀리지 않는다.

**4.** 그 (5)는 $ax^2 + by^2 + cz^2 = 0$ 꼴의 방정식에 대한 진술이다. $x^8 = 16$은 그 꼴이 아니므로 (5)를 쓸 수 없다. 2와 3은 이 방정식에서는 $\mathbb{Q}_2$의 조건을 뺄 수 없음을 보여 준다.
:::

:::exercise[17 의 자리에 다른 소수를 넣은 x⁴ − qy⁴ = 2z²]
$q$가 $q \equiv 1 \pmod{16}$인 소수이고 $u^4 \equiv 2 \pmod q$인 정수 $u$가 없다고 하자. 방정식
$$
x^4 - qy^4 = 2z^2
$$
을 생각한다.

1. 이 방정식이 모든 곳에서 국소에서 풀림을 보여라.
2. $(0, 0, 0)$이 아닌 유리수해가 있으면, 공약수가 $1$인 정수 $x$, $y$와 자연수 $z$로 된 해가 있음을 보여라.
3. 이 방정식이 $\mathbb{Q}$에서 풀리지 않음을 보여라.
4. $q = 97$이 가정을 만족함을 확인하라.
:::

:::solution
$q$는 홀수이고 $q \equiv 1 \pmod 8$, $q \equiv 1 \pmod 4$이다.

**1.** 곳마다 해를 찾는다.

- $\mathbb{R}$: $\left(1, 0, \tfrac{1}{\sqrt{2}}\right)$.
- $\mathbb{Q}_2$: $q \equiv 1 \pmod{16}$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (4)에 의해 $q = \omega^4$인 $\omega \in \mathbb{Q}_2$가 있다. $(\omega, 1, 0)$이 해이다.
- $\mathbb{Q}_q$: $q \equiv 1 \pmod 8$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)과 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)에 의해 $2 = \rho^2$인 $\rho \in \mathbb{Q}_q$가 있다. $(1, 0, \rho^{-1})$이 해이다.
- $\mathbb{Q}_p$, $p$는 홀수이고 $p \ne q$: $[1]$, $[-q]$, $[2]$는 $\mathbb{Z}_p$에서 $[0]$이 아니므로 [[quartic-congruence-lemma|네제곱이 든 합동식의 보조정리]]의 (2)에 의해 다음 (가)나 (나)를 만족하는 정수 $s$, $z$가 있다.
  - (가) $s^4 - q \equiv 2z^2 \pmod p$
  - (나) $1 - qs^4 \equiv 2z^2 \pmod p$

  $p \nmid z$라 하자. (가)이면 $m = s^4 - q$, (나)이면 $m = 1 - qs^4$으로 두면, $m/2$는 $\widehat{\mathbb{Z}}_p$의 가역원이고 $\operatorname{red}_1(m/2) = [z]^2$이다. 홀수인 p 의 제곱수의 (1)의 (i)에 의해 $m/2 = \zeta^2$인 $\zeta \in \mathbb{Q}_p$가 있고, $(s, 1, \zeta)$나 $(1, s, \zeta)$가 해이다.

  $p \mid z$라 하자. (가)이면 $q \equiv s^4$, (나)이면 $q^{-1} \equiv s^4 \pmod p$이고, 두 경우 모두 $p \nmid s$이다. $p \nmid 4$이므로 [[hensel-lemma-examples|헨젤 보조정리의 예]]의 (4)의 (ii)에 의해 $q$나 $q^{-1}$은 어떤 $\omega \in \widehat{\mathbb{Z}}_p$의 네제곱이다. $(\omega, 1, 0)$이나 $(1, \omega, 0)$이 해이다.

**2.** $(x, y, z)$가 $(0, 0, 0)$이 아닌 유리수해라 하자. $x$와 $y$의 공통분모인 자연수 $t$에 대하여 $(tx, ty, t^2z)$도 해이므로 처음부터 $x$, $y$가 정수라 해도 된다. $x = y = 0$이면 $z = 0$이므로 $x$, $y$ 가운데 $0$이 아닌 것이 있다. $d = \gcd(x, y)$로 나누면 $(x/d, y/d, z/d^2)$도 해이다. 그래서 $x$, $y$가 공약수 $1$인 정수라 해도 된다.

$2z^2$은 정수이다. $z \ne 0$이면 소수 $p$마다 $2z^2$에서 $p$의 지수는 $0$ 이상이고, [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (3)에 의해 이 지수는 $z$에서 $p$의 지수의 $2$배이거나 거기에 $1$을 더한 것이다. 정수 $k$에서 $2k + 1 \ge 0$이면 $k \ge 0$이므로 $z$에서 $p$의 지수도 $0$ 이상이고, 그 항목의 (5)의 (i)에 의해 $z$는 정수이다.

$z = 0$이라 하면 $x^4 = qy^4$이다. $x$, $y$ 가운데 하나가 $0$이면 다른 하나도 $0$이므로 둘 다 $0$이 아니다. 양쪽에서 $q$의 지수를 견주면 왼쪽은 $4$의 배수이고 오른쪽은 $4$의 배수에 $1$을 더한 것이므로 모순이다. 따라서 $z \ne 0$이고, 필요하면 $z$를 $-z$로 바꾸어 $z$를 자연수로 한다.

**3.** 2의 해 $(x, y, z)$가 있다고 하고 모순을 끌어낸다.

*$q \nmid z$이다.* $q \mid z$이면 $x^4 = qy^4 + 2z^2$에서 $q \mid x$이다. 그러면 $q^2$이 $x^4 - 2z^2 = qy^4$을 나누므로 $q \mid y$가 되어 $x$, $y$의 공약수가 $1$이라는 것과 어긋난다.

*$z$를 나누는 소수는 모두 법 $q$의 이차잉여이다.* $p$가 $z$를 나누는 소수라 하자. $p = 2$이면 $q \equiv 1 \pmod 8$이므로 $\left(\frac{2}{q}\right) = 1$이다. $p$가 홀수라 하자. $p \mid y$이면 $p \mid x^4$에서 $p \mid x$가 되어 모순이므로 $p \nmid y$이다. $yy' \equiv 1 \pmod p$인 정수 $y'$을 잡으면 $x^4 \equiv qy^4 \pmod p$에서 $q \equiv (x^2y'^2)^2 \pmod p$이다. $p \ne q$이므로 $\left(\frac{q}{p}\right) = 1$이고, $q \equiv 1 \pmod 4$이므로 [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 $\left(\frac{p}{q}\right) = 1$이다.

$z$는 $1$이거나 이런 소수들의 곱이므로 [[legendre-symbol|르장드르 기호]]의 (4)와 (5)에 의해 $\left(\frac{z}{q}\right) = 1$이다. $z \equiv w^2 \pmod q$인 정수 $w$가 있고 $q \nmid w$이다. $ww' \equiv 1 \pmod q$인 정수 $w'$을 잡으면 $x^4 \equiv 2z^2 \equiv 2w^4 \pmod q$에서
$$
(xw')^4 \equiv 2 \pmod q
$$
이다. 이것은 $q$에 대한 가정과 어긋난다.

**4.** $97 = 16 \cdot 6 + 1$이다. $97$은 $2$부터 $9$까지의 어느 정수로도 나누어떨어지지 않고 $10^2 > 97$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (ii)에 의해 소수이다. $u^4 \equiv 2 \pmod{97}$인 정수 $u$가 있다면 $97 \nmid u$이므로 [[fermats-little-theorem|페르마의 소정리]]의 (1)에 의해 $2^{24} \equiv u^{96} \equiv 1 \pmod{97}$이다. 그런데
$$
\begin{gathered}
2^{12} = 4096 = 97 \cdot 42 + 22, \\
22^2 = 484 = 97 \cdot 5 - 1
\end{gathered}
$$
이므로 $2^{24} \equiv -1 \pmod{97}$이고, $-1 \not\equiv 1 \pmod{97}$이다. 따라서 그런 $u$는 없다.
:::
