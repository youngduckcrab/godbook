---
title: 실폐체
title_en: Real Closed Field
aliases: [real closed field, RCF, 실수적으로 닫힌 체, 다항식의 사잇값 성질, 다항식의 롤 정리, 다항식의 평균값 정리]
kind: definition
field: field-theory
msc: ["12J15", "12D10", "03C64"]
level: undergrad
summary: "다항식의 값이 음수에서 양수로 바뀌면 그 사이에 근이 있는 순서체를 실폐체라 한다. 실폐체에서는 0 이상인 원소가 제곱이고 홀수 차 다항식에 근이 있으며, 다항식에 대한 롤 정리와 평균값 정리, 도함수의 부호와 증가·감소의 관계가 극한 없이 성립한다. 실수체와 실수인 대수적 수 전체는 실폐체이고 유리수체는 아니다."
requires: [finite-set, well-ordered-set, ordered-field, field, subfield, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, formal-derivative, polynomials-and-polynomial-functions, intermediate-value-theorem, algebraic-number, field-of-algebraic-numbers, complex-field, sqrt2-is-irrational]
sources:
  - ref: cohen-mahboubi-real-closed-fields
    loc: "4.1절 Discrete real closed fields and elementary properties, Definition 2 와 ivt, rolle p.16, rolle_weak, mvt p.17; 4.2절 첫 문단 p.18; 7.1절 Theorem 2 p.35, 'Concrete instances of real closed fields' 문단 p.36"
    checked: original
    note: "Definition 2 는 다항식에 대한 사잇값 정리가 성립하는 순서체를 실폐체라 한다. 이 항목의 정의와 같다. 출처의 ivt 는 a ≤ b 이고 0 이 p(a) 와 p(b) 사이에 있을 때(끝점 포함) [a, b] 에 근이 있다는 꼴이고, (1)에서 끝점이 근인 경우를 더하면 같은 말이다. (4)의 롤 정리와 (5)의 평균값 정리는 rolle 과 mvt 이다. 출처는 도함수나 다항식의 근이 구간 안에 있다는 약한 꼴을 먼저 보이고 근의 개수에 대한 귀납법으로 롤 정리를 증명한다. 이 항목은 a 다음에 오는 가장 작은 근을 잡아 이웃한 두 근의 경우로 줄인다. 출처는 자기가 따르는 책의 증명이 이웃한 두 근의 경우만 적는다고 밝힌다. 4.2절의 첫 문단은 근이 없는 구간에서 다항식의 부호가 일정하다는 것이 사잇값 정리에서 바로 나온다고 한다. (3)의 (iii)과 같다. Theorem 2 는 다항식의 사잇값 정리, 홀수 차 다항식에 근이 있고 0 이상인 원소가 제곱이라는 조건, 그리고 i 를 붙인 체가 대수적으로 닫혔다는 조건이 서로 동치라고 증명 없이 적는다. 이 항목은 첫째에서 둘째로 가는 방향만 (2)와 (3)의 (ii)로 증명한다. p.36 은 실수인 대수적 수가 실폐체를 이룬다고 적는다. (7)의 (iii)에 해당한다."
  - ref: netzer-real-algebraic-geometry
    loc: "1절 Real Algebra and Geometry, Definition 1 과 그 뒤 문단 p.1"
    checked: original
    note: "Definition 1 은 −1 의 제곱근이 없고 그것을 붙인 체가 대수적으로 닫힌 체를 실폐체라 한다. 이 항목과 다른 정의이다. 그 뒤 문단은 b − a 가 제곱근을 갖는 것으로 순서를 정한다. (2)의 (ii)와 같은 내용이다."
  - ref: mathlib4-model-theory
    loc: "FieldTheory/IsRealClosed/Basic.lean:46–54(정의), :113–119"
    checked: original
    note: "46–54행은 −1 이 제곱의 합이 아니고, x 와 −x 가운데 하나는 제곱이며, 홀수 차 다항식에 근이 있는 체를 실폐체라 한다. 순서를 자료로 갖지 않는 다른 정의이다. 113–119행은 그런 체에 순서가 주어져 있을 때 0 ≤ x 인 것과 x 가 제곱인 것이 같다는 것이다. (2)의 (i)에 해당한다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "3절 Real Nullstellensatz 의 3.1 (3) Real closed fields, (a), (b), (e) p.18"
    checked: original
    note: "출처는 0 이 아닌 원소들의 제곱의 합이 0 이 되지 않는 체를 real 이라 하고, real 인 진짜 대수적 확대가 없는 real 인 체를 실폐체라 한다. 이 항목과 다른 정의이다. (a)는 홀수 차 다항식에 근이 있다는 것((3)의 (ii))과 순서가 하나뿐이며 제곱 전체가 그 순서를 정한다는 것((2)의 (ii))이고, (b)는 양수의 양의 제곱근이 하나뿐이라는 것이다((2)의 (i)). (e)는 순서체에서 홀수 차 다항식에 근이 있고 양수가 제곱이면 i 를 붙인 체가 대수적으로 닫혀 있다는 정리이고, 이 항목은 증명하지 않는다. ℚ 가 실폐체가 아니고 ℝ 안의 대수적 수 전체가 실폐체라는 예도 적는다((7))."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
