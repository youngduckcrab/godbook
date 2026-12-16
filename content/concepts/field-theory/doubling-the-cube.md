---
title: 입방체 배적 문제
title_en: Doubling the Cube
aliases: [입방체의 배적, 정육면체 배적 문제, 델로스 문제, duplication of the cube, duplicating the cube]
kind: theorem
field: field-theory
msc: ["12F05", "51M15"]
level: undergrad
summary: "세제곱하여 2 가 되는 복소수는 작도할 수 없다. 그래서 작도할 수 있는 두 점 사이의 거리를 모서리로 하는 입방체에 대해, 부피가 두 배인 입방체의 모서리를 작도할 수 있는 두 점 사이의 거리로 얻을 수 없다. 부피를 자연수 k 배로 바꾸면 k 가 정수의 세제곱일 때만 이런 모서리가 있다."
requires: [nth-root, square-root-exists, degree-of-a-polynomial, power-of-a-real-number, absolute-value, prime-number, rational-numbers-field, evaluation-homomorphism, eisenstein-criterion, gauss-lemma, irreducible-polynomial, complex-field, modulus-of-complex-number, power-of-a-complex-number, splitting-fields-in-complex-numbers, constructible-point, constructible-coordinates, constructible-numbers-form-a-field, square-roots-of-constructible-points, irreducible-cubic-roots-are-not-constructible]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "21.3절 Geometric Constructions, 세 문제의 소개 (p.270)와 Doubling the Cube and Squaring the Circle (p.273–274); 21.5절 Exercises, 연습문제 8 (p.276)"
    checked: original
    note: "출처(p.270)는 입방체 배적을 주어진 입방체의 두 배 부피인 입방체를 작도하는 문제로 소개하고, p.274 에서 모서리 1 인 입방체로 보아 ∛2 를 작도해야 한다고 한 뒤 x³ − 2 가 ℚ 위에서 기약이므로 [ℚ(∛2) : ℚ] = 3 이고 3 이 2 의 거듭제곱이 아니어서 불가능하다고 한다. 출처는 x³ − 2 의 기약성에 근거를 적지 않는다. 이 항목은 아이젠슈타인 판정법으로 얻는다. 이 항목의 (2)는 모서리가 작도할 수 있는 두 점 a, b 사이의 거리로 주어진 경우로 진술하고, 길이의 비 |d − c|/|b − a| 가 작도할 수 있는 실수가 된다는 것으로 모서리 1 인 경우로 돌린다. 연습문제 8(p.276) 'Can a cube be constructed with three times the volume of a given cube?' 는 (3)의 k = 3 경우와 같은 물음이다."
  - ref: leinster-galois-theory
    loc: "5.3절 Ruler and compass constructions, 세 문제의 목록 (p.76)과 Proposition 5.3.12 (p.81); 4.2절, Examples 4.2.11 (ii) (p.57)"
    checked: original
    note: "출처 p.76 은 'Duplicate the cube' 를 주어진 두 점 사이의 거리 L 에서 거리가 ∛2 L 인 두 점을 작도하는 문제로 적는다. 이 항목의 (2)는 이 꼴을 부피 |d − c|³ = 2|b − a|³ 로 쓴 것이다. Proposition 5.3.12(p.81)는 거리 ∛2 인 두 점이 있으면 점 (∛2, 0) 을 작도할 수 있다는 것과 Example 5.1.11 의 deg_ℚ(∛2) = 3 으로 증명한다. Examples 4.2.11 (ii)(p.57)는 t³ − 2 의 기약성을 근이 없다는 것이나 아이젠슈타인 판정법으로 얻는다고 적는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 부정 주장 재검색, 삼등분 진술 (4)의 k 경계와 정 18각형의 차수, cos 20° 의 삼차식). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
$\operatorname{Con}$은 [[constructible-point|작도할 수 있는 점]]의 것이고, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]]의 것이다. 복소수의 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], 세제곱근 $\sqrt[3]{2}$는 [[nth-root|n제곱근]]의 것이다.

