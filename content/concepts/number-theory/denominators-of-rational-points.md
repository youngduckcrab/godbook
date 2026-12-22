---
title: 유리점의 좌표의 분모
title_en: Denominators of the Coordinates of Rational Points
aliases: [유리수점의 분모, 좌표의 분모, denominators of rational points, rational points in the form m/e^2 and n/e^3]
kind: proposition
field: number-theory
msc: ["11G05", "11A41"]
level: undergrad
proof: full
summary: 정수 a, b 에 대한 타원곡선 y² = x³ + ax + b 의 유리수점 (x, y) 에서, 소수 p 가 x 의 분모를 나누는 것은 y 의 분모를 나누는 것과 같고, 그때 x 와 y 에서 p 의 지수는 어떤 자연수 r 에 대하여 −2r 과 −3r 이다. 그래서 좌표는 x = m/e², y = n/e³ 의 기약분수 꼴이고, 한 좌표가 정수이면 다른 좌표도 정수이다.
requires: [prime-number, even-and-odd, greatest-common-divisor, euclids-lemma, common-divisor-divides-gcd, squarefree-number, irrationality-of-square-root-of-nonsquare, order-properties-of-reals, rational-numbers-field, exponent-of-a-prime-in-a-rational-number, elliptic-curve, points-of-an-elliptic-curve, group-law-examples]
sources:
  - ref: mondal-chalil-banerjee-nagell-lutz
    loc: "2절 Proof of the main theorem, Lemma 1, p.3, p-adic value 의 정의 뒤의 문장, p.4"
    checked: original
    note: "출처는 류수가 1 인 허이차 수체 ℚ(√D) 의 정수환 𝒪_K 의 원소를 계수로 하는 곡선에서 p ∣ den(x) 와 p ∣ den(y) 가 동치임을 보이고, 증명에서 두 지수를 2q, 3q 로 얻는다. 이 항목의 (1)은 유리수와 정수에서의 같은 진술이다. 출처는 좌표를 분수로 써서 통분해 비교하고, 이 항목은 합의 지수로 비교한다. 역방향은 출처에 'Converse is also true' 라고만 적혀 있다. p.4 는 p-adic value g_p 를 정의한 뒤 Lemma 1 을 g_p(x) = −2q, g_p(y) = −3q 로 다시 적으며, 이 꼴이 (1)의 지수와 같다."
  - ref: li-mordell-weil
    loc: "2.2절 The Descent Procedure and Height Function on Q, Lemma 2.2.1 의 증명, p.17"
    checked: original
    note: "출처는 점 P 를 (a/d², b/d³) 으로 쓰고 'we can write the coordinates in this form because of the form of the Weierstrass Equation' 이라고 까닭을 적는다. (2)는 이 꼴이 있고 하나뿐이라는 것을 증명한다."
  - ref: stein-elementary-number-theory
    loc: "6.6절 Exercises, 연습문제 6.2, p.146; Answers and Hints, 6장의 2번, p.153"
    checked: original
    note: "예시 '분모가 제곱과 세제곱인 점'의 곡선 y² = x³ − 2 와 점 (3, 5) 는 이 연습문제의 것이다. 출처의 답은 접선의 둘째 교점 (129/100, 383/1000) 이고, 예시의 2·P 는 그 점에서 y 의 부호를 바꾼 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$a$, $b$가 정수이고 $(a, b)$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 [[elliptic-curve|타원곡선]]이라 하자. $E_{a,b}(\mathbb{Q})$와 좌표를 갖는 점은 [[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 것이다. 소수는 [[prime-number|소수]]의 것이고, $0$이 아닌 유리수에서 소수 $p$의 지수와 부분환 $R_p \subseteq \mathbb{Q}$는 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 것이다. $x \notin R_p$인 것은 정확히 $x \ne 0$이고 $x$에서 $p$의 지수가 음수일 때이다. $(x, y)$가 $E_{a,b}(\mathbb{Q})$의 좌표를 갖는 점이라 하자.

