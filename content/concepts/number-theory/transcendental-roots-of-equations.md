---
title: 초월수인 방정식의 해
title_en: Equations with Transcendental Solutions
aliases: [지수함수가 든 방정식의 해의 초월성, cos x = x 의 해, x e^x = 1 의 해, transcendental solutions of equations]
kind: proposition
field: number-theory
msc: ["11J81", "26A09"]
level: undergrad
summary: "대수적 수를 계수로 하는 다항식 f, g 에 대하여 g(z) exp(z) = f(z) 를 만족하고 g(z) 가 0 이 아닌 복소수 z 는 0 이거나 초월수이다. cos x = x 와 x e^x = 1 은 실수해를 하나씩 갖고 그 해는 초월수이다."
requires: [algebraic-number, field-of-algebraic-numbers, complex-field, complex-exponential-function, evaluation-homomorphism, real-power, exponential-function, cosine-and-sine, derivatives-of-cosine-and-sine, derivative, derivative-and-monotonicity, continuous-function, continuity-of-sum-and-product, intermediate-value-theorem, hermite-lindemann-theorem, transcendence-of-trigonometric-values, natural-logarithm]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Corollary 3.2 (p.16)"
    checked: original
    note: "(1)과, (1)에서 얻는 (3)의 초월성의 근거가 되는 정리의 출처이다. 방정식의 해에 관한 진술과 증명은 이 사이트가 썼다."
  - ref: afp-transcendental-numbers
    loc: "lemma transcendental_sin (Hermite_Lindemann.thy:2413–2416), lemma transcendental_cos (:2418–2421)"
    checked: original
    note: "(2)의 초월성의 근거가 되는 코사인의 초월성과, 둘째 확인 질문이 쓰는 사인의 초월성이 있는 자리이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 대수적 수 전체의 체 $\mathbb{A}$는 [[field-of-algebraic-numbers|대수적 수 전체의 체]], 대입한 값은 [[evaluation-homomorphism|대입 준동형]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 실수 $e^x$은 [[real-power|양수의 실수 거듭제곱]], $\cos$는 [[cosine-and-sine|코사인과 사인]]의 것이다.

1. (다항식과 지수함수) $f, g \in \mathbb{A}[X]$이고 $z$가 $0$이 아닌 복소수이며 $g(z) \ne 0$이라 하자. $g(z)\exp(z) = f(z)$이면 $z$는 초월수이다.
2. ($\cos x = x$) $\cos x = x$인 실수 $x$는 정확히 하나 있다. 그 $x$는 $0 < x < 1$이고 초월수이다.
3. ($xe^x = 1$) $xe^x = 1$인 실수 $x$는 정확히 하나 있다. 그 $x$는 $0 < x < 1$이고 초월수이다.
:::

:::english
Algebraic and transcendental numbers are as usual, $\mathbb{A}$ is the field of all algebraic numbers, the value of a polynomial at a number is that of the evaluation homomorphism, $\exp$ is the complex exponential function, the real number $e^x$ is that of real powers of positive numbers, and $\cos$ is the cosine.

1. (Polynomials and the exponential function) Let $f, g \in \mathbb{A}[X]$, let $z$ be a nonzero complex number and suppose that $g(z) \ne 0$. If $g(z)\exp(z) = f(z)$, then $z$ is transcendental.
2. ($\cos x = x$) There is exactly one real number $x$ with $\cos x = x$. It satisfies $0 < x < 1$ and is transcendental.
3. ($xe^x = 1$) There is exactly one real number $x$ with $xe^x = 1$. It satisfies $0 < x < 1$ and is transcendental.
:::

## 직관

계산기에 아무 수나 넣고 (라디안으로) 코사인 단추를 되풀이해 누르면 $0.739085\cdots$에 가까워집니다. $\cos x = x$의 해입니다. 이 수를 제곱근이나 세제곱근으로 적어 보려 해도 되지 않습니다. (2)는 그 까닭을 말합니다. 정수를 계수로 하고 $0$이 아닌 어떤 다항식의 근도 아니기 때문입니다.

증명의 방법은 모두 같습니다. 해가 대수적 수라고 해 봅시다. 그러면 방정식의 한쪽은 대수적 수로 계산되어 대수적 수입니다. 다른 쪽에는 대수적 수에서의 지수함수나 코사인의 값이 있어 초월수입니다. 둘이 같다고 했으니 모순입니다.

해가 있는지와 몇 개인지는 다른 문제이고, 연속과 단조로 따로 확인해야 합니다. (1)은 해가 있다고 말하지 않습니다. 해가 있다면 어떤 수인지만 말합니다.

## 증명

:::idea
(1)은 $z$가 대수적 수라고 가정하고 $\exp(z)$를 대수적 수의 몫으로 적는다. (2)와 (3)은 사잇값 정리로 해가 있음을, 단조로 하나뿐임을 보인 뒤 초월성을 앞의 정리로 얻는다.
:::

:::hint
$\cos x = x$의 해는 $|x| \le 1$이다. 그 범위에서 $\cos x$의 부호를 본다.
:::

:::hint
$x \le 0$이면 $xe^x \le 0$이다. $x > 0$에서는 $xe^x$이 순증가한다.
:::

:::proof
**(1)의 증명.** $z$가 대수적 수라고 가정하자. $f$, $g$의 계수와 $z$가 모두 체 $\mathbb{A}$의 원소이므로 $f(z), g(z) \in \mathbb{A}$이고, $g(z) \ne 0$이므로 $\exp(z) = f(z)/g(z) \in \mathbb{A}$이다([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)). $z \ne 0$이므로 [[hermite-lindemann-theorem|에르미트–린데만 정리]]의 (1)과 어긋난다.