순서체와 그 부호 $\operatorname{sgn}$, 양수, 절댓값은 [[ordered-field|순서체]]의 것이다. 다항식환의 부정원은 $Y$로 쓰고, 대입한 값과 근은 [[evaluation-homomorphism|대입 준동형]], 차수와 최고차계수는 [[degree-of-a-polynomial|다항식의 차수]], $f'$은 [[formal-derivative|형식적 도함수]]의 것이다. 극한이나 연속은 쓰지 않는다.

**실폐체.** 순서체 $(R, <)$가 다음 조건을 만족하는 것은 정확히 $(R, <)$가 **실폐체**(real closed field)일 때이다.

- (다항식의 사잇값 성질) $f \in R[Y]$이고 $a, b \in R$이 $a < b$, $f(a) < 0 < f(b)$를 만족하면, $a < c < b$이고 $f(c) = 0$인 $c \in R$가 있다.

순서체 $R$의 부분집합 $I$가 **사이에 닫혀 있다**(order-convex)는 것은 정확히 $x, y \in I$이고 $z \in R$, $x < z < y$이면 $z \in I$일 때이다. $a, b \in R$일 때 $\{y : a < y < b\}$, $\{y : a \le y \le b\}$, $\{y : y < a\}$, $\{y : a < y\}$, $R$ 전체, 원소가 하나인 집합이 모두 사이에 닫혀 있다.

(1)–(6)에서 $(R, <)$는 실폐체이고 $f \in R[Y]$이다.

1. (부호가 다르면 근이 있다) $a < b$이고 $\operatorname{sgn} f(a) \cdot \operatorname{sgn} f(b) = -1$이면 $a < c < b$이고 $f(c) = 0$인 $c \in R$가 있다.
2. (제곱)
   - (i) $x \in R$에 대하여 $x \ge 0$인 것은 정확히 $x = y^2$인 $y \in R$가 있을 때이다. $x \ge 0$이면 $y \ge 0$이고 $y^2 = x$인 $y$는 정확히 하나이다.
   - (ii) (순서는 체가 정한다) 체 $R$의 순서는 $<$ 하나뿐이고, $a < b$인 것은 정확히 $a \ne b$이고 $b - a$가 $R$의 원소의 제곱일 때이다. $R$와 $R_1$이 실폐체이고 $\varphi : R \to R_1$이 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, $a < b$인 것은 정확히 $\varphi(a) < \varphi(b)$일 때이다.
3. (근과 부호)
   - (i) $f$의 차수가 $1$ 이상이면 $B > 0$인 $B \in R$가 있어, $y > B$인 모든 $y$에서 $\operatorname{sgn} f(y)$는 최고차계수의 부호이고 $y < -B$인 모든 $y$에서는 거기에 $(-1)^{\deg f}$을 곱한 것이다.
   - (ii) $\deg f$가 홀수이면 $f$는 $R$에 근을 갖는다.
   - (iii) $I \subseteq R$이 사이에 닫혀 있고 $f$의 근이 $I$에 없으면, 모든 $y \in I$에서 $\operatorname{sgn} f(y)$는 같다.
