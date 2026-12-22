---
title: 유리수에서 소수의 지수
title_en: Exponent of a Prime in a Rational Number
aliases: [유리수에서 p의 지수, p진 부치, p-adic valuation, p-adic order, prime count of a rational number]
kind: definition
field: number-theory
msc: ["11A41", "11A51"]
level: undergrad
summary: 0 이 아닌 유리수 x = a/b 에서 소수 p 의 지수를 분자의 지수에서 분모의 지수를 뺀 정수로 정의한다. 곱의 지수는 지수의 합이고, 합의 지수는 두 지수 가운데 작은 것 이상이다. 모든 소수에서 지수가 0 이상인 유리수는 정수이고, 양의 유리수가 유리수의 제곱인 것은 모든 소수에서 지수가 짝수일 때이다. 분모가 p 로 나누어떨어지지 않는 유리수 전체는 ℚ 의 부분환을 이룬다.
requires: [integer-cancellation, even-and-odd, divisibility, prime-number, mathematical-induction, prime-power-divisors, euclids-lemma, sum-of-two-squares-theorem, exponent-of-a-prime-is-additive, squarefree-number, irrationality-of-square-root-of-nonsquare, rational-and-irrational-numbers, rational-numbers-field, real-number-arithmetic, absolute-value, power-of-a-real-number, subring]
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.2절 Types of Valuations, Definition 13.2.3 과 그 뒤의 식, p.138, Lemma 13.2.5, pp.138–139, Example 13.2.9, p.140; 14.2.1절 p-adic Numbers 의 The N-adic Numbers, Lemma 14.2.5, Definition 14.2.6, p.149, Proposition 14.2.8 의 증명, p.150"
    checked: original
    note: "출처 Lemma 14.2.5 는 자연수 N 과 0 이 아닌 유리수 α 에 대해 α = Nᵉ·(a/b)(N ∤ a, gcd(a, b) = 1, gcd(N, b) = 1)인 e 가 하나뿐임을 보이고, Definition 14.2.6 은 이 e 를 N-adic valuation 이라 하고 ord_N(α) 로 쓰며 0 의 값은 ∞ 로 둔다(정의의 문장은 양의 유리수 α 로 적혀 있다). 이 항목은 N 이 소수인 경우만 다루고, 0 의 지수를 정의하지 않으며, 기호를 두지 않는다. 진술 (4)(i)의 부등식은 출처 Proposition 14.2.8 의 증명에 있다. 일반적인 부치에 대하여 (3)(i)은 p.138 의 ord(ab) = ord(a) + ord(b) 에, (4)(ii)는 Lemma 13.2.5(|b| < |a| 이면 |a + b| = |a|)에 해당한다. 진술 (7)의 R_p 는 출처 Example 13.2.9 의 ℤ_(p) 이다."
  - ref: mondal-chalil-banerjee-nagell-lutz
    loc: "2절 Proof of the main theorem, p-adic value 의 정의, p.4"
    checked: original
    note: "출처는 이차 수체의 0 이 아닌 원소 x = a/b 를 a/b = pʳ·(a₁/b₁), p ∤ a₁b₁ 로 쓰고 r 을 x 의 p-adic value 라 한다. 이 항목의 (2)는 유리수에서 같은 꼴이다."
  - ref: metamath-set-mm
    loc: "set.mm:201689, df-pc; set.mm:202012, pcqmul; set.mm:202083, pcqdiv; set.mm:202097, pcrec; set.mm:202106, pcexp; set.mm:202203, pcdvdsb; set.mm:202271, pcneg; set.mm:202420, pcz; set.mm:202630, pcadd; set.mm:202697, pcadd2; set.mm:203016, qexpz"
    checked: original
    note: "출처는 유리수에서 소수의 지수를 prime count function 이라 하고 0 에서의 값을 +∞ 로 둔다. pcneg 와 pcdvdsb 는 (1)의 (ii)와 (iii), pcqmul 은 (3)의 (i), pcrec 와 pcqdiv 는 (3)의 (ii), pcexp 는 (3)의 (iii), pcz 와 qexpz 는 (5)의 (i)과 (ii), pcadd 와 pcadd2 는 (4)의 (i)과 (ii)에 해당한다. 이 항목의 증명은 형식 증명을 옮긴 것이 아니다."
  - ref: dalawat-congruent-numbers
    loc: "§3 Local number fields 의 첫 문단, p.9"
    checked: original
    note: "출처는 v_p(p) = 1 이고 p 와 다른 소수 l 에서 v_p(l) = 0 인 준동형 v_p : ℚ^× → ℤ 가 하나뿐이라고 하고 v_p(0) = +∞ 로 넓히며, (4)의 (i)의 부등식을 적는다. (3)의 (i)은 이 함수가 준동형이라는 것에 해당한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
