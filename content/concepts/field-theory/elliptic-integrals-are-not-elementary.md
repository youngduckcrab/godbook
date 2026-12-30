---
title: 제1종 타원적분은 초등적이 아니다
title_en: Elliptic Integrals of the First Kind Are Not Elementary
aliases: [타원적분, 제1종 타원적분, 렘니스케이트의 호의 길이, 초등적이 아닌 제곱근의 적분, elliptic integral of the first kind, lemniscate integral, nonelementary elliptic integral]
kind: theorem
field: field-theory
msc: ["12H05", "33E05"]
level: undergrad
summary: P 가 제곱 인수가 없는 3차 이상의 다항식이면 1/√P 의 원시함수는 초등함수가 아니다. 1/√(1+x⁴), 1/√(1−x⁴), 르장드르의 꼴의 제1종 타원적분이 그 예이다. 삼차식 x³+ax+b 의 제곱근의 역수가 초등적으로 적분되는 것은 정확히 4a³+27b² 이 0 일 때이다.
requires: [integrals-with-a-square-root, square-root-field-of-a-polynomial, expansions-of-a-square-root-field, liouville-theorem-on-elementary-integrals, elementary-function-on-a-region, field-of-meromorphic-functions, zero-derivative-on-a-region, complex-derivative, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, algebraically-closed-field, cubic-multiple-root-criterion, multiple-roots-and-derivative, complex-field, real-elementary-function, antiderivative-and-integral-of-power, integrals-of-real-rational-functions, interval, square-root-exists, real-power, natural-logarithm, chain-rule, derivative-rules, intermediate-value-theorem]
proof: full
sources:
  - ref: jaoui-kirby-integration-in-finite-terms
    loc: "1.1절, 식 (2), p. 3; 5.1절, Example 5.4, p. 37"
    checked: original
    note: "출처는 4a³ + 27b² ≠ 0 일 때 삼차식의 제곱근의 역수의 적분이 초등적이 아님을 리우빌이 보였다고 적고, p. 37 에서 더 넓은 함수의 모임에 대해서도 4a³ + 27b² = 0 이 조건이라는 것을 Ritt 의 책을 인용해 적는다. 같은 예의 체비쇼프 적분 ∫ z^p(1 − z)^q dz 는 p, q, p + q 가운데 하나가 정수일 때만 그 모임에 속하며, z = −x⁴ 이나 z = x⁴ 으로 바꾸면 (4)의 (i), (ii)와 예시 '분자가 1 이 아닌 경우'의 적분이 된다. 이 항목은 초등함수에 대해서만, 국소 전개와 다항식 b 의 차수로 증명한다."
  - ref: jaoui-kirby-integration-in-finite-terms
    loc: "5.2절, Corollary 5.7 의 증명, p. 40"
    checked: original
    note: "출처는 진자의 방정식을 풀 때 나오는 적분을 르장드르의 제1종 타원적분이라 부르고, 그것이 초등적일 필요충분조건이 (ω² − h₀)/(2ω²) 가 0 이나 1 인 것(식 (25))임을 리우빌이 보였다고 적는다. (4)의 (iii)은 1/k² 이 이 값인 경우를 상수배로 정리한 꼴이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$P$, $d = \deg P$와 $w$로 $P$의 제곱근을 붙인 체 $L$은 [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 것이고, 국소 전개는 [[expansions-of-a-square-root-field|제곱근을 붙인 체의 국소 전개]]의 것이다. 특히 $P \in \mathbb{C}[z]$는 제곱 인수가 없다. 조건 (R), 곧 무한대에서의 모든 국소 전개 $\varphi$에서 $\operatorname{res}_\varphi\Bigl(\dfrac{Q}{w}\Bigr) = 0$이라는 가정은 [[integrals-with-a-square-root|제곱근이 든 식이 초등적으로 적분될 조건]]의 것이다. 초등적으로 적분된다는 말은 [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]], $\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]], 제한은 [[field-of-meromorphic-functions|유리형 함수의 체]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이다. 실함수의 [[antiderivative-and-integral-of-power|원시함수]]와 [[real-elementary-function|구간 위의 초등함수]]는 그 항목들의 것이고, 열린구간은 [[interval|구간]]의 것이다.

