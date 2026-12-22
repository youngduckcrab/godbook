---
written_by: Claude
status: reviewed
sources:
  - ref: stein-algebraic-number-theory
    loc: "20 Exercises, 209쪽의 연습문제 5 (p.209)와 210쪽의 연습문제 14 (p.210) — 문제 'X^p − X + pa 의 근'과 같은 발상(법 p 에서 모든 근이 단순근인 다항식의 근을 모두 찾는다. 출처는 X³ − 3X² + 2X + 5 를 5진수에서, X³ − 3X² + 2X + 3 을 3진수에서 다룬다)"
  - ref: caruso-p-adic-computations
    loc: "1.2.3절 Square roots in Q_p (p.12) — 문제 '저마다 한 곳에서만 제곱인 세 수'와 같은 판정(지수의 짝홀과 법 p, 법 8 의 제곱으로 가른다)"
  - ref: semmes-p-adic-numbers
    loc: "p.10–11, 식 (64) 뒤의 문단들 — 문제 '모든 가역원이 n제곱일 조건'의 1과 겹친다(출처는 소수 q 가 p 와 다르고 p − 1 을 나누지 않으면 절댓값이 1 인 p진수가 모두 q제곱이라고 적는다)"
added: 2026-12-22
---

:::exercise[ℚ₅ 에서 2 의 세제곱근]
1. $x^3 = 2$인 $x \in \mathbb{Q}_5$가 정확히 하나 있음을 보여라.
2. 그 $x$를 법 $5^4$으로 구하고, 처음 네 자릿수를 낮은 자리부터 적어라.
:::

:::solution
**1.** $f = X^3 - 2$로 두자. 법 $5$에서 $0, 1, 2, 3, 4$의 세제곱은 $0, 1, 3, 2, 4$이므로 $\bar f$의 근은 $[3]_5$뿐이다. $f'(3) = 27 \equiv 2 \pmod 5$이므로 이것은 단순근이다. [[hensel-lemma-simple-roots|단순근 올리기]]의 (2)의 (i)에 의해 $[3]_5$로 줄어드는 $f$의 근 $z \in \widehat{\mathbb{Z}}_5$가 정확히 하나 있다.

$x \in \mathbb{Q}_5$가 $f$의 근이면, $f$가 모닉이므로 (4)에 의해 $x \in \widehat{\mathbb{Z}}_5$이고 (1)의 (i)에 의해 $\operatorname{red}_1(x)$는 $\bar f$의 근 $[3]_5$이다. 따라서 $x = z$이다.

**2.** 같은 항목의 (2)의 (ii)에 의해, $b \equiv 3 \pmod 5$인 정수 $b$에서 $b \equiv z \pmod{5^n}$인 것은 정확히 $b^3 \equiv 2 \pmod{5^n}$일 때이다. $b$를 고칠 때는 $f(b + h) \equiv f(b) + 3b^2 h \pmod{h^2}$과 $3b^2 \equiv 2 \pmod 5$를 쓴다.

- $3^3 - 2 = 25$이므로 $z \equiv 3 \pmod{25}$이다.
- $b = 3 + 25t$이면 $b^3 - 2 \equiv 25(1 + 27t) \pmod{125}$이다. $1 + 2t \equiv 0 \pmod 5$에서 $t = 2$이고 $b = 53$이다. $53^3 - 2 = 148875 = 125 \cdot 1191$이다.
- $b = 53 + 125t$이면 $b^3 - 2 \equiv 125(1191 + 3 \cdot 53^2 t) \pmod{625}$이다. $1 + 2t \equiv 0 \pmod 5$에서 $t = 2$이고 $b = 303$이다. $303^3 - 2 = 27818125 = 625 \cdot 44509$이다.

따라서 $z \equiv 303 \pmod{625}$이고, $303 = 3 + 0 \cdot 5 + 2 \cdot 25 + 2 \cdot 125$이므로 처음 네 자릿수는 $3, 0, 2, 2$이다.
:::

