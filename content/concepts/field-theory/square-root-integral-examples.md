---
title: 제곱근이 든 적분의 예
title_en: Examples of Integrals with Square Roots
aliases: [타원의 호의 길이의 비초등성, √(1+x⁴) 의 적분, √(1+x³) 의 적분, arc length of an ellipse is not elementary, integrals of square roots of polynomials]
kind: proposition
field: field-theory
msc: ["12H05", "33E05"]
level: undergrad
summary: P 가 제곱 인수가 없는 3차 이상의 다항식이고 √P 의 무한대의 유수가 0 이면 √P 의 원시함수는 초등함수가 아니다. √(1+x⁴)과 √(1+x³), 원이 아닌 타원의 호의 길이가 그 예이다. 모양이 비슷하지만 초등적으로 적분되는 식을 함께 적는다.
requires: [integrals-with-a-square-root, elliptic-integrals-are-not-elementary, square-root-field-of-a-polynomial, expansions-of-a-square-root-field, liouville-theorem-on-elementary-integrals, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, coprime-polynomials-and-bezout, real-elementary-function, antiderivative-and-integral-of-power, interval, square-root-exists, real-power, natural-logarithm, chain-rule, derivative-rules, curve-on-a-closed-interval, length-of-a-curve]
proof: full
sources:
  - ref: jaoui-kirby-integration-in-finite-terms
    loc: "5.1절, Example 5.4, p. 37"
    checked: original
    note: "출처는 삼차식의 제곱근의 역수와 체비쇼프 적분 ∫ z^p(1 − z)^q dz 의 예를 든다. 뒤엣것은 z = −x⁴ 이나 z = −x³ 으로 바꾸면 (2)의 두 적분, (4)의 (ii)와 (iii)의 적분, 확인 질문 'x²/√(1 + x⁴) 은 초등적으로 적분되는가?'의 적분이 된다. 이 항목은 제곱근 자체와 타원의 호의 길이의 적분에 같은 판정을 쓰고, 초등적으로 적분되는 이웃을 직접 미분해 확인한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$P$, $d = \deg P$와 $w$로 $P$의 제곱근을 붙인 체 $L$은 [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 것이고, 국소 전개와 $\operatorname{res}_\varphi$는 [[expansions-of-a-square-root-field|제곱근을 붙인 체의 국소 전개]]의 것이다. 특히 $P \in \mathbb{C}[z]$는 제곱 인수가 없다. 초등적으로 적분된다는 말은 [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]], 실함수의 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]], 초등함수는 [[real-elementary-function|구간 위의 초등함수]]의 것이다. 그래프 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], 그 길이는 [[length-of-a-curve|곡선의 길이]]의 것이고, 열린구간은 [[interval|구간]]의 것이다.

다음이 성립한다.

1. (**제곱근 자체**) $d \ge 3$이고 무한대에서의 모든 국소 전개 $\varphi$에서 $\operatorname{res}_\varphi(w) = 0$이면, $w$는 $L$에서 초등적으로 적분되지 않는다. $d$가 홀수이면 유수에 관한 이 가정은 언제나 성립한다.
2. ($\sqrt{1 + x^4}$과 $\sqrt{1 + x^3}$) $\mathbb{R}$에서 $\sqrt{1 + x^4}$과, $\{x \in \mathbb{R} : -1 < x\}$에서 $\sqrt{1 + x^3}$은 그 구간 위의 초등함수인 원시함수를 갖지 않는다.
3. (**타원의 호의 길이**) $0 < k < 1$이고 $u : (-1, 1) \to \mathbb{R}$를 $u(x) = \sqrt{1 - k^2}\,\sqrt{1 - x^2}$으로 정하자. $u$의 그래프는 타원 $x^2 + \dfrac{y^2}{1 - k^2} = 1$의 위쪽 절반에서 양 끝점을 뺀 것이다. $-1 < c < 1$일 때, $c < x < 1$인 $x$에서의 값이 $u|_{[c, x]}$의 그래프 곡선의 길이인 함수 $(c, 1) \to \mathbb{R}$는 $(c, 1)$ 위의 초등함수가 아니다.
4. (**초등적으로 적분되는 이웃**) $\mathbb{R}$에서 다음이 성립한다.
   - (i) $x\sqrt{1 + x^4}$은 $\dfrac{3x^4 + 1}{\sqrt{1 + x^4}}$의 원시함수이다.
   - (ii) $\dfrac{1}{2}\sqrt{1 + x^4}$은 $\dfrac{x^3}{\sqrt{1 + x^4}}$의 원시함수이다.
   - (iii) $\dfrac{1}{2}\ln\bigl(x^2 + \sqrt{1 + x^4}\bigr)$은 $\dfrac{x}{\sqrt{1 + x^4}}$의 원시함수이다.
   - (iv) $\ln\bigl(x + \sqrt{1 + x^2}\bigr)$은 $\dfrac{1}{\sqrt{1 + x^2}}$의 원시함수이고, $\dfrac{1}{2}x\sqrt{1 + x^2} + \dfrac{1}{2}\ln\bigl(x + \sqrt{1 + x^2}\bigr)$은 $\sqrt{1 + x^2}$의 원시함수이다.

   이 원시함수들은 $\mathbb{R}$ 위의 초등함수이다.