유리수와 $\mathbb{Q}$는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이고, 유리수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이다. 소수는 [[prime-number|소수]]의 것이고, 나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이다. 정수 $c \ne 0$의 [[absolute-value|절댓값]] $|c|$는 자연수이다. **자연수 $n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것, 곧 $n = p^r m$이고 $p \nmid m$인 $0$ 이상인 정수 $r$이다. 거듭제곱 $x^m$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고 $m \ge 0$에서만 쓴다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이다. 아래에서 $p$는 소수이다.

**정의.** $x$가 $0$이 아닌 유리수이면 $x = a/b$인 $0$이 아닌 정수 $a$, $b$가 있다. $|a|$에서 $p$의 지수에서 $|b|$에서 $p$의 지수를 뺀 정수를 **유리수 $x$에서 $p$의 지수**(exponent of $p$ in $x$)라 한다. (1)의 (i)에 의해 이 정수는 $x$를 $a/b$로 쓰는 방법에 따라 달라지지 않는다. $0$에서 $p$의 지수는 정의하지 않는다. 이 지수에도 기호를 두지 않는다.

다음이 성립한다.

1. (잘 정의됨과 정수의 경우)
   - (i) $a$, $b$, $c$, $d$가 $0$이 아닌 정수이고 $a/b = c/d$이면, $|a|$와 $|b|$에서 $p$의 지수의 차는 $|c|$와 $|d|$에서 $p$의 지수의 차와 같다.
   - (ii) $x$가 자연수이면 유리수 $x$에서 $p$의 지수는 자연수 $x$에서 $p$의 지수와 같다. $x \ne 0$인 유리수 $x$에 대하여 $x$와 $-x$에서 $p$의 지수는 같다.
   - (iii) $c$가 $0$이 아닌 정수이면 $c$에서 $p$의 지수는 $0$ 이상이고, $0$ 이상인 정수 $k$에 대하여 $p^k \mid c$인 것은 정확히 $k$가 $c$에서 $p$의 지수 이하일 때이다.
2. ($p$를 떼어 낸 꼴) $x$가 $0$이 아닌 유리수이고 $k$가 $0$ 이상인 정수라 하자.
   - (i) $x$에서 $p$의 지수가 $k$인 것은 정확히 $x = p^k \cdot (c/d)$이고 $p \nmid c$, $p \nmid d$인 정수 $c$, $d$가 있을 때이다.
   - (ii) $x$에서 $p$의 지수가 $-k$인 것은 정확히 $x = c/(p^k d)$이고 $p \nmid c$, $p \nmid d$인 정수 $c$, $d$가 있을 때이다.
   - (iii) $x = a/b$가 [[rational-numbers-field|유리수체]]의 (2)의 기약분수 꼴이라 하자. $x$에서 $p$의 지수가 음수인 것은 정확히 $p \mid b$일 때이고, 이때 $b$에서 $p$의 지수는 그 음수에 $-1$을 곱한 것이다. $x$에서 $p$의 지수가 양수인 것은 정확히 $p \mid a$일 때이다.
3. (곱과 몫) $x$, $y$가 $0$이 아닌 유리수라 하자.
   - (i) $xy$에서 $p$의 지수는 $x$와 $y$에서 $p$의 지수의 합이다.
   - (ii) $1/y$에서 $p$의 지수는 $y$에서 $p$의 지수에 $-1$을 곱한 것이고, $x/y$에서 $p$의 지수는 $x$에서 $p$의 지수에서 $y$에서 $p$의 지수를 뺀 것이다.
   - (iii) $0$ 이상인 정수 $m$에 대하여 $x^m$에서 $p$의 지수는 $x$에서 $p$의 지수의 $m$배이다.
