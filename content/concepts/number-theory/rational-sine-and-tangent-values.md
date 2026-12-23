---
title: 유리수 각의 사인과 탄젠트
title_en: Rational Values of Sine and Tangent at Rational Multiples of Pi
aliases: [사인의 유리수 값, 탄젠트의 유리수 값, 피타고라스 삼각형의 각, rational values of sine, rational values of tangent]
kind: corollary
field: number-theory
msc: ["11J72"]
level: undergrad
summary: r 이 유리수일 때 sin(rπ) 가 유리수이면 0, ±1/2, ±1 가운데 하나이고, cos(rπ) 가 0 이 아니며 탄젠트 sin(rπ)/cos(rπ) 가 유리수이면 0, ±1 가운데 하나이다. 두 변의 길이와 빗변의 길이가 모두 유리수인 직각삼각형의 예각은 π 의 유리수배가 아니다.
requires: [rational-cosine-values, rational-and-irrational-numbers, rational-numbers-field, irrationality-of-square-root-of-nonsquare, square-root-exists, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, inverse-cosine]
proof: full
sources:
  - ref: panraksa-et-al-niven-theorem
    loc: "1절 Introduction, 첫 문단의 두 등식 (p.1)"
    checked: original
    note: "출처는 다른 삼각함수의 결과를 sin θ = cos(π/2 − θ) 와 tan² θ = (1 − cos 2θ)/(1 + cos 2θ) 로 끌어낼 수 있다고 적는다. (1)과 (2)의 증명이 이 두 등식을 쓴다."
  - ref: keilthy-ni-ruairi-niven-theorem
    loc: "2.1절 Niven's Theorem and Existing Generalisations, Remark 2.2, Theorem 2.4 (p.4); 1절의 사인과 코사인의 값 (p.2), Figure 1 (p.3)"
    checked: original
    note: "Remark 2.2 가 (1)을, Theorem 2.4 가 (2)를 말한다. Theorem 2.4 는 다른 문헌을 가리키고 증명을 적지 않는다. 예시 '(1)과 (2)의 값은 모두 나온다' 에 나오는 사인의 값 0, 1/2, 1 은 p.2 에 있다."
  - ref: mathlib4-transcendental-numbers
    loc: "niven_sin (NumberTheory_Niven.lean:123)"
    checked: original
    note: "(1)의 첫 문장을 코사인의 정리에서 끌어내는 형식 증명이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. $\cos\theta \ne 0$인 실수 $\theta$에 대하여 $\dfrac{\sin\theta}{\cos\theta}$를 $\theta$의 **탄젠트**(tangent)라 하고, 따로 기호를 두지 않는다. $r$을 유리수라 하자.

1. (사인) $\sin(r\pi)$가 유리수이면 $\sin(r\pi)$는 $-1$, $-\dfrac{1}{2}$, $0$, $\dfrac{1}{2}$, $1$ 가운데 하나이다.
2. (탄젠트) $\cos(r\pi) \ne 0$이고 $\dfrac{\sin(r\pi)}{\cos(r\pi)}$가 유리수이면 그 값은 $-1$, $0$, $1$ 가운데 하나이다.
3. (단위원 위의 유리점) $x$, $y$가 $x^2 + y^2 = 1$인 유리수이고 $x \ne 0$, $y \ne 0$이라 하자. $\cos\theta = x$이고 $\sin\theta = y$인 실수 $\theta$에 대하여 $\dfrac{\theta}{\pi}$는 무리수이다.
4. (직각삼각형) $a$, $b$, $h$가 $a^2 + b^2 = h^2$인 양의 유리수이면 $\dfrac{1}{\pi}\arccos\dfrac{a}{h}$는 무리수이다.
:::

:::english
**Corollary.** Let $r$ be rational.

