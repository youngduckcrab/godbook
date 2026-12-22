---
title: x³ + ax + b 의 중근과 4a³ + 27b²
title_en: Multiple Roots of x³ + ax + b
aliases: [삼차식의 중근 판정, multiple root of a depressed cubic]
kind: proposition
field: algebraic-geometry
msc: ["12E05", "14H52"]
level: undergrad
proof: full
summary: 표수가 2도 3도 아닌 체에서 삼차식 x³ + ax + b 가 그 체 안에 중근을 갖는 것은 정확히 4a³ + 27b² = 0 일 때임을 계수의 계산으로 보인다. 따라서 타원곡선의 삼차식에는 중근이 없고, 세 근이 체 안에 있으면 서로 다르며 그 합은 0 이다.
requires: [ring, ring-basic-properties, ring-examples, integral-domain, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, formal-derivative, multiple-roots-and-derivative, discriminant-of-a-cubic, rational-numbers-field, elliptic-curve]
sources:
  - ref: zwegers-group-law
    loc: "1절 Introduction and statement of results, 첫 문단 (p.1); 2절 Proof of Lemma 1.1 and Theorem 1.5, Lemma 2.1 의 증명 (p.2–3)"
    checked: original
    note: "출처는 4a³ + 27b² ≠ 0 이 x³ + ax + b 에 중근이 없음을 보장한다고('ensures that the polynomial x³ + ax + b has no multiple zeroes') 증명 없이 적고, Lemma 2.1 의 증명 끝에서 y좌표가 0 인 점을 두고 이 사실을 쓴다. (3)의 (i)이 그 사실이고, 여기 적은 증명은 이 사이트가 썼다."
  - ref: stein-elementary-number-theory
    loc: "6.1절 The Definition, Definition 6.1.1 뒤의 문단 (p.124); 6.6절 Exercises, 연습문제 6.1 (p.146)"
    checked: original
    note: "출처는 −16(4a³ + 27b²) ≠ 0 이면 곡선에 'singular points' 가 없다고 적고 연습문제 6.1 을 보라고 한다. 이 항목은 특이점이라는 말을 쓰지 않고 삼차식의 중근으로만 진술한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $a, b \in F$이며 $f = X^3 + aX + b \in F[X]$라 하자. [[polynomial-ring|다항식환]] $F[X]$의 표기를 쓰고, 원소 앞의 정수와 분수 $\frac{u}{v}$는 [[elliptic-curve|타원곡선의 방정식]]의 표기이다. 중근은 [[multiple-roots-and-derivative|중근과 도함수]]의 뜻, 곧 $c \in F$가 $f$의 중근인 것은 정확히 $F[X]$에서 $(X - c)^2 \mid f$일 때이다.

1. (중근일 조건) $c \in F$가 $f$의 중근인 것은 정확히 $a = -3c^2$이고 $b = 2c^3$일 때이다. 이때 $f = (X - c)^2(X + 2c)$이고 $4a^3 + 27b^2 = 0$이다.
2. (거꾸로) $4a^3 + 27b^2 = 0$이면 $f$는 $F$ 안에 중근을 갖는다. 자세히, $a = 0$이면 $b = 0$이고 $0$이 중근이며, $a \ne 0$이면 $-\frac{3b}{2a}$가 중근이다.
3. (타원곡선일 때) $(a, b)$가 $F$ 위의 타원곡선이라 하자.
   - (i) $f$는 $F$ 안에 중근을 갖지 않는다. 곧 $c \in F$이고 $c^3 + ac + b = 0$이면 $3c^2 + a \ne 0$이다.
   - (ii) $e_1, e_2, e_3 \in F$이고 $f = (X - e_1)(X - e_2)(X - e_3)$이면, $e_1$, $e_2$, $e_3$은 서로 다르고 $e_1 + e_2 + e_3 = 0$이다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, let $a, b \in F$ and $f = X^3 + aX + b \in F[X]$. We use the notation of the polynomial ring $F[X]$; integers in front of elements and fractions $\frac{u}{v}$ are as in the entry on the equation of an elliptic curve. An element $c \in F$ is a multiple root of $f$ if and only if $(X - c)^2 \mid f$ in $F[X]$.