:::exercise[X^p − X + pa 의 근]
$p$를 소수, $a \in \widehat{\mathbb{Z}}_p$라 하고 $f = X^p - X + pa$로 두자.

1. $f$는 $\mathbb{Q}_p$에 정확히 $p$개의 근을 갖고, 그것들은 모두 $\widehat{\mathbb{Z}}_p$의 원소이며 서로의 거리가 모두 $1$임을 보여라.
2. $f$의 근 가운데 $p\widehat{\mathbb{Z}}_p$에 속하는 것이 정확히 하나 있고, 그것을 $z$라 하면 $|z|_p = |pa|_p$임을 보여라.
3. $p = 3$, $a = 1$일 때 세 근을 법 $27$로 구하여라.
:::

:::solution
**1.** $\bar f = X^p - X$이다. [[fermats-little-theorem|페르마의 소정리]]의 2에 의해 $\mathbb{Z}_p$의 원소 $p$개가 모두 $\bar f$의 근이다. $\bar f$의 도함수는 $p \cdot X^{p-1} - [1]_p = -[1]_p$이고 그 값은 $0$이 아니므로 근은 모두 단순근이다. $\deg f = p$이므로 [[hensel-lemma-simple-roots|단순근 올리기]]의 (3)의 (ii)에 의해 $f$의 $\mathbb{Q}_p$ 안의 근은 정확히 $p$개이고, 이것들은 $\mathbb{Z}_p$의 원소마다 하나씩 올린 $\widehat{\mathbb{Z}}_p$의 원소이다. (3)의 (i)에 의해 서로 다른 두 근의 거리는 $1$이다.

**2.** 1의 근 가운데 $[0]_p$로 줄어드는 것이 정확히 하나이고, 이것이 $p\widehat{\mathbb{Z}}_p$에 속하는 하나뿐인 근 $z$이다. $z^p - z + pa = 0$에서 $z(1 - z^{p-1}) = pa$이다. $|z^{p-1}|_p < 1$이므로 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (i)에 의해 $|1 - z^{p-1}|_p = 1$이고, $|z|_p = |pa|_p$이다. $a = 0$이면 $z = 0$이다.

**3.** $f = X^3 - X + 3$이다. 단순근 올리기의 (2)의 (ii)에 의해, $f(b) \equiv 0 \pmod{27}$인 정수 $b$를 법 $3$의 값마다 하나씩 찾으면 된다.

- $f(3) = 27$이다.
- $f(13) = 2197 - 13 + 3 = 2187 = 3^7$이고 $13 \equiv 1 \pmod 3$이다.
- $f(11) = 1331 - 11 + 3 = 1323 = 27 \cdot 49$이고 $11 \equiv 2 \pmod 3$이다.

세 근은 법 $27$로 $3$, $13$, $11$이다. $3$과 합동인 근의 크기는 2가 말하는 대로 $\dfrac{1}{3}$이다.
:::

:::exercise[저마다 한 곳에서만 제곱인 세 수]
$-15$, $52$, $18$을 생각하자.

1. 세 수가 각각 $\mathbb{Q}_2$, $\mathbb{Q}_3$, $\mathbb{Q}_7$ 가운데 어디에서 제곱인지 모두 판정하여라.
2. $\mathbb{Q}_2$에서 $52 = cy^2$, $18 = c'y'^2$인 $c, c' \in \{1, -1, 5, -5, 2, -2, 10, -10\}$과 $y, y' \in \mathbb{Q}_2$가 있다. $c$와 $c'$을 구하여라.
3. $-15$와 $52$는 $\mathbb{Q}_7$의 제곱이 아니지만 그 곱은 $\mathbb{Q}_7$의 제곱임을 보여라.
:::

:::solution
$\mathbb{Q}_2$에서는 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)를, $\mathbb{Q}_3$과 $\mathbb{Q}_7$에서는 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)를 쓴다. 법 $3$의 $0$이 아닌 제곱은 $1$, 법 $7$의 $0$이 아닌 제곱은 $1, 2, 4$이다.

