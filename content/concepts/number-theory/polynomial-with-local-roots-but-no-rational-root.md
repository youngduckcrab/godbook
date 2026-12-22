---
title: 국소에서 근이 있으나 유리근이 없는 다항식
title_en: A Polynomial with Roots Everywhere Locally but No Rational Root
aliases: ["(X² − 2)(X² − 17)(X² − 34)", 모든 법에서 근이 있으나 유리근이 없는 다항식, polynomial with roots modulo every integer but no rational root, failure of the local-global principle for polynomials]
kind: theorem
field: number-theory
msc: ["11D88", "11A15"]
level: undergrad
summary: "(X² − 2)(X² − 17)(X² − 34) 는 실수체와 모든 p진수체에 근을 갖고 모든 자연수를 법으로 정수 근을 갖지만 유리근은 없다. 홀수인 소수 p 가 두 정수 a, b 를 나누지 않으면 a, b, ab 가운데 적어도 하나가 p진수체에서 제곱이라는 것이 핵심이다."
requires: [local-solvability, p-adic-numbers, p-adic-integers, prime-number, legendre-symbol, quadratic-residue, squares-in-p-adic-numbers, squares-in-2-adic-numbers, square-root-exists, irrationality-of-square-root-of-nonsquare, evaluation-homomorphism, polynomial-ring, degree-of-a-polynomial, hensel-lemma-simple-roots, integer-polynomials-and-p-adic-roots, prime-power-divisors, squarefree-number, strong-induction, chinese-remainder-theorem, coprime-divisors-product-divides, congruence-modulo-n, congruence-arithmetic, absolute-value, order-properties-of-reals]
proof: full
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, Example 2, p.3; 하세 원리의 정의와 그 뒤 문단, p.4; 각주 8, p.5"
    checked: original
    note: "출처는 하세 원리가 성립하는 방정식의 종류를 정의하고 일반으로는 성립하지 않는다('the Hasse principle fails in general')고 적는다. 각주 8 은 'A less interesting, but simpler counterexample' 로 (X² − 2Y²)(X² − 17Y²)(X² − 34Y²) = 0 을 든다. 이 항목의 f 는 여기에 Y = 1 을 넣은 다항식이다. 각주는 법 pᵏ 의 해를 르장드르 기호의 성질과 Proposition 1, 2 로 찾으라고만 적고, 이 항목은 그 확인을 p진수체에서 적는다. Example 2 는 홀수인 모든 소수를 법으로 제곱인 정수는 제곱수라는 가우스의 정리를 인용하고, 16 이 모든 소수를 법으로 여덟제곱이지만 X⁸ − 16Y⁸ = 0 은 법 32 에서 막힌다고 적는다. 가우스의 정리는 확인 질문 '유리수 r 에 대한 다항식 X² − r 하나로 이런 예를 만들 수 있습니까?' 의 답과 같은 종류의 사실이다. 이 항목의 다항식은 (4)에서 보듯 소수의 거듭제곱을 법으로 해도 막히지 않는다."
  - ref: caruso-p-adic-computations
    loc: "1.3.2절 Local-global principle, 식 (1.4)와 그 뒤, p.15"
    checked: original
    note: "출처는 모든 곳에서 국소에서 풀리는 다항식 방정식에 유리수해가 있느냐는 물음에 일반으로는 그렇지 않다('the answer is negative in general')고 답한다. (2)와 (3)이 그 예이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
다항식이 $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{Q}_p$에서 근을 갖는지는 [[local-solvability|국소에서 풀린다는 것]]의 뜻으로 묻고, $\mathbb{Q}_p$와 유리수를 그 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이다. "$\mathbb{Q}_p$의 제곱"은 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]와 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 것이고, $\mathbb{Z}[X]$는 [[polynomial-ring|다항식환]], 합동은 [[congruence-modulo-n|합동 (mod n)]]의 것이다.

