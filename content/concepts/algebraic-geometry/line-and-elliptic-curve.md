---
title: 직선과 타원곡선이 만나는 점
title_en: Intersection of a Line with an Elliptic Curve
aliases: [타원곡선의 할선과 접선, 타원곡선의 접선, line and elliptic curve, tangent line to an elliptic curve]
kind: lemma
field: algebraic-geometry
msc: ["11G05", "14H52"]
level: undergrad
proof: full
summary: 세로가 아닌 직선 y = λx + ν 를 타원곡선의 방정식에 넣으면 삼차식 h 가 나오고, 만나는 점의 x좌표는 h 의 근이다. h 의 두 근을 알면 셋째 근이 λ² 에서 두 근을 뺀 것이라는 것과, 점에서 h 가 중근을 갖는 기울기가 2yλ = 3x² + a 로 정해지고 y좌표가 0 인 점에서는 그런 기울기가 없다는 것을 보인다.
requires: [cartesian-product, ring, ring-basic-properties, integral-domain, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, formal-derivative, multiple-roots-and-derivative, rational-numbers-field, elliptic-curve, cubic-multiple-root-criterion, points-of-an-elliptic-curve]
sources:
  - ref: zwegers-group-law
    loc: "1절 Introduction and statement of results, Lemma 1.1 (p.1); 2절 Proof of Lemma 1.1 and Theorem 1.5, 첫 문단 (p.2), Lemma 2.1 의 증명 (p.2–3); 4절 Geometric interpretation, 첫 문단 (p.5)"
    checked: original
    note: "출처는 Lemma 1.1 의 증명에서 f(x) = x³ + ax + b − (y₁ + α(x − x₁))² 의 근을 x₁, x₂ 로 확인하고(x₁ = x₂ 이면 f′(x₁) = 0 으로), 남은 일차 인수의 근을 x² 의 계수를 비교해 α² − x₁ − x₂ 로 구한다. (1)–(3)은 그 계산이고, 이 항목은 기울기를 미리 정하지 않고 아무 λ, ν 에 대해 진술한다. 출처의 α 가 이 항목의 λ 이고, y₁ − αx₁ 이 ν 이다. (3)의 역방향, 곧 중근이면 2y₁λ = 3x₁² + a 라는 것은 출처가 4절에서 K = R 일 때 P₁ 에서 접한다는 성질이 직선을 하나로 정한다고('This property uniquely determines ℓ') 적는 것에 해당한다. (4)는 이 항목이 따로 진술한 것이다. y₁ = 0 인 점에서 x₁ 이 x³ + ax + b 의 중근이 되면 가정에 어긋난다는 논법은 출처의 Lemma 2.1 의 증명 끝에도 있다. 출처의 4절은 K = R 에서 P₂ = P₁ 일 때의 직선이 곡선에 접한다고 하고, 셋째 만나는 점을 'counting multiplicities' 로 센다."
  - ref: stein-elementary-number-theory
    loc: "6.2절 The Group Structure on an Elliptic Curve, Algorithm 6.2.1 의 3, 4단계, Proposition 6.2.4 (p.126)와 그 증명 (p.127); 6.6절 Exercises, 연습문제 6.2 (p.146)"
    checked: original
    note: "출처 Proposition 6.2.4 는 x좌표가 다른 두 점을 지나는 직선이 곡선과 만나는 점이 하나 더 있다고 하고 그 x좌표를 λ² − x₁ − x₂ 로 적는다. 증명은 직선의 식을 넣어 얻은 삼차식의 x² 의 계수를 비교하는 것으로 (2)의 서로 다른 두 근의 경우와 같다. 출처는 'exactly one other point' 라고 적는데, 예시 '두 점을 지나는 직선이 한 점에서 접하는 경우' 의 둘째 직선에서는 셋째 근이 처음 점의 x좌표와 같아 만나는 점이 둘뿐이다. 연습문제 6.2 는 y² = x³ − 2 의 점 (3, 5) 에서 접선을 그어 다른 유리수점을 구하게 하며, 확인 질문 '타원곡선 $y^2 = x^3 - 4x + 4$의 점 $(2, 2)$에서 $2$가 중근이 되는 $\\lambda$를 구하고, 그 직선이 곡선과 만나는 다른 점을 구하라.' 와 같은 방법이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$F$가 표수가 $2$도 $3$도 아닌 [[field|체]]이고 $(a, b)$가 $F$ 위의 [[elliptic-curve|타원곡선]]이라 하자. 원소 앞의 정수와 분수는 그 항목의 표기이고, 점의 집합 $E_{a,b}(F)$는 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이다. $\lambda, \nu \in F$에 대하여