**제1종 타원적분.** $P$의 차수가 $3$이나 $4$일 때, $\dfrac{1}{\sqrt{P}}$의 꼴의 함수의 적분을 **제1종 타원적분**(elliptic integral of the first kind)이라 한다.

다음이 성립한다. (1)–(3)에서 $d \ge 3$이다.

1. (**차수가 작은 분자**) $Q \in \mathbb{C}[z]$, $Q \ne 0$이고 $\deg Q \le d - 2$이며 (R)이 성립하면, $\dfrac{Q}{w}$는 $L$에서 초등적으로 적분되지 않는다. $Q = 1$은 언제나 이 가정을 만족한다. 곧 $\dfrac{1}{w}$은 $L$에서 초등적으로 적분되지 않는다.
2. (영역 위에서) $Q$가 (1)과 같고, $G$가 비어 있지 않은 영역이며 $g : G \to \mathbb{C}$가 $g^2 = P$인 정칙함수라 하자. 비어 있지 않은 어떤 영역 $G_1 \subseteq G$에도 $F' = \dfrac{Q}{g}\Big|_{G_1}$인 $F \in \operatorname{Elem}(G_1)$이 없다.
3. (**실함수**) $Q$가 (1)과 같고 $P$와 $Q$의 계수가 모두 실수라 하자. $I$가 $\mathbb{R}$의 열린집합인 구간이고 모든 $x \in I$에서 $P(x) > 0$이면, $x$에서의 값이 $\dfrac{Q(x)}{\sqrt{P(x)}}$인 함수 $I \to \mathbb{R}$는 $I$ 위의 초등함수인 원시함수를 갖지 않는다.
4. (예) 다음 함수는 적힌 구간 위의 초등함수인 원시함수를 갖지 않는다. 그 구간에 포함되는 어떤 열린구간에서도 그렇다.
   - (i) $\mathbb{R}$에서 $\dfrac{1}{\sqrt{1 + x^4}}$.
   - (ii) $(-1, 1)$에서 $\dfrac{1}{\sqrt{1 - x^4}}$.
   - (iii) $0 < k < 1$일 때 $(-1, 1)$에서 $\dfrac{1}{\sqrt{(1 - x^2)(1 - k^2x^2)}}$.
5. (**삼차식의 경우**) $a, b$가 실수이고 $I$가 $\mathbb{R}$의 열린집합인 구간이며 모든 $x \in I$에서 $x^3 + ax + b > 0$이라 하자. $x$에서의 값이 $\dfrac{1}{\sqrt{x^3 + ax + b}}$인 함수 $I \to \mathbb{R}$가 $I$ 위의 초등함수인 원시함수를 갖는 것은 정확히 $4a^3 + 27b^2 = 0$일 때이다.
:::

:::english
Let $P \in \mathbb{C}[z]$ be squarefree, $d = \deg P$, and let $L$ be the field obtained by adjoining the square root $w$ of $P$. Let (R) be the assumption that $\operatorname{res}_\varphi\Bigl(\dfrac{Q}{w}\Bigr) = 0$ for every local expansion $\varphi$ at infinity.

**Elliptic integrals of the first kind.** When $P$ has degree $3$ or $4$, the integral of a function of the form $\dfrac{1}{\sqrt{P}}$ is called an elliptic integral of the first kind.

The following hold. In (1)–(3), $d \ge 3$.

1. (Numerators of small degree) If $Q \in \mathbb{C}[z]$, $Q \ne 0$, $\deg Q \le d - 2$ and (R) holds, then $\dfrac{Q}{w}$ does not have an elementary integral over $L$. The polynomial $Q = 1$ always satisfies these assumptions. That is, $\dfrac{1}{w}$ does not have an elementary integral over $L$.
2. (On a region) Let $Q$ be as in (1), let $G$ be a nonempty region and $g : G \to \mathbb{C}$ a holomorphic function with $g^2 = P$. On no nonempty region $G_1 \subseteq G$ is there an $F \in \operatorname{Elem}(G_1)$ with $F' = \dfrac{Q}{g}\Big|_{G_1}$.
3. (Real functions) Let $Q$ be as in (1) and suppose all coefficients of $P$ and $Q$ are real. If $I$ is an interval that is an open subset of $\mathbb{R}$ and $P(x) > 0$ for all $x \in I$, then the function $I \to \mathbb{R}$ with value $\dfrac{Q(x)}{\sqrt{P(x)}}$ at $x$ has no antiderivative that is an elementary function on $I$.
4. (Examples) The following functions have no antiderivative that is an elementary function on the stated interval. The same holds on every open interval contained in it.
   - (i) $\dfrac{1}{\sqrt{1 + x^4}}$ on $\mathbb{R}$.
   - (ii) $\dfrac{1}{\sqrt{1 - x^4}}$ on $(-1, 1)$.
   - (iii) $\dfrac{1}{\sqrt{(1 - x^2)(1 - k^2x^2)}}$ on $(-1, 1)$, where $0 < k < 1$.