4. (합) $x$, $y$가 $0$이 아닌 유리수라 하자.
   - (i) $x + y \ne 0$이면 $x + y$에서 $p$의 지수는 $x$와 $y$에서 $p$의 지수 가운데 작은 것 이상이다.
   - (ii) $x$와 $y$에서 $p$의 지수가 서로 다르면 $x + y \ne 0$이고, $x + y$에서 $p$의 지수는 두 지수 가운데 작은 것과 같다.
5. (정수의 판정)
   - (i) $0$이 아닌 유리수 $x$가 정수인 것은 정확히 모든 소수 $p$에 대하여 $x$에서 $p$의 지수가 $0$ 이상일 때이다.
   - (ii) $x$가 유리수이고 $m$이 자연수이며 $x^m$이 정수이면 $x$는 정수이다.
6. (제곱의 판정)
   - (i) 자연수 $n$이 [[irrationality-of-square-root-of-nonsquare|제곱수]]인 것은 정확히 모든 소수 $p$에 대하여 $n$에서 $p$의 지수가 짝수일 때이다.
   - (ii) 양의 유리수 $x$에 대하여, $x = y^2$인 유리수 $y$가 있는 것은 정확히 모든 소수 $p$에 대하여 $x$에서 $p$의 지수가 짝수일 때이다.
7. (분모가 $p$로 나누어떨어지지 않는 유리수) $x = 0$이거나 $x$에서 $p$의 지수가 $0$ 이상인 유리수 $x$ 전체의 집합을 $R_p$로 쓰고, $0$ 이상인 정수 $k$에 대하여 $p^k R_p = \{p^k y : y \in R_p\}$로 쓴다.
   - (i) 유리수 $x$가 $R_p$의 원소인 것은 정확히 $x = a/b$이고 $p \nmid b$인 정수 $a$, $b$가 있을 때이다. $R_p$는 $\mathbb{Q}$의 [[subring|부분환]]이고 $1 \in R_p$이다.
   - (ii) $p^k R_p$는 $0$과, $p$의 지수가 $k$ 이상인 $0$이 아닌 유리수로 이루어진 집합이다. $x, y \in p^k R_p$이고 $z \in p^j R_p$($j \ge 0$)이면 $x + y$와 $x - y$는 $p^k R_p$의 원소이고 $xz \in p^{j+k} R_p$이다. $j \le k$이면 $p^k R_p \subseteq p^j R_p$이다.
   - (iii) $k \ge 1$이고 $u \in p^k R_p$이면 $1 + u \ne 0$이고, $1 + u$에서 $p$의 지수는 $0$이며, $1/(1 + u) - 1 \in p^k R_p$이다. 특히 $1/(1+u) \in R_p$이다.
   - (iv) 정수는 모두 $R_p$의 원소이고, 정수 $c$가 $p^k R_p$의 원소인 것은 정확히 $p^k \mid c$일 때이다. 유리수 $x$가 정수인 것은 정확히 모든 소수 $p$에 대하여 $x \in R_p$일 때이다.
:::

:::english
Rational numbers and $\mathbb{Q}$ are as in the entry on rational and irrational numbers, and computation with rational numbers is that of the arithmetic laws of real numbers. Primes are as in the entry on primes, and divisibility $a \mid b$ is as in the entry on divisibility. The absolute value $|c|$ of an integer $c \ne 0$ is a natural number. The **exponent of $p$ in a natural number $n$** is that of the first paragraph of the sum of two squares theorem, that is, the integer $r \ge 0$ with $n = p^r m$ and $p \nmid m$. The power $x^m$ is that of the entry on powers of a real number and is used only for $m \ge 0$. Even and odd are as in the entry on even and odd numbers. Below, $p$ is a prime.