1. (소수마다) $p$가 소수라 하자. $x \notin R_p$인 것은 정확히 $y \notin R_p$일 때이다. 이때 $x \ne 0$이고 $y \ne 0$이며, $x$에서 $p$의 지수가 $-2r$이고 $y$에서 $p$의 지수가 $-3r$인 자연수 $r$이 하나 있다.
2. (분모의 꼴)
   $$
   \begin{gathered}
   x = \frac{m}{e^2}, \qquad y = \frac{n}{e^3}, \\
   \gcd(m, e) = \gcd(n, e) = 1
   \end{gathered}
   $$
   인 정수 $m$, $n$과 자연수 $e$가 정확히 한 벌 있다. 여기서 $\gcd$는 [[greatest-common-divisor|최대공약수]]이다.
3. (정수인 좌표) $x$가 정수인 것은 정확히 $y$가 정수일 때이고, 또 정확히 (2)의 $e$가 $1$일 때이다.
:::

:::english
Let $a$, $b$ be integers such that $(a, b)$ is an elliptic curve over the field $\mathbb{Q}$ of rational numbers. The set $E_{a,b}(\mathbb{Q})$ and points with coordinates are as in the entry on the points of an elliptic curve. Primes are as in the entry on primes, and the exponent of a prime $p$ in a nonzero rational number and the subring $R_p \subseteq \mathbb{Q}$ are as in the entry on the exponent of a prime in a rational number. We have $x \notin R_p$ exactly when $x \ne 0$ and the exponent of $p$ in $x$ is negative. Let $(x, y)$ be a point of $E_{a,b}(\mathbb{Q})$ with coordinates.

1. (Prime by prime) Let $p$ be a prime. Then $x \notin R_p$ exactly when $y \notin R_p$. In that case $x \ne 0$ and $y \ne 0$, and there is one natural number $r$ such that the exponent of $p$ in $x$ is $-2r$ and the exponent of $p$ in $y$ is $-3r$.
2. (Form of the denominators) There is exactly one triple of integers $m$, $n$ and a natural number $e$ with
   $$
   \begin{gathered}
   x = \frac{m}{e^2}, \qquad y = \frac{n}{e^3}, \\
   \gcd(m, e) = \gcd(n, e) = 1.
   \end{gathered}
   $$
   Here $\gcd$ is the greatest common divisor.
3. (Integral coordinates) $x$ is an integer exactly when $y$ is an integer, and also exactly when the $e$ of (2) is $1$.
:::

## 직관

$x$의 분모에 소수 $p$가 있으면 $x^3$의 분모에는 $p$가 세 배로 들어 있습니다. 정수 $a$, $b$로 만든 $ax + b$의 분모에는 $p$가 $x$의 분모보다 많이 들어 있을 수 없으므로, $x^3 + ax + b$의 분모에 있는 $p$의 개수는 $x^3$이 혼자 정합니다. 그런데 이것이 $y^2$이므로 그 개수는 짝수입니다. 세 배가 짝수이면 원래 수도 짝수이므로, $x$의 분모에는 $p$가 $2r$개, $y$의 분모에는 $3r$개 들어 있습니다.

모든 소수를 모으면 $x$의 분모는 제곱 $e^2$이고 $y$의 분모는 같은 $e$의 세제곱 $e^3$입니다. 분모를 결정하는 수가 좌표마다 따로 있는 것이 아니라 점마다 $e$ 하나가 있습니다. 계수 $a$, $b$가 정수라는 가정은 $ax + b$의 분모를 억제하는 데 쓰입니다.

## 증명

:::idea
$x$에서 $p$의 지수가 음수이면 $x^3$의 지수가 $ax + b$의 지수보다 작아서 $y^2$의 지수를 혼자 정한다. 이 사실을 소수마다 쓴 뒤, 분모에서 소수의 지수가 모두 짝수인지로 제곱을 판정해 (2)를 얻는다.
:::

