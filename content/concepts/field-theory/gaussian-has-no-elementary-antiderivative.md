---
title: 가우스 함수의 원시함수는 초등함수가 아니다
title_en: The Gaussian Has No Elementary Antiderivative
aliases: [오차함수는 초등함수가 아니다, 정규분포의 누적함수는 초등함수가 아니다, error function is not elementary, exp of minus x squared]
kind: theorem
field: field-theory
msc: ["12H05", "33B20", "26A09"]
level: undergrad
summary: 차수가 2 이상인 다항식의 지수함수는 어느 영역에서도 초등함수인 원시함수를 갖지 않는다. 가우스 함수에 x 의 거듭제곱을 곱한 것은 지수가 홀수일 때만 초등적으로 적분된다. 따라서 표준정규 누적함수는 어느 열린구간에서도 초등함수가 아니다.
requires: [integrals-of-rational-function-times-exponential, exponential-of-a-rational-function-is-transcendental, liouville-theorem-on-elementary-integrals, field-of-meromorphic-functions, real-elementary-function, partial-fractions-over-a-field, standard-normal-density, standard-normal-cumulative-function, complex-exponential-function, exponential-function, zero-derivative-on-a-region, derivative, derivative-rules, antiderivative-and-integral-of-power, mathematical-induction]
proof: full
sources:
  - ref: jaoui-kirby-integration-in-finite-terms
    loc: "1.2절, p. 3; 5.1절 The problem of integration in finite terms, Example 5.4, p. 37–38"
    checked: original
    note: "출처는 오차함수가 초등함수가 아니라는 것이 리우빌의 일 뒤로 알려져 있다고 적는다(p. 3). p. 37–38 에서는 통계에서 나오는 고전적인 예로 들고, 초등함수보다 넓은 함수족에도 속하지 않는다고 적는다(exponentially transcendental). 이 항목은 초등함수가 아니라는 것만 유리함수의 방정식의 차수를 비교해 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산으로 미분 확인)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], $\exp$는 [[complex-exponential-function|복소 지수함수]]와 [[exponential-function|실수의 지수함수]]의 것이다. $\mathbb{C}[z]$의 원소는 $\operatorname{Mer}(G)$ 안의 다항함수로 보고([[field-of-meromorphic-functions|유리형 함수의 체]]), 그 차수는 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 것이다. "$G$의 어떤 영역에서 초등적인 원시함수를 갖는다"와 "$G$의 어느 영역에서도 초등적인 원시함수를 갖지 않는다"는 [[integrals-of-rational-function-times-exponential|유리함수와 지수의 곱의 적분]]의 말이다. 구간 위의 초등함수는 [[real-elementary-function|구간 위의 초등함수]], 원시함수는 [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 것이고, 표준정규 누적함수 $\Phi$는 [[standard-normal-cumulative-function|표준정규 누적함수]]의 것이다.

$G$는 비어 있지 않은 영역이고 $I$는 $\mathbb{R}$의 열린집합인 구간이다. 다음이 성립한다.

1. (**차수가 $2$ 이상인 다항식의 지수**) $g \in \mathbb{C}[z]$의 차수가 $d \ge 2$이고 $f \in \mathbb{C}[z]$가 $f \ne 0$, $\deg f < d - 1$을 만족하면, $f \cdot (\exp \circ g)$는 $G$의 어느 영역에서도 초등적인 원시함수를 갖지 않는다. 특히 $\exp \circ g$가 그렇다.
2. ($z^m$을 곱한 가우스 함수) $c \in \mathbb{C}$, $c \ne 0$이고 $m \ge 0$이 정수라 하자. $z^m\exp(cz^2)$이 $G$의 어떤 영역에서 초등적인 원시함수를 갖는 것은 정확히 $m$이 홀수일 때이다.
3. (**실함수**) $c$가 $0$이 아닌 실수이고 $m \ge 0$이 짝수라 하자. $\varphi(x) = x^m\exp(cx^2)$으로 정한 $\varphi : I \to \mathbb{R}$의 원시함수는 어느 것도 $I$ 위의 초등함수가 아니다. 특히 $\exp(-x^2)$의 원시함수가 그렇다.
4. (**표준정규 누적함수**) $\Phi$를 $I$로 제한한 함수는 $I$ 위의 초등함수가 아니다.
:::

:::english
Let $G$ be a nonempty region and $I$ an interval that is an open subset of $\mathbb{R}$. The following hold.

