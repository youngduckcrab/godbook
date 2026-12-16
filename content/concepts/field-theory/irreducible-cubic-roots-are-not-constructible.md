---
title: 기약 삼차식의 근은 작도할 수 없다
title_en: Roots of Irreducible Cubics Are Not Constructible
aliases: [기약 삼차 다항식의 근, 삼차 기약 다항식의 근, roots of an irreducible cubic are not constructible]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "유리수를 옮긴 체 위의 기약 다항식의 차수가 2 의 거듭제곱이 아니면 그 근은 모두 작도할 수 없다. 특히 기약 삼차식의 근은 작도할 수 없고, 정수 계수 삼차식이 기약인 것은 유리수 근이 없을 때이며, 그 후보는 유리근 정리로 유한 개로 줄어든다."
requires: [nth-root, prime-number, prime-power-divisors, rational-numbers-field, degree-of-a-polynomial, evaluation-homomorphism, irreducible-polynomial, gauss-lemma, algebraic-element-and-minimal-polynomial, complex-field, splitting-fields-in-complex-numbers, constructible-point, constructible-numbers-form-a-field, square-roots-of-constructible-points, eisenstein-criterion, degree-of-a-constructible-point]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, Doubling the Cube and Squaring the Circle 과 Trisecting an Angle (p.273–274); 17장 Corollary 17.15 (p.217)와 17.5절 Exercises, 연습문제 18 (p.221)"
    checked: original
    note: "출처 21.3절(p.274)은 입방체 배적에서 '∛2 is a zero of the irreducible polynomial x³ − 2 over Q; hence, [Q(∛2) : Q] = 3' 이라 하고 3 이 2 의 거듭제곱이 아니라는 것으로 결론을 내며, 각의 삼등분에서 8x³ − 6x − 1 에 대해 같은 논법을 쓴다. 출처는 두 다항식마다 이 논법을 쓰고, 이 항목의 (1)–(3)처럼 '기약이고 차수가 2 의 거듭제곱이 아닌 다항식의 근' 전체에 대해 하나의 명제로 진술하지는 않는다. 출처는 x³ − 2 의 기약성에 근거를 적지 않고, 8x³ − 6x − 1 은 'has no factors in Z[x], and hence is irreducible over Q[x]' 라고만 한다. 이 항목의 (4)가 그 근거를 주는 판정이다. Corollary 17.15(p.217)는 상수항 a₀ 이 0 이 아닌 정수 계수 모닉 다항식이 Q 안에 근을 가지면 Z 안에도 근 α 를 갖고 α 가 a₀ 을 나눈다는 것이고, 연습문제 18(p.221) 'The Rational Root Theorem' 은 최고차계수가 a_n 일 때 r ∣ a₀, s ∣ a_n 을 보이라는 것이다. (4)의 둘째 문장은 이 사이트의 유리근 정리를 옮긴 것이다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, Theorem 5.3.10, Proposition 5.3.11, 5.3.12 (p.81); 3.3절 Irreducible polynomials, Lemma 3.3.1 (p.43); 8.3절 A specific example (p.123)"
    checked: original
    note: "출처 Proposition 5.3.11 과 5.3.12(p.81)는 Theorem 5.3.10(작도할 수 있는 점의 좌표의 차수는 2 의 거듭제곱)을 cos(π/9) 와 ∛2 에 써서 차수 3 이 2 의 거듭제곱이 아니라는 것으로 결론을 낸다. 출처는 cos(π/9) 의 차수가 3 이라는 것을 'you showed in Assignment 2' 로 미룬다. Lemma 3.3.1 (iv)(p.43)는 차수가 2 나 3 인 다항식은 근이 없으면 기약이라는 것이고, 이 항목의 (4)의 첫 문장이 같은 판정을 정수 계수 삼차식에 쓴 것이다. 8.3절(p.123)은 t⁴ − 2 ∈ Q[t] 를 'which is irreducible by Eisenstein's criterion' 이라 하는데, 확인 질문 '차수가 $4$인 기약 다항식의 근은 작도할 수 없는가?' 가 같은 다항식 X⁴ − 2 와 같은 판정을 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 부정 주장 재검색, 삼등분 진술 (4)의 k 경계와 정 18각형의 차수, cos 20° 의 삼차식). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이며, $\iota(\mathbb{Q})$와 계수를 옮긴 다항식 $g^{\iota}$, 다항식의 $\mathbb{C}$ 안의 근은 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. 대수적, 최소다항식, 원소의 차수는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 것이고, 기약은 [[irreducible-polynomial|기약 다항식]], 유리수와 그 기약분수 꼴은 [[rational-numbers-field|유리수체]]의 것이다. 정수의 거듭제곱 $2^j$($2^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 아래에서 $F = \iota(\mathbb{Q})$이다.