1. (두 수와 그 곱) $p$가 홀수인 [[prime-number|소수]]이고 $a$, $b$가 $p$로 나누어떨어지지 않는 정수이면, $a$, $b$, $ab$ 가운데 적어도 하나는 $\mathbb{Q}_p$의 제곱이다.

이제
$$
\begin{aligned}
f &= (X^2 - 2)(X^2 - 17) \\
&\quad \cdot (X^2 - 34) \in \mathbb{Z}[X]
\end{aligned}
$$
라 하자.

2. (국소) 방정식 $f(x) = 0$은 모든 곳에서 국소에서 풀린다. 더 자세히 말하면 다음과 같다.
   - (i) 실수 $\sqrt{2}$는 $f$의 근이다.
   - (ii) $17$은 $\mathbb{Q}_2$의 제곱이고, $2$는 $\mathbb{Q}_{17}$의 제곱이다.
   - (iii) $p$가 $2$도 $17$도 아닌 소수이면, $2$, $17$, $34$ 가운데 적어도 하나는 $\mathbb{Q}_p$의 제곱이다.
3. (대역) $f$는 유리수인 근을 갖지 않는다.
4. (모든 자연수를 법으로 한 근) 모든 자연수 $m$에 대하여 $f(x) \equiv 0 \pmod m$인 정수 $x$가 있다.
:::

:::english
Whether a polynomial has a root in $\mathbb{Q}$, $\mathbb{R}$ or $\mathbb{Q}_p$ is asked in the sense of the item on local solvability, and $\mathbb{Q}_p$ and the convention of reading rational numbers as its elements are those of the item on $p$-adic numbers. "Square in $\mathbb{Q}_p$" is that of the items on squares in $\mathbb{Q}_p$ for odd $p$ and on squares in $\mathbb{Q}_2$, $\mathbb{Z}[X]$ is that of the item on polynomial rings, and congruence is that of the item on congruence.

1. (Two numbers and their product) If $p$ is an odd prime and $a$, $b$ are integers not divisible by $p$, then at least one of $a$, $b$, $ab$ is a square in $\mathbb{Q}_p$.

Now let
$$
\begin{aligned}
f &= (X^2 - 2)(X^2 - 17) \\
&\quad \cdot (X^2 - 34) \in \mathbb{Z}[X].
\end{aligned}
$$

2. (Local) The equation $f(x) = 0$ is everywhere locally solvable. In more detail, the following hold.
   - (i) The real number $\sqrt{2}$ is a root of $f$.
   - (ii) $17$ is a square in $\mathbb{Q}_2$, and $2$ is a square in $\mathbb{Q}_{17}$.
   - (iii) If $p$ is a prime other than $2$ and $17$, then at least one of $2$, $17$, $34$ is a square in $\mathbb{Q}_p$.
3. (Global) $f$ has no rational root.
4. (Roots modulo every natural number) For every natural number $m$ there is an integer $x$ with $f(x) \equiv 0 \pmod m$.
:::

## 직관

정수 하나가 유리수의 제곱인지는 모든 곳에서 국소에서 확인할 수 있습니다. [[local-solvability|국소에서 풀린다는 것]]의 (2)가 그 말입니다. 그런데 물음을 "세 정수 $2$, $17$, $34$ 가운데 하나가 제곱인가"로 바꾸면 사정이 달라집니다. 소수마다 제곱인 수가 달라도 되기 때문입니다. $\mathbb{Q}_7$에서는 $2$가, $\mathbb{Q}_{13}$에서는 $17$이, $\mathbb{Q}_3$에서는 $34$가 제곱입니다. 어느 곳에서 물어도 "있다"는 답이 나오지만, 모든 곳에서 통하는 하나의 수는 없습니다.

$34 = 2 \cdot 17$로 고른 까닭은 제곱이 아닌 두 수의 곱에 있습니다. 홀수인 소수 $p$에서 르장드르 기호는 곱을 곱으로 보내므로, $2$와 $17$의 기호가 둘 다 $-1$이면 $34$의 기호는 $1$입니다. 유리수체에서는 제곱이 아닌 두 수의 곱이 다시 제곱이 아닐 수 있고, $2$와 $17$과 $34$가 그렇습니다.