$$
\begin{aligned}
h &= X^3 + aX + b - (\lambda X + \nu)^2 \\
&\in F[X]
\end{aligned}
$$
라 하자. [[polynomial-ring|다항식환]] $F[X]$의 표기를 쓰고, 중근은 [[multiple-roots-and-derivative|중근과 도함수]]의 뜻이다. $h$는 차수가 $3$인 모닉 다항식이고 $X^2$의 계수는 $-\lambda^2$이다.

1. (만나는 점은 근) $x \in F$에 대하여 $(x, \lambda x + \nu) \in E_{a,b}(F)$인 것은 정확히 $h(x) = 0$일 때이다.
2. (셋째 근) $x_1, x_2 \in F$가 다음 둘 가운데 하나를 만족한다고 하자: $x_1 \ne x_2$이고 둘 다 $h$의 근이다; $x_1 = x_2$이고 이것이 $h$의 중근이다. $x_3 = \lambda^2 - x_1 - x_2$라 하면
   $$
   h = (X - x_1)(X - x_2)(X - x_3)
   $$
   이다. 따라서 $k = 1, 2, 3$에서 $(x_k, \lambda x_k + \nu)$는 $E_{a,b}(F)$의 점이고, $x \in F$이고 $(x, \lambda x + \nu)$가 $E_{a,b}(F)$의 점이면 $x$는 $x_1$, $x_2$, $x_3$ 가운데 하나이다.
3. (접선의 기울기) $(x_1, y_1)$이 $E_{a,b}(F)$의 점이고 $y_1 = \lambda x_1 + \nu$라 하자. $x_1$이 $h$의 중근인 것은 정확히 $2y_1\lambda = 3x_1^2 + a$일 때이다. 따라서 $y_1 \ne 0$이면, $x_1$이 $h$의 중근인 것은 정확히 $\lambda = \frac{3x_1^2 + a}{2y_1}$일 때이다.
4. ($y$좌표가 $0$인 점) (3)에서 $y_1 = 0$이면 $x_1$은 $h$의 중근이 아니다. $\lambda$가 $F$의 어떤 원소이어도 그렇다.
:::

:::english
Let $F$ be a field whose characteristic is neither $2$ nor $3$, and let $(a, b)$ be an elliptic curve over $F$. Integers in front of elements and fractions are as in that entry, and the set of points $E_{a,b}(F)$ is that of the entry on points of an elliptic curve. For $\lambda, \nu \in F$ put
$$
\begin{aligned}
h &= X^3 + aX + b - (\lambda X + \nu)^2 \\
&\in F[X].
\end{aligned}
$$
We use the notation of the polynomial ring $F[X]$. The polynomial $h$ is monic of degree $3$ and its coefficient of $X^2$ is $-\lambda^2$.

1. (Intersection points are roots) For $x \in F$, $(x, \lambda x + \nu) \in E_{a,b}(F)$ if and only if $h(x) = 0$.
2. (The third root) Suppose that $x_1, x_2 \in F$ satisfy one of the following: $x_1 \ne x_2$ and both are roots of $h$; or $x_1 = x_2$ and this element is a multiple root of $h$. Put $x_3 = \lambda^2 - x_1 - x_2$. Then
   $$
   h = (X - x_1)(X - x_2)(X - x_3).
   $$
   Hence $(x_k, \lambda x_k + \nu)$ is a point of $E_{a,b}(F)$ for $k = 1, 2, 3$, and if $x \in F$ and $(x, \lambda x + \nu)$ is a point of $E_{a,b}(F)$, then $x$ is one of $x_1$, $x_2$, $x_3$.
3. (Slope of the tangent) Let $(x_1, y_1)$ be a point of $E_{a,b}(F)$ with $y_1 = \lambda x_1 + \nu$. Then $x_1$ is a multiple root of $h$ if and only if $2y_1\lambda = 3x_1^2 + a$. Hence if $y_1 \ne 0$, then $x_1$ is a multiple root of $h$ if and only if $\lambda = \frac{3x_1^2 + a}{2y_1}$.
4. (Points with $y$-coordinate $0$) If $y_1 = 0$ in (3), then $x_1$ is not a multiple root of $h$, whatever element of $F$ the slope $\lambda$ is.
:::

## 직관

직선의 식 $y = \lambda x + \nu$를 곡선의 방정식에 넣으면 $y$가 사라지고 $x$에 대한 삼차방정식 하나가 남습니다. 만나는 점을 찾는 일이 근을 찾는 일로 바뀝니다. 삼차식은 근을 둘 알면 나머지 하나가 저절로 정해집니다. 세 근의 합이 $X^2$의 계수로 정해지기 때문이고, 여기서 그 합은 $\lambda^2$입니다. 그래서 셋째 근은 $\lambda^2$에서 두 근을 빼기만 하면 나오고, 제곱근을 풀 일이 없어 $F$ 밖으로 나가지 않습니다. 두 유리수점을 지나는 세로가 아닌 직선이 셋째 유리수점을 주는 까닭이 이것입니다. 셋째 점은 처음 두 점 가운데 하나와 겹칠 수도 있습니다.

