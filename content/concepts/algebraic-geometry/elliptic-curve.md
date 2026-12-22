---
title: 타원곡선의 방정식
title_en: Equation of an Elliptic Curve
aliases: [타원곡선, 바이어슈트라스 방정식, elliptic curve, Weierstrass equation]
kind: definition
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
summary: 표수가 2도 3도 아닌 체 F 의 두 원소 a, b 가 4a³ + 27b² ≠ 0 을 만족할 때 방정식 y² = x³ + ax + b 를, 곧 쌍 (a, b) 를 F 위의 타원곡선이라 한다. 이 체에서 2와 3의 거듭제곱의 곱이 가역이라는 것, 체를 옮겨도 타원곡선이라는 것, 조건의 식이 삼차식의 판별식에 −1 을 곱한 것임을 보인다.
requires: [prime-number, divisibility, prime-power-divisors, cartesian-product, ring, ring-basic-properties, ring-homomorphism, ring-examples, integral-domain, field, characteristic-of-a-ring, finite-products-in-a-commutative-ring, finite-integral-domain-is-a-field, polynomial-ring, rational-numbers-field, subfield, extension-field, discriminant-of-a-cubic]
sources:
  - ref: stein-elementary-number-theory
    loc: "6.1절 The Definition, Definition 6.1.1 (p.124), Remark 6.1.3 (p.125); 6.6절 Exercises, 연습문제 6.1 (p.146)"
    checked: original
    note: "출처는 체 K 위의 타원곡선을 a, b ∈ K 이고 −16(4a³ + 27b²) ≠ 0 인 방정식 y² = x³ + ax + b 로 정해지는 'curve' 라고 정의하고, 체의 표수를 정의에 적지 않는다. 표수가 2 이면 −16(4a³ + 27b²) 이 늘 0 이라 이 정의로는 타원곡선이 없고, 표수 3 에서도 'a similar problem' 이 있다고 Remark 6.1.3 에 적는다. 같은 Remark 는 xy, y, x² 의 항을 더 넣은 방정식 y² + a₁xy + a₃y = x³ + a₂x² + a₄x + a₆ 을 쓰면 표수 2, 3 에서도 타원곡선을 정의할 수 있다고 적으며, 직관의 마지막 문단이 같은 말을 한다. 이 항목은 처음부터 표수가 2 와 3 인 체를 빼므로 (1)에 의해 두 조건 4a³ + 27b² ≠ 0 과 −16(4a³ + 27b²) ≠ 0 이 같다. 출처의 곡선을 이 항목은 쌍 (a, b) 로 정했다. 연습문제 6.1 은 −16(4a³ + 27b²) = 0 인 방정식을 하나 쓰게 하며, 반례 '두 근이 겹치는 삼차식' 이 그런 방정식이다."
  - ref: zwegers-group-law
    loc: "1절 Introduction and statement of results, 첫 문단 (p.1)"
    checked: original
    note: "출처는 표수가 2, 3 이 아닌 체 K 에서 4a³ + 27b² ≠ 0 을 가정한다. 이 항목의 가정은 이 출처의 것과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 [[characteristic-of-a-ring|표수]]가 $2$도 $3$도 아닌 [[field|체]]라 하자. 체의 원소 앞에 적은 정수는 [[ring|정수배]]를 뜻한다. 곧 $a, b, y \in F$에 대하여 $4a^3$은 $4 \cdot a^3$, $27b^2$은 $27 \cdot b^2$, $2y$는 $2 \cdot y$이고, 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. $u, v \in F$이고 $v \ne 0$이면 $uv^{-1}$을 $\frac{u}{v}$ 또는 $u/v$로 쓴다.

$a, b \in F$가
$$
4a^3 + 27b^2 \ne 0
$$
을 만족할 때, 그리고 그때에만 [[cartesian-product|순서쌍]] $(a, b)$를 $F$ 위의 **타원곡선**(elliptic curve over $F$)이라 하고, 이것을 "타원곡선 $y^2 = x^3 + ax + b$"라고도 부른다.

다음이 성립한다.