**1.**

- $-15$는 홀수이고 $-15 = 1 - 16 \equiv 1 \pmod 8$이므로 $\mathbb{Q}_2$의 제곱이다. $3 \mid 15$이고 $9 \nmid 15$이므로 $\mathbb{Q}_3$의 제곱이 아니다. $-15 \equiv 6 \pmod 7$이므로 $\mathbb{Q}_7$의 제곱이 아니다.
- $52 = 2^2 \cdot 13$이고 $13 \equiv 5 \pmod 8$이므로 $\mathbb{Q}_2$의 제곱이 아니다. $52 \equiv 1 \pmod 3$이므로 $\mathbb{Q}_3$의 제곱이다. $52 \equiv 3 \pmod 7$이므로 $\mathbb{Q}_7$의 제곱이 아니다.
- $18 = 2 \cdot 3^2$에서 $2$의 지수가 홀수이므로 $\mathbb{Q}_2$의 제곱이 아니다. $\mathbb{Q}_3$에서는 $3$의 지수가 $2$이지만 $2$가 법 $3$의 제곱이 아니므로 제곱이 아니다. $18 \equiv 4 \pmod 7$이므로 $\mathbb{Q}_7$의 제곱이다.

곧 $-15$는 $\mathbb{Q}_2$에서만, $52$는 $\mathbb{Q}_3$에서만, $18$은 $\mathbb{Q}_7$에서만 제곱이다.

**2.** $5 \cdot 13 = 65 \equiv 1 \pmod 8$이므로 $65 = w^2$인 $w \in \mathbb{Q}_2$가 있다. $13 = 5 \cdot \left(\dfrac{w}{5}\right)^2$이므로 $52 = 5 \cdot \left(\dfrac{2w}{5}\right)^2$이고 $c = 5$이다. $18 = 2 \cdot 3^2$이므로 $c' = 2$이다. 2진수의 제곱수의 (5)에 의해 이런 $c$와 $c'$은 하나뿐이다.

**3.** 둘 다 제곱이 아니라는 것은 1에서 보였다. $(-15) \cdot 52 \equiv 6 \cdot 3 = 18 \equiv 4 = 2^2 \pmod 7$이므로 곱은 $\mathbb{Q}_7$의 제곱이다.
:::

:::exercise[이차식의 근과 판별식]
$p$를 소수라 하고, $a, b, c \in \mathbb{Q}_p$, $a \ne 0$이라 하자. $D = b^2 - 4ac$로 둔다.

1. $aX^2 + bX + c$가 $\mathbb{Q}_p$에 근을 갖는 것은 정확히 $D$가 $\mathbb{Q}_p$의 제곱일 때임을 보여라. $p = 2$일 때도 성립하는가?
2. $X^2 + X + 2$는 $\mathbb{Q}_2$에 근을 갖지만 $\mathbb{Q}_3$에는 근을 갖지 않음을 보여라.
3. $X^2 + X + 1$이 $\mathbb{Q}_p$에 근을 갖는 것은 정확히 $p \equiv 1 \pmod 3$일 때임을 보여라.
:::

:::solution
**1.** $x \in \mathbb{Q}_p$이면
$$
\begin{aligned}
&4a(ax^2 + bx + c) \\
&\quad = (2ax + b)^2 - D
\end{aligned}
$$
이다. $\mathbb{Q}_p$의 표수는 $0$이므로 $2$와 $4a$는 $0$이 아니다. 따라서 $x$가 근인 것은 정확히 $(2ax + b)^2 = D$일 때이다. 근이 있으면 $D$는 제곱이다. 거꾸로 $D = y^2$이면 $x = \dfrac{y - b}{2a}$에서 $2ax + b = y$이므로 $x$는 근이다. $2$로 나눌 수 있다는 것만 썼으므로 $p = 2$일 때도 성립한다. $2$는 $\widehat{\mathbb{Z}}_2$의 가역원이 아니지만 체 $\mathbb{Q}_2$에서는 역원을 갖는다.