:::hint
$x$에서 $p$의 지수가 $-k$($k \ge 1$)이면 $x^3$과 $ax + b$에서 $p$의 지수는 각각 얼마이거나 얼마 이상인가요?
:::

:::hint
(2)에서는 $x$와 $y$를 기약분수 꼴로 쓰고, 두 분모에서 소수 $p$의 지수를 비교합니다.
:::

:::proof
아래에서 "지수 항목"은 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]이다.

**(1)의 증명.** $x \notin R_p$라 하고, $x$에서 $p$의 지수를 $-k$($k \ge 1$)라 하자. 정수는 $R_p$의 원소이고 $p^kx \in R_p$이므로 $p^k(ax + b) = a(p^kx) + p^kb$는 지수 항목의 (7)의 (i), (ii), (iv)에 의해 $R_p$의 원소이다. 따라서 $ax + b$는 $0$이거나, 지수 항목의 (3)의 (i)에 의해 $ax + b$에서 $p$의 지수가 $-k$ 이상이다. 한편 지수 항목의 (3)의 (iii)에 의해 $x^3$에서 $p$의 지수는 $-3k$이고 $-3k < -k$이다. $ax + b = 0$이면 $y^2 = x^3$이고, 아니면 지수 항목의 (4)의 (ii)를 쓸 수 있으므로, 어느 경우에나
$$
y^2 = x^3 + (ax + b)
$$
은 $0$이 아니고 $y^2$에서 $p$의 지수는 $-3k$이다. 그러므로 $y \ne 0$이고, $y$에서 $p$의 지수를 $l$이라 하면 $2l = -3k$이다. $k = -2l - 2k = 2(-l - k)$이므로 $k$는 [[even-and-odd|짝수]]이다. $k = 2r$로 두면 $r$은 자연수이고 $l = -3r$이다. $r$은 $x$에서 $p$의 지수로 정해지므로 하나뿐이다. 특히 $l < 0$이므로 $y \notin R_p$이다.

거꾸로 $x \in R_p$이면 $y^2 = x^3 + ax + b \in R_p$이다. $y \ne 0$이고 $y$에서 $p$의 지수가 음수라면 $y^2$에서 $p$의 지수도 음수가 되어 어긋난다. 따라서 $y \in R_p$이다.

**(2)의 증명.** $x = m/d$, $y = n/c$를 유리수체의 (2)의 기약분수 꼴이라 하자. $d$, $c$는 자연수이고 $\gcd(m, d) = \gcd(n, c) = 1$이다. $p$를 소수라 하자. 지수 항목의 (2)의 (iii)에 의해, $x \ne 0$일 때 $p \mid d$인 것은 정확히 $x \notin R_p$일 때이고 그때 $d$에서 $p$의 지수는 $x$에서 $p$의 지수에 $-1$을 곱한 것이다. $x = 0$이면 $d = 1$이고 $x \in R_p$이므로 이때도 $p \mid d$인 것은 정확히 $x \notin R_p$일 때이다. $y$와 $c$도 같다. 그러므로 (1)에 의해

- $x \in R_p$이면 $d$와 $c$에서 $p$의 지수는 모두 $0$이고,
- $x \notin R_p$이면 (1)의 $r$에 대하여 $d$에서 $p$의 지수는 $2r$, $c$에서 $p$의 지수는 $3r$이다.