1. (세제곱근) $w^3 = 2$인 복소수 $w$는 어느 것도 $\operatorname{Con}$의 원소가 아니다. 특히 $\iota(\sqrt[3]{2}) \notin \operatorname{Con}$이고, $\iota(\sqrt[3]{2})$의 $\iota(\mathbb{Q})$ 위의 차수는 $3$이다.
2. (입방체 배적) $a, b \in \operatorname{Con}$이고 $a \ne b$라 하자. 그러면 $|d - c|^3 = 2\,|b - a|^3$인 $c, d \in \operatorname{Con}$은 없다.
3. (부피를 $k$배로) $a, b \in \operatorname{Con}$이고 $a \ne b$이며 $k$가 자연수라 하자.
   - (i) $k = m^3$인 정수 $m$이 있으면, $c = a$, $d = a + m(b - a)$는 $\operatorname{Con}$의 원소이고 $|d - c|^3 = k\,|b - a|^3$이다.
   - (ii) $k = m^3$인 정수 $m$이 없으면, $X^3 - k$는 $\mathbb{Q}$ 위에서 기약이고, $w^3 = k$인 복소수 $w$는 어느 것도 $\operatorname{Con}$의 원소가 아니며, $|d - c|^3 = k\,|b - a|^3$인 $c, d \in \operatorname{Con}$은 없다.
:::

:::english
$\operatorname{Con}$ is as in "Constructible Points", and the map $\iota$ and the convention of writing real numbers in place of complex numbers are as in "The Complex Field". The modulus $|z|$ of a complex number is as in "Modulus of a Complex Number", and the cube root $\sqrt[3]{2}$ is as in "nth Roots".

1. (Cube roots) No complex number $w$ with $w^3 = 2$ belongs to $\operatorname{Con}$. In particular $\iota(\sqrt[3]{2}) \notin \operatorname{Con}$, and the degree of $\iota(\sqrt[3]{2})$ over $\iota(\mathbb{Q})$ is $3$.
2. (Doubling the cube) Let $a, b \in \operatorname{Con}$ with $a \ne b$. Then there are no $c, d \in \operatorname{Con}$ with $|d - c|^3 = 2\,|b - a|^3$.
3. (Multiplying the volume by $k$) Let $a, b \in \operatorname{Con}$ with $a \ne b$, and let $k$ be a natural number.
   - (i) If $k = m^3$ for some integer $m$, then $c = a$ and $d = a + m(b - a)$ belong to $\operatorname{Con}$ and $|d - c|^3 = k\,|b - a|^3$.
   - (ii) If $k = m^3$ for no integer $m$, then $X^3 - k$ is irreducible over $\mathbb{Q}$, no complex number $w$ with $w^3 = k$ belongs to $\operatorname{Con}$, and there are no $c, d \in \operatorname{Con}$ with $|d - c|^3 = k\,|b - a|^3$.
:::

## 직관

입방체 배적 문제는 주어진 입방체의 부피를 두 배로 하는 입방체를 자와 컴퍼스로 만들라는 옛 문제입니다. 주어진 입방체의 모서리를 작도할 수 있는 두 점 $a$, $b$ 사이의 거리 $|b - a|$로 받으면, 부피가 두 배인 입방체의 모서리는 길이가 $\sqrt[3]{2}\,|b - a|$인 선분입니다. (2)는 그런 선분의 두 끝점 $c$, $d$를 작도할 수 없다고 말합니다.

까닭은 길이의 비에 있습니다. 작도할 수 있는 두 거리의 비는 작도할 수 있는 실수이므로, 그런 $c$, $d$가 있으면 $\sqrt[3]{2}$를 실수축 위에 작도할 수 있게 됩니다. 그런데 $X^3 - 2$는 기약 삼차식이므로 그 근은 작도할 수 없습니다. 자로 재는 단위를 어떻게 잡든 결론이 같다는 것이 "비"를 쓰는 데서 드러납니다.

(3)은 $2$ 대신 자연수 $k$를 넣은 것입니다. $k = 8$이면 모서리를 두 배로 늘이면 되듯이, $k$가 정수의 세제곱이면 모서리를 정수배로 늘이는 것으로 충분합니다. 그렇지 않은 자연수 $k$에서는 모두 불가능합니다.

## 증명