4. (롤 정리) $a < b$이고 $f(a) = f(b)$이면 $a < c < b$이고 $f'(c) = 0$인 $c \in R$가 있다.
5. (평균값 정리) $a < b$이면 $f(b) - f(a) = (b - a) f'(c)$이고 $a < c < b$인 $c \in R$가 있다.
6. (도함수의 부호와 증가·감소)
   - (i) $a < b$이고 $a < y < b$인 모든 $y$에서 $f'(y) > 0$이면 $f(a) < f(b)$이다. 그런 모든 $y$에서 $f'(y) < 0$이면 $f(a) > f(b)$이다.
   - (ii) $I \subseteq R$이 사이에 닫혀 있고 $f'$의 근이 $I$에 없으며 $I$가 원소를 둘 이상 갖는다고 하자. $I$에서 $f'$의 값이 모두 양수이면 $x < y$인 모든 $x, y \in I$에서 $f(x) < f(y)$이고, 모두 음수이면 $f(x) > f(y)$이다. (3)의 (iii)에 의해 둘 가운데 하나이다. 따라서 $f$의 근은 $I$에 많아야 하나이다.
7. (예)
   - (i) 보통의 순서를 준 $\mathbb{R}$은 실폐체이다.
   - (ii) $\mathbb{Q}$는 실폐체가 아니다.
   - (iii) 실수인 [[algebraic-number|대수적 수]] 전체의 집합은 $\mathbb{R}$의 부분체이고, 물려받은 순서로 실폐체이다.
:::

:::english
Ordered fields, the sign $\operatorname{sgn}$, positive elements and absolute values are those of the entry on ordered fields. The indeterminate is written $Y$, and $f'$ is the formal derivative. Neither limits nor continuity are used.

**Real closed fields.** An ordered field $(R, <)$ is a **real closed field** if and only if it satisfies the following condition.

- (Intermediate value property for polynomials) If $f \in R[Y]$ and $a, b \in R$ satisfy $a < b$ and $f(a) < 0 < f(b)$, then there is $c \in R$ with $a < c < b$ and $f(c) = 0$.

A subset $I$ of an ordered field $R$ is **order-convex** if and only if $x, y \in I$, $z \in R$ and $x < z < y$ imply $z \in I$. For $a, b \in R$ the sets $\{y : a < y < b\}$, $\{y : a \le y \le b\}$, $\{y : y < a\}$, $\{y : a < y\}$, the whole of $R$, and sets with one element are order-convex.

In (1)–(6), $(R, <)$ is a real closed field and $f \in R[Y]$.

1. (Different signs give a root) If $a < b$ and $\operatorname{sgn} f(a) \cdot \operatorname{sgn} f(b) = -1$, then there is $c \in R$ with $a < c < b$ and $f(c) = 0$.
2. (Squares)
   - (i) For $x \in R$ we have $x \ge 0$ if and only if $x = y^2$ for some $y \in R$. If $x \ge 0$, there is exactly one $y \ge 0$ with $y^2 = x$.
   - (ii) (The field determines the order) The field $R$ has no ordering other than $<$, and $a < b$ if and only if $a \ne b$ and $b - a$ is a square in $R$. If $R$ and $R_1$ are real closed fields and $\varphi : R \to R_1$ is a ring homomorphism with $\varphi(1) = 1$, then $a < b$ if and only if $\varphi(a) < \varphi(b)$.
3. (Roots and signs)
   - (i) If $f$ has degree at least $1$, there is $B \in R$ with $B > 0$ such that for all $y > B$ the sign $\operatorname{sgn} f(y)$ is that of the leading coefficient, and for all $y < -B$ it is $(-1)^{\deg f}$ times that sign.
   - (ii) If $\deg f$ is odd, then $f$ has a root in $R$.
   - (iii) If $I \subseteq R$ is order-convex and contains no root of $f$, then $\operatorname{sgn} f(y)$ is the same for all $y \in I$.