1. (2와 3은 가역) $i$, $j$가 $0$ 이상인 정수이고 $n = 2^i 3^j$이면 $n \cdot 1 \in F^{\times}$이다. 따라서 $c \in F$에 대하여 $n \cdot c = 0$인 것은 정확히 $c = 0$일 때이다. 특히 $n = 2, 3, 4, 8, 27$에서 그렇다.
2. (체를 옮기기) $K$가 체이고 $\varphi : F \to K$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이라 하자. 그러면 $K$의 표수도 $2$도 $3$도 아니고, $a, b \in F$에 대하여 $(a, b)$가 $F$ 위의 타원곡선인 것은 정확히 $(\varphi(a), \varphi(b))$가 $K$ 위의 타원곡선일 때이다. 특히 $F$가 $K$의 [[subfield|부분체]]이면, $F$ 위의 타원곡선은 $K$ 위의 타원곡선이다.
3. (판별식) $a, b \in F$에 대하여, 다항식 $T^3 + aT + b \in F[T]$의 [[discriminant-of-a-cubic|판별식]] $\mathfrak{D}$는
   $$
   \begin{aligned}
   &\mathfrak{D}(T^3 + aT + b) \\
   &\quad = -(4a^3 + 27b^2)
   \end{aligned}
   $$
   이다.
4. (계수가 $0$일 때) $(a, 0)$이 $F$ 위의 타원곡선인 것은 정확히 $a \ne 0$일 때이고, $(0, b)$가 $F$ 위의 타원곡선인 것은 정확히 $b \ne 0$일 때이다. $(0, 0)$은 타원곡선이 아니다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$. An integer written in front of an element of the field denotes an integer multiple: for $a, b, y \in F$, $4a^3$ is $4 \cdot a^3$, $27b^2$ is $27 \cdot b^2$ and $2y$ is $2 \cdot y$; powers are those of finite products in a commutative ring. For $u, v \in F$ with $v \ne 0$ we write $\frac{u}{v}$ or $u/v$ for $uv^{-1}$.

The ordered pair $(a, b)$ of elements of $F$ is called an **elliptic curve over $F$** if and only if
$$
4a^3 + 27b^2 \ne 0,
$$
and it is then also called "the elliptic curve $y^2 = x^3 + ax + b$".

The following hold.

1. (2 and 3 are invertible) If $i$, $j$ are nonnegative integers and $n = 2^i 3^j$, then $n \cdot 1 \in F^{\times}$. Hence for $c \in F$ we have $n \cdot c = 0$ if and only if $c = 0$. In particular this holds for $n = 2, 3, 4, 8, 27$.
2. (Change of field) Let $K$ be a field and $\varphi : F \to K$ a ring homomorphism with $\varphi(1) = 1$. Then the characteristic of $K$ is neither $2$ nor $3$, and for $a, b \in F$ the pair $(a, b)$ is an elliptic curve over $F$ if and only if $(\varphi(a), \varphi(b))$ is an elliptic curve over $K$. In particular, if $F$ is a subfield of $K$, then an elliptic curve over $F$ is an elliptic curve over $K$.
3. (Discriminant) For $a, b \in F$ the discriminant $\mathfrak{D}$ of the polynomial $T^3 + aT + b \in F[T]$ is
   $$
   \begin{aligned}
   &\mathfrak{D}(T^3 + aT + b) \\
   &\quad = -(4a^3 + 27b^2).
   \end{aligned}
   $$
4. (A zero coefficient) $(a, 0)$ is an elliptic curve over $F$ if and only if $a \ne 0$, and $(0, b)$ is an elliptic curve over $F$ if and only if $b \ne 0$. The pair $(0, 0)$ is not an elliptic curve.
:::

## 직관

