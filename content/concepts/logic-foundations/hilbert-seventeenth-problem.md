---
title: 힐베르트의 열일곱째 문제
title_en: Hilbert's Seventeenth Problem
aliases: [Hilbert's 17th problem, 힐베르트 17번 문제, 아르틴의 정리, 음이 아닌 다항식과 제곱의 합, 유리함수의 제곱의 합, 모츠킨 다항식, Motzkin polynomial, sums of squares, positive semidefinite polynomial]
kind: theorem
proof: full
field: logic-foundations
msc: ["12D15", "03C64", "11E25"]
level: undergrad
summary: "실폐체 위의 다항식이 모든 점에서 0 이상인 것은 정확히 유리함수의 제곱의 합일 때이다. 계수가 부분체에 있으면 그 부분체의 양수를 곱한 제곱의 합으로 쓸 수 있고, 유리수 계수이면 유리수 계수 유리함수의 제곱의 합이 된다. 실계수 한 변수 다항식은 다항식 두 개의 제곱의 합이지만, 모츠킨 다항식은 모든 점에서 0 이상이면서 다항식의 제곱의 합이 아니다."
requires: [finite-set, strong-induction, mathematical-induction, rationals-are-dense, ordered-field, real-closed-field, extending-orders-of-countable-fields, countable-ordered-field-in-a-real-closed-field, quantifier-elimination-for-real-closed-fields, algebraically-closed-field, field, subfield, ring, integral-domain, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, factor-theorem-for-polynomials, rational-numbers-field, polynomial-ring-in-several-variables, substitution-in-several-variables, polynomials-vanishing-everywhere-in-several-variables, properties-of-polynomial-rings-in-several-variables, total-degree-and-homogeneous-polynomials, field-of-fractions, common-denominator-in-field-of-fractions, operations-on-countable-sets, complex-field, sqrt2-is-irrational]
sources:
  - ref: netzer-real-algebraic-geometry
    loc: "1절 Real Algebra and Geometry, Theorem 5 p.2, 그 뒤의 설명과 Theorem 6 과 그 증명 p.3, Theorem 7 과 Theorem 8 p.4, Lemma 12 의 증명 p.5"
    checked: original
    note: "p.3 은 Theorem 5 에서 부등식이 하나도 없는 경우로, 모든 점에서 0 이상인 것과 0 이 아닌 다항식의 제곱을 곱해 다항식의 제곱의 합이 되는 것이 같다고 적고 이것이 힐베르트의 열일곱째 문제라고 한다. K = R 일 때 (1)의 (가)와 (다)이다. 쉬운 방향은 분모가 0 이 되는 점의 집합이 작고 다항식이 연속이라는 것으로 설명한다. 이 항목은 극한 대신 두 점을 잇는 직선 위의 한 변수 다항식을 쓴다. 어려운 방향은 출처와 같은 길이다. 음수가 되는 순서가 유리함수체에 있으면 실폐체에 넣어 옮김 원리로 점을 찾고(Theorem 6), 모든 순서에서 0 이상이면 제곱의 합이라는 것(Theorem 8)을 합친다. 출처는 Theorem 8 과 실폐체에 넣는 것, 옮김 원리를 증명하지 않고 인용한다. 이 항목은 원소를 자연수로 늘어놓을 수 있는 체에서만 순서와 실폐체를 만들므로, 먼저 계수가 정하는 가산 부분체로 옮기고 그 부분체의 양수를 무게로 둔다. p.3 은 모츠킨 다항식이 0 이상이고 다항식의 제곱의 합이 아니라는 것도 적는다. p.5 의 Lemma 12 의 증명은 제곱의 합에서 차수가 가장 높은 부분이 서로 지워지지 않는다는 것을 쓴다. 확인 질문 '0 이 아니고 음이 아닌 다항식의 전체 차수가 홀수일 수 있나요?'와 이어진다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "3절 Real Nullstellensatz, 3.15 와 그 앞의 문단, 그 증명, 각주 10 p.22"
    checked: original
    note: "3.15 는 실폐체 위의 모든 점에서 0 이상인 다항식이 유리함수체의 제곱의 합인지를 묻는 문제이고, 출처는 유리함수체의 순서와 아르틴–랑의 준동형 정리로 증명한다. 이 항목은 그 정리 대신 양화사 제거에서 얻은 옮김 원리를 쓴다. 3.15 앞의 문단은 모츠킨 다항식이 다항식의 제곱의 합이 아니라는 것을 증명한다. 부정원 하나를 0 으로 두어 각 다항식의 꼴을 좁히고 X²Y² 의 계수를 비교한다. (4)의 (ii)의 증명이 같은 길이고, 이 항목은 양수인 무게를 붙인 합까지 다룬다. 출처는 0 이상이라는 것을 산술평균과 기하평균의 부등식에서 얻고, 이 항목은 (4)의 (i)의 등식에서 얻는다. 각주 10 과 본문은 '역사와 맥락' 의 근거이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-24
---

:::statement
$n$은 $0$ 이상인 정수이다. 순서체와 양수, 부분체가 물려받은 순서는 [[ordered-field|순서체]]의 것이고, 실폐체는 [[real-closed-field|실폐체]]의 것이다. 다항식환 $K[X_1, \dots, X_n]$과 상수를 다항식으로 읽는 약속은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]], 값 $f(a)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이다. $K$가 체이면 $K[X_1, \dots, X_n]$은 정역이므로([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) [[field-of-fractions|분수체]]가 있다. 그 분수체를 $K(X_1, \dots, X_n)$으로 쓰고 $K$ 위의 **유리함수체**(field of rational functions)라 한다. 다항식 $p$를 분수체의 (5)의 매장으로 옮긴 원소도 $p$로 쓴다. 이 매장은 단사이므로 두 다항식이 같은 것은 정확히 옮긴 두 원소가 같을 때이다.

$R$이 실폐체이고 $f \in R[X_1, \dots, X_n]$일 때, $f$가 **$R^n$에서 음이 아니다**는 것은 정확히 모든 $a \in R^n$에서 $f(a) \ge 0$일 때이다. 환 $B$의 원소가 **$B$의 제곱의 합**이라는 것은 정확히 어떤 정수 $m \ge 0$과 $B$의 원소 $g_1, \dots, g_m$에 대하여 $g_1^2 + \cdots + g_m^2$과 같을 때이다. $m = 0$인 합은 $0$이다.

1. (부분체의 양수를 무게로 하는 제곱의 합) $R$이 실폐체이고 $K$가 $R$의 [[subfield|부분체]]이며 $f \in K[X_1, \dots, X_n]$이라 하자. 다음 셋은 동치이다.
   - (가) $f$는 $R^n$에서 음이 아니다.
   - (나) 정수 $m \ge 0$, $K$의 양수 $c_1, \dots, c_m$, $g_1, \dots, g_m \in K(X_1, \dots, X_n)$이 있어 $f = c_1 g_1^2 + \cdots + c_m g_m^2$이다.
   - (다) 정수 $m \ge 0$, $K$의 양수 $c_1, \dots, c_m$, $h, p_1, \dots, p_m \in K[X_1, \dots, X_n]$이 있어 $h \ne 0$이고 $h^2 f = c_1 p_1^2 + \cdots + c_m p_m^2$이다.
2. (제곱의 합)
   - (i) (1)에서 $K$의 모든 양수가 $K$의 제곱의 합이면, (나)와 (다)에서 $c_i$를 모두 $1$로 잡을 수 있다. 곧 $f$가 $R^n$에서 음이 아닌 것은 정확히 $f$가 $K(X_1, \dots, X_n)$의 제곱의 합일 때이다.
   - (ii) (아르틴) $R$이 실폐체이면, $f \in R[X_1, \dots, X_n]$이 $R^n$에서 음이 아닌 것은 정확히 $f$가 $R(X_1, \dots, X_n)$의 제곱의 합일 때이다.
   - (iii) (유리수 계수) $f \in \mathbb{Q}[X_1, \dots, X_n]$에 대하여 다음 셋은 동치이다: $f$는 $\mathbb{R}^n$에서 음이 아니다. 모든 $q \in \mathbb{Q}^n$에서 $f(q) \ge 0$이다. $f$는 $\mathbb{Q}(X_1, \dots, X_n)$의 제곱의 합이다.
3. (한 변수) $f$가 [[polynomial-ring|다항식환]] $\mathbb{R}[X]$의 원소이고 모든 실수 $x$에서 $f(x) \ge 0$이면, $f = p^2 + q^2$인 $p, q \in \mathbb{R}[X]$가 있다.
4. (모츠킨 다항식) $R$이 실폐체이고
   $$
   \begin{aligned}
   M = {}&X^4Y^2 + X^2Y^4 \\
   &- 3X^2Y^2 + 1 \in R[X, Y]
   \end{aligned}
   $$
   라 하자.
   - (i) $U = XY(X^2 + Y^2 - 2)$라 하면
     $$
     \begin{aligned}
     &(X^2 + Y^2)^2 M \\
     &\quad = (XU)^2 + (YU)^2 \\
     &\qquad + U^2 + (X^2 - Y^2)^2
     \end{aligned}
     $$
     이다. 따라서 $M$은 $R^2$에서 음이 아니고 $R(X, Y)$의 제곱의 합이다.
   - (ii) $M$은 $R[X, Y]$의 제곱의 합이 아니다. 더 나아가 $R$의 양수 $c_1, \dots, c_m$과 $p_1, \dots, p_m \in R[X, Y]$를 어떻게 잡아도 $c_1 p_1^2 + \cdots + c_m p_m^2$은 $M$이 아니다.
:::

:::english
Let $n \ge 0$ be an integer. For a field $K$, the ring $K[X_1, \dots, X_n]$ is an integral domain; its field of fractions is denoted $K(X_1, \dots, X_n)$ and called the **field of rational functions** over $K$. The image of a polynomial $p$ under the canonical embedding is again written $p$; two polynomials are equal if and only if their images are equal.

For a real closed field $R$, a polynomial $f \in R[X_1, \dots, X_n]$ is **nonnegative on $R^n$** if $f(a) \ge 0$ for all $a \in R^n$. An element of a ring $B$ is a **sum of squares in $B$** if it equals $g_1^2 + \cdots + g_m^2$ for some integer $m \ge 0$ and $g_1, \dots, g_m \in B$. The sum with $m = 0$ is $0$.

1. (Sums of squares weighted by positive elements of a subfield) Let $R$ be a real closed field, $K$ a subfield of $R$ and $f \in K[X_1, \dots, X_n]$. The following are equivalent.
   - (a) $f$ is nonnegative on $R^n$.
   - (b) There are an integer $m \ge 0$, positive elements $c_1, \dots, c_m$ of $K$ and $g_1, \dots, g_m \in K(X_1, \dots, X_n)$ with $f = c_1 g_1^2 + \cdots + c_m g_m^2$.
   - (c) There are an integer $m \ge 0$, positive elements $c_1, \dots, c_m$ of $K$ and $h, p_1, \dots, p_m \in K[X_1, \dots, X_n]$ with $h \ne 0$ and $h^2 f = c_1 p_1^2 + \cdots + c_m p_m^2$.
2. (Sums of squares)
   - (i) If in (1) every positive element of $K$ is a sum of squares in $K$, then all $c_i$ in (b) and (c) can be taken to be $1$. That is, $f$ is nonnegative on $R^n$ if and only if $f$ is a sum of squares in $K(X_1, \dots, X_n)$.
   - (ii) (Artin) If $R$ is a real closed field, then $f \in R[X_1, \dots, X_n]$ is nonnegative on $R^n$ if and only if $f$ is a sum of squares in $R(X_1, \dots, X_n)$.
   - (iii) (Rational coefficients) For $f \in \mathbb{Q}[X_1, \dots, X_n]$ the following are equivalent: $f$ is nonnegative on $\mathbb{R}^n$; $f(q) \ge 0$ for all $q \in \mathbb{Q}^n$; $f$ is a sum of squares in $\mathbb{Q}(X_1, \dots, X_n)$.
3. (One variable) If $f \in \mathbb{R}[X]$ and $f(x) \ge 0$ for all real $x$, then $f = p^2 + q^2$ for some $p, q \in \mathbb{R}[X]$.
4. (The Motzkin polynomial) Let $R$ be a real closed field and
   $$
   \begin{aligned}
   M = {}&X^4Y^2 + X^2Y^4 \\
   &- 3X^2Y^2 + 1 \in R[X, Y].
   \end{aligned}
   $$
   - (i) With $U = XY(X^2 + Y^2 - 2)$,
     $$
     \begin{aligned}
     &(X^2 + Y^2)^2 M \\
     &\quad = (XU)^2 + (YU)^2 \\
     &\qquad + U^2 + (X^2 - Y^2)^2.
     \end{aligned}
     $$
     Hence $M$ is nonnegative on $R^2$ and is a sum of squares in $R(X, Y)$.
   - (ii) $M$ is not a sum of squares in $R[X, Y]$. Moreover, $c_1 p_1^2 + \cdots + c_m p_m^2$ is different from $M$ for all positive elements $c_1, \dots, c_m$ of $R$ and all $p_1, \dots, p_m \in R[X, Y]$.
:::

## 직관

다항식이 제곱의 합으로 쓰여 있으면 음수가 될 수 없다는 것이 한눈에 보입니다. 이 정리는 거꾸로 묻습니다. 모든 점에서 음수가 아닌 다항식에는 늘 이런 식이 있을까요? 다항식의 제곱만 쓰면 없을 수 있고, (4)의 $M$이 그 예입니다. 분모를 허락하면 언제나 있습니다.

(1)의 어려운 쪽은 식을 직접 만들지 않고, 식이 없다면 $f$가 음수인 점이 있다는 것을 보입니다. $f$가 양수를 곱한 제곱의 합이 아니라고 합시다. 그러면 $f$의 계수가 정하는 작은 부분체 위의 유리함수체에 $f$를 음수로 하는 순서를 줄 수 있습니다. 이 순서체에서 원소 $X_1, \dots, X_n$으로 이루어진 열은 $f$에 대입할 수 있는 점이고, 그 점에서 $f$의 값은 $f$ 자신이므로 음수입니다. $R$의 점은 아니지만 어쨌든 $f$가 음수인 점이 하나 생겼습니다.

이 점을 $R$로 가져오는 것이 타르스키의 정리입니다. 유리함수체를 실폐체 안에 넣으면 "$f$의 값이 음수인 점이 있다"가 그 실폐체에서 참입니다. 그러면 $f$의 계수를 함께 갖는 실폐체 $R$에서도 참입니다. 순서를 만드는 일과 실폐체에 넣는 일은 원소를 자연수로 늘어놓을 수 있는 체에서 했으므로, 이렇게 작은 부분체로 내려가서 합니다.

두 실폐체를 견주려면 계수들의 순서가 양쪽에서 같아야 합니다. 그래서 유리함수체의 순서를 만들 때 작은 부분체의 양수를 모두 양수로 해 달라고 함께 요구합니다. 식에 무게 $c_i$가 나타나는 것은 이 요구 때문입니다. $R$에서는 양수가 제곱이므로 무게를 제곱 속에 넣을 수 있습니다.

## 증명

:::idea
(1)의 (가)에서 (다)는 [[extending-orders-of-countable-fields|가산 체의 순서 넓히기]], [[countable-ordered-field-in-a-real-closed-field|가산 순서체를 품는 실폐체]], [[quantifier-elimination-for-real-closed-fields|타르스키의 양화사 제거]]의 옮김 원리를 차례로 쓴다. (다)에서 (가)는 $f$가 음수인 점과 $h$가 $0$이 아닌 점을 잇는 직선 위에서 본다. (3)은 차수에 대한 강한 귀납법이고, (4)의 (ii)는 계수를 비교한다.
:::

:::hint
$K_0$을 $f$의 계수가 정하는 부분체라 합시다. $K_0$의 양수 전체와 $-f$를 모두 양수로 하는 $K_0(X_1, \dots, X_n)$의 순서가 있는 경우와 없는 경우를 나누어 보세요. 없는 경우에는 $-1$을 쓰는 식이 하나 있습니다.
:::

:::hint
순서가 있으면 그 순서체를 실폐체에 넣고, 점 $(X_1, \dots, X_n)$에서 $f$의 값을 계산해 보세요.
:::

:::hint
(4)의 (ii)에서 $M(X, 0) = 1$이고 $M(0, Y) = 1$입니다. 제곱의 합에서는 가장 높은 차수의 항이 서로 지워지지 않으므로 $p_i(X, 0)$과 $p_i(0, Y)$는 상수입니다.
:::

:::proof
**쓰는 사실.** "순서체의 (n)", "실폐체의 (n)", "순서 넓히기의 (n)", "대입의 (n)"은 각각 [[ordered-field|순서체]], [[real-closed-field|실폐체]], [[extending-orders-of-countable-fields|가산 체의 순서 넓히기]], [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (n)이고, $\operatorname{Ps}$는 순서 넓히기의 것이다. 순서체는 순서체의 (2)의 (ii)에 의해 무한집합이다. 양수를 곱한 제곱의 유한 합은 순서체에서 $0$ 이상이고, 그 가운데 $0$이 아닌 제곱이 있으면 양수이다(순서체의 (1)의 (ii), (2)의 (i)). $R[X_1, \dots, X_n]$을 $P$로 쓴다. $K$가 $R$의 부분체이면 대입의 (7)에 의해 $K[X_1, \dots, X_n]$은 $P$의 부분환이고, 값은 어느 쪽에서 계산해도 같다.

**(★) 한 점 가까이의 부호.** $R$이 실폐체이고 $u \in R[Y]$, $t_0 \in R$, $u(t_0) \ne 0$이라 하자. 그러면 $y_0 < t_0 < y_1$인 $y_0, y_1 \in R$이 있어, $y_0 \le t \le y_1$인 모든 $t \in R$에서 $\operatorname{sgn} u(t) = \operatorname{sgn} u(t_0)$이다. 증명: $u \ne 0$이므로 $u$의 근은 유한 개이다([[factor-theorem-for-polynomials|인수 정리]]의 (4)). $t_0$보다 큰 근이 없으면 $y_1 = t_0 + 1$로 두고, 있으면 그 가운데 가장 작은 것을 $e$라 하고(순서체의 (4)의 (ii)) $t_0 < y_1 < e$인 $y_1$을 잡는다(순서체의 (4)의 (i)). $t_0$보다 작은 쪽에서도, 작은 근이 없으면 $y_0 = t_0 - 1$로 두고, 있으면 가장 큰 근과 $t_0$ 사이에서 $y_0$을 잡는다. $\{t : y_0 \le t \le y_1\}$은 사이에 닫혀 있고 $u$의 근을 갖지 않으므로 실폐체의 (3)의 (iii)에 의해 그 위에서 $u$의 부호가 일정하다.

**1의 증명.** $D_K = K[X_1, \dots, X_n]$으로 쓴다.

*(나)와 (다)는 동치이다.* (다)가 성립하면 $h \ne 0$이므로 유리함수체에서 $g_i = p_i h^{-1}$로 두어 $f = \sum_{i=1}^{m} c_i g_i^2$이다. (나)가 성립한다고 하자. $m = 0$이면 $f = 0$이고 $h = 1$로 둔 (다)가 성립한다. $m \ge 1$이면 [[common-denominator-in-field-of-fractions|분수체에서의 공분모]]의 (1)에 의해 $h \in D_K$, $h \ne 0$과 $p_1, \dots, p_m \in D_K$가 있어 유리함수체에서 $h g_i = p_i$이다. 그러면 유리함수체에서 $h^2 f = \sum_{i=1}^{m} c_i p_i^2$이고, 매장이 단사이므로 $D_K$에서도 같은 등식이 성립한다.

*(다)이면 (가)이다.* (다)의 등식이 성립하는데 $f(a) < 0$인 $a \in R^n$이 있다고 하자. $h \ne 0$이고 $R$은 무한 정역이므로 [[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)에 의해 $h(b) \ne 0$인 $b \in R^n$이 있다. 상수를 상수 다항식으로 보내는 $\kappa : R \to R[Y]$와 $l_k = a_k + (b_k - a_k) Y \in R[Y]$에 대하여, 대입의 (4)에 의해 $g$에 $g^{\kappa}(l_1, \dots, l_n)$을 대응시키는 함수 $\lambda : P \to R[Y]$는 환 준동형이다. $t \in R$에서의 [[evaluation-homomorphism|대입 준동형]]은 $\kappa(c)$를 $c$로 보내므로, 대입의 (5)에 의해 $\lambda(g)$에 $t$를 대입한 값은 $g$의 점 $a + t(b - a) = (a_1 + t(b_1 - a_1), \dots, a_n + t(b_n - a_n))$에서의 값이다.

$u = \lambda(f)$, $w = \lambda(h)$라 하자. $u(0) = f(a) < 0$이므로 (★)에 의해 $y_1 > 0$이 있어 $0 \le t \le y_1$이면 $u(t) < 0$이다. $w(1) = h(b) \ne 0$이므로 $w \ne 0$이고 $w$의 근은 유한 개이다. $w$의 양수인 근이 있으면 그 가운데 가장 작은 것을 $e$라 하고 $e$와 $y_1$ 가운데 크지 않은 쪽보다 작은 양수 $t$를, 없으면 $t = y_1$을 잡는다. 그러면 $0 < t \le y_1$이고 $w(t) \ne 0$이다. $a' = a + t(b - a)$로 두면 $f(a') < 0$이고 $h(a') \ne 0$이므로 $h(a')^2 f(a') < 0$이다. 그러나 이 값은 $\sum_{i=1}^{m} c_i p_i(a')^2 \ge 0$과 같다. 모순이다.

*(가)이면 (다)이다.* $f = 0$이면 $h = 1$, $m = 0$으로 충분하다. $f \ne 0$이라 하자.

*설정.* $f$의 $0$이 아닌 계수 전체는 $K$의 유한 부분집합이다. 이것을 포함하는 $R$의 부분체 가운데 가장 작은 것을 $K_0$이라 하면, [[countable-ordered-field-in-a-real-closed-field|가산 순서체를 품는 실폐체]]의 (3)에 의해 $K_0$이 있고 전사 $\mathbb{N} \to K_0$이 있다. $K$도 그 계수들을 포함하는 $R$의 부분체이므로 $K_0 \subseteq K$이다. $K_0$에는 $R$에서 물려받은 순서를 준다. $D = K_0[X_1, \dots, X_n]$, $F = K_0(X_1, \dots, X_n)$이라 하고, $j : D \to F$를 매장, $\sigma : K_0 \to F$를 $c$에 상수 다항식 $c$의 $j$에 의한 상을 대응시키는 함수라 하자. $j$와 $\sigma$는 $1$을 $1$로 보내는 단사인 환 준동형이다. $f \in D$이다.

전사 $\mathbb{N} \to F$가 있다. $C = \sigma(K_0) \cup \{j(X_1), \dots, j(X_n)\}$은 [[operations-on-countable-sets|가산집합의 연산]]의 (2)의 (i), (5), (6)에 의해 가산이다. $C$를 포함하는 $F$의 가장 작은 부분체를 $F_1$이라 하자. $D$의 원소는 상수와 부정원의 곱의 유한 합이므로 $j(D) \subseteq F_1$이고, $F$의 모든 원소는 분수체의 (6)에 의해 $j(p)j(q)^{-1}$($q \ne 0$) 꼴이므로 $F_1 = F$이다. 가산 순서체를 품는 실폐체의 (3)에 의해 전사 $\mathbb{N} \to F$가 있다.

$S = \{\sigma(c) : c \in K_0,\ c > 0\}$이라 하자. $\sigma$가 단사이므로 $0 \notin S$이다. $S$의 원소의 유한 곱은 $K_0$의 양수의 유한 곱의 상이므로 다시 $S$에 속한다($1 \in S$는 빈 곱이다). 따라서 $\operatorname{Ps}_F(S)$의 원소는 $\sum_{i=1}^{m} \sigma(c_i) g_i^2$($c_i$는 $K_0$의 양수, $g_i \in F$) 꼴이다.

*① $-1 \notin \operatorname{Ps}_F(S)$이다.* $-1 = \sum_{i=1}^{m} \sigma(c_i) g_i^2$이라 하자. $-1 \ne 0$이므로 $m \ge 1$이다. 분수체에서의 공분모의 (1)에 의해 $j(d) g_i = j(p_i)$인 $d, p_1, \dots, p_m \in D$, $d \ne 0$이 있고, 양변에 $j(d)^2$을 곱하면 $j$가 단사이므로 $D$에서
$$
d^2 + c_1 p_1^2 + \cdots + c_m p_m^2 = 0
$$
이다. $K_0$은 무한 정역이므로 $d(a) \ne 0$인 $a \in K_0^n$이 있다. $a$를 대입하면 왼쪽은 양수이고 오른쪽은 $0$이다. 모순이다.

*② $-1 \in \operatorname{Ps}_F(S \cup \{-j(f)\})$인 경우.* $j(f) \ne 0$이므로 순서 넓히기의 (1)의 (iv)에 의해 $-1 = x - j(f) y$인 $x, y \in \operatorname{Ps}_F(S)$가 있다. 곧 $j(f) y = 1 + x$이다. ①에 의해 $x \ne -1$이므로 $1 + x \ne 0$이고, 따라서 $y \ne 0$이다. $1 = 1^2 \in \operatorname{Ps}_F(S)$이므로 순서 넓히기의 (1)의 (i)에 의해 $1 + x$, $y^{-1}$과 그 곱 $j(f) = (1 + x) y^{-1}$이 $\operatorname{Ps}_F(S)$에 속한다. 그래서 $K_0$의 양수 $c_i$와 $g_i \in F$에 대하여 $j(f) = \sum_{i=1}^{m} \sigma(c_i) g_i^2$이다. 이것은 $K$ 대신 $K_0$으로 둔 (나)이므로, 앞에서 보인 것에 의해 $K_0$으로 둔 (다)가 성립한다. $K_0 \subseteq K$이고 $K_0$의 양수는 $K$의 양수이며 $D$는 $D_K$의 부분환이므로, 같은 $h$, $p_i$, $c_i$로 $K$에 대한 (다)가 성립한다.

*③ $-1 \notin \operatorname{Ps}_F(S \cup \{-j(f)\})$인 경우.* 이 경우가 일어나지 않음을 보인다. 순서 넓히기의 (3)에 의해 $S \cup \{-j(f)\}$의 원소가 모두 양수인 $F$의 순서가 있다. 그 순서 하나에 가산 순서체를 품는 실폐체의 (1)을 쓰면, $F$를 부분체로 갖고 $F$의 순서를 물려주는 실폐체 $R_1$이 있다.

$\varphi : K_0 \to R$을 포함 함수, $\varphi' : K_0 \to R_1$을 $\varphi'(c) = \sigma(c)$인 함수라 하자. 둘 다 $1$을 $1$로 보내는 환 준동형이다. $\varphi$는 순서를 지킨다. $K_0$에서 $c < d$이면 $\sigma(d) - \sigma(c) = \sigma(d - c) \in S$가 $R_1$에서 양수이므로 $\varphi'$도 순서를 지킨다.

$x = (j(X_1), \dots, j(X_n)) \in R_1^n$이라 하자. $j$를 $R_1$로 가는 함수로 보고 대입의 (6)을 쓰면 $f^{\varphi'}(x) = j(f)$이다. $-j(f)$가 양수이므로 $\operatorname{sgn} f^{\varphi'}(x) = -1$이다. [[quantifier-elimination-for-real-closed-fields|타르스키의 양화사 제거]]의 (6)의 (ii)를 $k = n$, $m = 1$, $f_1 = f$, $v_1 = -1$로 쓰면 $\operatorname{sgn} f^{\varphi}(a) = -1$인 $a \in R^n$이 있다. $f^{\varphi} = f$이므로 $f(a) < 0$이고, 이것은 (가)에 어긋난다.

따라서 ②의 경우만 일어나고 (다)가 성립한다.

**2의 증명.** (i) $c_i = \sum_{l=1}^{m_i} e_{i,l}^2$($e_{i,l} \in K$)이면 $c_i g_i^2 = \sum_{l=1}^{m_i} (e_{i,l} g_i)^2$이고 $c_i p_i^2 = \sum_{l=1}^{m_i} (e_{i,l} p_i)^2$이다. 이것을 (나)와 (다)의 식에 넣으면 무게가 모두 $1$인 식이 된다. 거꾸로 제곱의 합은 모든 $c_i$가 $1$인 (나)의 꼴이므로 (1)에 의해 $f$는 음이 아니다.

(ii) $K = R$로 둔다. $R$의 양수는 실폐체의 (2)의 (i)에 의해 $R$의 원소의 제곱이므로 (i)을 쓸 수 있다.

(iii) $R = \mathbb{R}$, $K = \mathbb{Q}$로 둔다([[rational-numbers-field|유리수체]]의 (1)). 순서체의 (3)에 의해 $\mathbb{Q}$가 물려받은 순서는 보통의 순서이다. 양의 유리수는 자연수 $a$, $b$로 $a/b$로 쓸 수 있고 $a/b = ab \cdot (1/b)^2$은 $(1/b)^2$을 $ab$개 더한 것이므로 $\mathbb{Q}$의 제곱의 합이다. (i)에 의해 첫째와 셋째가 동치이다. 첫째이면 둘째이다. 둘째가 성립하고 첫째가 성립하지 않는다고 하자. $0 \le k \le n$인 정수 $k$에 대하여 "$f(a) < 0$이고 $a_1, \dots, a_k$가 유리수인 $a \in \mathbb{R}^n$이 있다"를 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 0$이면 가정이다. $k < n$이고 그런 $a$가 있다고 하자. $l_{k+1} = Y$이고 $i \ne k + 1$이면 $l_i = a_i$(상수 다항식)로 두고 위의 $\lambda$와 같이 대입하면, $t \in \mathbb{R}$에서의 값이 $f(a_1, \dots, a_k, t, a_{k+2}, \dots, a_n)$인 $u \in \mathbb{R}[Y]$를 얻는다. $u(a_{k+1}) < 0$이므로 (★)에 의해 $y_1 > a_{k+1}$이 있어 $a_{k+1} \le t \le y_1$이면 $u(t) < 0$이다. $a_{k+1} < q < y_1$인 유리수 $q$를 잡아([[rationals-are-dense|유리수의 조밀성]]의 (2)) $a$의 $k + 1$번째 항을 $q$로 바꾸면 $k + 1$에서도 참이다. $k = n$이면 $f(a) < 0$인 $a \in \mathbb{Q}^n$이 있어 둘째에 어긋난다.

**3의 증명.** $f = 0$이면 $p = q = 0$으로 둔다. $f \ne 0$일 때는 $\deg f$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $\deg f = 0$이면 $f$는 양수 $c$의 상수 다항식이고, 실폐체의 (7)의 (i)과 (2)의 (i)에 의해 $c = s^2$인 실수 $s$가 있으므로 $f = s^2 + 0^2$이다. $\deg f \ge 1$이고 작은 차수에서 참이라 하자.

*$f$가 실근 $r$을 갖는 경우.* 인수 정리의 (2)와 (3)에 의해 $f = (X - r) g$이고 $\deg g = \deg f - 1$이다. $g(r) = 0$이다. 아니라면 (★)에 의해 $y_0 < r < y_1$이 있어 $g(y_0)$, $g(r)$, $g(y_1)$의 부호가 같고 $0$이 아니다. 그러면 $f(y_0) = (y_0 - r) g(y_0)$과 $f(y_1) = (y_1 - r) g(y_1)$의 부호가 서로 달라 하나는 음수이고, 가정에 어긋난다. 따라서 $f = (X - r)^2 f_1$인 $f_1 \in \mathbb{R}[X]$가 있고 $f_1 \ne 0$, $\deg f_1 = \deg f - 2$이다. $x \ne r$이면 $(x - r)^2 > 0$이므로 $f_1(x) \ge 0$이다. $f_1(r) < 0$이면 (★)에 의해 $f_1(y_1) < 0$인 $y_1 > r$이 있어 어긋난다. 그래서 모든 실수에서 $f_1$의 값이 $0$ 이상이고, 귀납 가정에 의해 $f_1 = p_1^2 + q_1^2$이다. $p = (X - r) p_1$, $q = (X - r) q_1$이면 된다.

*$f$에 실근이 없는 경우.* $\iota : \mathbb{R} \to \mathbb{C}$를 [[complex-field|복소수체]]의 (2)의 함수라 하자. $\mathbb{C}$는 [[algebraically-closed-field|대수적으로 닫힌 체]]의 (3)의 (i)에 의해 대수적으로 닫혀 있고 $f^{\iota}$은 상수 다항식이 아니므로 $f^{\iota}(z) = 0$인 $z = a + bi$($a$, $b$는 실수)가 있다. $b = 0$이면 $\iota(f(a)) = 0$이 되어 $a$가 $f$의 실근이므로 $b \ne 0$이다. $g = (X - a)^2 + b^2$은 차수가 $2$인 모닉 다항식이고 $g^{\iota}(z) = (bi)^2 + b^2 = 0$이다. [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)에 의해 $f = g f_1 + (r_1 X + r_0)$이다. $z$를 대입하면 $r_1 z + r_0 = 0$이고, 허수부에서 $r_1 b = 0$, 곧 $r_1 = 0$이며, 이어서 $r_0 = 0$이다. 그래서 $f = g f_1$, $f_1 \ne 0$, $\deg f_1 = \deg f - 2$이다. 모든 실수 $x$에서 $g(x) \ge b^2 > 0$이므로 $f_1(x) \ge 0$이고, 귀납 가정에 의해 $f_1 = p_1^2 + q_1^2$이다. 전개하면
$$
\begin{aligned}
&\bigl((X - a)^2 + b^2\bigr)(p_1^2 + q_1^2) \\
&\quad = \bigl((X - a) p_1 - b q_1\bigr)^2 \\
&\qquad + \bigl((X - a) q_1 + b p_1\bigr)^2
\end{aligned}
$$
이므로 $f$는 두 다항식의 제곱의 합이다.

**4의 증명.** (i) $X^2 + Y^2$을 $s$, $X^2Y^2$을 $v$로 쓰자. $M = v(s - 3) + 1$이고 $U^2 = v(s - 2)^2$이며 $(X^2 - Y^2)^2 = s^2 - 4v$이다. 오른쪽은
$$
\begin{aligned}
&(s + 1) v (s - 2)^2 + s^2 - 4v \\
&\quad = v\bigl((s + 1)(s - 2)^2 - 4\bigr) + s^2 \\
&\quad = v(s^3 - 3s^2) + s^2 \\
&\quad = s^2\bigl(v(s - 3) + 1\bigr)
\end{aligned}
$$
로 왼쪽과 같다. $X^2 + Y^2 \ne 0$이므로 이 등식은 $K = R$, $h = X^2 + Y^2$이고 무게가 모두 $1$인 (1)의 (다)이다. (1)에 의해 $M$은 $R^2$에서 음이 아니고, (2)의 (ii)에 의해 $R(X, Y)$의 제곱의 합이다.

(ii) $M = \sum_{i=1}^{m} c_i p_i^2$이라 하자. $M \ne 0$이므로 $m \ge 1$이고, $p_i = 0$인 항을 빼도 되므로 모든 $p_i$가 $0$이 아니라고 하자. 전체 차수 $\operatorname{tdeg}$와 $d$차 동차 부분 $p_{(d)}$는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이다.

*전체 차수는 $3$ 이하이다.* $\operatorname{tdeg} p_i$ 가운데 가장 큰 것을 $e$라 하자. 같은 항목의 (2)에 의해 $(p_i^2)_{(2e)} = \sum_{k=0}^{2e} (p_i)_{(k)} (p_i)_{(2e-k)}$이고, $k \ne e$이면 $k$와 $2e - k$ 가운데 하나가 $e$보다 커서 그 항이 $0$이므로 $(p_i^2)_{(2e)} = \bigl((p_i)_{(e)}\bigr)^2$이다. 따라서 $M_{(2e)} = \sum_{i=1}^{m} c_i \bigl((p_i)_{(e)}\bigr)^2$이다. $\operatorname{tdeg} p_i = e$인 $i$에서 $(p_i)_{(e)} \ne 0$이므로 그 값이 $0$이 아닌 점이 $R^2$에 있고, 그 점에서 오른쪽은 양수이다. 그래서 $M_{(2e)} \ne 0$이고 $2e \le \operatorname{tdeg} M = 6$이다.

*$X$나 $Y$만 나타나는 항이 없다.* $X$를 $T$로, $Y$를 $0$으로 보내는 환 준동형 $R[X, Y] \to R[T]$에 의한 $p_i$의 상을 $q_i$라 하자(대입의 (4)). $\operatorname{coef}_k(q_i)$는 $p_i$의 $X^k$의 계수이고, $M$의 상은 $1$이므로 $1 = \sum_{i=1}^{m} c_i q_i^2$이다. $0$이 아닌 $q_i$의 차수 가운데 가장 큰 것을 $k$라 하자. 오른쪽의 $T^{2k}$의 계수는 $\sum_{i=1}^{m} c_i \operatorname{coef}_k(q_i)^2 > 0$이므로 $k = 0$이다. 따라서 $k \ge 1$이면 어느 $p_i$에서도 $X^k$의 계수는 $0$이다. $X$를 $0$으로, $Y$를 $T$로 보내면 $M$의 상이 역시 $1$이므로, $k \ge 1$이면 $Y^k$의 계수도 $0$이다.

두 사실에서 $p_i$의 계수가 $0$이 아닐 수 있는 단항식은 $1$, $XY$, $X^2Y$, $XY^2$뿐이다. 이 가운데 두 개(같은 것을 두 번 써도 된다)의 곱이 $X^2Y^2$인 것은 $XY \cdot XY$뿐이다. $p_i$의 $XY$의 계수를 $b_i$라 하면 $p_i^2$의 $X^2Y^2$의 계수는 $b_i^2$이다. $M$의 $X^2Y^2$의 계수를 비교하면 $-3 = \sum_{i=1}^{m} c_i b_i^2$이다. 왼쪽은 $R$에서 음수이고 오른쪽은 $0$ 이상이므로 모순이다. 모든 $c_i$가 $1$인 경우가 첫 문장이다.
:::

## 예시와 반례

:::example[모츠킨 다항식의 값]
(4)의 (i)의 등식은 $M$의 값이 언제 $0$인지도 알려 줍니다. $(a, b) \in \mathbb{R}^2$에서 $M(a, b) = 0$이면 오른쪽의 네 제곱의 값이 모두 $0$입니다. $a^2 = b^2$이고 $ab(a^2 + b^2 - 2) = 0$이므로 $a = b = 0$이거나 $a^2 = b^2 = 1$입니다. $M(0, 0) = 1$이므로 앞의 것은 아닙니다. 뒤의 네 점 $(\pm 1, \pm 1)$에서는 $1 + 1 - 3 + 1 = 0$입니다. 그래서 $M$의 가장 작은 값은 $0$이고 정확히 이 네 점에서 그 값을 갖습니다.

$(\tfrac12, 2)$에서 등식을 확인해 봅시다. $a^2 + b^2 = \tfrac{17}{4}$, $a^2b^2 = 1$이므로 $M = \tfrac{17}{4} - 3 + 1 = \tfrac94$이고, 왼쪽은 $\tfrac{289}{16} \cdot \tfrac94 = \tfrac{2601}{64}$입니다. 오른쪽은 $\tfrac{21}{4} \cdot \bigl(\tfrac94\bigr)^2 + \bigl(\tfrac{15}{4}\bigr)^2 = \tfrac{1701}{64} + \tfrac{900}{64} = \tfrac{2601}{64}$로 같습니다.
:::

:::example[한 변수 다항식을 두 제곱으로 쓰기]
$f = X^4 - 2X^3 + 5X^2 - 8X + 4$는 $(X - 1)^2 (X^2 + 4)$이므로 모든 실수에서 $0$ 이상입니다. (3)의 증명을 따라가 봅시다. 실근 $1$이 있으므로 $(X - 1)^2$을 떼면 $X^2 + 4 = X^2 + 2^2$이 남고, 이것은 이미 두 제곱의 합입니다. 양쪽에 $X - 1$을 다시 곱하면
$$
\begin{aligned}
f = {}&\bigl(X(X - 1)\bigr)^2 \\
&+ \bigl(2(X - 1)\bigr)^2
\end{aligned}
$$
입니다. 여기에는 분모가 필요하지 않습니다.
:::

:::counterexample[무게를 없앨 수 없는 부분체]
(2)의 (i)의 가정을 빼면 결론이 깨질 수 있습니다. $K = \{r + s\sqrt{2} : r, s \in \mathbb{Q}\}$는 $\mathbb{R}$의 부분체이고, $n = 0$이라 합시다. 다항식은 모두 상수이고 유리함수체는 $K$를 옮긴 것뿐입니다. 상수 $f = \sqrt{2}$는 양수이므로 음이 아니고, $c_1 = \sqrt{2}$, $g_1 = 1$로 둔 (나)가 성립합니다.

그러나 $\sqrt{2}$는 $K$의 제곱의 합이 아닙니다. $\sqrt{2} = \sum (r_i + s_i\sqrt{2})^2$이라 합시다. $\sqrt{2}$가 유리수가 아니므로([[sqrt2-is-irrational|√2는 무리수이다]]) 양변의 유리수 부분과 $\sqrt{2}$의 계수를 비교하면 $\sum (r_i^2 + 2s_i^2) = 0$이고 $\sum 2 r_i s_i = 1$입니다. 앞의 식에서 모든 $r_i$와 $s_i$가 $0$이고, 이것은 뒤의 식과 어긋납니다. $\mathbb{R}$에서는 $\sqrt{2}$가 제곱이므로 이런 일이 없습니다.
:::

:::counterexample[실폐체가 아닌 순서체의 점만 볼 때]
(1)의 (가)에서 $R^n$의 점 대신 $K^n$의 점만 보면 (다)를 얻지 못할 수 있습니다. $n = 1$이고 $X_1$을 $X$로 씁시다. $F$를 $\mathbb{Q}[Y]$의 분수체라 하고, 분자와 분모의 곱의 최고차계수가 양수인 원소를 양수로 하는 순서를 줍시다. 순서체의 (5)의 두 조건은 최고차계수를 계산해 확인됩니다. $t$를 $Y$의 상이라 하고 $f = (X^2 - t)^2 - 1 \in F[X]$라 합시다.

$x \in F$이면 $f(x) > 0$입니다. $x$를 $p, q \in \mathbb{Q}[Y]$, $q \ne 0$인 분수 $p/q$로 쓰면
$$
f(x) = \frac{(p^2 - Yq^2)^2 - q^4}{q^4}
$$
입니다. $Yq^2$의 차수는 홀수 $2\deg q + 1$이고 $p^2$은 $0$이거나 차수가 짝수이므로, $p^2 - Yq^2$은 $0$이 아니고 차수가 $2\deg q + 1$ 이상입니다. 그래서 분자의 최고차계수는 $(p^2 - Yq^2)^2$의 것과 같은 양수입니다.

그런데 $F$는 $t$를 포함하는 가장 작은 부분체이므로 [[countable-ordered-field-in-a-real-closed-field|가산 순서체를 품는 실폐체]]의 (3)과 (1)에 의해 $F$를 부분체로 갖고 그 순서를 물려주는 실폐체 $R$이 있습니다. $R$에는 $z^2 = t$인 $z$가 있고 $f(z) = -1$입니다. (1)을 $K = F$에 쓰면 $f$는 $F$의 양수를 무게로 하는 $F(X)$의 제곱의 합이 아닙니다. $\mathbb{Q}$에서는 (2)의 (iii)에 의해 이런 일이 일어나지 않습니다.
:::

## 역사와 맥락

Goel, Patil, Verma 의 해설은 힐베르트가 1900년 파리의 국제수학자대회에서 내놓은 스물세 문제 가운데 열일곱째가 이 물음이고, 아르틴이 1927년에 긍정적으로 풀었다고 적고 있습니다. Netzer 의 해설은 아르틴의 해결을 1926년의 일로 적습니다.

Goel, Patil, Verma 의 해설의 각주에 따르면 힐베르트는 1888년에, 두 변수의 6차 실계수 다항식 가운데 평면에서 음이 아니면서 다항식의 제곱의 합이 아닌 것이 있음을 증명했습니다. 두 해설 모두 모츠킨의 구체적인 예가 1967년에야 나왔다고 적고 있습니다.

## 확인 질문

:::check[모츠킨 다항식에 100 을 더하면 다항식의 제곱의 합이 되나요?]
되지 않습니다. $M + 100$은 모든 점에서 $100$ 이상이지만 (4)의 (ii)의 증명이 그대로 통합니다. 전체 차수는 여전히 $6$이고, $Y$나 $X$를 $0$으로 두면 $1$ 대신 상수 $101$이 됩니다. 그래서 각 $p_i$에 나타날 수 있는 단항식은 역시 $1$, $XY$, $X^2Y$, $XY^2$뿐이고, $X^2Y^2$의 계수를 비교하면 $-3 = \sum c_i b_i^2$이라는 같은 모순이 나옵니다. (2)의 (ii)에 의해 유리함수의 제곱의 합으로는 쓸 수 있습니다.
:::

:::check[0 이 아니고 음이 아닌 다항식의 전체 차수가 홀수일 수 있나요?]
없습니다. $f \ne 0$이 $R^n$에서 음이 아니면 (1)의 (다)에 의해 $h^2 f = \sum c_i p_i^2$입니다. $f \ne 0$이므로 $0$이 아닌 $p_i$가 있습니다. (4)의 (ii)의 증명에서 본 것처럼 가장 높은 동차 부분의 제곱들은 서로 지워지지 않으므로, 오른쪽의 전체 차수는 $p_i$의 전체 차수 가운데 가장 큰 것의 두 배입니다. 왼쪽의 전체 차수는 $h$의 것의 두 배와 $f$의 것의 합입니다. 따라서 $f$의 전체 차수는 짝수입니다. $n = 0$이면 전체 차수는 $0$입니다.
:::