1. (When $c$ is a multiple root) $c \in F$ is a multiple root of $f$ if and only if $a = -3c^2$ and $b = 2c^3$. In that case $f = (X - c)^2(X + 2c)$ and $4a^3 + 27b^2 = 0$.
2. (Conversely) If $4a^3 + 27b^2 = 0$, then $f$ has a multiple root in $F$. In detail, if $a = 0$ then $b = 0$ and $0$ is a multiple root; if $a \ne 0$ then $-\frac{3b}{2a}$ is a multiple root.
3. (For an elliptic curve) Let $(a, b)$ be an elliptic curve over $F$.
   - (i) $f$ has no multiple root in $F$. That is, if $c \in F$ and $c^3 + ac + b = 0$, then $3c^2 + a \ne 0$.
   - (ii) If $e_1, e_2, e_3 \in F$ and $f = (X - e_1)(X - e_2)(X - e_3)$, then $e_1$, $e_2$, $e_3$ are distinct and $e_1 + e_2 + e_3 = 0$.
:::

## 직관

이차항이 없는 모닉 삼차식에서는 세 근의 합이 $0$입니다. 그래서 $c$가 두 번 겹치는 근이면 나머지 근은 $-2c$로 정해지고, 삼차식 전체가 $c$ 하나로 정해집니다. 그 계수가 $a = -3c^2$, $b = 2c^3$이고, $c$를 없애면 $4a^3 + 27b^2 = 0$이 남습니다. (2)는 거꾸로 이 식에서 $c$를 되찾는 것입니다. $a \ne 0$이면 $\frac{b}{a} = -\frac{2c}{3}$이므로 $c = -\frac{3b}{2a}$일 수밖에 없습니다.

(2)에서 눈여겨볼 것은 중근이 $F$ **안에** 있다는 점입니다. 다항식의 근은 더 큰 체로 나가야 나타나는 일이 많지만, 이 삼차식의 중근은 계수의 사칙연산으로 구해지므로 밖으로 나갈 필요가 없습니다. 반례에서 사차식은 그렇지 않다는 것을 봅니다.

타원곡선은 이 일이 일어나지 않는 경우입니다. (3)의 (i)은 "$f$의 값과 도함수의 값이 함께 $0$이 되는 자리가 없다"는 것이고, 곡선이 $x$축과 만나는 점에서 접선을 다룰 때 쓰입니다. [[discriminant-of-a-cubic|삼차식의 판별식]]의 (4)는 근이 모두 있는 체로 나가서 같은 판정을 하는데, 여기서는 그런 체를 쓰지 않고 계산으로 확인합니다.

## 증명

:::idea
중근은 $f$와 $f'$의 공통근이다. $f(c) = 0$과 $f'(c) = 0$을 $a$와 $b$에 대한 식으로 풀면 (1)이고, 그 풀이를 거꾸로 따라가면 (2)이다.
:::

:::hint
$f'(c) = 3c^2 + a = 0$에서 $a$를 구하고, 그것을 $f(c) = 0$에 넣으면 $b$는 무엇인가요?
:::

:::proof
[[formal-derivative|형식적 도함수]]의 (1)에 의해 $f' = 3X^2 + a$이다. [[multiple-roots-and-derivative|중근과 도함수]]의 (2)에 의해 $c \in F$가 $f$의 중근인 것은 정확히
$$
\begin{gathered}
c^3 + ac + b = 0, \\
3c^2 + a = 0
\end{gathered}
\qquad (\ast)
$$
일 때이다. [[elliptic-curve|타원곡선의 방정식]]의 (1)을 "2와 3은 가역"이라 부른다.

**1의 증명.** $(\ast)$의 둘째 식은 $a = -3c^2$과 같고, 이때 첫째 식은 $c^3 - 3c^3 + b = 0$, 곧 $b = 2c^3$과 같다. 따라서 $(\ast)$는 "$a = -3c^2$이고 $b = 2c^3$"과 같다. 이때
$$
\begin{aligned}
&(X - c)^2(X + 2c) \\
&\quad = (X^2 - 2cX + c^2)(X + 2c) \\
&\quad = X^3 - 3c^2X + 2c^3 = f
\end{aligned}
$$
이고, $4a^3 + 27b^2 = 4 \cdot (-27c^6) + 27 \cdot 4c^6 = 0$이다.

**2의 증명.** $a = 0$이면 $27b^2 = 0$이므로 2와 3은 가역에 의해 $b^2 = 0$이고, 체는 정역이므로 $b = 0$이다. $c = 0$은 $a = -3c^2$, $b = 2c^3$을 만족하므로 (1)에 의해 중근이다.