**Definition.** If $x$ is a nonzero rational number, there are nonzero integers $a$, $b$ with $x = a/b$. The integer obtained by subtracting the exponent of $p$ in $|b|$ from the exponent of $p$ in $|a|$ is called the **exponent of $p$ in the rational number $x$**. By (1)(i) this integer does not depend on how $x$ is written as $a/b$. The exponent of $p$ in $0$ is not defined. No symbol is introduced for this exponent either.

The following hold.

1. (Well-definedness and the case of integers)
   - (i) If $a$, $b$, $c$, $d$ are nonzero integers and $a/b = c/d$, then the difference of the exponents of $p$ in $|a|$ and $|b|$ equals the difference of the exponents of $p$ in $|c|$ and $|d|$.
   - (ii) If $x$ is a natural number, the exponent of $p$ in the rational number $x$ equals the exponent of $p$ in the natural number $x$. For a rational number $x \ne 0$, the exponents of $p$ in $x$ and $-x$ are equal.
   - (iii) If $c$ is a nonzero integer, the exponent of $p$ in $c$ is at least $0$, and for an integer $k \ge 0$ we have $p^k \mid c$ exactly when $k$ is at most the exponent of $p$ in $c$.
2. (Form with $p$ split off) Let $x$ be a nonzero rational number and $k \ge 0$ an integer.
   - (i) The exponent of $p$ in $x$ is $k$ exactly when there are integers $c$, $d$ with $x = p^k \cdot (c/d)$, $p \nmid c$ and $p \nmid d$.
   - (ii) The exponent of $p$ in $x$ is $-k$ exactly when there are integers $c$, $d$ with $x = c/(p^k d)$, $p \nmid c$ and $p \nmid d$.
   - (iii) Let $x = a/b$ be the form in lowest terms of (2) of the entry on the field of rational numbers. The exponent of $p$ in $x$ is negative exactly when $p \mid b$, and then the exponent of $p$ in $b$ is that negative number times $-1$. The exponent of $p$ in $x$ is positive exactly when $p \mid a$.
3. (Products and quotients) Let $x$, $y$ be nonzero rational numbers.
   - (i) The exponent of $p$ in $xy$ is the sum of the exponents of $p$ in $x$ and $y$.
   - (ii) The exponent of $p$ in $1/y$ is $-1$ times the exponent of $p$ in $y$, and the exponent of $p$ in $x/y$ is the exponent of $p$ in $x$ minus the exponent of $p$ in $y$.
   - (iii) For an integer $m \ge 0$, the exponent of $p$ in $x^m$ is $m$ times the exponent of $p$ in $x$.
4. (Sums) Let $x$, $y$ be nonzero rational numbers.
   - (i) If $x + y \ne 0$, the exponent of $p$ in $x + y$ is at least the smaller of the exponents of $p$ in $x$ and $y$.
   - (ii) If the exponents of $p$ in $x$ and $y$ are different, then $x + y \ne 0$ and the exponent of $p$ in $x + y$ equals the smaller of the two exponents.
5. (Test for integers)
   - (i) A nonzero rational number $x$ is an integer exactly when, for every prime $p$, the exponent of $p$ in $x$ is at least $0$.
   - (ii) If $x$ is a rational number, $m$ is a natural number and $x^m$ is an integer, then $x$ is an integer.
6. (Test for squares)
   - (i) A natural number $n$ is a perfect square exactly when, for every prime $p$, the exponent of $p$ in $n$ is even.
   - (ii) For a positive rational number $x$, there is a rational number $y$ with $x = y^2$ exactly when, for every prime $p$, the exponent of $p$ in $x$ is even.