5. (The cubic case) Let $a, b$ be real numbers and $I$ an interval that is an open subset of $\mathbb{R}$ with $x^3 + ax + b > 0$ for all $x \in I$. The function $I \to \mathbb{R}$ with value $\dfrac{1}{\sqrt{x^3 + ax + b}}$ at $x$ has an antiderivative that is an elementary function on $I$ if and only if $4a^3 + 27b^2 = 0$.
:::

## 직관

$\dfrac{1}{\sqrt{1 - x^2}}$의 원시함수는 $\arcsin x$이고, $\dfrac{1}{\sqrt{1 + x^2}}$의 원시함수는 로그로 쓸 수 있습니다. 근호 안의 차수를 $3$이나 $4$로 올리면 사정이 달라집니다. 진자의 운동이나 여러 곡선의 호의 길이를 구할 때 이런 적분이 나오는데, 이 정리는 답을 익숙한 함수로 쓸 방법이 없다는 것을 증명합니다.

차수 $3$이 경계인 까닭은 무한대에 있습니다. $\dfrac{dz}{\sqrt{P}}$는 유한한 점에서 극이 없습니다. $d \ge 3$이면 무한대에서도 분모가 충분히 커서 극이 없습니다. 극이 어디에도 없으면 로그가 나타날 자리가 없고, 남는 가능성은 $b\sqrt{P}$를 미분해 $\dfrac{1}{\sqrt{P}}$이 되는 것뿐입니다. 그러나 $b$가 $0$이 아닌 상수이기만 해도 미분한 식의 분자는 차수가 $d - 1 \ge 2$이므로 $1$이 될 수 없습니다. $d$가 $2$이면 무한대에 극이 있어서 로그가 나타납니다.

이름이 "타원"인 것은 타원의 호의 길이를 구하는 적분과 같은 무리에 속하기 때문입니다. $y^2 = x^3 + ax + b$로 정하는 타원곡선과도 이 적분으로 이어지지만, 이 항목은 곡선의 점이나 덧셈을 쓰지 않고 적분만 다룹니다.

## 증명

:::idea
앞의 판정에서 다항식 $b$는 $\deg b = \deg Q - d + 1$을 만족해야 하는데, $\deg Q \le d - 2$이면 이 수가 음수이다.
:::

:::hint
(5)에서 중근 $\alpha$가 있으면 $x^3 + ax + b = (x - \alpha)^2(x + 2\alpha)$입니다. $u = \sqrt{x + 2\alpha}$로 두면 $x - \alpha$는 $u$의 어떤 식입니까?
:::

:::proof
**1.** $\deg Q \le d - 2 < d - 1$이므로 [[integrals-with-a-square-root|제곱근이 든 식이 초등적으로 적분될 조건]]의 (3)에 의해 $Q = b'P + \dfrac{1}{2}bP'$인 $b \in \mathbb{C}[z]$가 없다. (R)이 성립하므로 그 항목의 (2)에 의해 $\dfrac{Q}{w}$는 $L$에서 초등적으로 적분되지 않는다.

$Q = 1$이면 $\deg Q = 0 \le d - 2$이다. $d$가 홀수이면 그 항목의 (1)의 (ii)에 의해, $d = 2m$이면 $m \ge 2$이고 $\deg Q = 0 \le m - 2$이므로 (1)의 (iii)에 의해 (R)이 성립한다.

**2와 3.** (1)의 증명에서 본 것처럼 $b$가 없으므로 같은 항목의 (4)와 (5)에서 나온다.

**4.** $Q = 1$로 (3)을 쓴다. 세 경우에 $P$는 차수가 $4$이고 계수가 실수이며, 적힌 구간에서 값이 양수이다. $P$에 제곱 인수가 없다는 것만 확인하면 된다.