1. (차수가 $2$의 거듭제곱이 아닌 기약 다항식) $f \in F[X]$가 $F$ 위에서 기약이고, 그 차수 $d$가 $0$ 이상인 어떤 정수 $j$에 대해서도 $2^j$가 아니라 하자. 그러면 $f$의 $\mathbb{C}$ 안의 근은 모두 $F$ 위에서 대수적이고 그 $F$ 위의 차수가 $d$이며, 어느 것도 $\operatorname{Con}$의 원소가 아니다.
2. (삼차식) $f \in F[X]$가 차수 $3$이고 $F$ 위에서 기약이면, $f$의 $\mathbb{C}$ 안의 근은 모두 $F$ 위의 차수가 $3$이고, 어느 것도 $\operatorname{Con}$의 원소가 아니다.
3. (유리수 계수) $g \in \mathbb{Q}[X]$가 차수 $3$이고 $\mathbb{Q}$ 위에서 기약이면, $g^{\iota}$의 $\mathbb{C}$ 안의 근은 어느 것도 $\operatorname{Con}$의 원소가 아니다. 실수 $x$가 $g$의 근이면 $\iota(x) \notin \operatorname{Con}$이고, $\operatorname{Re} z = x$이거나 $\operatorname{Im} z = x$인 $z \in \operatorname{Con}$은 없다.
4. (정수 계수 삼차식의 판정) $f \in \mathbb{Z}[X]$가 차수 $3$이고, $a$가 $f$의 최고차계수, $a_0$이 $f$의 상수항이라 하자. $f$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 $f$가 유리수 근을 갖지 않을 때이다. $f$의 유리수 근의 기약분수 꼴 $r/s$($s \ge 1$, $\gcd(r, s) = 1$)는 $r \mid a_0$이고 $s \mid a$를 만족한다. 따라서 $r \mid a_0$, $s \mid a$, $s \ge 1$, $\gcd(r, s) = 1$인 정수 $r$, $s$로 쓰는 유리수 $r/s$가 모두 $f$의 근이 아니면 $f$는 $\mathbb{Q}$ 위에서 기약이다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", the map $\iota$ and the convention of writing real numbers in place of complex numbers are as in "The Complex Field", and $\iota(\mathbb{Q})$, the polynomial $g^{\iota}$ with transported coefficients, and the roots of a polynomial in $\mathbb{C}$ are as in "Splitting Fields Inside ℂ". Algebraic, minimal polynomial, and the degree of an element are as in "Algebraic Elements and Minimal Polynomials"; irreducible is as in "Irreducible Polynomials", and rational numbers and their lowest-terms form are as in "The Field of Rational Numbers". Powers of integers $2^j$ ($2^0 = 1$) are as in "Prime Powers and Their Divisors". Below, $F = \iota(\mathbb{Q})$.

1. (Irreducible polynomials whose degree is not a power of $2$) Let $f \in F[X]$ be irreducible over $F$, and suppose its degree $d$ is not equal to $2^j$ for any integer $j \ge 0$. Then every root of $f$ in $\mathbb{C}$ is algebraic over $F$ of degree $d$ over $F$, and none of them belongs to $\operatorname{Con}$.
2. (Cubics) If $f \in F[X]$ has degree $3$ and is irreducible over $F$, then every root of $f$ in $\mathbb{C}$ has degree $3$ over $F$, and none of them belongs to $\operatorname{Con}$.
3. (Rational coefficients) If $g \in \mathbb{Q}[X]$ has degree $3$ and is irreducible over $\mathbb{Q}$, then no root of $g^{\iota}$ in $\mathbb{C}$ belongs to $\operatorname{Con}$. If a real number $x$ is a root of $g$, then $\iota(x) \notin \operatorname{Con}$, and there is no $z \in \operatorname{Con}$ with $\operatorname{Re} z = x$ or $\operatorname{Im} z = x$.
4. (A test for integer cubics) Let $f \in \mathbb{Z}[X]$ have degree $3$, let $a$ be its leading coefficient, and let $a_0$ be its constant term. Then $f$ is irreducible over $\mathbb{Q}$ if and only if $f$ has no rational root. The lowest-terms form $r/s$ ($s \ge 1$, $\gcd(r, s) = 1$) of a rational root of $f$ satisfies $r \mid a_0$ and $s \mid a$. Hence, if no rational number $r/s$ with integers $r$, $s$ satisfying $r \mid a_0$, $s \mid a$, $s \ge 1$, $\gcd(r, s) = 1$ is a root of $f$, then $f$ is irreducible over $\mathbb{Q}$.
:::

## 직관