이 논법은 $p$가 두 수를 나누지 않을 때만 통하므로 $2$와 $17$은 따로 살펴야 합니다. 두 수를 이렇게 고른 것은 그 때문입니다. $17$은 $8$로 나눈 나머지가 $1$이어서 $\mathbb{Q}_2$의 제곱이고, $2$는 법 $17$에서 $6^2$과 합동이어서 $\mathbb{Q}_{17}$의 제곱입니다.

## 증명

:::idea
르장드르 기호의 곱셈성으로 (1)을 얻고, 남는 두 소수 $2$와 $17$은 직접 확인한다. 유리근이 없는 것은 $2$, $17$, $34$가 제곱수가 아니기 때문이다. (4)는 $p$진 정수 근을 $p^n$을 법으로 한 정수 근으로 바꾼 뒤 중국인의 나머지 정리로 모은다.
:::

:::hint
$-1$과 $-1$의 곱은 $1$입니다.
:::

:::hint
(4)에서 $m$을 소수의 거듭제곱과 그것과 서로소인 수의 곱으로 나누어 봅니다.
:::

:::proof
**(1)의 증명.** $p \nmid a$이고 $p \nmid b$이므로 [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $\left(\frac{a}{p}\right)$와 $\left(\frac{b}{p}\right)$는 $1$이거나 $-1$이다. 둘 가운데 하나가 $1$이면 [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (i)에 의해 그 수가 $\mathbb{Q}_p$의 제곱이다. 둘 다 $-1$이면 르장드르 기호의 (4)에 의해
$$
\begin{aligned}
\left(\frac{ab}{p}\right) &= \left(\frac{a}{p}\right)\left(\frac{b}{p}\right) \\
&= (-1)(-1) = 1
\end{aligned}
$$
이다. 특히 $p \nmid ab$이고, 같은 (i)에 의해 $ab$가 $\mathbb{Q}_p$의 제곱이다.

**(2)의 증명.** $K$가 $\mathbb{Q}$, $\mathbb{R}$이거나 어떤 $\mathbb{Q}_p$라 하고 $y \in K$라 하자. 곱의 값은 값의 곱이므로([[evaluation-homomorphism|대입 준동형]]의 (2))
$$
f(y) = (y^2 - 2)(y^2 - 17)(y^2 - 34)
$$
이다. $K$는 체이므로 $f(y) = 0$인 것은 정확히 $y^2$이 $2$, $17$, $34$ 가운데 하나일 때이다. 이것을 (가)라 하자. 그래서 세 수 가운데 하나가 $K$의 어떤 원소의 제곱이면 $f$의 근이 $K$에 있다.

(i) $\bigl(\sqrt{2}\bigr)^2 = 2$이다([[square-root-exists|제곱근의 존재]]의 (1)).

(ii) $17 = 8 \cdot 2 + 1 \equiv 1 \pmod 8$이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 $17$은 $\mathbb{Q}_2$의 제곱이다.

$17 = 8 \cdot 2 + 1 = 5 \cdot 3 + 2 = 4 \cdot 4 + 1$이고 $(4 + 1)^2 = 25 > 17$이므로 [[quadratic-residue|이차잉여]]의 (8)을 $k = 4$에 써서 $17$이 소수임을 안다. $6^2 = 36 = 2 \cdot 17 + 2 \equiv 2 \pmod{17}$이고 $17 \nmid 2$이므로 $2$는 법 $17$의 이차잉여이고 $\left(\frac{2}{17}\right) = 1$이다. 홀수인 p 의 제곱수의 (2)의 (i)에 의해 $2$는 $\mathbb{Q}_{17}$의 제곱이다.

(iii) $p$가 $2$도 $17$도 아닌 소수이면 $p$는 홀수이고, 소수 $2$와 $17$을 나누지 않는다. $a = 2$, $b = 17$에 (1)을 쓰면 $2$, $17$, $34$ 가운데 적어도 하나가 $\mathbb{Q}_p$의 제곱이다.

(i), (ii), (iii)과 (가)에 의해 $f$의 근은 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에 있다. 곧 $f(x) = 0$은 모든 곳에서 국소에서 풀린다.

**(3)의 증명.** 유리수 $r$가 $f$의 근이라 하자. (가)에 의해 $d \in \{2, 17, 34\}$가 있어 $r^2 = d$이다. [[absolute-value|절댓값]] $|r|$은 제곱이 $d$인 $0$ 이상의 실수이므로 $\sqrt{d} = |r|$이고, 이것은 유리수이다. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $d$는 제곱수이다. 그런데
$$
\begin{gathered}
1^2 < 2 < 2^2, \\
4^2 < 17 < 5^2, \\
5^2 < 34 < 6^2
\end{gathered}
$$
이다. $d = m^2$인 정수 $m$이 있으면 $|m|^2 = d$이므로, $0$ 이상인 정수 $|m|$이 이웃한 두 정수 사이에 있어야 한다([[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iii)). 이것은 모순이다. 따라서 $f$의 유리수인 근은 없다.

**(4)의 증명.** *소수의 거듭제곱.* $p$가 소수라 하자. (2)에 의해 $f$의 근 $y \in \mathbb{Q}_p$가 있다. $f$는 모닉([[degree-of-a-polynomial|다항식의 차수]])인 세 다항식의 곱이므로 모닉이고 계수는 정수이다. 따라서 [[hensel-lemma-simple-roots|단순근 올리기]]의 (4)에 의해 $y$는 [[p-adic-integers|p진 정수환]] $\widehat{\mathbb{Z}}_p$의 원소이다. [[integer-polynomials-and-p-adic-roots|모든 pⁿ 을 법으로 한 근과 p진 정수 근]]의 (3)에 의해, 모든 자연수 $n$에 대하여 $f(x) \equiv 0 \pmod{p^n}$인 정수 $x$가 있다.

*일반의 $m$.* $m$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $m = 1$이면 $x = 0$으로 된다. $m \ge 2$라 하고 $m$보다 작은 자연수에서는 성립한다고 하자. $m$을 나누는 소수 $p$가 있고([[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)), [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 $m = p^n m'$, $p \nmid m'$인 자연수 $n$과 $m'$이 있다. $p^n \ge 2$이므로 $m' < m$이고, 귀납 가정에 의해 $f(x_1) \equiv 0 \pmod{m'}$인 정수 $x_1$이 있다. 앞 문단에 의해 $f(x_2) \equiv 0 \pmod{p^n}$인 정수 $x_2$가 있다. 같은 항목의 (4)에 의해 $\gcd(p^n, m') = 1$이므로, [[chinese-remainder-theorem|중국인의 나머지 정리]]의 (1)에 의해
$$
\begin{gathered}
x \equiv x_1 \pmod{m'}, \\
x \equiv x_2 \pmod{p^n}
\end{gathered}
$$
인 정수 $x$가 있다. $f(x)$는 $x$에서 곱셈과 뺄셈만으로 얻는 수이므로 [[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 (1), (2), (4)에 의해 $f(x) \equiv f(x_1) \equiv 0 \pmod{m'}$이고 $f(x) \equiv f(x_2) \equiv 0 \pmod{p^n}$이다. $m'$과 $p^n$은 서로소이고 둘 다 $f(x)$를 나누므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $m \mid f(x)$이다.
:::

(3)과 (4)를 나란히 놓으면 이렇습니다. 정수 계수 다항식에 정수 근이 없다는 것을 합동식으로 보이려면 근이 없는 법을 하나 찾으면 됩니다. $f$에는 정수 근이 없지만 그런 법도 없습니다.

## 예시와 반례

:::example[소수마다 어느 수가 제곱인가]
$2$, $17$, $34$의 르장드르 기호를 홀수인 소수 몇 개에서 계산하면 다음과 같습니다.

| $p$ | $\left(\frac{2}{p}\right)$ | $\left(\frac{17}{p}\right)$ | $\left(\frac{34}{p}\right)$ |
|---|---|---|---|
| $3$ | $-1$ | $-1$ | $1$ |
| $5$ | $-1$ | $-1$ | $1$ |
| $7$ | $1$ | $-1$ | $-1$ |
| $13$ | $-1$ | $1$ | $-1$ |
| $17$ | $1$ | $0$ | $0$ |

$17$이 아닌 줄에서는 셋째 기호가 앞의 두 기호의 곱이므로, 셋이 모두 $-1$인 줄은 없습니다. 예를 들어 $p = 3$에서는 $34 \equiv 1 = 1^2$이고, $p = 7$에서는 $2 \equiv 9 = 3^2$이며, $p = 13$에서는 $17 \equiv 4 = 2^2$입니다.
:::

:::example[법 72 에서의 근]
$72 = 8 \cdot 9$입니다. $1^2 = 1 \equiv 17 \pmod 8$이고 $4^2 = 16 \equiv 34 \pmod 9$이므로, $x \equiv 1 \pmod 8$이고 $x \equiv 4 \pmod 9$인 $x$를 찾으면 됩니다. $x = 49$가 그렇습니다. 법 $8$에서는 둘째 인수가, 법 $9$에서는 셋째 인수가 $0$이 되고, $72 \mid f(49)$입니다. 한 인수가 $72$로 나누어떨어지는 것은 아닙니다.
:::

:::counterexample[2 와 3 으로 만든 (X² − 2)(X² − 3)(X² − 6)]
(1)에 의해 이 다항식도 $2$와 $3$이 아닌 모든 소수 $p$에 대하여 $\mathbb{Q}_p$에 근을 갖고, 실수인 근도 있습니다. 그러나 $\mathbb{Q}_2$에는 근이 없습니다. $3 \not\equiv 1 \pmod 8$이고, $2 = 2 \cdot 1$과 $6 = 2 \cdot 3$에서는 $2$의 지수가 홀수이므로, [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (2)에 의해 세 수가 모두 $\mathbb{Q}_2$의 제곱이 아니기 때문입니다. 두 수를 나누는 소수에서의 확인을 빠뜨리면 안 됩니다.
:::

## 확인 질문

:::check[(X² − 13)(X² − 17)(X² − 221)도 모든 곳에서 국소에서 풀리고 유리근이 없습니까?]
그렇습니다. $221 = 13 \cdot 17$입니다. $13$은 $2$와 $3$으로 나누어떨어지지 않고 $4^2 > 13$이므로 소수입니다. $\sqrt{13}$이 실수인 근입니다. $p$가 $2$, $13$, $17$이 아니면 (1)을 $a = 13$, $b = 17$에 씁니다. $p = 2$에서는 $17 \equiv 1 \pmod 8$이고, $p = 13$에서는 $17 \equiv 2^2$, $p = 17$에서는 $8^2 = 64 = 3 \cdot 17 + 13$이므로 $13 \equiv 8^2$입니다. $3^2 < 13 < 4^2$, $4^2 < 17 < 5^2$, $14^2 < 221 < 15^2$이므로 세 수는 제곱수가 아니고, 유리근은 없습니다.
:::

:::check[유리수 r 에 대한 다항식 X² − r 하나로 이런 예를 만들 수 있습니까?]
없습니다. [[local-solvability|국소에서 풀린다는 것]]의 (2)에 의해, $X^2 - r$가 실수체와 모든 $p$진수체에 근을 가지면 유리수인 근도 갖습니다. $f$의 예는 이런 다항식을 여럿 곱했기 때문에 생깁니다.
:::