- (i) $P = z^4 + 1$이면 $P' = 4z^3$이고 $P - \dfrac{z}{4}P' = 1$이므로 $P$와 $P'$은 서로소이다. [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]]의 (5)의 (iii)에 의해 $P$에 제곱 인수가 없다.
- (ii) $P = 1 - z^4$이면 $P - \dfrac{z}{4}P' = 1$이므로 같다.
- (iii) $P = (1 - z^2)(1 - k^2z^2)$은 상수와 서로 다른 네 일차식 $z - 1$, $z + 1$, $z - \dfrac{1}{k}$, $z + \dfrac{1}{k}$의 곱이다. $|x| < 1$이면 $1 - x^2 > 0$이고 $1 - k^2x^2 > 0$이다.

이 구간에 포함되는 열린구간에서도 $P$의 값이 양수이므로 (3)을 그대로 쓴다.

**5.** $P = z^3 + az + b$라 하자.

먼저 $4a^3 + 27b^2 \ne 0$이라 하자. [[cubic-multiple-root-criterion|삼차식이 중근을 가질 조건]]의 (1)을 체 $\mathbb{C}$에 쓰면 $P$는 $\mathbb{C}$에 중근을 갖지 않는다. $\mathbb{C}$가 [[algebraically-closed-field|대수적으로 닫혀 있으므로]] 상수가 아닌 $q \in \mathbb{C}[z]$로 $q^2 \mid P$이면 $q$의 근이 $P$의 중근이 된다. 따라서 $P$에 제곱 인수가 없고, $d = 3$이므로 (3)에 의해 초등함수인 원시함수가 없다.

$4a^3 + 27b^2 = 0$이라 하자. 같은 항목의 (2)와 (1)을 체 $\mathbb{R}$에 쓰면 실수 $\alpha$가 있어 모든 실수 $x$에서
$$
x^3 + ax + b = (x - \alpha)^2(x + 2\alpha)
$$
이다. $x \in I$에서 이 값이 양수이므로 $x \ne \alpha$이고 $x + 2\alpha > 0$이다. $u(x) = \sqrt{x + 2\alpha}$로 정한 $u : I \to \mathbb{R}$는 값이 양수인 초등함수이고 $u' = \dfrac{1}{2u}$이다([[real-power|양수의 실수 거듭제곱]]의 (3)과 (7), [[chain-rule|연쇄법칙]]). 또 $u^2 - 3\alpha = x - \alpha$이다. $I$가 구간이고 $\alpha \notin I$이므로 $x - \alpha$의 부호는 $I$에서 일정하다. 양수이면 $\varepsilon = 1$, 음수이면 $\varepsilon = -1$로 두면
$$
\begin{aligned}
\frac{1}{\sqrt{x^3 + ax + b}} &= \frac{\varepsilon}{(x - \alpha)\,u} \\
&= \varepsilon\,\frac{2u'}{u^2 - 3\alpha}
\end{aligned}
$$
이다. 그러므로 다음 $H : I \to \mathbb{R}$에서 $H' = \dfrac{2u'}{u^2 - 3\alpha}$임을 보이면 $\varepsilon H$가 구하는 원시함수이다.