1. If $\sin(r\pi)$ is rational, then $\sin(r\pi) \in \{-1, -\frac12, 0, \frac12, 1\}$.
2. If $\cos(r\pi) \neq 0$ and $\sin(r\pi)/\cos(r\pi)$ is rational, then this quotient is $-1$, $0$ or $1$.
3. If $x, y$ are nonzero rational numbers with $x^2 + y^2 = 1$ and $\cos\theta = x$, $\sin\theta = y$, then $\theta/\pi$ is irrational.
4. If $a, b, h$ are positive rational numbers with $a^2 + b^2 = h^2$, then $\arccos(a/h)/\pi$ is irrational.
:::

## 직관

사인은 코사인을 $\pi/2$만큼 옮긴 것이므로 (1)은 [[rational-cosine-values|니븐 정리]]를 그대로 옮겨 적은 것입니다. 탄젠트는 조금 다릅니다. 탄젠트 $t$가 유리수이면 $\cos(2\theta) = (1 - t^2)/(1 + t^2)$도 유리수라서, 두 배한 각에 니븐 정리를 쓸 수 있습니다. 거기서 남는 후보 가운데 $t^2 = 3$과 $t^2 = 1/3$은 유리수의 제곱이 아니어서 떨어져 나갑니다.

(3)과 (4)는 변의 길이가 $3, 4, 5$인 직각삼각형 같은 것에 관한 이야기입니다. 이런 삼각형의 예각을 몇 번이고 이어 붙여도 정확히 한 바퀴나 여러 바퀴가 되는 일은 없습니다. 각이 $\pi$의 유리수배이면서 코사인과 사인이 모두 유리수이려면, 원 위의 점이 좌표축 위에 있어야 합니다.

## 증명

:::idea
$\sin(r\pi) = \cos\bigl((\tfrac{1}{2} - r)\pi\bigr)$로 (1)을, $c = \cos(2r\pi)$로 두면 $t^2(1 + c) = 1 - c$라는 것으로 (2)를 니븐 정리에 옮긴다. (3)은 두 좌표가 모두 다섯 값에 들면 제곱의 합이 $1$이 될 수 없다는 것이다.
:::

:::hint[(2)의 후보]
$c = -1$은 왜 생기지 않는가? 나머지 네 값에서 $t^2$을 구해 본다.
:::

:::proof
**(1)의 증명.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)와 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1))에 의해 모든 실수 $\theta$에서 $\cos(\pi/2 - \theta) = \sin\theta$이다. 따라서 $\sin(r\pi) = \cos\bigl((\tfrac{1}{2} - r)\pi\bigr)$이다. $\tfrac{1}{2} - r$은 유리수이므로 니븐 정리의 (2)를 쓴다.

**(2)의 증명.** $t = \dfrac{\sin(r\pi)}{\cos(r\pi)}$가 유리수라 하고 $w = (\cos(r\pi))^2$으로 둔다. $(\sin(r\pi))^2 = t^2 w$이고 두 제곱의 합은 $1$이므로 $w(1 + t^2) = 1$이다. 덧셈정리의 (3)에 의해
$$
c = \cos(2r\pi) = w - t^2 w = \frac{1 - t^2}{1 + t^2}
$$
이고, $c$는 유리수이다. $2r$은 유리수이므로 니븐 정리의 (2)에 의해 $c$는 $-1$, $-\dfrac{1}{2}$, $0$, $\dfrac{1}{2}$, $1$ 가운데 하나이다. 위 식에서 $t^2(1 + c) = 1 - c$이다.