7. (Rational numbers whose denominator is not divisible by $p$) Write $R_p$ for the set of all rational numbers $x$ such that $x = 0$ or the exponent of $p$ in $x$ is at least $0$, and for an integer $k \ge 0$ write $p^k R_p = \{p^k y : y \in R_p\}$.
   - (i) A rational number $x$ is in $R_p$ exactly when there are integers $a$, $b$ with $x = a/b$ and $p \nmid b$. $R_p$ is a subring of $\mathbb{Q}$ and $1 \in R_p$.
   - (ii) $p^k R_p$ is the set consisting of $0$ and the nonzero rational numbers in which the exponent of $p$ is at least $k$. If $x, y \in p^k R_p$ and $z \in p^j R_p$ ($j \ge 0$), then $x + y$ and $x - y$ are in $p^k R_p$ and $xz \in p^{j+k} R_p$. If $j \le k$ then $p^k R_p \subseteq p^j R_p$.
   - (iii) If $k \ge 1$ and $u \in p^k R_p$, then $1 + u \ne 0$, the exponent of $p$ in $1 + u$ is $0$, and $1/(1 + u) - 1 \in p^k R_p$. In particular $1/(1+u) \in R_p$.
   - (iv) Every integer is in $R_p$, and an integer $c$ is in $p^k R_p$ exactly when $p^k \mid c$. A rational number $x$ is an integer exactly when $x \in R_p$ for every prime $p$.
:::

## 직관

자연수를 소수들의 곱으로 볼 때 $p$가 몇 번 들어 있는지를 세는 것이 $p$의 지수입니다. 분수에서는 분자에 들어 있는 $p$를 더하고 분모에 들어 있는 $p$를 빼서 셉니다. 통장의 잔액처럼, 분자의 $p$는 입금이고 분모의 $p$는 출금입니다. $p/p$를 곱해 분수를 다르게 써도 입금과 출금이 하나씩 늘어 잔액은 그대로이므로, 지수는 유리수 자체에만 달려 있습니다.

곱할 때는 지수를 더하면 됩니다. 더할 때는 사정이 조금 다릅니다. 두 수가 모두 $p^k$의 배수이면 합도 $p^k$의 배수이므로 지수가 작은 쪽 아래로 내려가지 않지만, 지수가 같은 두 수를 더하면 $1 + 1 = 2$에서 $2$의 지수처럼 더 커질 수 있습니다. 지수가 서로 다르면 작은 쪽이 합의 지수를 정합니다.

(5)와 (6)은 유리수 하나에 대한 질문을 소수마다의 질문으로 나누어 줍니다. 정수인지, 제곱인지를 소수 $p$ 하나씩 살펴 판정할 수 있습니다. (7)의 $R_p$는 소수 $p$ 하나만 볼 때의 "정수"에 해당하는 수들의 모임입니다.

## 증명

:::idea
자연수에서 곱의 지수가 지수의 합이라는 사실을 분자와 분모에 따로 쓰면 (1)–(3)이 나온다. (4)는 공통분모로 모은 뒤 $p^k$가 두 분자를 나누면 합도 나눈다는 것이다. 정수인지와 제곱인지는 분모의 소인수, 그리고 제곱 인수가 없는 부분의 소인수를 보아 판정한다.
:::

:::hint
(1)의 (i)은 $ad = bc$의 양변에서 $p$의 지수를 비교하면 됩니다.
:::

:::hint
(4)의 (ii)에서는 $x = (x + y) + (-y)$에 (4)의 (i)을 다시 써 보세요.
:::

:::proof
이 증명에서만 $0$이 아닌 정수 $c$에 대하여 자연수 $|c|$에서 $p$의 지수를 $e(c)$로 쓴다. $c$, $d$가 $0$이 아닌 정수이면 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (1)에 의해 $cd \ne 0$이고, $|cd| = |c|\,|d|$이므로 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)에 의해
$$
e(cd) = e(c) + e(d) \qquad (\ast)
$$
이다.

**(1)** (i) $a/b = c/d$이면 유리수체의 (2)의 (i)에 의해 $ad = bc$이다. $(\ast)$에 의해 $e(a) + e(d) = e(b) + e(c)$이므로 $e(a) - e(b) = e(c) - e(d)$이다. 이제 $x = a/b$에서 $p$의 지수를 $e(x) = e(a) - e(b)$로 써도 된다. 정수 $c \ne 0$은 $c/1$이고 $e(1) = 0$이므로 이것은 앞의 $e(c)$와 같은 수이다.

(ii) 첫째 문장은 바로 위에서 보았다. $x = a/b$이면 $-x = (-a)/b$이고 $|-a| = |a|$이므로 둘째 문장이 성립한다.