:::idea
(1)은 $X^3 - 2$가 아이젠슈타인 판정법으로 기약이라는 것과 기약 삼차식의 근에 관한 정리이다. (2)는 거리 $|b - a|$와 $|d - c|$를 실수축 위로 옮긴 뒤 그 비를 세제곱하면 $2$가 된다는 것으로 (1)에 돌린다. (3)의 (ii)는 같은 논법이고, 기약성은 유리근 정리로 얻는다.
:::

:::hint
(2)에서 $s = |b - a|$, $t = |d - c|$로 두고 $u = t s^{-1}$을 보라. $\iota(u)$는 작도할 수 있는 점이고 $\iota(u)^3 = \iota(2)$이다.
:::

:::proof
$F = \iota(\mathbb{Q})$로 쓴다. "기약 삼차식의 (n)"은 [[irreducible-cubic-roots-are-not-constructible|기약 삼차식의 근은 작도할 수 없다]]의 (n)이다.

**보조 사실.** $k$가 자연수이고 $X^3 - k$가 $\mathbb{Q}$ 위에서 기약이라 하자. 그러면 $w^3 = \iota(k)$인 복소수 $w$는 $\operatorname{Con}$에 없고, $a, b \in \operatorname{Con}$, $a \ne b$일 때 $|d - c|^3 = k\,|b - a|^3$인 $c, d \in \operatorname{Con}$은 없다.

이것을 보이자. $g = X^3 - k \in \mathbb{Q}[X]$로 두면, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (2)의 (i)에 의해 $g^{\iota} = X^3 - \iota(k)$이다. $w^3 = \iota(k)$이면 $g^{\iota}(w) = w^3 - \iota(k) = 0$이므로 $w$는 $g^{\iota}$의 근이고, 기약 삼차식의 (3)에 의해 $w \notin \operatorname{Con}$이다.

다음으로 $c, d \in \operatorname{Con}$이 $|d - c|^3 = k\,|b - a|^3$을 만족한다고 하자. $s = |b - a|$, $t = |d - c|$로 두면 $s$, $t$는 실수이고, $b - a \ne 0$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $s \ne 0$이다. [[constructible-coordinates|작도할 수 있는 점과 그 좌표]]의 (2)에 의해 $\iota(s)$와 $\iota(t)$는 $\operatorname{Con}$의 원소이다. $u = t s^{-1}$로 두면 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(u) = \iota(t)\iota(s)^{-1}$이고, [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1)에 의해 $\iota(u) \in \operatorname{Con}$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iii)과 (3)에 의해
$$
\begin{aligned}
u^3 &= t^3 (s^{-1})^3 = t^3 (s^3)^{-1} \\
&= k\, s^3 (s^3)^{-1} = k
\end{aligned}
$$
이다. [[power-of-a-complex-number|복소수의 거듭제곱]]의 (5)에 의해 $\iota(u)^3 = \iota(u^3) = \iota(k)$이므로, 앞 문단에 의해 $\iota(u) \notin \operatorname{Con}$이다. 이것은 모순이므로 그런 $c$, $d$는 없다.

**1.** $2$는 [[prime-number|소수]]이므로 [[eisenstein-criterion|아이젠슈타인 판정법]]의 (3)에 의해 $X^3 - 2$는 $\mathbb{Q}$ 위에서 기약이다. 보조 사실을 $k = 2$에 쓰면 $w^3 = 2$, 곧 $w^3 = \iota(2)$인 복소수 $w$는 $\operatorname{Con}$에 없다. [[nth-root|n제곱근]]의 (1)에 의해 $(\sqrt[3]{2})^3 = 2$이므로 복소수의 거듭제곱의 (5)에 의해 $\iota(\sqrt[3]{2})^3 = \iota(2)$이고, 따라서 $\iota(\sqrt[3]{2}) \notin \operatorname{Con}$이다. 또 ℂ 안의 분해체의 (2)의 (ii)에 의해 $X^3 - \iota(2)$는 $F$ 위에서 기약이고 차수가 $3$이며, $\iota(\sqrt[3]{2})$는 그 근이므로 기약 삼차식의 (2)에 의해 $\iota(\sqrt[3]{2})$의 $F$ 위의 차수는 $3$이다.

**2.** (1)의 증명에서 $X^3 - 2$가 $\mathbb{Q}$ 위에서 기약이므로, 보조 사실을 $k = 2$에 쓰면 된다.