**2.** $D = 1 - 8 = -7$이다. $-7 \equiv 1 \pmod 8$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 $\mathbb{Q}_2$의 제곱이고, 근이 있다. $-7 \equiv 2 \pmod 3$은 법 $3$의 제곱이 아니므로 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)에 의해 $\mathbb{Q}_3$의 제곱이 아니고, 근이 없다.

**3.** $D = -3$이다. $p = 2$이면 $-3 \equiv 5 \pmod 8$이므로 제곱이 아니고, $p = 3$이면 $3 \mid 3$이고 $9 \nmid 3$이므로 제곱이 아니다. 두 경우 모두 근이 없고, $2$와 $3$은 법 $3$으로 $1$과 합동이 아니다. 이제 $p \ge 5$라 하자.

$x$가 근이라 하자. $x^3 - 1 = (x - 1)(x^2 + x + 1) = 0$이고, $1 + 1 + 1 = 3 \ne 0$이므로 $x \ne 1$이다. $x$는 $1$의 거듭제곱근이므로 [[roots-of-unity-in-p-adic-numbers|p진수체의 1의 거듭제곱근]]의 (3)의 (i)에 의해 $x^{p-1} = 1$이다. $p - 1 = 3t + r$($t \ge 0$, $0 \le r \le 2$)로 쓰면 $x^r = 1$이다. $r = 1$이면 $x = 1$이고, $r = 2$이면 $x = x^3 \cdot (x^2)^{-1} = 1$이므로 둘 다 모순이다. 따라서 $r = 0$이고 $p \equiv 1 \pmod 3$이다.

거꾸로 $3 \mid p - 1$이라 하자. [[primitive-root-modulo-prime|소수 법의 원시근]]의 (2)에 의해 $1 \le b \le p - 1$이고 $b^3 \equiv 1 \pmod p$인 정수 $b$가 $3$개 있으므로, $b \ne 1$인 것이 있다. $b$의 타이히뮐러 대표를 $\omega$라 하면 $\omega^3$과 $1$은 모두 $1$의 거듭제곱근이고 법 $p$로 합동이므로, p진수체의 1의 거듭제곱근의 (3)의 (ii)에 의해 $\omega^3 = 1$이다. $\omega \equiv b \not\equiv 1 \pmod p$이므로 $\omega \ne 1$이고, $(\omega - 1)(\omega^2 + \omega + 1) = 0$에서 $\omega$는 $X^2 + X + 1$의 근이다.
:::

:::exercise[모든 가역원이 n제곱일 조건]
$p$를 소수, $n$을 자연수라 하자.

1. $\gcd(n, p(p-1)) = 1$이면 $\widehat{\mathbb{Z}}_p^{\times}$의 모든 원소가 $\widehat{\mathbb{Z}}_p^{\times}$의 어떤 원소의 $n$제곱임을 보여라.
2. $\gcd(n, p(p-1)) \ne 1$이면 $\widehat{\mathbb{Z}}_p$의 어떤 원소의 $n$제곱도 아닌 $\widehat{\mathbb{Z}}_p^{\times}$의 원소가 있음을 보여라.
3. $\widehat{\mathbb{Z}}_5^{\times}$의 모든 원소가 $n$제곱인 $12$ 이하의 자연수 $n$을 모두 구하여라.
:::

:::solution
[[primitive-root-modulo-prime|소수 법의 원시근]]의 (1)에 의해 법 $p$의 원시근이 있으므로 [[power-residue-criterion|거듭제곱 잉여 판정법]]을 법 $p$에 쓸 수 있다. 법 $p$에서 $\varphi(p) = p - 1$이고, $d = \gcd(n, p - 1)$로 두면 그 항목의 $m$은 $dm = p - 1$인 자연수이다.