접한다는 것은 두 만나는 점이 하나로 겹친 것이고, 식으로는 $h$가 그 $x$좌표에서 중근을 갖는 것입니다. 극한이나 그림이 없는 체에서도 이 말은 그대로 쓸 수 있습니다. (3)의 기울기는 $y^2 = x^3 + ax + b$를 미분해 얻는 $2y\,y' = 3x^2 + a$와 같은 식입니다.

$y$좌표가 $0$인 점에서는 실수 위의 그림에서 접선이 세로로 섭니다. 세로 직선은 $y = \lambda x + \nu$ 꼴이 아니므로 이 항목의 $h$로 다룰 수 없고, (4)는 세로가 아닌 직선 가운데 그 점에서 접하는 것이 없다는 뜻입니다. 여기에 "삼차식 $x^3 + ax + b$에 중근이 없다"는 타원곡선의 조건이 쓰입니다. 세로 직선이 곡선과 만나는 점, 곧 $x$좌표가 정해진 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (2)가 말해 줍니다.

## 증명

:::idea
직선을 방정식에 넣어 삼차식 $h$를 얻는다. 셋째 근은 인수 정리로 일차 인수 둘을 떼어 낸 뒤 $X^2$의 계수를 비교해 얻고, 접하는 조건은 $h'$의 값을 계산해 얻는다.
:::

:::hint
$x_1$이 $h$의 근일 때 중근이 될 조건은 $h'(x_1) = 0$이다. $h'(x_1)$을 $x_1$, $y_1$, $\lambda$로 써 보라.
:::

:::proof
"중근 판정"은 [[multiple-roots-and-derivative|중근과 도함수]]의 (2), 곧 "$c$가 $h$의 중근인 것은 정확히 $h(c) = 0$이고 $h'(c) = 0$일 때이다"를 뜻한다. 제곱을 펼치면
$$
\begin{aligned}
h = {}& X^3 - \lambda^2X^2 \\
&+ (a - 2\lambda\nu)X + (b - \nu^2)
\end{aligned}
$$
이므로 $h$는 차수가 $3$인 모닉 다항식이고 $X^2$의 계수는 $-\lambda^2$이다.

**1의 증명.** 대입은 합과 곱을 지키므로([[evaluation-homomorphism|대입 준동형]]의 (2)) $h(x) = x^3 + ax + b - (\lambda x + \nu)^2$이다. 이것이 $0$인 것은 정확히 $(\lambda x + \nu)^2 = x^3 + ax + b$일 때, 곧 $(x, \lambda x + \nu)$가 점일 때이다.

**2의 증명.** 먼저 $h = (X - x_1)(X - x_2)u$인 $u \in F[X]$가 있음을 보인다. $x_1 = x_2$이면 중근의 뜻에서 바로 나온다. $x_1 \ne x_2$이면 [[factor-theorem-for-polynomials|인수 정리]]의 (2)에 의해 $h = (X - x_1)q$인 $q \in F[X]$가 있고, $x_2$를 대입하면 $0 = (x_2 - x_1)q(x_2)$이다. $x_2 - x_1 \ne 0$이고 체는 [[integral-domain|정역]]이므로 $q(x_2) = 0$이다. 다시 인수 정리에 의해 $q = (X - x_2)u$인 $u \in F[X]$가 있다.

$h \ne 0$이므로 $u \ne 0$이고, $(X - x_1)(X - x_2)$는 차수가 $2$인 모닉 다항식이므로 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $u$는 차수가 $1$인 모닉 다항식이다. 따라서 $u = X - d$인 $d \in F$가 있다. $(X - x_1)(X - x_2)(X - d)$의 $X^2$의 계수는 $-(x_1 + x_2 + d)$이고 $h$의 것은 $-\lambda^2$이므로 $d = \lambda^2 - x_1 - x_2 = x_3$이다. 이것으로 등식을 얻는다.

$x \in F$를 대입하면 $h(x) = (x - x_1)(x - x_2)(x - x_3)$이다. 체는 정역이므로 이것이 $0$인 것은 정확히 $x$가 $x_1$, $x_2$, $x_3$ 가운데 하나일 때이고, (1)에 의해 마지막 문장이 성립한다.