:::

:::english
Let $P \in \mathbb{C}[z]$ be squarefree, $d = \deg P$, and let $L$ be the field obtained by adjoining the square root $w$ of $P$. The following hold.

1. (The square root itself) If $d \ge 3$ and $\operatorname{res}_\varphi(w) = 0$ for every local expansion $\varphi$ at infinity, then $w$ does not have an elementary integral over $L$. If $d$ is odd, this assumption on residues always holds.
2. ($\sqrt{1 + x^4}$ and $\sqrt{1 + x^3}$) The functions $\sqrt{1 + x^4}$ on $\mathbb{R}$ and $\sqrt{1 + x^3}$ on $\{x \in \mathbb{R} : -1 < x\}$ have no antiderivative that is an elementary function on that interval.
3. (Arc length of an ellipse) Let $0 < k < 1$ and define $u : (-1, 1) \to \mathbb{R}$ by $u(x) = \sqrt{1 - k^2}\,\sqrt{1 - x^2}$. The graph of $u$ is the upper half of the ellipse $x^2 + \dfrac{y^2}{1 - k^2} = 1$ without its two endpoints. For $-1 < c < 1$, the function $(c, 1) \to \mathbb{R}$ whose value at $x$ with $c < x < 1$ is the length of the graph curve of $u|_{[c, x]}$ is not an elementary function on $(c, 1)$.
4. (Neighbours with elementary integrals) On $\mathbb{R}$ the following hold.
   - (i) $x\sqrt{1 + x^4}$ is an antiderivative of $\dfrac{3x^4 + 1}{\sqrt{1 + x^4}}$.
   - (ii) $\dfrac{1}{2}\sqrt{1 + x^4}$ is an antiderivative of $\dfrac{x^3}{\sqrt{1 + x^4}}$.
   - (iii) $\dfrac{1}{2}\ln\bigl(x^2 + \sqrt{1 + x^4}\bigr)$ is an antiderivative of $\dfrac{x}{\sqrt{1 + x^4}}$.
   - (iv) $\ln\bigl(x + \sqrt{1 + x^2}\bigr)$ is an antiderivative of $\dfrac{1}{\sqrt{1 + x^2}}$, and $\dfrac{1}{2}x\sqrt{1 + x^2} + \dfrac{1}{2}\ln\bigl(x + \sqrt{1 + x^2}\bigr)$ is an antiderivative of $\sqrt{1 + x^2}$.

   These antiderivatives are elementary functions on $\mathbb{R}$.
:::

## 직관

제곱근이 든 적분은 겉모양만 보고는 풀리는지 알기 어렵습니다. $\dfrac{x}{\sqrt{1 + x^4}}$는 $x^2$을 새 변수로 두면 바로 풀리지만 $\dfrac{1}{\sqrt{1 + x^4}}$과 $\dfrac{x^2}{\sqrt{1 + x^4}}$은 풀리지 않습니다. 앞의 판정을 쓰면 다항식 $b$가 있는지 계산해서 가릴 수 있습니다.

$\sqrt{P}$ 자체를 적분할 때는 $\sqrt{P} = \dfrac{P}{\sqrt{P}}$로 보고 $Q = P$에 판정을 씁니다. 이때 $b$는 일차식이어야 하고, 식을 정리하면 $P$가 $bP'$을 나누게 됩니다. $P$와 $P'$은 공통 인수가 없으므로 $P$가 일차식 $b$를 나누어야 하는데, 차수가 맞지 않습니다.

타원의 둘레에 원의 둘레와 같은 간단한 공식이 없는 까닭도 여기서 일부 드러납니다. 다만 (3)이 말하는 것은 호의 길이가 끝점의 초등함수가 아니라는 것입니다. 둘레라는 수 하나가 어떤 수인지에 관한 말은 아닙니다.