**1.** $u \in \widehat{\mathbb{Z}}_p^{\times}$라 하고 $u \equiv a \pmod p$인 정수 $a$를 잡자. $p \nmid a$이다. $d = 1$이므로 $m = p - 1$이고, [[fermats-little-theorem|페르마의 소정리]]의 1에 의해 $a^m \equiv 1 \pmod p$이다. 거듭제곱 잉여 판정법의 (1)에 의해 $b^n \equiv a \pmod p$인 정수 $b$가 있다. $p \nmid b$이므로 $|b|_p = 1$이고, $p \nmid n$이므로 [[hensel-lemma-examples|헨젤 보조정리의 예]]의 (4)의 (ii)에 의해 $u = z^n$인 $z \in \widehat{\mathbb{Z}}_p$가 있다. $|z|_p^n = |u|_p = 1$이므로 $z$는 가역원이다.

**2.** $\gcd(n, p(p-1)) \ne 1$이면 이 수를 나누는 소수가 있고, 그 소수는 $p - 1$을 나누거나 $p$와 같다. 따라서 $d > 1$이거나 $p \mid n$이다.

$d > 1$이라 하자. 거듭제곱 잉여 판정법의 (3)에 의해 $1, \dots, p - 1$ 가운데 법 $p$의 $n$제곱 잉여인 것은 $m < p - 1$개이므로, $n$제곱 잉여가 아닌 $a$가 있다. $a = y^n$인 $y \in \widehat{\mathbb{Z}}_p$가 있다면 $y \equiv b \pmod p$인 정수 $b$에서 $a \equiv b^n \pmod p$가 되어 모순이다. 따라서 $a$는 구하는 원소이다.

$p \mid n$이고 $n = pn'$이라 하자. $y^n$은 $y^{n'}$의 $p$제곱이므로, 어떤 $p$진 정수의 $p$제곱도 아닌 가역원을 찾으면 된다. $p = 2$이면 $5 \not\equiv 1 \pmod 8$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 $5$가 그런 원소이다. $p$가 홀수이면 $1 + p$가 그런 원소이다. $w^p = 1 + p$인 $w \in \widehat{\mathbb{Z}}_p$가 있다고 하자. $w \equiv b \pmod p$인 정수 $b$를 잡으면 페르마의 소정리의 2에 의해 $w \equiv b \equiv b^p \equiv w^p \equiv 1 \pmod p$이다. [[roots-of-unity-in-p-adic-numbers|p진수체의 1의 거듭제곱근]]의 (1)에 의해
$$
\begin{aligned}
|p|_p &= |w^p - 1|_p \\
&= |p|_p\,|w - 1|_p \le \frac{1}{p^2}
\end{aligned}
$$
이 되어 모순이다.

**3.** $p(p - 1) = 20$이다. 1과 2에 의해 $20$과 서로소인 $1, 3, 7, 9, 11$이다.
:::

:::exercise[가역원이 p제곱인지 알아보는 합동식]
$p$를 홀수인 소수, $u \in \widehat{\mathbb{Z}}_p^{\times}$라 하자.

1. $u$가 $\widehat{\mathbb{Z}}_p$의 어떤 원소의 $p$제곱인 것은 정확히 $u^{p-1} \equiv 1 \pmod{p^2}$일 때임을 보여라.
2. $2$, $3$, $7$ 가운데 $\mathbb{Q}_5$에서 다섯제곱인 것을 모두 찾아라.
3. $x^5 = 7$인 $x \in \mathbb{Q}_5$가 정확히 하나 있음을 보이고, 그것을 법 $25$로 구하여라. $22^5 = 5153632$를 써도 된다.
:::

:::solution
$x \in \widehat{\mathbb{Z}}_p^{\times}$이면 $x \equiv b \pmod p$이고 $p \nmid b$인 정수 $b$가 있으므로 [[fermats-little-theorem|페르마의 소정리]]에 의해 $x^{p-1} \equiv 1$이고 $x^p \equiv x \pmod p$이다.