1. (**Exponentials of polynomials of degree at least $2$**) If $g \in \mathbb{C}[z]$ has degree $d \ge 2$ and $f \in \mathbb{C}[z]$ satisfies $f \ne 0$ and $\deg f < d - 1$, then $f \cdot (\exp \circ g)$ has no elementary antiderivative on any region in $G$. In particular this holds for $\exp \circ g$.
2. (The Gaussian times $z^m$) Let $c \in \mathbb{C}$, $c \ne 0$, and let $m \ge 0$ be an integer. Then $z^m\exp(cz^2)$ has an elementary antiderivative on some region in $G$ exactly when $m$ is odd.
3. (**Real functions**) Let $c$ be a nonzero real number and $m \ge 0$ an even integer. No antiderivative of $\varphi : I \to \mathbb{R}$, $\varphi(x) = x^m\exp(cx^2)$, is an elementary function on $I$. In particular this holds for $\exp(-x^2)$.
4. (**The standard normal cumulative distribution function**) The restriction of $\Phi$ to $I$ is not an elementary function on $I$.
:::

## 직관

$\exp(-x^2)$은 연속함수이므로 원시함수가 있습니다. 없는 것은 원시함수가 아니라 그것을 적는 초등함수의 식입니다. 앞 항목에 의해 식이 있다면 다항식 $a$와 $\exp(-x^2)$의 곱이어야 합니다. 그런데 $a\exp(-x^2)$을 미분하면 $a' - 2xa$가 앞에 나오고, $a$가 $0$이 아닌 어떤 다항식이든 그 차수는 $a$보다 하나 큽니다. 결과가 상수 $1$이 될 수는 없습니다.

(2)는 두 칸씩 내려가는 계단으로 볼 수 있습니다. 부분적분은 $x^m$이 붙은 적분을 $x^{m-2}$이 붙은 적분으로 바꿉니다. 홀수에서 출발하면 $x\exp(cx^2)$에 닿아 끝나고, 짝수에서 출발하면 $\exp(cx^2)$에 닿아 막힙니다.

(4)는 확률표가 필요한 까닭을 설명합니다. 정규분포의 확률은 $\Phi$의 값의 차인데, $\Phi$는 아무리 짧은 구간에서도 익숙한 함수들의 식과 같지 않습니다. 그래도 $\mathbb{R}$ 전체에서의 적분은 [[gaussian-integral|가우스 적분]]처럼 정확한 값을 가질 수 있습니다. 어떤 구간의 적분값을 아는 것과 원시함수를 식으로 적는 것은 다른 문제입니다.

## 증명

:::idea
유리함수와 지수의 곱의 적분의 판정식에서 다항식의 차수를 비교한다. $z^m$이 붙은 경우는 부분적분에 해당하는 등식으로 $m$을 $2$씩 줄인다.
:::

:::hint
(2)에서 $z^{m-1}\exp(cz^2)$을 미분해 보십시오.
:::

:::hint
(4)에서 $\Phi$를 제한한 것이 초등함수라면, 어떤 가우스 함수의 원시함수가 초등함수가 됩니까?
:::

:::proof
"판정 (n)"은 유리함수와 지수의 곱의 적분의 번호이다.

**1.** $g$는 다항함수이므로 $G$의 모든 점에서 정칙이고 상수가 아니다. $\deg f < \deg g - 1$이므로 판정 (5)에 의해 $f = a' + ag'$인 $a \in \mathbb{C}(z)$가 없다. 판정 (2)에 의해 결론이 나온다. $f = 1$이면 $\deg f = 0 < d - 1$이다.

**2.** $t = \exp(cz^2) \in \operatorname{Mer}(G)$, $K = \mathbb{C}(z)(t)$로 두자. [[exponential-of-a-rational-function-is-transcendental|유리함수의 지수와 로그의 초월성]]의 (2)에 의해 $t' = 2czt$이고, $K$는 $\mathbb{C}(z) \subseteq K \subseteq \operatorname{Elem}(G)$인 미분 부분체이다. 판정 (1)에 의해 $z^mt$가 $K$에서 초등적으로 적분되는지 보면 된다. [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 (1)의 (i)에 의해 $K$에서 초등적으로 적분되는 원소 전체는 $K$의 원소의 미분을 모두 담는 $\mathbb{C}$-부분공간이다.