**3의 증명.** $(x_1, y_1) = (x_1, \lambda x_1 + \nu)$가 점이므로 (1)에 의해 $h(x_1) = 0$이다. 따라서 중근 판정에 의해 $x_1$이 $h$의 중근인 것은 정확히 $h'(x_1) = 0$일 때이다. [[formal-derivative|형식적 도함수]]의 (2), (4)에 의해 $\bigl((\lambda X + \nu)^2\bigr)' = 2\lambda(\lambda X + \nu)$이고 $h' = 3X^2 + a - 2\lambda(\lambda X + \nu)$이므로
$$
h'(x_1) = 3x_1^2 + a - 2y_1\lambda
$$
이다. 이것이 $0$인 것은 정확히 $2y_1\lambda = 3x_1^2 + a$일 때이다. $y_1 \ne 0$이면 [[elliptic-curve|타원곡선의 방정식]]의 (1)에 의해 $2y_1 \ne 0$이므로 양변에 $(2y_1)^{-1}$을 곱해 둘째 문장을 얻는다.

**4의 증명.** $y_1 = 0$이면 $(x_1, 0)$이 점이므로 $x_1^3 + ax_1 + b = 0$이고, [[cubic-multiple-root-criterion|x³ + ax + b 의 중근과 4a³ + 27b²]]의 (3)의 (i)에 의해 $3x_1^2 + a \ne 0$이다. 그런데 $2y_1\lambda = 0$이므로 $2y_1\lambda \ne 3x_1^2 + a$이고, (3)에 의해 $x_1$은 $h$의 중근이 아니다.
:::

## 예시와 반례

:::example[두 점을 지나는 직선이 한 점에서 접하는 경우]
[[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 - 4x + 4$에서 봅니다($4 \cdot (-64) + 27 \cdot 16 = 176 \ne 0$). $(0, 2)$, $(2, 2)$는 점이고, 두 점을 지나는 직선은 $\lambda = 0$, $\nu = 2$입니다. (2)에 의해 $x_3 = 0 - 0 - 2 = -2$이고, 실제로 $h = X^3 - 4X = X(X - 2)(X + 2)$이며 $(-2, 2)$가 셋째 점입니다.

$(0, 2)$와 $(1, 1)$을 지나는 직선은 $\lambda = -1$, $\nu = 2$입니다. $x_3 = 1 - 0 - 1 = 0$이므로 셋째 점은 다시 $(0, 2)$입니다. $h = X^3 - 4X + 4 - (2 - X)^2 = X^2(X - 1)$에서 $0$이 중근이고, (3)의 식 $\frac{3 \cdot 0^2 - 4}{2 \cdot 2} = -1$과도 맞습니다. 이 직선은 $(0, 2)$에서 곡선에 접합니다.
:::

:::counterexample[타원곡선이 아닌 y² = x³ 의 점 (0, 0)]
(4)는 $4a^3 + 27b^2 \ne 0$일 때의 이야기입니다. $\mathbb{Q}$에서 $a = b = 0$이면 $(0, 0)$은 $y^2 = x^3$을 만족하고, $(0, 0)$을 지나는 직선 $y = \lambda x$에서 $h = X^3 - \lambda^2X^2 = X^2(X - \lambda^2)$입니다. 어떤 $\lambda$를 넣어도 $0$이 중근이어서, 접하는 직선 하나를 가려낼 수 없습니다. 이 곡선에서는 $x_1 = 0$에서 $3x_1^2 + a = 0$이 되어 (4)의 증명이 막힙니다.
:::

## 확인 질문

:::check[타원곡선 $y^2 = x^3 - 4x + 4$의 점 $(2, 2)$에서 $2$가 중근이 되는 $\lambda$를 구하고, 그 직선이 곡선과 만나는 다른 점을 구하라.]
(3)에 의해 $\lambda = \frac{3 \cdot 4 - 4}{2 \cdot 2} = 2$이고 $\nu = 2 - 2 \cdot 2 = -2$입니다. (2)에 의해 $x_3 = 4 - 2 - 2 = 0$이고 $y$좌표는 $2 \cdot 0 - 2 = -2$이므로 다른 점은 $(0, -2)$입니다. $h = X^3 - 4X + 4 - (2X - 2)^2 = X(X - 2)^2$으로 확인됩니다.
:::

:::check[세로가 아닌 직선이 타원곡선과 만나는 점의 $x$좌표가 $F$ 안에 하나뿐이고 그것이 $h$의 중근도 아닐 수 있는가?]
있습니다. $\mathbb{Q}$ 위의 타원곡선 $y^2 = x^3 + 1$과 직선 $y = 0$에서 $h = X^3 + 1 = (X + 1)(X^2 - X + 1)$입니다. $X^2 - X + 1$은 유리수(실수)에서 값이 $\bigl(x - \frac{1}{2}\bigr)^2 + \frac{3}{4} > 0$이므로 만나는 점은 $(-1, 0)$ 하나이고, $h'(-1) = 3 \ne 0$이므로 $-1$은 중근이 아닙니다. (2)를 쓰려면 근을 둘 알거나 중근을 하나 알아야 합니다.
:::