## 증명

:::idea
$Q = P$이면 판정의 $b$는 일차식 $\beta z + \gamma$이고, $(1 - \beta)P = \dfrac{1}{2}bP'$이 된다. $P$와 $P'$이 서로소라는 것과 모순이다.
:::

:::hint
$u' = -\dfrac{\sqrt{1 - k^2}\,x}{\sqrt{1 - x^2}}$일 때 $1 + u'^2$을 통분하면 분자는 무엇입니까?
:::

:::proof
**1.** $w = \dfrac{P}{w}$이므로 $Q = P$로 두고 [[integrals-with-a-square-root|제곱근이 든 식이 초등적으로 적분될 조건]]을 쓴다. 유수에 관한 가정은 그 항목의 (R)이고, $d$가 홀수이면 (1)의 (ii)에 의해 성립한다. $w$가 $L$에서 초등적으로 적분된다고 하면 그 (2)와 (3)에 의해 $P = b'P + \dfrac{1}{2}bP'$이고 $\deg b = d - d + 1 = 1$인 $b \in \mathbb{C}[z]$가 있다. $b = \beta z + \gamma$라 하면 $b' = \beta$이고
$$
(1 - \beta)P = \frac{1}{2}bP'
$$
이다. $d \ge 1$이므로 $bP' \ne 0$이고 $\beta \ne 1$이다. 따라서 $P \mid bP'$이다. [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]]의 (5)의 (iii)에 의해 $P$와 $P'$은 서로소이므로 [[coprime-polynomials-and-bezout|서로소인 다항식]]의 (4)의 (i)에 의해 $P \mid b$이고 $d \le 1$이다. $d \ge 3$에 모순이다.

**2.** 같은 항목의 (5)를 $Q = P$로 쓴다. $\dfrac{P(x)}{\sqrt{P(x)}} = \sqrt{P(x)}$이다.