4. (Rolle's theorem) If $a < b$ and $f(a) = f(b)$, then there is $c \in R$ with $a < c < b$ and $f'(c) = 0$.
5. (Mean value theorem) If $a < b$, then there is $c \in R$ with $a < c < b$ and $f(b) - f(a) = (b - a) f'(c)$.
6. (Sign of the derivative and monotonicity)
   - (i) If $a < b$ and $f'(y) > 0$ for all $y$ with $a < y < b$, then $f(a) < f(b)$. If $f'(y) < 0$ for all such $y$, then $f(a) > f(b)$.
   - (ii) Let $I \subseteq R$ be order-convex with at least two elements and without roots of $f'$. If all values of $f'$ on $I$ are positive, then $f(x) < f(y)$ for all $x, y \in I$ with $x < y$; if they are all negative, then $f(x) > f(y)$. By (3)(iii) one of the two cases holds. Hence $I$ contains at most one root of $f$.
7. (Examples)
   - (i) $\mathbb{R}$ with the usual order is a real closed field.
   - (ii) $\mathbb{Q}$ is not a real closed field.
   - (iii) The set of all real algebraic numbers is a subfield of $\mathbb{R}$, and with the inherited order it is a real closed field.
:::

## 직관

실수에서 다항함수의 그래프는 끊어지지 않아서, $x$축 아래에서 위로 가려면 축을 지나야 합니다. 그 까닭은 실수의 최소상계 성질입니다. 그런데 다항식의 근과 부호를 다룰 때 실제로 쓰는 것은 최소상계 성질 전체가 아니라 "부호가 바뀌면 근이 있다"는 결론뿐일 때가 많습니다. 실폐체는 이 결론만 조건으로 남긴 순서체입니다.

조건 하나로 여러 가지가 따라옵니다. 양수 $x$에서 $Y^2 - x$는 $0$에서 음수이고 멀리서 양수이므로 근이 있습니다. 그래서 양수는 제곱이고, 순서는 체의 곱셈만 보고도 알 수 있습니다. 홀수 차 다항식은 양쪽 끝에서 부호가 다르므로 근이 있습니다.

롤 정리도 극한 없이 증명합니다. 이웃한 두 근 $a$, $b$ 사이에서 $f$는 $(Y - a)^m (Y - b)^n q$ 꼴이고 $q$의 부호는 바뀌지 않습니다. 도함수에서 $(Y - a)^{m-1}(Y - b)^{n-1}$을 떼어 내고 남은 다항식은 $a$와 $b$에서 부호가 서로 반대입니다. 그래서 사잇값 성질이 도함수의 근을 줍니다.

"사이에 닫혀 있다"는 구간의 끝점을 말하지 않는 정의입니다. 실폐체에서는 최소상계 성질이 없을 수 있어서, 사이에 닫힌 집합이 끝점을 갖는 구간의 꼴이 아닐 수 있습니다. (3)과 (6)은 그런 집합에서도 성립합니다.

## 증명

:::idea
(1)–(3)은 사잇값 성질을 $f$, $-f$, $Y^2 - x$에 쓴다. (4)는 $a$ 다음에 오는 가장 작은 근 $b_1$을 잡고, $f - f(a)$에서 $Y - a$와 $Y - b_1$의 거듭제곱을 모두 떼어 낸다. (5)는 일차식을 빼서 (4)로 옮기고, (6)은 (5)의 등식의 부호를 읽는다.
:::

:::hint
$x > 0$이면 $(1 + x)^2 - x = 1 + x + x^2 > 0$입니다.
:::

:::hint
$g = (Y - a)^m (Y - b)^n q$이면 $g'$은 $(Y - a)^{m-1}(Y - b)^{n-1}$에 $m(Y - b)q + n(Y - a)q + (Y - a)(Y - b)q'$을 곱한 것입니다. 이 식에 $a$와 $b$를 넣어 보세요.
:::

:::proof
**쓰는 사실.** "순서체의 (n)"은 [[ordered-field|순서체]]의 (n), "도함수의 (n)"은 [[formal-derivative|형식적 도함수]]의 (n), "인수 정리의 (n)"은 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (n)이다. 자연수 $m$과 $x \in R$에 대하여 정수배 $m \cdot x$를 $mx$로 줄여 쓴다. $mx = (m \cdot 1)x$이고 $m \cdot 1 > 0$이므로(순서체의 (2)의 (ii)) $\operatorname{sgn}(mx) = \operatorname{sgn} x$이다(순서체의 (6)의 (ii)).

**1의 증명.** $f(a) < 0 < f(b)$이면 정의이다. $f(b) < 0 < f(a)$이면 $-f$에 정의를 쓴다. $-f$의 근은 $f$의 근이다.

**2의 증명.** (i) $x = y^2$이면 순서체의 (2)에 의해 $x \ge 0$이다. $x > 0$이라 하고 $f = Y^2 - x$로 둔다. $f(0) = -x < 0$이고 $f(1 + x) = 1 + x + x^2 > 0$이며 $0 < 1 + x$이므로 $0 < y$이고 $y^2 = x$인 $y$가 있다. $x = 0$이면 $y = 0$이다. $0 \le y < z$이면 순서체의 (1)의 (v)에 의해 $y^2 < z^2$이므로 $0$ 이상인 $y$는 하나뿐이다.

(ii) $a < b$인 것은 정확히 $b - a > 0$일 때이고, (i)에 의해 정확히 $b - a$가 $0$이 아닌 제곱일 때이다. 이제 $<_1$도 체 $R$의 순서라 하자. $a < b$이면 $b - a$는 $0$이 아닌 제곱이므로 순서체의 (2)의 (i)을 $<_1$에 써서 $a <_1 b$이다. $a < b$가 아니면 $a = b$이거나 $b < a$이고, $b < a$이면 $b <_1 a$이므로, 어느 쪽이든 $a <_1 b$가 아니다. 따라서 두 순서는 같다. $\varphi$에 대해서는, $R_1$의 순서를 $\varphi$로 물려받은 관계가 체 $R$의 순서이므로(순서체의 (9)) $<$와 같다.

**3의 증명.** (i)은 순서체의 (8)이다. 거기의 $B$는 $1$ 이상이다.

(ii) $\deg f$가 홀수이면 (i)에 의해 $\operatorname{sgn} f(B + 1)$과 $\operatorname{sgn} f(-B - 1)$의 곱은 $-1$이다. $-B - 1 < B + 1$이므로 (1)에 의해 근이 있다.

(iii) $x, y \in I$, $x < y$에서 $\operatorname{sgn} f(x) \ne \operatorname{sgn} f(y)$라 하자. 둘 다 $0$이 아니므로 곱이 $-1$이고, (1)에 의해 $x < c < y$인 근 $c$가 있다. $I$가 사이에 닫혀 있으므로 $c \in I$이고, 이것은 가정에 어긋난다.

**4의 증명.** $g = f - f(a)$로 둔다. $g(a) = g(b) = 0$이고 도함수의 (1), (2)에 의해 $g' = f'$이다. $g = 0$이면 $g' = 0$이고 순서체의 (4)의 (i)에 의해 $a < c < b$인 $c$가 있으므로 끝난다.

$g \ne 0$이라 하자. 인수 정리의 (4)에 의해 $g$의 근은 유한 개이다. $\{y : g(y) = 0,\ a < y \le b\}$는 $b$를 원소로 갖는 유한집합이므로 [[well-ordered-set|정렬집합]]의 (7)의 (iii)에 의해 최소 원소 $b_1$이 있다. $a < b_1 \le b$이고, $a < y < b_1$인 $g$의 근 $y$는 없다.

*인수를 모두 떼어 내기.* $h \in R[Y]$, $h \ne 0$이고 $z \in R$이면 $h = (Y - z)^k h_1$이고 $h_1(z) \ne 0$인 정수 $k \ge 0$과 $h_1 \in R[Y]$가 있다. $(Y - z)^k$가 $h$를 나누면 [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $k \le \deg h$이므로 그런 $k$ 가운데 가장 큰 것이 있고, $h = (Y - z)^k h_1$로 쓰면 $h_1(z) \ne 0$이다. $h_1(z) = 0$이면 인수 정리의 (2)에 의해 $(Y - z)^{k+1}$도 $h$를 나누기 때문이다. $h(z) = 0$이면 $k \ge 1$이다.

이것을 $g$와 $a$에 쓰면 $g = (Y - a)^m p$, $m \ge 1$, $p(a) \ne 0$이다. $0 = g(b_1) = (b_1 - a)^m p(b_1)$이고 $b_1 \ne a$이므로 $p(b_1) = 0$이다. 다시 $p$와 $b_1$에 쓰면 $p = (Y - b_1)^n q$, $n \ge 1$, $q(b_1) \ne 0$이다. $p(a) = (a - b_1)^n q(a) \ne 0$이므로 $q(a) \ne 0$이다. 따라서
$$
g = (Y - a)^m (Y - b_1)^n q
$$
이고 $q$는 $a$에서도 $b_1$에서도 $0$이 아니다. $q$의 근은 $g$의 근이므로 $a < y < b_1$에도 $q$의 근이 없다. $\{y : a \le y \le b_1\}$은 사이에 닫혀 있으므로 (3)의 (iii)에 의해 $\operatorname{sgn} q(a) = \operatorname{sgn} q(b_1)$이다.

도함수의 (3), (4)에 의해
$$
\begin{aligned}
g' &= (Y - a)^{m-1}(Y - b_1)^{n-1} q_1, \\
q_1 &= m(Y - b_1) q + n(Y - a) q \\
&\quad + (Y - a)(Y - b_1) q'
\end{aligned}
$$
이다. $q_1(a) = m(a - b_1) q(a)$이고 $q_1(b_1) = n(b_1 - a) q(b_1)$이다. $a - b_1 < 0 < b_1 - a$이므로 $\operatorname{sgn} q_1(a) = -\operatorname{sgn} q(a)$이고 $\operatorname{sgn} q_1(b_1) = \operatorname{sgn} q(b_1) = \operatorname{sgn} q(a)$이다. 둘의 곱이 $-1$이므로 (1)에 의해 $a < c < b_1$이고 $q_1(c) = 0$인 $c$가 있다. $f'(c) = g'(c) = 0$이고 $a < c < b$이다.

**5의 증명.** $t = (f(b) - f(a))(b - a)^{-1}$이라 하고 $h = f - tY$로 둔다. $h(b) - h(a) = f(b) - f(a) - t(b - a) = 0$이므로 (4)에 의해 $a < c < b$이고 $h'(c) = 0$인 $c$가 있다. $h' = f' - t$이므로 $f'(c) = t$이다.

**6의 증명.** (i) (5)의 $c$에 대하여 $f(b) - f(a) = (b - a)f'(c)$이고 $b - a > 0$이므로 $f(b) - f(a)$의 부호는 $f'(c)$의 부호이다.

(ii) $x < y$이고 $x, y \in I$이면 $x < z < y$인 $z$는 모두 $I$에 속하므로 (i)을 쓴다. $f'$의 근이 $I$에 없으므로 (3)의 (iii)에 의해 $I$에서 $f'$의 값은 모두 양수이거나 모두 음수이다. 어느 쪽이든 $x \ne y$이면 $f(x) \ne f(y)$이므로 근은 많아야 하나이다.

**7의 증명.** (i) $f \in \mathbb{R}[Y]$이면 [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (2)에 의해 $y$에 $f(y)$를 대응시키는 함수는 연속이므로 [[intermediate-value-theorem|사잇값 정리]]의 (3)과 (1)이 사잇값 성질을 준다.

(ii) $f = Y^2 - 2$이면 $f(0) = -2 < 0 < 2 = f(2)$이다. 제곱이 $2$인 유리수는 없으므로([[sqrt2-is-irrational|√2는 무리수이다]]) $f$는 $\mathbb{Q}$에 근이 없다.

(iii) 실수인 대수적 수 전체의 집합을 $R_0$이라 하자. [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)에 의해 $R_0$은 $\mathbb{R}$의 부분체이다. $f \in R_0[Y]$, $a, b \in R_0$, $a < b$, $f(a) < 0 < f(b)$라 하자. (i)에 의해 $a < c < b$이고 $f(c) = 0$인 실수 $c$가 있다. $f$는 두 점에서 부호가 다르므로 상수 다항식이 아니다. $f$의 계수를 [[complex-field|복소수체]]의 $\iota$로 옮긴 다항식은 계수가 대수적 수이고 상수가 아니며 $\iota(c)$를 근으로 가지므로, 대수적 수 전체의 체의 (2)의 (i)에 의해 $c$는 대수적 수이다. 따라서 $c \in R_0$이다.
:::

## 예시와 반례

:::example[이웃한 두 근 사이의 도함수]
$R = \mathbb{Q}$에서도 적을 수 있는 식으로 (4)의 증명을 따라가 봅시다. $g = (Y - 1)^2 (Y - 4)$이고 $a = 1$, $b_1 = 4$라 하면 $m = 2$, $n = 1$, $q = 1$입니다.
$$
\begin{aligned}
q_1 &= 2(Y - 4) + (Y - 1) \\
&= 3Y - 9
\end{aligned}
$$
이므로 $q_1(1) = -6$, $q_1(4) = 3$이고 $q_1$의 근은 $3$입니다. $g' = (Y - 1)(3Y - 9)$이므로 $g'(3) = 0$입니다. $g'$은 $a = 1$에서도 $0$이지만, 롤 정리가 말하는 것은 $1$과 $4$ 사이의 근입니다. $(Y - a)^{m-1}$을 떼어 내는 것은 이 둘을 가르기 위해서입니다.
:::

:::counterexample[유리수체에서 롤 정리]
$\mathbb{Q}$에서 $f = Y^4 - 4Y^2$이라 합시다. $f(0) = f(2) = 0$이고 $f' = 4Y^3 - 8Y = 4Y(Y^2 - 2)$입니다. $f'$의 근은 $\mathbb{R}$에서 $0$, $\sqrt{2}$, $-\sqrt{2}$이고, $0$과 $2$ 사이에 있는 것은 유리수가 아닌 $\sqrt{2}$뿐입니다. 그래서 $\mathbb{Q}$에는 (4)의 $c$가 없습니다. 순서체라는 것만으로는 롤 정리가 나오지 않습니다.
:::

:::remark[다른 정의와의 관계]
실폐체의 정의는 책마다 다릅니다. "$0$ 이상인 원소가 모두 제곱이고 홀수 차 다항식에 근이 있는 순서체"로 정하기도 하고, "$-1$의 제곱근이 없고 그것을 붙이면 대수적으로 닫힌 체가 되는 체"로 정하기도 합니다. Cohen 과 Mahboubi 의 논문은 이 조건들이 다항식의 사잇값 성질과 동치라고 적습니다. 이 항목은 사잇값 성질에서 앞의 조건이 나온다는 것만 (2)와 (3)의 (ii)로 증명했고, 거꾸로 가는 방향은 이 강의에서 쓰지 않습니다.
:::

## 확인 질문

:::check[실폐체에서 Y³ = x 의 해는 x 마다 몇 개인가요?]
정확히 하나입니다. $f = Y^3 - x$는 홀수 차이므로 (3)의 (ii)에 의해 근이 있습니다. 또 $f' = 3Y^2$의 근은 $0$뿐이고 $0$이 아닌 $y$에서 $f'(y) > 0$입니다. 서로 다른 두 근 $y < z$가 있다면 (4)에 의해 그 사이에 $f'$의 근, 곧 $0$이 있어서 $y < 0 < z$입니다. 그러면 $y^3 < 0 < z^3$이므로 둘 다 $x$일 수 없습니다.
:::

:::check[실폐체의 부분체도 물려받은 순서로 실폐체인가요?]
그렇지 않을 수 있습니다. $\mathbb{R}$은 실폐체이고 $\mathbb{Q}$는 그 부분체이지만 (7)의 (ii)에 의해 실폐체가 아닙니다. (7)의 (iii)의 부분체는 실폐체인데, 그 까닭은 계수가 대수적 수인 다항식의 근이 다시 대수적 수여서 사잇값 성질이 주는 근이 부분체를 벗어나지 않는다는 것입니다.
:::