- $\alpha = 0$이면 $H = -\dfrac{2}{u}$이고 $H' = \dfrac{2u'}{u^2}$이다.
- $\alpha > 0$이면 $q = \sqrt{3\alpha}$로 두고 $H = \dfrac{1}{q}\ln\left|\dfrac{u - q}{u + q}\right|$라 한다. $u^2 - q^2 = x - \alpha \ne 0$이므로 $u \ne q$이고, $u + q > 0$이다. $u - q$의 부호는 $x - \alpha$의 부호와 같아 일정하므로 $\left|\dfrac{u - q}{u + q}\right|$는 $\dfrac{u - q}{u + q}$이거나 $\dfrac{q - u}{u + q}$이고, 어느 쪽이든 로그의 도함수는
  $$
  \begin{aligned}
  H' &= \frac{1}{q}\Bigl(\frac{u'}{u - q} - \frac{u'}{u + q}\Bigr) \\
  &= \frac{2u'}{u^2 - q^2}
  \end{aligned}
  $$
  를 준다.
- $\alpha < 0$이면 $q = \sqrt{-3\alpha}$로 두고 $H = \dfrac{2}{q}\arctan\dfrac{u}{q}$라 한다. [[integrals-of-real-rational-functions|아크탄젠트와 실계수 유리함수의 원시함수]]의 (1)의 (iii)에 의해 $H' = \dfrac{2}{q} \cdot \dfrac{u'/q}{1 + u^2/q^2} = \dfrac{2u'}{u^2 + q^2}$이다.

구간 위의 초등함수의 (2)와 (4)에 의해 세 $H$는 모두 $I$ 위의 초등함수이다.
:::

## 예시와 반례

:::example[렘니스케이트의 호의 길이]
렘니스케이트 $(x^2 + y^2)^2 = x^2 - y^2$의 제1사분면의 부분은 원점까지의 거리 $\rho$로
$$
\begin{aligned}
x &= \sqrt{\frac{\rho^2 + \rho^4}{2}}, \\
y &= \sqrt{\frac{\rho^2 - \rho^4}{2}}
\end{aligned}
$$
($0 < \rho < 1$)로 나타낼 수 있습니다. 미분해서 더하면 $x'(\rho)^2 + y'(\rho)^2 = \dfrac{1}{1 - \rho^4}$이므로 호의 길이는 $\dfrac{1}{\sqrt{1 - \rho^4}}$을 적분한 것입니다. (4)의 (ii)에 의해 이 길이는 $\rho$의 초등함수로 쓸 수 없습니다.
:::

:::example[분자가 1 이 아닌 경우]
$P = z^4 + 1$, $Q = z^2$이면 $\deg Q = 2 = d - 2$이고, $P$와 $Q$가 짝함수이며 $m = 2$이므로 (R)이 성립합니다. 따라서 $\dfrac{x^2}{\sqrt{1 + x^4}}$도 초등함수인 원시함수를 갖지 않습니다.
:::

:::counterexample[중근이 있으면 차수가 3 이어도 초등적이다]
$x > 1$에서
$$
\begin{aligned}
&\frac{1}{\sqrt{(x - 1)^2(x + 1)}} \\
&\quad = \frac{1}{(x - 1)\sqrt{x + 1}}
\end{aligned}
$$
의 원시함수로
$$
\frac{1}{\sqrt{2}}\ln\frac{\sqrt{x + 1} - \sqrt{2}}{\sqrt{x + 1} + \sqrt{2}}
$$
가 있습니다. $P$에 제곱 인수가 없다는 가정을 뺄 수 없습니다.
:::

:::counterexample[근호 안의 차수가 높아도 분자에 따라 초등적일 수 있다]
(1)에서 $\deg Q \le d - 2$라는 가정을 빼면 거짓입니다. $\dfrac{2x^3}{\sqrt{1 + x^4}}$의 원시함수는 $\sqrt{1 + x^4}$입니다. (R)을 빼도 거짓입니다. $\dfrac{x}{\sqrt{1 + x^4}}$의 원시함수는 $\dfrac{1}{2}\ln\bigl(x^2 + \sqrt{1 + x^4}\bigr)$입니다.
:::

## 확인 질문

:::check[1/√(1 − x²) 에는 왜 이 정리를 쓸 수 없는가?]
$d = 2$이기 때문입니다. 무한대의 국소 전개에서 $\operatorname{ord}_\varphi\Bigl(\dfrac{1}{w}\Bigr) + \nu = m - 2 = -1$이라 유수가 $0$이 아니고, 로그가 나타날 수 있습니다. 실제로 원시함수 $\arcsin x$는 복소수를 쓰면 로그로 쓸 수 있는 초등함수입니다.
:::

:::check[x³ − 3x + 2 의 제곱근의 역수는 x > 1 에서 초등적으로 적분되는가?]
$a = -3$, $b = 2$이면 $4a^3 + 27b^2 = -108 + 108 = 0$이므로 그렇습니다. $x^3 - 3x + 2 = (x - 1)^2(x + 2)$이고 $\alpha = 1$입니다. 원시함수는 $\dfrac{1}{\sqrt{3}}\ln\dfrac{\sqrt{x + 2} - \sqrt{3}}{\sqrt{x + 2} + \sqrt{3}}$입니다.
:::