**1.** $u = x^p$이고 $x \in \widehat{\mathbb{Z}}_p$라 하자. $|x|_p^p = |u|_p = 1$이므로 $x$는 가역원이고 $t = x^{p-1} \in 1 + p\widehat{\mathbb{Z}}_p$이다. [[roots-of-unity-in-p-adic-numbers|p진수체의 1의 거듭제곱근]]의 (1)에 의해
$$
\begin{aligned}
|u^{p-1} - 1|_p &= |t^p - 1|_p \\
&= \frac{1}{p}\,|t - 1|_p \le \frac{1}{p^2}
\end{aligned}
$$
이다.

거꾸로 $u^{p-1} \equiv 1 \pmod{p^2}$이라 하자. 같은 항목의 (4)의 (i)에 의해 $u = \omega v$이고 $\omega^{p-1} = 1$, $v \in 1 + p\widehat{\mathbb{Z}}_p$인 $\omega$와 $v$가 있다. $u^{p-1} = v^{p-1}$이고 $|p - 1|_p = 1$이므로 (1)에 의해 $|v - 1|_p = |v^{p-1} - 1|_p \le \dfrac{1}{p^2}$이다. [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (4)의 (iii)을 $m = p$에 쓰면 $v = w^p$인 $w \in 1 + p\widehat{\mathbb{Z}}_p$가 있다. $\omega^p = \omega$이므로 $u = (\omega w)^p$이다.

**2.** $x \in \mathbb{Q}_5$의 다섯제곱이 $2$, $3$, $7$ 가운데 하나이면 $|x|_5 = 1$이므로 $x \in \widehat{\mathbb{Z}}_5$이고, 1을 쓸 수 있다. $2^4 = 16$, $3^4 = 81 \equiv 6$, $7^4 = 2401 = 25 \cdot 96 + 1 \equiv 1 \pmod{25}$이므로 $7$만 다섯제곱이다.

**3.** 2에 의해 $x^5 = 7$인 $x$가 있고, 이런 $x$는 모두 $\widehat{\mathbb{Z}}_5$의 가역원이다. $x^5 = y^5 = 7$이면 $r = \dfrac{x}{y}$는 $r^5 = 1$인 $1$의 거듭제곱근이므로 p진수체의 1의 거듭제곱근의 (3)의 (i)에 의해 $r^4 = 1$이고, $r = r^5 \cdot (r^4)^{-1} = 1$이다. 따라서 $x$는 하나뿐이다.

$x \equiv x^5 = 7 \equiv 22 \pmod 5$이므로 $t = \dfrac{x}{22} \in 1 + 5\widehat{\mathbb{Z}}_5$이다. $22^5 - 7 = 5153625 = 5^3 \cdot 41229$이므로
$$
|t^5 - 1|_5 = |7 - 22^5|_5 = 5^{-3}
$$
이고, (1)에 의해 $|t - 1|_5 = 5 \cdot 5^{-3} = 5^{-2}$이다. $|x - 22|_5 = |t - 1|_5$이므로 $x \equiv 22 \pmod{25}$이다.
:::

:::exercise[ℚ(√2) 에서 p진수체로 가는 준동형]
$K = \mathbb{Q}(\sqrt{2}) \subseteq \mathbb{R}$라 하고 $p$를 소수라 하자. $\varphi(1) = 1$인 환 준동형 $\varphi : K \to \mathbb{Q}_p$를 생각한다.

1. 이런 $\varphi$는, $2$가 $\mathbb{Q}_p$의 제곱이면 정확히 두 개이고 아니면 없음을 보여라.
2. $p = 2, 3, 5, 17$일 때 이런 $\varphi$는 각각 몇 개인가?
3. $p = 7$일 때 두 준동형을 $\varphi_1$, $\varphi_2$라 하자. $\alpha \in K$에서의 값이 각각 $|\varphi_1(\alpha)|_7$과 $|\varphi_2(\alpha)|_7$인 두 함수는 $K$ 위의 절댓값이고, 유리수에서는 둘 다 $|\cdot|_7$과 같지만, 서로 동치가 아님을 보여라.
:::

:::solution
[[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 (1)에 의해 $K$의 원소는 $x + y\sqrt{2}$($x$, $y$는 유리수)의 꼴로 한 가지로만 쓸 수 있다.

**1.** $\varphi$가 이런 준동형이라 하자. [[p-adic-fields-are-not-isomorphic|서로 다른 p진수체]]의 (1)에 의해 $\varphi$는 정수를 그대로 옮긴다. $a$, $b$가 정수이고 $b \ne 0$이면 $b\,\varphi\!\left(\dfrac{a}{b}\right) = \varphi(a) = a$이므로 $\varphi$는 유리수도 그대로 옮긴다. $z = \varphi(\sqrt{2})$로 두면 $z^2 = \varphi(2) = 2$이다. 따라서 $2$는 $\mathbb{Q}_p$의 제곱이고, $\varphi(x + y\sqrt{2}) = x + yz$이므로 $\varphi$는 $z$가 정한다.

거꾸로 $z \in \mathbb{Q}_p$가 $z^2 = 2$를 만족하면 $\varphi_z(x + y\sqrt{2}) = x + yz$로 정한 함수는 $\varphi_z(1) = 1$이고 합을 보존한다. 유리수 $x$, $y$, $s$, $t$에서
$$
\begin{aligned}
&(x + yz)(s + tz) \\
&\quad = (xs + 2yt) + (xt + ys)z
\end{aligned}
$$
이고 $K$에서도 $\sqrt{2}$로 같은 식이 성립하므로 곱도 보존한다. $2 \ne 0$이므로 $z$가 하나 있으면 $z \ne -z$이고 제곱이 $2$인 $p$진수는 $z$와 $-z$뿐이다. 따라서 $2$가 제곱이면 준동형은 $\varphi_z$와 $\varphi_{-z}$ 두 개이다. $\sqrt{2}$에서의 값이 다르므로 둘은 서로 다르다.

**2.** $p = 2$이면 $2$에서 $2$의 지수가 $1$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 제곱이 아니다. $p = 3, 5$이면 법 $3$의 제곱은 $0, 1$, 법 $5$의 제곱은 $0, 1, 4$이므로 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)에 의해 제곱이 아니다. $p = 17$이면 $6^2 = 36 \equiv 2 \pmod{17}$이므로 제곱이다. 준동형의 개수는 차례로 $0$, $0$, $0$, $2$이다.

**3.** [[absolute-value-on-a-field|체 위의 절댓값]]의 (5)에 의해 두 함수는 $K$ 위의 절댓값이고, 1에서 보았듯 $\varphi_1$과 $\varphi_2$는 유리수를 그대로 옮기므로 유리수에서는 $|\cdot|_7$과 같다.

[[hensel-lemma-examples|헨젤 보조정리의 예]]의 (2)에 의해 $z^2 = 2$이고 $z \equiv 3 \pmod 7$인 $z \in \widehat{\mathbb{Z}}_7$이 있다. $\varphi_1 = \varphi_z$, $\varphi_2 = \varphi_{-z}$라 하고 $\alpha = 3 + \sqrt{2}$로 두자. $\varphi_1(\alpha) = 3 + z \equiv 6 \pmod 7$이므로 $|\varphi_1(\alpha)|_7 = 1$이다. 또
$$
\begin{aligned}
\varphi_1(\alpha)\,\varphi_2(\alpha) &= (3 + z)(3 - z) \\
&= 9 - 2 = 7
\end{aligned}
$$
이므로 $|\varphi_2(\alpha)|_7 = \dfrac{1}{7}$이다. 하나는 $1$이고 다른 하나는 $1$보다 작으므로 [[equivalent-absolute-values|동치인 절댓값]]의 (1)의 (b)에 의해 두 절댓값은 동치가 아니다. $\varphi_1$과 $\varphi_2$의 번호를 바꾸어도 결론은 같다.
:::