$a \ne 0$이라 하자. 2와 3은 가역에 의해 $2a \ne 0$이므로 $c = -\frac{3b}{2a}$를 정할 수 있고, $4a^2 \ne 0$이다. 가정을 써서
$$
\begin{aligned}
3c^2 + a &= \frac{27b^2}{4a^2} + a \\
&= \frac{27b^2 + 4a^3}{4a^2} = 0
\end{aligned}
$$
이다. 곧 $(\ast)$의 둘째 식이 성립하고, $c^2 = -\frac{a}{3}$이다. 따라서 $c^2 + a = \frac{2a}{3}$이고
$$
\begin{aligned}
&c^3 + ac + b = c(c^2 + a) + b \\
&\quad = -\frac{3b}{2a} \cdot \frac{2a}{3} + b \\
&\quad = -b + b = 0
\end{aligned}
$$
이다. $(\ast)$의 두 식이 모두 성립하므로 $c$는 $f$의 중근이다.

**3의 증명.** (i) $f$가 $F$ 안에 중근을 가지면 (1)에 의해 $4a^3 + 27b^2 = 0$이 되어 타원곡선의 정의에 어긋난다. $c^3 + ac + b = 0$이고 $3c^2 + a = 0$이면 $(\ast)$에 의해 $c$가 중근이므로, $c^3 + ac + b = 0$이면 $3c^2 + a \ne 0$이다.

(ii) $e_i = e_j$이고 $i \ne j$이면 곱의 차례를 바꾸어 $(X - e_i)^2 \mid f$이므로 $e_i$가 $f$의 중근이 되어 (i)에 어긋난다. 따라서 세 원소는 서로 다르다. 곱을 펼치면 $X^2$의 계수는 $-(e_1 + e_2 + e_3)$이고 $f$의 $X^2$의 계수는 $0$이므로, 계수를 비교해([[polynomial-ring|다항식환]]의 (5)) $e_1 + e_2 + e_3 = 0$이다.
:::

## 예시와 반례

:::example[계수에서 중근 찾기]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$에서 $f = X^3 - 12X + 16$이라 하면 $4 \cdot (-12)^3 + 27 \cdot 16^2 = -6912 + 6912 = 0$입니다. (2)에 의해 중근은 $-\frac{3 \cdot 16}{2 \cdot (-12)} = 2$이고, (1)에 의해 $f = (X - 2)^2(X + 4)$입니다. $a = -3 \cdot 2^2$, $b = 2 \cdot 2^3$도 맞습니다.
:::

:::counterexample[중근이 체 밖에 있는 사차식]
"중근이 있으면 계수의 체 안에 있다"는 이 삼차식의 이야기입니다. $\mathbb{R}[X]$의 $(X^2 + 1)^2 = X^4 + 2X^2 + 1$은 모든 실수에서 값이 양수이므로 실수인 근이 없고, 따라서 $\mathbb{R}$ 안에 중근도 없습니다. 그러나 복소수로 나가면 $(X - i)^2(X + i)^2$이 되어 $i$와 $-i$가 모두 중근입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5$ 위의 쌍 $(a, b)$ 스물다섯 개 가운데 타원곡선이 아닌 것을 모두 구하라.]
(1)과 (2)에 의해 $4a^3 + 27b^2 = 0$인 쌍은 정확히 $c \in \mathbb{Z}_5$에 대한 $(-3c^2, 2c^3)$입니다. $c = [0]$이면 $([0], [0])$, $c = [1]$이면 $([2], [2])$, $c = [4]$이면 $([2], [3])$, $c = [2]$이면 $-12 = 3 - 15$, $16 = 1 + 15$이므로 $([3], [1])$, $c = [3]$이면 $([3], [4])$입니다. 모두 다섯 개이고, 나머지 스무 개가 $\mathbb{Z}_5$ 위의 타원곡선입니다.
:::

:::check[$e_1 = 1$, $e_2 = 4$인 $\mathbb{Q}$ 위의 타원곡선 $y^2 = (x - e_1)(x - e_2)(x - e_3)$의 $a$, $b$를 구하라.]
오른쪽이 $x^3 + ax + b$의 꼴이려면 (3)의 (ii)에 의해 $e_3 = -5$입니다. $(x - 1)(x - 4)(x + 5) = (x^2 - 5x + 4)(x + 5) = x^3 - 21x + 20$이므로 $a = -21$, $b = 20$입니다. $4a^3 + 27b^2 = -37044 + 10800 = -26244 \ne 0$이므로 실제로 타원곡선입니다. 세 근이 서로 다르다는 것에서도 (1), (2)로 같은 결론이 나옵니다.
:::