**(2)의 증명.** *있다.* $h(x) = x - \cos x$로 정한 함수 $h : [0, 1] \to \mathbb{R}$는 연속함수의 차이므로 연속함수이다([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), [[continuous-function|연속함수]]의 (4)와 (5), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)). $h(0) = -1$이고, $\cos 1 \le 1$이므로([[cosine-and-sine|코사인과 사인]]의 (2)와 (4)) $h(1) \ge 0$이다. [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $h(c) = 0$, 곧 $\cos c = c$인 $c \in [0, 1]$이 있다.

*하나뿐이고 $0$과 $1$ 사이이다.* $x$가 $\cos x = x$인 실수라 하자. $|x| = |\cos x| \le 1$이므로(코사인과 사인의 (4)) $x^2 \le 1$이고, 코사인과 사인의 도함수의 (4)의 (ii)에 의해 $x = \cos x \ge 1 - \frac{x^2}{2} \ge \frac{1}{2}$이다. 따라서 해는 모두 $(0, 1]$에 있다. $0 \le t \le 1$이면 $\sin t \ge 0$이다($\sin 0 = 0$이고, $0 < t \le 2$이면 같은 항목의 (4)의 (iv)에 의해 $\sin t > 0$이다). 그러므로 $\cos$를 $[0, 1]$로 제한한 함수는 도함수가 $-\sin t \le 0$이고(코사인과 사인의 도함수의 (1), [[derivative|미분계수와 도함수]]의 (2)), [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 단조감소이다. $x < y$가 둘 다 해라면 $y = \cos y \le \cos x = x$가 되어 모순이다. 따라서 해는 하나뿐이다. 또 $1$은 해가 아니다. $1$이 해라면 $\cos 1 = 1$인데, $0$이 아닌 대수적 수 $1$에서 $\cos 1$은 초월수이므로([[transcendence-of-trigonometric-values|삼각함수와 쌍곡함수의 값의 초월성]]의 (1)) 모순이다. 따라서 해는 $0 < x < 1$을 만족한다.

*초월수이다.* 해 $x$가 대수적 수라고 가정하자. $x \ne 0$이므로 같은 항목의 (1)에 의해 $\cos x$는 초월수이다. 그런데 $\cos x = x$는 대수적 수이므로 모순이다.

**(3)의 증명.** *있다.* $u(x) = xe^x$으로 정한 함수 $u : [0, 1] \to \mathbb{R}$는 연속함수의 곱이므로 연속함수이다([[exponential-function|지수함수]]의 (2), 연속함수의 (4)와 (5), 연속함수의 합·곱·몫의 (3)). $u(0) = 0 < 1$이고 $u(1) = e > 2 > 1$이므로([[real-power|양수의 실수 거듭제곱]]의 (8)) 사잇값 정리의 (1)에 의해 $u(c) = 1$이고 $0 < c < 1$인 $c$가 있다.

*하나뿐이다.* $e^x > 0$이므로 $x \le 0$이면 $xe^x \le 0 < 1$이다. $0 < x < y$이면 지수함수의 (2)에 의해 $0 < e^x < e^y$이므로 $xe^x < ye^y$이다. 따라서 양수인 해는 많아야 하나이다.

*초월수이다.* [[complex-field|복소수체]]의 $\iota$로 $z = \iota(x)$로 두면 $\exp(z) = \iota(e^x)$이므로(복소 지수함수의 (2)) $z\exp(z) = 1$이다. $z \ne 0$이므로 (1)을 $g = X$, $f = 1$에 쓰면 $z$는 초월수이다.
:::

## 예시와 반례

:::example[두 실수해를 갖는 방정식]
$e^x = x + 2$를 봅시다. $v(x) = e^x - x - 2$는 $v(-2) = e^{-2} > 0$, $v(0) = -1 < 0$, $v(2) = e^2 - 4 > 0$이므로 $-2$와 $0$ 사이에, 그리고 $0$과 $2$ 사이에 근이 있습니다. (1)을 $g = 1$, $f = X + 2$에 쓰면 두 근 모두 초월수입니다. $0$은 근이 아니므로 따로 뺄 것이 없습니다. 실수가 아닌 복소수해가 있다면 그것도 초월수입니다.
:::

:::counterexample[(1)에서 z = 0 이거나 g(z) = 0 인 경우]
$f = g = X - 1$, $z = 1$이면 $g(1)\exp(1) = 0 = f(1)$이지만 $1$은 대수적 수입니다. 양쪽이 함께 $0$이 되어 $\exp(1)$에 대한 정보가 사라졌습니다. 또 $f = X + 1$, $g = 1$, $z = 0$이면 $\exp(0) = 1 = f(0)$이고 $0$은 대수적 수입니다.
:::

## 확인 질문

:::check[(3)의 해를 $c$라 하면 $\ln c$는 어떤 수인가?]
$ce^c = 1$이므로 $c = e^{-c}$이고 [[natural-logarithm|자연로그]]의 값은 $\ln c = -c$입니다. $c$가 초월수이므로 $\ln c$도 초월수입니다. 이 $c$에서는 $c$와 $\ln c$가 둘 다 초월수입니다.
:::

:::check[$0$이 아닌 실수 $x$가 $\sin x = \frac{x}{2}$를 만족하면 $x$는 초월수인가?]
그렇습니다. $x$가 대수적 수라면 $\frac{x}{2}$는 대수적 수인데 $\sin x$는 초월수입니다. 이 방정식에는 (1)이 아니라 [[transcendence-of-trigonometric-values|삼각함수와 쌍곡함수의 값의 초월성]]의 (1)을 바로 썼습니다. 해 $0$은 대수적 수입니다.
:::