$P = z^4 + 1$이면 [[elliptic-integrals-are-not-elementary|제1종 타원적분은 초등적이 아니다]]의 (4)의 (i)의 $P$이므로 제곱 인수가 없고($P - \dfrac{z}{4}P' = 1$), $P(-z) = P(z)$, $m = 2$, $\varepsilon = 1$이므로 (1)의 (iv)에 의해 (R)이 성립한다. $P = z^3 + 1$이면 $P - \dfrac{z}{3}P' = 1$이므로 제곱 인수가 없고, $d = 3$이 홀수이므로 (R)이 성립한다. $x > -1$이면 $1 + x^3 > 0$이다. 두 경우에 (1)의 증명에서 본 것처럼 $P = b'P + \dfrac{1}{2}bP'$인 $b$가 없으므로 초등함수인 원시함수가 없다.

**3.** $x \in (-1, 1)$에서 $u'(x) = -\dfrac{\sqrt{1 - k^2}\,x}{\sqrt{1 - x^2}}$이고
$$
\begin{aligned}
1 + u'(x)^2 &= \frac{1 - x^2 + (1 - k^2)x^2}{1 - x^2} \\
&= \frac{1 - k^2x^2}{1 - x^2}
\end{aligned}
$$
이다. $P = (1 - z^2)(1 - k^2z^2)$, $Q = 1 - k^2z^2$으로 두면 $1 - k^2x^2 > 0$이므로
$$
\begin{aligned}
&\sqrt{1 + u'(x)^2} \\
&\quad = \frac{1 - k^2x^2}{\sqrt{(1 - x^2)(1 - k^2x^2)}} \\
&\quad = \frac{Q(x)}{\sqrt{P(x)}}
\end{aligned}
$$
이다. [[length-of-a-curve|곡선의 길이]]의 (8)에 의해 문제의 함수의 $x$에서의 값은 $\int_c^x \sqrt{1 + u'(t)^2}\,dt$이고, 피적분함수가 연속이므로 원시함수와 거듭제곱의 적분의 (2)에 의해 이 함수는 $(c, 1)$에서 $\dfrac{Q(x)}{\sqrt{P(x)}}$의 원시함수이다.

$P$는 앞 항목의 (4)의 (iii)의 것이므로 제곱 인수가 없고 $(-1, 1)$에서 값이 양수이다. $d = 4$, $m = 2$이고 $P(-z) = P(z)$, $Q(-z) = Q(z)$이므로 (R)이 성립하고, $\deg Q = 2 = d - 2$이다. 앞 항목의 (3)에 의해 $\dfrac{Q(x)}{\sqrt{P(x)}}$는 $(c, 1)$ 위의 초등함수인 원시함수를 갖지 않는다.

**4.** $R = \sqrt{1 + x^4}$, $S = \sqrt{1 + x^2}$으로 쓰면 [[real-power|양수의 실수 거듭제곱]]의 (3)과 (7), [[chain-rule|연쇄법칙]]에 의해 $R' = \dfrac{2x^3}{R}$, $S' = \dfrac{x}{S}$이다. (ii)는 첫 식이다. (i)은
$$
\begin{aligned}
(xR)' &= R + \frac{2x^4}{R} \\
&= \frac{(1 + x^4) + 2x^4}{R} = \frac{3x^4 + 1}{R}
\end{aligned}
$$
이다. (iii)에서 $x^2 + R > 0$이고
$$
\begin{aligned}
\frac{(x^2 + R)'}{x^2 + R} &= \frac{2x + \frac{2x^3}{R}}{x^2 + R} \\
&= \frac{2x(R + x^2)}{R(x^2 + R)} = \frac{2x}{R}
\end{aligned}
$$
이다. (iv)에서 $S > |x|$이므로 $x + S > 0$이고
$$
\frac{(x + S)'}{x + S} = \frac{1 + \frac{x}{S}}{x + S} = \frac{1}{S}
$$
이다. $(xS)' = S + \dfrac{x^2}{S} = 2S - \dfrac{1}{S}$이므로 $\dfrac{1}{2}xS$와 $\dfrac{1}{2}\ln(x + S)$의 도함수의 합은 $S$이다. 구간 위의 초등함수의 (2)에 의해 모두 $\mathbb{R}$ 위의 초등함수이다.
:::

## 예시와 반례

:::example[초등적이 아닌 두 적분의 관계]
$3x^4 + 1 = 3(1 + x^4) - 2$이므로 (4)의 (i)은
$$
\begin{aligned}
&\bigl(x\sqrt{1 + x^4}\bigr)' \\
&\quad = 3\sqrt{1 + x^4} - \frac{2}{\sqrt{1 + x^4}}
\end{aligned}
$$
이라는 식입니다. 따라서 $\sqrt{1 + x^4}$이 초등적으로 적분된다면 $\dfrac{1}{\sqrt{1 + x^4}}$도 그래야 합니다. 뒤엣것이 그렇지 않다는 것에서 앞엣것도 그렇지 않다는 것을 다시 얻습니다. 원시함수가 초등함수가 아닌 두 함수의 일차결합이 초등적으로 적분될 수도 있다는 예이기도 합니다.
:::

:::counterexample[k 가 0 이면 호의 길이가 초등함수이다]
$k = 0$이면 타원은 원 $x^2 + y^2 = 1$이고 $\sqrt{1 + u'(x)^2} = \dfrac{1}{\sqrt{1 - x^2}}$의 원시함수는 초등함수 $\arcsin x$입니다. 이때 $P = 1 - z^2$은 차수가 $2$라서 (3)의 증명을 쓸 수 없습니다. $k = 1$이면 $u = 0$이고 그래프는 선분이므로 길이는 $x - c$입니다.
:::

:::counterexample[차수가 2 이면 제곱근 자체가 초등적으로 적분된다]
(1)에서 $d \ge 3$을 $d = 2$로 바꾸고 유수에 관한 가정도 빼면 거짓입니다. (4)의 (iv)의 $\sqrt{1 + x^2}$이 그 예입니다. $P = z^2 + 1$이면 무한대의 두 국소 전개에서 $w$의 유수는 $-\dfrac{1}{2}$과 $\dfrac{1}{2}$입니다.
:::

## 확인 질문

:::check[x²/√(1 + x⁴) 은 초등적으로 적분되는가?]
아닙니다. $P = z^4 + 1$, $Q = z^2$은 모두 짝함수이고 $m = 2$이므로 무한대의 유수가 $0$이고, $\deg Q = 2 \le d - 2$입니다. 제1종 타원적분의 항목의 (3)을 쓰면 됩니다.
:::

:::check[(1)의 증명에서 P 에 제곱 인수가 없다는 것은 어디에 쓰였는가?]
$P$와 $P'$이 서로소라는 데 쓰였습니다. 예를 들어 $P = z^4$이면 $w = z^2$이고 $\dfrac{1}{3}z^3$이 원시함수입니다. 이때 $b = \dfrac{1}{3}z$로 두면 $b'P + \dfrac{1}{2}bP' = \dfrac{1}{3}z^4 + \dfrac{2}{3}z^4 = P$입니다.
:::