작도할 수 있는 점의 차수는 $2$의 거듭제곱입니다([[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]). 그런데 기약 다항식의 근은 그 다항식을 모닉으로 고친 것을 최소다항식으로 가지므로, 근의 차수가 다항식의 차수와 같습니다. 그래서 다항식의 차수가 $3$, $5$, $6$, $7$처럼 $2$의 거듭제곱이 아니면 그 근은 작도할 수 없습니다. 차수를 "몇 번의 제곱근으로 닿을 수 있는가"의 그림자로 보면, 제곱근을 몇 번 취해도 차수는 $2$를 거듭 곱한 것밖에 되지 않으므로 $3$이 끼어들 자리가 없다는 뜻입니다.

이 정리를 작도 문제에 쓰려면 다항식이 기약이라는 것을 확인해야 합니다. 삼차식은 근이 하나라도 있으면 일차 인수가 생기고, 근이 없으면 더 쪼갤 수 없습니다. 정수 계수이면 유리수 근의 후보가 상수항과 최고차계수의 약수로 정해지므로, 기약인지는 유한 번의 대입으로 판정됩니다. 다음 항목들은 이 판정으로 $X^3 - 2$와 $8X^3 - 6X - 1$이 기약임을 보입니다.

(1)의 가정 "기약"은 빼면 안 됩니다. 아래 반례처럼 차수가 $3$이어도 기약이 아니면 근이 작도할 수 있는 점일 수 있습니다. 또 이 정리는 차수가 $2$의 거듭제곱인 기약 다항식에 대해서는 아무것도 말하지 않습니다.

## 증명

:::idea
근 하나를 잡고 다항식을 모닉으로 고치면 그것이 근의 최소다항식이므로 근의 차수는 다항식의 차수이다. 그 차수가 $2$의 거듭제곱이 아니면 작도할 수 있는 점의 차수의 대우로 결론이 나온다. (4)는 차수 $3$의 기약성 판정과 유리근 정리를 이어 붙인 것이다.
:::

:::hint
(1)에서 $f$의 최고차계수를 $c$라 하면 $c^{-1}f$는 모닉 기약 다항식이고 $f$와 같은 근을 갖는다. (2)에서 $3 = 2^j$이면 $2^j$가 소수이다.
:::

:::proof
$F = \iota(\mathbb{Q})$는 $\mathbb{C}$의 부분체이다([[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (ii)). 따라서 $F[X] \subseteq \mathbb{C}[X]$이고, $f \in F[X]$와 $z \in \mathbb{C}$에 대하여 $f(z)$는 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 대입의 뜻이다.

**1.** $z \in \mathbb{C}$가 $f(z) = 0$을 만족한다고 하자. $f$는 기약이므로 영다항식이 아니고, 그 최고차계수 $c$는 $F$의 $0$이 아닌 원소이다. [[irreducible-polynomial|기약 다항식]]의 (3)의 (iii)에 의해 $h = c^{-1} f$는 $F$ 위의 모닉 기약 다항식이다. $c^{-1}$은 $F$의 가역원이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $\deg h = \deg f = d$이다. 대수적 원소와 최소다항식의 (2)에 의해 $z$에서의 대입은 상수 다항식 $c^{-1}$을 $c^{-1}$로 보내는 환 준동형이므로 $h(z) = c^{-1} f(z) = 0$이다. 같은 항목의 (5)에 의해 $z$는 $F$ 위에서 대수적이고 $h$는 $z$의 $F$ 위의 최소다항식이며, 따라서 $z$의 $F$ 위의 차수는 $\deg h = d$이다. 가정에 의해 $d$는 어떤 $2^j$도 아니므로 [[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]의 (4)의 첫 문장에 의해 $z \notin \operatorname{Con}$이다.

**2.** $0$ 이상인 정수 $j$에서 $2^j = 3$이라 하자. $3$은 [[prime-number|소수]]이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (6)에 의해 $j = 1$이고, 그러면 $3 = 2^1 = 2$가 되어 모순이다. 따라서 $3$은 어떤 $2^j$도 아니고, (1)을 $d = 3$에 쓰면 된다.

**3.** ℂ 안의 분해체의 (2)의 (i), (ii)에 의해 $g^{\iota}$는 $F[X]$의 원소이고, $\deg g^{\iota} = \deg g = 3$이며, $g$가 $\mathbb{Q}$ 위에서 기약이므로 $g^{\iota}$는 $F$ 위에서 기약이다. (2)에 의해 $g^{\iota}$의 $\mathbb{C}$ 안의 근은 모두 $F$ 위의 차수가 $3$이고 어느 것도 $\operatorname{Con}$에 없다. 실수 $x$가 $g$의 근이면 ℂ 안의 분해체의 (2)의 (iii)에 의해 $\iota(x)$는 $g^{\iota}$의 근이므로 $\iota(x)$는 $F$ 위의 차수가 $3$이고 $\iota(x) \notin \operatorname{Con}$이다. (2)의 증명에서 보인 대로 $3$은 어떤 $2^j$도 아니므로, 작도할 수 있는 점의 차수의 (4)의 둘째 문장에 의해 $\operatorname{Re} z = x$이거나 $\operatorname{Im} z = x$인 $z \in \operatorname{Con}$은 없다.

**4.** [[rational-numbers-field|유리수체]]의 (4)에 의해 $f \in \mathbb{Q}[X]$이고, $f$를 $\mathbb{Q}[X]$의 원소로 보아도 영다항식이 아니며 차수는 $3$, 최고차계수는 $a$, 상수항은 $a_0$이다. 기약 다항식의 (5)를 체 $\mathbb{Q}$에 쓰면, $f$가 $\mathbb{Q}$ 위에서 기약인 것은 정확히 $f$가 $\mathbb{Q}$ 안에 근을 갖지 않을 때이다. 이것이 첫 문장이다.

$q$가 $f$의 유리수 근이라 하자. 유리수체의 (2)의 (ii)에 의해 $q$는 기약분수 꼴 $r/s$($s \ge 1$, $\gcd(r, s) = 1$)로 쓰이고, [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 $r \mid a_0$이고 $s \mid a$이다. 이것이 둘째 문장이다.

셋째 문장의 가정 아래에서 $f$가 유리수 근 $q$를 가진다고 하면, 둘째 문장에 의해 $q$의 기약분수 꼴 $r/s$는 가정에서 늘어놓은 꼴의 유리수이므로 $f$의 근이 아니어야 한다. 이것은 $q$가 근이라는 것과 어긋나므로 $f$는 유리수 근을 갖지 않고, 첫 문장에 의해 $\mathbb{Q}$ 위에서 기약이다.
:::

## 예시와 반례

:::example[$X^3 + X + 1$의 근]
$f = X^3 + X + 1 \in \mathbb{Z}[X]$는 최고차계수와 상수항이 모두 $1$이므로, (4)에 의해 유리수 근의 후보는 $1$과 $-1$뿐입니다. $f(1) = 3$이고 $f(-1) = -1 - 1 + 1 = -1$이므로 둘 다 근이 아니고, $f$는 $\mathbb{Q}$ 위에서 기약입니다. (3)에 의해 $f^{\iota} = X^3 + X + 1 \in F[X]$의 $\mathbb{C}$ 안의 근은 어느 것도 작도할 수 있는 점이 아니고, 실수 $x$가 $f$의 근이면 실수부나 허수부가 $x$인 작도할 수 있는 점도 없습니다. 수치로는 $f$의 실근이 약 $-0.6823$이고, 이 값을 넣으면 $f$의 값은 약 $0.00007$입니다.
:::

:::counterexample[기약이 아닌 삼차식 $X^3 - 2X$]
$f = X^3 - 2X$는 차수가 $3$이지만 $f(0) = 0$이므로 (4)에 의해 $\mathbb{Q}$ 위에서 기약이 아닙니다. 그리고 $f^{\iota} = X^3 - \iota(2) X$의 $\mathbb{C}$ 안의 근은 모두 작도할 수 있는 점입니다. $z$가 근이면 $z(z^2 - \iota(2)) = 0$이므로 $z = 0$이거나 $z^2 = \iota(2)$입니다. $0 \in \operatorname{Con}$이고, [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (2)에 의해 $\iota(2) \in \operatorname{Con}$이므로 $z^2 = \iota(2)$인 $z$는 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (2)에 의해 $\operatorname{Con}$에 듭니다(그런 $z$는 $\pm\iota(\sqrt{2})$입니다). 그래서 (2)에서 "기약"을 "차수가 $3$"만으로 바꿀 수는 없습니다.
:::

## 확인 질문

:::check[$2X^3 + X + 1$은 $\mathbb{Q}$ 위에서 기약인가?]
그렇습니다. 상수항은 $1$, 최고차계수는 $2$이므로 (4)의 후보는 $r \in \{1, -1\}$, $s \in \{1, 2\}$로 쓰는 $1$, $-1$, $\tfrac{1}{2}$, $-\tfrac{1}{2}$입니다. 값은 차례로 $4$, $-2$, $\tfrac{7}{4}$, $\tfrac{1}{4}$이고 어느 것도 $0$이 아니므로 기약입니다. 최고차계수가 $1$이 아니면 분모가 있는 후보까지 대입해야 합니다.
:::

:::check[차수가 $4$인 기약 다항식의 근은 작도할 수 없는가?]
그렇다고 할 수 없습니다. $4 = 2^2$이므로 (1)은 적용되지 않습니다. 예컨대 $X^4 - 2$는 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $\mathbb{Q}$ 위에서 기약이지만, 그 근 $\iota(\sqrt[4]{2})$는 [[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]의 (3)에서 $k = 2$로 둔 것이므로 작도할 수 있는 점입니다.
:::
