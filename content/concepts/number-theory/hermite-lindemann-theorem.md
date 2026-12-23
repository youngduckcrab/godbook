---
title: 에르미트–린데만 정리
title_en: Hermite–Lindemann Theorem
aliases: [린데만 정리, 대수적 수에서의 지수함수의 값의 초월성, Lindemann's theorem, transcendence of exp at algebraic numbers]
kind: theorem
field: number-theory
msc: ["11J81"]
level: undergrad
summary: "0 이 아닌 대수적 수에서 복소 지수함수의 값은 초월수이다. 따라서 0 이 아닌 복소수 z 에 대하여 z 와 exp(z) 가운데 적어도 하나는 초월수이다. 린데만–바이어슈트라스 정리에서 항이 하나인 경우로 얻는다."
requires: [algebraic-number, complex-field, complex-exponential-function, real-power, forms-of-lindemann-weierstrass, arithmetic-of-transcendental-numbers, periodicity-of-trigonometric-functions, transcendence-of-pi, transcendence-of-e, consequences-of-transcendence-of-e]
proof: full
sources:
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Corollary 3.2 (p.16)"
    checked: original
    note: "출처의 진술은 'For any nonzero algebraic number α, e^α is a transcendental number.' 이고, 0 을 지수로 하는 항을 더해 앞의 정리와 어긋나게 하는 증명도 출처에 있다. 이 항목은 그 증명을 항이 여럿인 꼴로 미리 해 둔 '린데만–바이어슈트라스 정리의 다른 꼴' 의 (3)을 쓴다."
  - ref: mathlib4-transcendental-numbers
    loc: "theorem Complex.transcendental_exp (NumberTheory_Transcendental_Lindemann_Basic.lean:228–236), theorem Complex.transcendental_e (:238–239), theorem Real.transcendental_pi (:250–256)"
    checked: original
    note: "(1)의 한 방향이다. 출처는 이 정리에서 e 의 초월성(값 1)과 π 의 초월성(iπ)을 끌어내고, 예시 'e 와 π 의 초월성' 이 그것이다."
  - ref: afp-transcendental-numbers
    loc: "corollary algebraic_exp_complex_iff (Hermite_Lindemann.thy:2324–2327), corollary exp_1_complex_transcendental (:2373–2374), corollary pi_transcendental (:2376–2381)"
    checked: original
    note: "대수적 수 x 에서 exp(x) 가 대수적 수인 것이 x = 0 과 동치라는 (1)의 꼴 그대로이다. 뒤의 두 따름정리는 예시 'e 와 π 의 초월성' 과 같은 대상이고, π 는 exp(iπ) = −1 에 로그의 초월성을 써서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, $\exp$는 [[complex-exponential-function|복소 지수함수]], 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field|복소수체]], 실수 $e^x$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

1. (에르미트–린데만) $\alpha$가 대수적 수일 때, $\exp(\alpha)$가 대수적 수인 것은 정확히 $\alpha = 0$일 때이다. 곧 $\alpha$가 $0$이 아닌 대수적 수이면 $\exp(\alpha)$는 초월수이다.
2. (둘 가운데 하나) $z$가 $0$이 아닌 복소수이면 $z$와 $\exp(z)$ 가운데 적어도 하나는 초월수이다.
3. (실수) $x$가 $0$이 아닌 실수이고 대수적 수이면 $e^x$은 초월수이다. 특히 $e^x$은 무리수이다.
:::

:::english
Algebraic and transcendental numbers are as usual, $\exp$ is the complex exponential function, the map $\iota$ and the convention for writing reals in place of complex numbers are those of the field of complex numbers, and the real number $e^x$ is that of real powers of positive numbers.

1. (Hermite–Lindemann) For an algebraic number $\alpha$, $\exp(\alpha)$ is algebraic if and only if $\alpha = 0$. That is, if $\alpha$ is a nonzero algebraic number, then $\exp(\alpha)$ is transcendental.
2. (At least one of the two) If $z$ is a nonzero complex number, then at least one of $z$ and $\exp(z)$ is transcendental.
3. (Real numbers) If $x$ is a nonzero real number which is algebraic, then $e^x$ is transcendental. In particular, $e^x$ is irrational.
:::

## 직관

지수함수는 대수적 수를 대수적 수로 보내는 일이 거의 없습니다. 예외는 $0$ 하나입니다. $\exp(0) = 1$이라는 값을 빼면, $\sqrt{2}$, $\frac{1}{3}$, $i$, $1 + \sqrt[3]{5}$ 같은 대수적 수에서의 값은 모두 초월수입니다.

(2)는 같은 말을 어느 쪽이 대수적인지 묻지 않고 적은 것입니다. $\exp(z) = w$라는 등식이 있고 $z \ne 0$이면, 두 수 가운데 하나를 대수적 수로 알아내는 순간 다른 하나는 초월수로 정해집니다. 왼쪽을 알면 지수함수의 값의 초월성이, 오른쪽을 알면 로그의 초월성이 나옵니다.

$e$의 초월성을 다룰 때 이미 $r$이 $0$이 아닌 유리수이면 $e^r$이 초월수라는 것을 보았습니다([[consequences-of-transcendence-of-e|e 의 초월성의 따름]]의 (1)). (3)은 유리수 $r$의 자리에 대수적 수인 실수를 넣은 것입니다. $e^{\sqrt{2}}$은 $e$의 정수 거듭제곱의 거듭제곱근으로 나타나지 않아서 $e$의 초월성만으로는 다룰 수 없었습니다.

## 증명

:::idea
항이 하나뿐인 합 $1 \cdot \exp(\alpha)$에 린데만–바이어슈트라스 정리의 따름을 쓴다. (2)는 (1)을 달리 적은 것이다.
:::

:::hint
$\alpha \ne 0$이면 $\exp(\alpha)$는 $0$이 아닌 대수적 수를 지수로, $1$을 계수로 하는 항 하나의 합이다.
:::

:::proof
**(1)의 증명.** $\alpha = 0$이면 $\exp(0) = 1$이고([[complex-exponential-function|복소 지수함수]]의 (3)) $1$은 유리수이므로 대수적 수이다([[algebraic-number|대수적 수와 초월수]]의 (3)의 (i)). $\alpha \ne 0$이면 [[forms-of-lindemann-weierstrass|린데만–바이어슈트라스 정리의 다른 꼴]]의 (3)을 $n = 1$, $\alpha_1 = \alpha$, $a_1 = 1$에 쓴다. 항이 하나인 합 $1 \cdot \exp(\alpha) = \exp(\alpha)$는 초월수이다.

**(2)의 증명.** $z$가 초월수이면 더 보일 것이 없다. $z$가 대수적 수이면 $z \ne 0$이므로 (1)에 의해 $\exp(z)$가 초월수이다.

**(3)의 증명.** $x$가 대수적 수라는 것은 $\iota(x)$가 대수적 수라는 뜻이고, $x \ne 0$이므로 $\iota(x) \ne 0$이다([[complex-field|복소수체]]의 (2)의 (i)). (1)에 의해 $\exp(\iota(x))$는 초월수이다. [[real-power|양수의 실수 거듭제곱]]의 (5)와 복소 지수함수의 (2)에 의해 $\iota(e^x) = \iota(\exp(x)) = \exp(\iota(x))$이므로 $e^x$은 초월수이다. 초월수인 실수는 무리수이다(대수적 수와 초월수의 (3)의 (iii)).
:::

## 예시와 반례

:::example[e 와 π 의 초월성]
$1$은 $0$이 아닌 대수적 수이므로 $\exp(1) = \iota(e)$는 초월수입니다. 또 $\exp(i\pi) = -1$은 대수적 수이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $i\pi \ne 0$이므로, (2)에 의해 $i\pi$가 초월수입니다. $i$는 $0$이 아닌 대수적 수이므로 $\pi = i\pi/i$도 초월수입니다([[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (ii)). 앞에서 [[transcendence-of-e|e 는 초월수이다]]와 [[transcendence-of-pi|π 는 초월수이다]]로 따로 증명한 두 결과가 한 정리의 두 경우로 나옵니다. 린데만–바이어슈트라스 정리의 증명은 이 두 결과를 쓰지 않으므로 순환하는 논증이 아닙니다.
:::

:::example[대수적 수로 적힌 지수]
$\exp\bigl(\frac{1 + i}{2}\bigr)$는 초월수입니다. 지수 $\frac{1 + i}{2}$는 $2X^2 - 2X + 1$의 근이고 $0$이 아닙니다. 이 수의 절댓값 $e^{1/2}$도 (3)에 의해 초월수입니다.
:::

:::counterexample[초월수에서의 값이 대수적 수인 경우]
$\exp(\iota(\ln 2)) = 2$이고 $\exp(i\pi/3) = \frac{1 + \sqrt{3}\,i}{2}$입니다. 두 값은 대수적 수이므로 (2)에 의해 $\ln 2$와 $i\pi/3$은 초월수입니다. (1)은 대수적 수에서의 값만 말하며, 초월수에서의 값이 초월수라고 하지 않습니다.
:::

## 확인 질문

:::check[(2)에서 $z$와 $\exp(z)$가 둘 다 초월수일 수도 있는가?]
그럴 수 있습니다. $z = \sqrt{2} + i\pi$로 두면 $\exp(z) = \exp(\sqrt{2})\exp(i\pi) = -\exp(\sqrt{2})$이고, (1)에 의해 $\exp(\sqrt{2})$가 초월수이므로 이 수도 초월수입니다. $z$가 대수적 수라면 $i\pi = z - \sqrt{2}$도 대수적 수가 되는데 $i\pi$는 초월수이므로 $z$도 초월수입니다.
:::

:::check[$x$가 $0$이 아닌 실수이고 $e^x$이 유리수이면 $x$는 어떤 수인가?]
초월수입니다. 유리수는 대수적 수이므로, $x$가 대수적 수라면 (3)과 어긋납니다.
:::