(iii) $e(c)$는 자연수 $|c|$에서 $p$의 지수이므로 $0$ 이상이다. $c$는 $|c|$이거나 $-|c|$이므로 $p^k \mid c$인 것은 정확히 $p^k \mid |c|$일 때이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 이것은 정확히 $k \le e(c)$일 때이다.

**(2)** $x = a/b$($a$, $b$는 $0$이 아닌 정수)라 하고 $i = e(a)$, $j = e(b)$라 하자. $|a| = p^i a'$, $|b| = p^j b'$이고 $p \nmid a'$, $p \nmid b'$인 자연수 $a'$, $b'$이 있다. $a$와 $b$의 부호가 같으면 $c = a'$, 다르면 $c = -a'$로 두면
$$
x = \frac{p^i c}{p^j b'}, \qquad p \nmid c, \quad p \nmid b'
$$
이다. $e(x) = i - j = k \ge 0$이면 $p^i = p^j p^k$이므로 $x = p^k \cdot (c/b')$이고, $i - j = -k \le 0$이면 $p^j = p^i p^k$이므로 $x = c/(p^k b')$이다. 거꾸로 $p \nmid c$, $p \nmid d$이면 $c$, $d$는 $0$이 아니고 $e(c) = e(d) = 0$이며 $e(p^k) = k$이다. 따라서 $(\ast)$에 의해 $x = p^k c/d$이면 $e(x) = k$이고, $x = c/(p^k d)$이면 $e(x) = -k$이다. 이것으로 (i)과 (ii)가 증명되었다.

(iii) $\gcd(a, b) = 1$이므로 $p$는 $a$와 $b$를 함께 나누지 않는다. $p \mid b$이면 $e(a) = 0$, $e(b) \ge 1$이므로 $e(x) = -e(b) < 0$이다. $p \mid a$이면 $e(b) = 0$이므로 $e(x) = e(a) > 0$이다. 둘 다 아니면 $e(x) = 0$이다. 세 경우의 결론이 서로 겹치지 않으므로 (iii)이 성립한다.

**(3)** $x = a/b$, $y = c/d$라 하자. $xy = (ac)/(bd)$이므로 $(\ast)$에 의해 $e(xy) = e(a) + e(c) - e(b) - e(d) = e(x) + e(y)$이다. $1/y = d/c$이므로 $e(1/y) = e(d) - e(c) = -e(y)$이고, $x/y = x \cdot (1/y)$이므로 $e(x/y) = e(x) - e(y)$이다. (iii)은 $m$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $x^0 = 1$이고 $e(1) = 0$이다. $e(x^m) = m\,e(x)$이면 $x^{m+1} = x^m x$이므로 (i)에 의해 $e(x^{m+1}) = (m+1)\,e(x)$이다.

**(4)** (i) $x = a/b$, $y = c/d$이면 $x = (ad)/(bd)$, $y = (cb)/(bd)$이다. $s = ad$, $t = cb$, $h = bd$로 두면 $x = s/h$, $y = t/h$, $x + y = (s + t)/h$이고, $x + y \ne 0$이므로 $s + t \ne 0$이다. $e(s)$와 $e(t)$ 가운데 작은 것을 $k$라 하면 (1)의 (iii)에 의해 $p^k \mid s$이고 $p^k \mid t$이므로 $p^k \mid s + t$이고, 다시 (1)의 (iii)에 의해 $k \le e(s + t)$이다. 따라서 $e(x + y) = e(s + t) - e(h) \ge k - e(h)$이고, $k - e(h)$는 $e(x) = e(s) - e(h)$와 $e(y) = e(t) - e(h)$ 가운데 작은 것이다.

(ii) $x$와 $y$의 자리를 바꾸어도 되므로 $e(x) < e(y)$라 하자. $x + y = 0$이면 $y = -x$이고 (1)의 (ii)에 의해 $e(y) = e(x)$가 되어 가정과 어긋난다. 따라서 $x + y \ne 0$이고, (i)에 의해 $e(x + y) \ge e(x)$이다. 또 $x = (x + y) + (-y)$이고 $e(-y) = e(y)$이므로 (i)에 의해 $e(x)$는 $e(x + y)$와 $e(y)$ 가운데 작은 것 이상이다. $e(x) < e(y)$이므로 그 작은 것은 $e(y)$일 수 없고 $e(x + y)$이다. 따라서 $e(x) \ge e(x + y)$이고, $e(x + y) = e(x)$이다.

**(5)** (i) $x$가 정수이면 (1)의 (iii)에 의해 모든 지수가 $0$ 이상이다. 거꾸로 모든 소수에서 지수가 $0$ 이상이라 하고 $x = a/b$를 기약분수 꼴이라 하자. $b \ge 2$이면 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $b$를 나누는 소수 $q$가 있고, (2)의 (iii)에 의해 $x$에서 $q$의 지수가 음수가 되어 가정과 어긋난다. 따라서 $b = 1$이고 $x = a$는 정수이다.

(ii) $x = 0$이면 정수이다. $x \ne 0$이면 $x^m \ne 0$이고, 모든 소수 $p$에 대하여 (3)의 (iii)과 (1)의 (iii)에 의해 $m\,e(x) = e(x^m) \ge 0$이다. $m \ge 1$이므로 $e(x) \ge 0$이고, (i)에 의해 $x$는 정수이다.

**(6)** (i) $n = m^2$이고 $m$이 정수이면 $m \ne 0$이고 $e(n) = 2e(m)$은 짝수이다. 거꾸로 모든 소수에서 $n$의 지수가 짝수라 하자. 제곱 인수가 없는 수의 (2)에 의해 $n = a(n)\,b(n)^2$이고 $a(n)$은 제곱 인수가 없는 수이다. $a(n) \ge 2$이면 $a(n)$을 나누는 소수 $q$가 있고, $q^2 \nmid a(n)$이므로 $a(n)$에서 $q$의 지수는 $1$이다. 그러면 (3)에 의해 $n$에서 $q$의 지수는 $1$에 짝수를 더한 홀수가 되어 가정과 어긋난다. 따라서 $a(n) = 1$이고 $n = b(n)^2$은 제곱수이다.

(ii) $x = y^2$이고 $y$가 유리수이면 $x > 0$이므로 $y \ne 0$이고 $e(x) = 2e(y)$는 짝수이다. 거꾸로 모든 지수가 짝수라 하자. $x > 0$이므로 $x = a/b$인 자연수 $a$, $b$가 있고, $ab = x b^2$이므로 모든 소수 $p$에서 $e(ab) = e(x) + 2e(b)$는 짝수이다. (i)에 의해 $ab = m^2$인 정수 $m$이 있고, $x = ab/b^2 = (m/b)^2$이다.

**(7)** (i) $x = 0$이면 $x = 0/1$이고 $p \nmid 1$이다. $x \ne 0$이고 $e(x) = k \ge 0$이면 (2)의 (i)에 의해 $x = (p^k c)/d$이고 $p \nmid d$이다. 거꾸로 $x = a/b$, $p \nmid b$이면 $a = 0$이어서 $x = 0$이거나, $a \ne 0$이고 $e(x) = e(a) - 0 \ge 0$이다. 이제 $x = a/b$, $y = c/d$이고 $p \nmid b$, $p \nmid d$이면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \nmid bd$이고
$$
x - y = \frac{ad - bc}{bd}, \qquad xy = \frac{ac}{bd}
$$
이므로 $x - y$와 $xy$는 $R_p$의 원소이다. $1 = 1/1 \in R_p$이므로 $R_p$는 공집합이 아니고, 부분환의 (2)에 의해 $R_p$는 $\mathbb{Q}$의 부분환이다.

(ii) $y \in R_p$이고 $y \ne 0$이면 (3)에 의해 $e(p^k y) = k + e(y) \ge k$이고, $y = 0$이면 $p^k y = 0$이다. 거꾸로 $0 = p^k \cdot 0$이고, $x \ne 0$, $e(x) \ge k$이면 $y = x/p^k$는 $e(y) = e(x) - k \ge 0$이므로 $R_p$의 원소이고 $x = p^k y$이다. 이것이 첫째 문장이다. $x = p^k x'$, $y = p^k y'$, $z = p^j z'$이고 $x', y', z' \in R_p$이면 $x \pm y = p^k(x' \pm y')$, $xz = p^{j+k} x'z'$이므로 (i)에 의해 둘째 문장이 성립한다. 셋째 문장은 첫째 문장에서 나온다.

(iii) $u = 0$이면 분명하다. $u \ne 0$이면 $e(u) \ge k \ge 1 > 0 = e(1)$이므로 (4)의 (ii)에 의해 $1 + u \ne 0$이고 $e(1 + u) = 0$이다. 어느 경우에나 (3)에 의해 $1/(1+u) \in R_p$이고
$$
\frac{1}{1 + u} - 1 = -u \cdot \frac{1}{1 + u}
$$
이므로 (ii)에 의해 이 수는 $p^k R_p$의 원소이다.

(iv) $c = 0$이면 $c \in p^k R_p$이고 $p^k \mid 0$이다. $c \ne 0$이면 (ii)에 의해 $c \in p^k R_p$인 것은 정확히 $k \le e(c)$일 때이고, (1)의 (iii)에 의해 이것은 정확히 $p^k \mid c$일 때이다. $k = 0$으로 두면 모든 정수가 $R_p$의 원소이다. 마지막 문장은 $x = 0$이면 분명하고, $x \ne 0$이면 (5)의 (i)이다.
:::

## 예시와 반례

:::example[45/28 에서의 지수]
$45 = 3^2 \cdot 5$이고 $28 = 2^2 \cdot 7$입니다. 따라서 $45/28$에서 $3$의 지수는 $2$, $5$의 지수는 $1$, $2$의 지수는 $-2$, $7$의 지수는 $-1$이고, 그 밖의 소수의 지수는 $0$입니다. $90/56$으로 써도 $2$의 지수는 $1 - 3 = -2$로 같습니다.
:::

:::example[지수가 서로 다른 두 수의 합]
$p = 3$일 때 $1/3$에서 $3$의 지수는 $-1$이고 $6$에서 $3$의 지수는 $1$입니다. 합 $1/3 + 6 = 19/3$에서 $3$의 지수는 둘 가운데 작은 $-1$입니다.
:::

:::counterexample[지수가 같은 두 수 1 과 1 의 합]
(4)의 (ii)에서 두 지수가 서로 다르다는 가정을 뺄 수 없습니다. $1$과 $1$에서 $2$의 지수는 모두 $0$이지만, $1 + 1 = 2$에서 $2$의 지수는 $1$로 둘보다 큽니다. $1$과 $-1$은 합이 $0$이어서 합의 지수가 정의되지도 않습니다.
:::

:::counterexample[소수 하나만 보아서는 정수인지 알 수 없다]
$1/3$은 $2$의 지수가 $0$이므로 $R_2$의 원소이지만 정수가 아닙니다. (5)의 (i)은 모든 소수에서의 지수를 묻습니다. $1/3$은 $3$의 지수가 $-1$이어서 $R_3$의 원소가 아닙니다.
:::

## 확인 질문

:::check[$12/75$는 유리수의 제곱일까요?]
$12 = 2^2 \cdot 3$이고 $75 = 3 \cdot 5^2$이므로 $2$의 지수는 $2$, $3$의 지수는 $1 - 1 = 0$, $5$의 지수는 $-2$이고 나머지는 $0$입니다. 모두 짝수이므로 (6)의 (ii)에 의해 제곱입니다. 실제로 $12/75 = 4/25 = (2/5)^2$입니다.
:::

:::check[$x$가 유리수이고 $2x^2$이 정수이면 $x$는 정수일까요?]
그렇습니다. $x = 0$이면 정수입니다. $x \ne 0$이고 $p$가 소수라 합시다. $p \ne 2$이면 $2x^2$에서 $p$의 지수는 $x$에서의 지수의 $2$배이고 이것이 $0$ 이상이므로 $x$에서의 지수도 $0$ 이상입니다. $p = 2$이면 $x$에서 $2$의 지수를 $r$이라 할 때 $1 + 2r \ge 0$이고, $r$은 정수이므로 $r \ge 0$입니다. (5)의 (i)에 의해 $x$는 정수입니다.
:::