**3.** (i) $m$은 정수이므로 $\iota(m) \in F$이고, 작도할 수 있는 점은 체를 이룬다의 (1), (2)에 의해 $d = a + \iota(m)(b - a) \in \operatorname{Con}$이며 $c = a \in \operatorname{Con}$이다. 복소수의 절댓값의 (3), (5)에 의해
$$
|d - c| = |\iota(m)(b - a)| = |m|\,|b - a|
$$
이고, 실수의 거듭제곱의 (2)의 (iii)과 (4)에 의해
$$
\begin{aligned}
|d - c|^3 &= |m|^3 |b - a|^3 \\
&= |m^3|\,|b - a|^3 = |k|\,|b - a|^3
\end{aligned}
$$
이다. $k$는 자연수이므로 [[absolute-value|절댓값]]의 (1)에 의해 $|k| = k$이다.

(ii) $k = m^3$인 정수 $m$이 없다고 하자. $X^3 - k$는 정수 계수의 모닉 다항식이고 상수항이 $-k$이므로, [[gauss-lemma|가우스 보조정리]]의 (3)에 의해 그 유리수 근은 정수이다. 정수 $m$이 근이면 $m^3 - k = 0$, 곧 $k = m^3$이 되어 가정과 어긋나므로 $X^3 - k$는 유리수 근을 갖지 않는다. 기약 삼차식의 (4)에 의해 $X^3 - k$는 $\mathbb{Q}$ 위에서 기약이다. 나머지 두 주장은 보조 사실이다.
:::

## 예시와 반례

:::example[넓이가 두 배인 정사각형]
평면에서 같은 물음을 하면 답이 다릅니다. 작도할 수 있는 점 $a \ne b$에서 $c = a$, $d = a + \iota(\sqrt{2})(b - a)$로 두면 $|d - c|^2 = (\sqrt{2})^2 |b - a|^2 = 2\,|b - a|^2$이므로, $|b - a|$를 한 변으로 하는 정사각형의 넓이를 두 배로 하는 정사각형의 한 변을 얻습니다. $\iota(\sqrt{2})$는 $\iota(2) \in \operatorname{Con}$에 [[square-roots-of-constructible-points|작도할 수 있는 점의 제곱근]]의 (1)을 쓴 것이므로, [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1)에 의해 $d \in \operatorname{Con}$입니다. 제곱근은 작도로 얻을 수 있지만 세제곱근 $\sqrt[3]{2}$는 (1)에 의해 그렇지 않다는 것이 두 문제의 차이입니다.
:::

:::counterexample[모서리를 정수배로 늘이는 경우]
(3)의 (i)에서 $k = 8 = 2^3$이면 $d = a + 2(b - a) = 2b - a$로 부피가 여덟 배인 입방체의 모서리를 얻습니다. 그래서 "부피를 $k$배로 하는 입방체는 작도할 수 없다"는 모든 자연수 $k$에 대해 말할 수는 없고, (2)의 $2$처럼 정수의 세제곱이 아닌 $k$에서만 성립합니다. $k = 1$도 정수 $1$의 세제곱이므로 $c = a$, $d = b$가 그런 두 점입니다.
:::

## 확인 질문

:::check[부피가 $16$배인 입방체의 모서리는 작도할 수 있는가?]
작도할 수 없습니다. 정수 $m$이 $m \le 0$이면 $m^3 \le 0$이고, $m = 1$, $2$이면 $m^3 = 1$, $8$이며, $m \ge 3$이면 $m^3 \ge 27$이므로 $16 = m^3$인 정수 $m$은 없습니다. (3)의 (ii)에 의해 $|d - c|^3 = 16\,|b - a|^3$인 $c, d \in \operatorname{Con}$은 없습니다.
:::

:::check[부피가 절반인 입방체의 모서리는 작도할 수 있는가?]
작도할 수 없습니다. $c, d \in \operatorname{Con}$이 $|d - c|^3 = \tfrac{1}{2}|b - a|^3$을 만족한다면 $c \ne d$이고 $|b - a|^3 = 2\,|d - c|^3$입니다. 이것은 (2)를 $a$, $b$ 대신 $c$, $d$에 쓴 것과 어긋납니다.
:::