- $c = -1$이면 $0 = 2$가 되어 모순이다.
- $c = -\dfrac{1}{2}$이면 $t^2 = 3$이고 $|t| = \sqrt{3}$이다. $3$은 $1 = 1^2$과 $4 = 2^2$ 사이에 있어 제곱수가 아니므로, [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 의해 $\sqrt{3}$은 무리수이다. $|t|$가 유리수라는 것과 모순이다.
- $c = 0$이면 $t^2 = 1$이고 $t = 1$이거나 $t = -1$이다.
- $c = \dfrac{1}{2}$이면 $t^2 = \dfrac{1}{3}$이고 $(3t)^2 = 3$이므로, 위와 같은 까닭으로 모순이다.
- $c = 1$이면 $t^2 = 0$이고 $t = 0$이다.

**(3)의 증명.** $r = \theta/\pi$가 유리수라고 가정하자. $\cos(r\pi) = x$와 $\sin(r\pi) = y$가 유리수이므로 니븐 정리의 (2)와 (1)에 의해 $x$와 $y$는 $-1$, $-\dfrac{1}{2}$, $0$, $\dfrac{1}{2}$, $1$에 든다. 둘 다 $0$이 아니므로 $x^2$과 $y^2$은 각각 $\dfrac{1}{4}$이거나 $1$이고, 그 합은 $\dfrac{1}{2}$, $\dfrac{5}{4}$, $2$ 가운데 하나이다. 이것은 $x^2 + y^2 = 1$과 모순이다.

**(4)의 증명.** $x = a/h$, $y = b/h$는 양의 유리수이고 $x^2 + y^2 = 1$이다. [[inverse-cosine|아크코사인]]의 (4)의 (ii)에 의해 $\theta = \arccos x$는 $\cos\theta = x$, $\sin\theta = y$를 만족한다. (3)에 의해 $\theta/\pi$는 무리수이다.
:::

## 예시와 반례

:::example[(1)과 (2)의 값은 모두 나온다]
$r = 0, \dfrac{1}{6}, \dfrac{1}{2}$에서 사인은 $0, \dfrac{1}{2}, 1$이고, $r$의 부호를 바꾸면 사인의 부호도 바뀝니다. $r = 0, \dfrac{1}{4}, -\dfrac{1}{4}$에서 탄젠트는 $0, 1, -1$입니다. 그래서 (1)의 다섯 값과 (2)의 세 값에서 뺄 수 있는 것은 없습니다.
:::

:::example[세 변이 3, 4, 5 인 직각삼각형]
$3^2 + 4^2 = 5^2$이므로 (4)에 의해 $\arccos\dfrac{3}{5}$은 $\pi$의 유리수배가 아닙니다. $a$와 $b$를 바꾸면 $\arccos\dfrac{4}{5}$도 그렇습니다. 두 예각의 합은 $\pi/2$로 $\pi$의 유리수배입니다. $\pi$로 나누면 무리수 둘의 합이 유리수 $1/2$이 되는 예입니다.
:::

:::counterexample[한 변이 유리수가 아닌 경우]
$a = 1$, $b = \sqrt{3}$, $h = 2$이면 $a^2 + b^2 = h^2$이지만 $\arccos\dfrac{1}{2} = \dfrac{\pi}{3}$은 $\pi$의 유리수배입니다. (4)에서 $b$가 유리수라는 가정을 뺄 수 없습니다.
:::

:::counterexample[좌표축 위의 점]
$x = 0$, $y = 1$이면 $x^2 + y^2 = 1$이고 $\theta = \pi/2$입니다. (3)에서 $x \ne 0$, $y \ne 0$이라는 조건은 이런 점을 빼기 위한 것입니다.
:::

## 확인 질문

:::check[탄젠트가 $\dfrac{1}{2}$인 실수 $\theta$에 대하여 $\dfrac{\theta}{\pi}$는 유리수일 수 있는가?]
없습니다. $\theta = r\pi$이고 $r$이 유리수라면 (2)에 의해 탄젠트는 $-1$, $0$, $1$ 가운데 하나여야 하는데 $\dfrac{1}{2}$은 그렇지 않습니다.
:::

:::check[$\sin\theta = \dfrac{3}{5}$이면 $\cos\theta$의 값을 몰라도 $\dfrac{\theta}{\pi}$가 무리수라고 할 수 있는가?]
할 수 있습니다. $\dfrac{\theta}{\pi}$가 유리수이면 (1)에 의해 $\sin\theta$는 다섯 값 가운데 하나여야 하는데 $\dfrac{3}{5}$은 그렇지 않습니다. (3)은 코사인과 사인을 함께 보지만, 값이 다섯 값이 아닌 유리수라는 것은 한쪽에서만 확인해도 됩니다.
:::