실수 위에서 $y^2 = x^3 + ax + b$의 그래프를 그리면, 삼차식 $x^3 + ax + b$가 $0$ 이상인 곳에서만 위아래로 대칭인 곡선이 생깁니다. 삼차식의 두 근이 겹치면 그 자리에서 곡선이 자기 자신과 만나거나, 뾰족해지거나, 한 점만 외따로 떨어집니다. 조건 $4a^3 + 27b^2 \ne 0$은 이런 일을 막습니다. (3)이 말하듯 이 식은 삼차식의 판별식에 $-1$을 곱한 것이고, 판별식이 $0$이라는 것은 두 근이 겹친다는 뜻입니다.

정의에서 정한 대상은 방정식의 두 계수 $(a, b)$입니다. 방정식을 만족하는 점의 집합은 어느 체에서 해를 찾느냐에 따라 달라지지만, 계수는 하나로 정해져 있습니다. (2)는 계수를 더 큰 체로 옮겨 놓고 보아도 여전히 타원곡선이라는 것입니다.

표수가 $2$나 $3$인 체를 빼는 까닭은 방정식의 꼴에 있습니다. 표수가 $2$이면 $4a^3 = 0$이고 표수가 $3$이면 $27b^2 = 0$이라, 위의 식이 두 계수를 함께 살피지 못합니다. 접선의 기울기를 구할 때도 $2$로 나누어야 합니다. 이 두 표수에서는 $xy$, $y$, $x^2$의 항을 더 넣은 방정식으로 타원곡선을 정의하며, 이 강의에서는 다루지 않습니다.

:::remark[(1)–(4)의 증명]
**(1)** 체는 [[integral-domain|정역]]이므로([[field|가역원과 체]]의 (3)) [[characteristic-of-a-ring|환의 표수]]의 (3)에 의해 $\operatorname{char} F$는 $0$이거나 [[prime-number|소수]]이다. $2 \cdot 1 = 0$이라 하자. 환의 표수의 (1)에 의해 $\operatorname{char} F \mid 2$이다. $0 \mid 2$는 거짓이므로 $\operatorname{char} F$는 $2$를 나누는 소수이고, $2$의 양의 약수는 $1$과 $2$뿐이므로 $\operatorname{char} F = 2$가 되어 가정에 어긋난다. 따라서 $2 \cdot 1 \ne 0$이다. $3$의 양의 약수는 $1$과 $3$뿐이므로 같은 논법으로 $3 \cdot 1 \ne 0$이다. 체에서 $0$이 아닌 원소는 가역원이므로 $2 \cdot 1,\ 3 \cdot 1 \in F^{\times}$이다.

모든 정수 $m$, $k$에서 $(mk) \cdot 1 = (m \cdot 1)(k \cdot 1)$이다([[ring-basic-properties|환의 기본 성질]]의 (6)). $1 \cdot 1 = 1$에서 시작해 $2$를 $i$번, $3$을 $j$번 곱하면서 이 등식을 되풀이해 쓰면 $n \cdot 1 = (2 \cdot 1)^i (3 \cdot 1)^j$이다. $F^{\times}$는 곱에 대해 닫혀 있으므로 $n \cdot 1 \in F^{\times}$이다. 또 $n \cdot c = (n \cdot 1)c$이므로(같은 (6)) $n \cdot c = 0$이면 양변에 $(n \cdot 1)^{-1}$을 곱해 $c = 0$이고, $c = 0$이면 $n \cdot c = 0$이다.

**(2)** [[extension-field|확대체]]의 (3)에 의해 $\varphi$는 단사이고, 환의 표수의 (5)에 의해 $\operatorname{char} K = \operatorname{char} F$이다. $\varphi$는 합과 곱, 정수배([[ring-homomorphism|환 준동형]]의 (1)), 거듭제곱([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9))을 지키므로
$$
\begin{aligned}
&\varphi(4a^3 + 27b^2) \\
&\quad = 4\varphi(a)^3 + 27\varphi(b)^2
\end{aligned}
$$
이다. $\varphi$가 단사이고 $\varphi(0) = 0$이므로 오른쪽이 $0$인 것은 정확히 $4a^3 + 27b^2 = 0$일 때이다. $F$가 $K$의 부분체이면 포함 함수는 $1$을 $1$로 보내는 환 준동형이므로([[subfield|부분체]]의 (3)) 여기에 쓴다.