모든 소수 $p$에서 $d$의 지수가 짝수이므로 지수 항목의 (6)의 (i)에 의해 $d = e^2$인 자연수 $e$가 있다([[irrationality-of-square-root-of-nonsquare|제곱수]]). 지수 항목의 (3)의 (iii)에 의해 $e$에서 $p$의 지수는 앞의 두 경우에 각각 $0$과 $r$이다. 따라서 $e^3$과 $c$에서 $p$의 지수는 모든 소수 $p$에서 같고, $e^3/c$와 $c/e^3$에서 $p$의 지수는 모두 $0$이다. 지수 항목의 (5)의 (i)에 의해 두 수는 모두 양의 정수이고 곱이 $1$이므로 $c = e^3$이다. $\gcd(m, e)$는 $m$과 $e^2 = d$를 나누고 $\gcd(n, e)$는 $n$과 $e^3 = c$를 나누므로, [[common-divisor-divides-gcd|공약수는 최대공약수를 나눈다]]의 1에 의해 둘 다 $1$이다.

하나뿐임을 보이자. $x = m'/e'^2$, $y = n'/e'^3$도 이런 꼴이라 하자. $\gcd(m', e'^2) \ge 2$라면 [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $m'$과 $e'^2$을 모두 나누는 소수 $q$가 있고, [[euclids-lemma|유클리드 보조정리]]에 의해 $q \mid e'$이 되어 $\gcd(m', e') = 1$에 어긋난다. 따라서 $x = m'/e'^2$은 기약분수 꼴이고, 유리수체의 (2)의 (iii)에 의해 $m' = m$, $e'^2 = e^2$이다. $e$와 $e'$은 양수이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (7)의 (iv)에 의해 $e' = e$이고, $n' = e^3y = n$이다.

**(3)의 증명.** 지수 항목의 (7)의 (iv)에 의해 $x$가 정수인 것은 정확히 모든 소수 $p$에서 $x \in R_p$일 때이고, $y$도 그렇다. (1)에 의해 두 조건은 같다. $e = 1$이면 $x = m$은 정수이다. $x$가 정수이면 $x = x/1$이 기약분수 꼴이므로 $e^2 = 1$이고 $e = 1$이다.
:::

## 예시와 반례

:::example[분모가 제곱과 세제곱인 점]
$y^2 = x^3 - 2$의 점 $P = (3, 5)$에 대하여 [[group-law-examples|타원곡선의 덧셈의 예]]의 (2)에서
$$
\begin{aligned}
2 \cdot P &= \left(\frac{129}{100},\ -\frac{383}{1000}\right), \\[1ex]
3 \cdot P &= \left(\frac{164323}{29241},\ -\frac{66234835}{5000211}\right)
\end{aligned}
$$
입니다. $100 = 10^2$, $1000 = 10^3$이고 $29241 = 171^2$, $5000211 = 171^3$이므로 (2)의 $e$는 차례로 $10$과 $171 = 3^2 \cdot 19$입니다. $p = 3$에서 $3 \cdot P$의 두 좌표의 지수는 $-4$와 $-6$이고 (1)의 $r$은 $2$입니다.
:::

:::counterexample[계수가 정수가 아닌 곡선 y² = x³ + 1/4]
$a = 0$, $b = \frac14$이면 $(0, \frac12)$은 $y^2 = x^3 + \frac14$의 점입니다. $x$좌표는 정수이지만 $y$좌표는 정수가 아니므로 (3)의 결론이 성립하지 않습니다. $p = 2$에서 $b$의 지수가 $-2$라, $ax + b$의 분모에 있는 $2$를 $x$의 분모로 억제할 수 없습니다.
:::

## 확인 질문

:::check[x = 3/8 이 정수 계수 타원곡선의 유리수점의 x좌표일 수 있는가?]
아닙니다. $\frac38$에서 $2$의 지수는 $-3$으로 홀수입니다. (1)에 의해 유리수점의 $x$좌표에서 소수의 지수가 음수이면 그 지수는 짝수입니다.
:::

:::check[(2)에서 x = 0 이면 e 는 얼마인가?]
$1$입니다. $m = 0$이고 $\gcd(0, e) = e$가 $1$이어야 합니다. 따라서 (3)에 의해 $y$도 정수입니다. 예를 들어 $y^2 = x^3 + x + 1$의 점 $(0, 1)$이 그렇습니다.
:::