$m = 0$이면 (1)에 의해 $t$는 초등적으로 적분되지 않는다. $m = 1$이면 $zt = \bigl(\frac{1}{2c}t\bigr)'$이므로 초등적으로 적분된다. $m \ge 2$이면
$$
\begin{aligned}
(z^{m-1}t)' &= (m - 1)z^{m-2}t \\
&\quad + 2cz^mt
\end{aligned}
$$
이고 $\frac{m-1}{2c} \ne 0$이므로, $z^mt$가 초등적으로 적분되는 것은 정확히 $z^{m-2}t$가 그럴 때이다. $m$과 $m - 2$의 홀짝이 같으므로 [[mathematical-induction|귀납법]]에 의해 (2)가 성립한다.

**3.** 판정 (6)을 $f = z^m$, $g = cz^2$에 쓴다. 두 다항함수는 모든 점에서 정칙이고, 실수 $x$에서 $\iota(x)^m\exp(c\,\iota(x)^2) = \iota(x^m\exp(cx^2))$이다. $\varphi$의 어떤 원시함수가 $I$ 위의 초등함수이면 $z^m = a' + 2cza$인 $a \in \mathbb{C}(z)$가 있다. 그러면 판정 (2)에 의해 $z^m\exp(cz^2)$이 $\mathbb{C}$의 어떤 영역에서 초등적인 원시함수를 갖는다. $m$이 짝수이므로 (2)에 어긋난다. $c = -1$, $m = 0$이 마지막 문장이다.

**4.** $\Phi|_I$가 $I$ 위의 초등함수라 하자. 표준정규 누적함수의 (4)와 [[derivative|미분계수와 도함수]]의 (2)에 의해 $\Phi|_I$는 미분가능하고 도함수의 값은 [[standard-normal-density|표준정규 밀도함수]]의 식 $\frac{1}{\sqrt{2\pi}}\exp\bigl(-\frac{x^2}{2}\bigr)$이다. $\sqrt{2\pi}\,\Phi|_I$는 초등함수와 상수함수의 곱이므로 구간 위의 초등함수의 (2)의 (i)에 의해 $I$ 위의 초등함수이고, [[derivative-rules|미분의 계산 법칙]]의 상수배의 미분에 의해 $\exp\bigl(-\frac{1}{2}x^2\bigr)$의 원시함수이다. $c = -\frac{1}{2}$, $m = 0$인 (3)에 어긋난다.
:::

## 예시와 반례

:::example[x³ 을 곱하면 적분된다]
(2)의 계단을 $m = 3$, $c = -1$에서 내려가면 $x^3\exp(-x^2)$의 원시함수 $-\dfrac{1}{2}(x^2 + 1)\exp(-x^2)$을 얻습니다. 미분하면 $-\dfrac{1}{2}\bigl(2x - 2x(x^2 + 1)\bigr)\exp(-x^2) = x^3\exp(-x^2)$입니다.
:::

:::example[짝수 차의 항이 서로 지워지는 경우]
$\exp(x^2)$과 $2x^2\exp(x^2)$은 (3)에 의해 어느 열린구간에서도 초등함수인 원시함수를 갖지 않습니다. 그러나 둘의 합 $(2x^2 + 1)\exp(x^2)$의 원시함수는 $x\exp(x^2)$입니다. 다항식을 곱한 가우스 함수를 판정할 때는 항마다 따로 보면 안 되고 짝수 차의 항을 모아서 봐야 합니다.
:::

:::counterexample[지수의 차수가 1 일 때]
$g = z$이면 $\exp \circ g$의 원시함수는 자기 자신입니다. (1)의 $d \ge 2$는 뺄 수 없습니다. $\deg f < d - 1$도 그렇습니다. $f = g'$이면 $\deg f = d - 1$이고 $f \cdot (\exp \circ g)$의 원시함수는 $\exp \circ g$입니다.
:::

## 확인 질문

:::check[x² exp(x⁴) 은 초등함수인 원시함수를 갖는가?]
갖지 않습니다. $\deg f = 2$이고 $d = 4$이므로 $\deg f < d - 1$이고, 유리함수와 지수의 곱의 적분의 (5)에 의해 $z^2 = a' + 4z^3a$인 유리함수 $a$가 없습니다. 같은 항목의 (6)에 의해 어느 열린구간에서도 초등함수인 원시함수가 없습니다.
:::

:::check[평균이 μ 이고 표준편차가 σ 인 정규분포의 누적분포함수 Φ((x − μ)/σ) 는 어떤 열린구간에서 초등함수일 수 있는가?]
없습니다. 어떤 열린구간에서 초등함수라면 $x = \sigma y + \mu$를 넣은 합성도 초등함수입니다([[real-elementary-function|구간 위의 초등함수]]의 (2)의 (iii)). 그것은 어떤 열린구간에서의 $\Phi(y)$이므로 (4)에 어긋납니다.
:::