**(3)** $T^3 + aT + b = T^3 + 0 \cdot T^2 + aT + b$이므로 [[discriminant-of-a-cubic|삼차식의 판별식]]의 (3)의 (i)에서 일차항의 계수를 $a$, 상수항을 $b$로 두면 판별식은 $-4a^3 - 27b^2$이다.

**(4)** $4a^3 + 27 \cdot 0^2 = 4a^3$이다. (1)에 의해 이것이 $0$인 것은 정확히 $a^3 = 0$일 때이고, 정역에서 $a^3 = 0$인 것은 정확히 $a = 0$일 때이다(가환환의 유한 곱과 거듭제곱의 (7)과 (6)). 마찬가지로 $4 \cdot 0^3 + 27b^2 = 27b^2$이 $0$인 것은 정확히 $b = 0$일 때이다. 마지막 문장은 첫 문장에 $a = 0$을 넣은 것이다.
:::

## 예시와 반례

:::example[계수가 같은 정수인데 체에 따라 달라지는 경우]
$a = -2$, $b = 1$이면 정수로 계산한 $4a^3 + 27b^2$은 $-32 + 27 = -5$입니다. [[rational-numbers-field|유리수체]] $\mathbb{Q}$에서 $-5 \ne 0$이므로 $y^2 = x^3 - 2x + 1$은 $\mathbb{Q}$ 위의 타원곡선이고, (2)에 의해 $\mathbb{R}$ 위의 타원곡선이기도 합니다.

[[finite-integral-domain-is-a-field|원소가 p개인 체]] $\mathbb{Z}_7$에서는 $[-5] = [2] \ne [0]$이므로 $([-2], [1])$도 타원곡선입니다. 그런데 $\mathbb{Z}_5$에서는 $[-5] = [0]$이므로 $([-2], [1])$은 타원곡선이 아닙니다. (2)는 $\mathbb{Q}$에서 $\mathbb{Z}_5$로는 쓸 수 없습니다. $\mathbb{Q}$의 표수는 $0$이고 $\mathbb{Z}_5$의 표수는 $5$라서, $1$을 $1$로 보내는 환 준동형 $\mathbb{Q} \to \mathbb{Z}_5$가 없기 때문입니다.
:::

:::counterexample[두 근이 겹치는 삼차식]
$\mathbb{Q}$에서 $a = -3$, $b = 2$이면 $4 \cdot (-27) + 27 \cdot 4 = 0$이므로 $(-3, 2)$는 타원곡선이 아닙니다. 실제로 $x^3 - 3x + 2 = (x - 1)^2(x + 2)$여서 근 $1$이 겹칩니다. $a$와 $b$가 둘 다 $0$이 아니어도 조건이 깨질 수 있습니다.
:::

## 확인 질문

:::check[실수 $a$ 가운데 $(a, 2)$가 $\mathbb{R}$ 위의 타원곡선이 아닌 것을 모두 구하라.]
$4a^3 + 27 \cdot 4 = 0$, 곧 $a^3 = -27$인 실수 $a$를 찾으면 됩니다. $a^3 + 27 = (a + 3)(a^2 - 3a + 9)$이고, $a^2 - 3a + 9 = \bigl(a - \frac{3}{2}\bigr)^2 + \frac{27}{4} > 0$이므로 $a = -3$ 하나뿐입니다. 위의 반례에서 본 쌍입니다.
:::

:::check[$\mathbb{Z}_7$의 원소 $b$ 가운데 $([1], b)$가 $\mathbb{Z}_7$ 위의 타원곡선이 아닌 것을 모두 구하라.]
$27 = 4 \cdot 7 - 1$이므로 $\mathbb{Z}_7$에서 $27b^2 = -b^2$이고, 조건의 식은 $[4] - b^2 = ([2] - b)([2] + b)$입니다. $\mathbb{Z}_7$은 체이므로 이것이 $[0]$인 것은 정확히 $b = [2]$이거나 $b = [-2] = [5]$일 때입니다. 나머지 다섯 원소에서는 타원곡선이 됩니다.
:::
