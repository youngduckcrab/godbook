---
title: 로그의 초월성
title_en: Transcendence of Logarithms
aliases: [대수적 수의 로그의 초월성, 자연로그의 초월성, ln 2 의 초월성, transcendence of logarithms of algebraic numbers]
kind: corollary
field: number-theory
msc: ["11J81"]
level: undergrad
summary: "exp(z) 가 대수적 수이고 z 가 0 이 아니면 z 는 초월수이다. 따라서 1 이 아닌 양의 실수 x 가 대수적 수이면 ln x 는 초월수이고, 1 이 아닌 양의 실수 x 에 대하여 x 와 ln x 가운데 적어도 하나는 초월수이다."
requires: [algebraic-number, complex-field, complex-exponential-function, exponential-function, natural-logarithm, laws-of-logarithm, hermite-lindemann-theorem, arithmetic-of-transcendental-numbers, arithmetic-of-irrational-numbers, consequences-of-transcendence-of-e, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: afp-transcendental-numbers
    loc: "corollary transcendental_complex_logarithm (Hermite_Lindemann.thy:2352–2359), corollary transcendental_Ln (:2361–2367), corollary pi_transcendental (:2376–2381)"
    checked: original
    note: "앞의 따름정리가 (1)에서 w 가 1 이 아닌 경우이다. 바로 위의 글은 어느 가지를 잡아도 된다고 적는다('no matter which branch cut'). 뒤의 따름정리는 복소수의 로그의 한 가지에 대한 것이고, (2)는 양의 실수의 자연로그만 말한다. pi_transcendental 은 앞의 따름정리를 값 −1 에 써서 π 의 초월성을 얻으며, 예시 'exp(z) = 1 의 0 이 아닌 해' 가 값 1 에서 같은 일을 한다."
  - ref: mathlib4-transcendental-numbers
    loc: "theorem Complex.transcendental_log (NumberTheory_Transcendental_Lindemann_Basic.lean:241–246)"
    checked: original
    note: "출처도 로그의 값이 0 이 아니라는 가정으로 진술한다. (1)이 z 가 0 이 아니라는 가정을 두는 것과 같은 꼴이다."
  - ref: wright-theory-of-algebraic-numbers
    loc: "2장 Complex Number Fields, Theorem 9 (p.12)"
    checked: original
    note: "반례 '(2)로 답할 수 없는 로그의 비' 에서 말하는 겔폰트–슈나이더 정리의 진술이 있는 자리이다(출처의 표기는 Gelfand-Schneider). 출처는 0 도 1 도 아닌 대수적 수 α 와 유리수가 아닌 대수적 수 β 에 대하여 α^β 이 초월수라고 진술하고, 증명은 베이커의 책 Theorem 2.1 에 맡긴다. α = 2, β = ln 3/ln 2 로 두면 α^β = 3 은 대수적 수이므로, 이 정리에서 유리수가 아닌 β 는 초월수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대수적 수와 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, $\exp$는 [[complex-exponential-function|복소 지수함수]], 함수 $\iota$는 [[complex-field|복소수체]], 자연로그 $\ln$과 양의 실수 전체의 집합 $\mathbb{R}_{>0}$은 [[natural-logarithm|자연로그]]의 것이다.

1. (복소수) $z$가 $0$이 아닌 복소수이고 $\exp(z)$가 대수적 수이면 $z$는 초월수이다. 특히 $w$가 $1$이 아닌 대수적 수이면 $\exp(z) = w$인 복소수 $z$는 모두 초월수이다.
2. (자연로그) $x \in \mathbb{R}_{>0}$가 대수적 수일 때, $\ln x$가 대수적 수인 것은 정확히 $x = 1$일 때이다. 곧 $x$가 $1$이 아닌 양의 실수이고 대수적 수이면 $\ln x$는 초월수이다.
3. (둘 가운데 하나) $x$가 $1$이 아닌 양의 실수이면 $x$와 $\ln x$ 가운데 적어도 하나는 초월수이다.
4. (대수적 수와의 계산) $x$가 $1$이 아닌 양의 실수이고 대수적 수이며 $\alpha$가 대수적 수이면, $\alpha + \ln x$는 초월수이다. $\alpha \ne 0$이면 $\alpha \ln x$는 초월수이다.
:::

:::english
Algebraic and transcendental numbers are as usual, $\exp$ is the complex exponential function, the map $\iota$ is that of the field of complex numbers, and the natural logarithm $\ln$ and the set $\mathbb{R}_{>0}$ of positive real numbers are those of the natural logarithm.

1. (Complex numbers) If $z$ is a nonzero complex number and $\exp(z)$ is algebraic, then $z$ is transcendental. In particular, if $w$ is an algebraic number other than $1$, then every complex number $z$ with $\exp(z) = w$ is transcendental.
2. (Natural logarithm) For an algebraic number $x \in \mathbb{R}_{>0}$, $\ln x$ is algebraic if and only if $x = 1$. That is, if $x$ is a positive real number other than $1$ which is algebraic, then $\ln x$ is transcendental.
3. (At least one of the two) If $x$ is a positive real number other than $1$, then at least one of $x$ and $\ln x$ is transcendental.
4. (Arithmetic with algebraic numbers) If $x$ is a positive real number other than $1$ which is algebraic and $\alpha$ is an algebraic number, then $\alpha + \ln x$ is transcendental. If $\alpha \ne 0$, then $\alpha \ln x$ is transcendental.
:::

## 직관

로그는 지수함수를 거꾸로 읽은 것입니다. 에르미트–린데만 정리는 $0$이 아닌 대수적 수에서 출발하면 지수함수의 값이 초월수라고 말합니다. 그러니 도착한 값이 대수적 수였다면, 출발한 곳은 $0$이거나 초월수여야 합니다.

자연로그에서 예외는 $x = 1$ 하나입니다. $\ln 1 = 0$이기 때문입니다. 앞에서 $e$의 초월성만으로 얻은 것은 $x$가 $1$이 아닌 양의 대수적 수일 때 $\ln x$가 무리수라는 데까지였습니다([[consequences-of-transcendence-of-e|e 의 초월성의 따름]]의 (5)). (2)는 결론을 초월수로 높인 것입니다.

(1)의 $z$는 어느 하나로 정해지지 않습니다. $\exp(z) = w$이면 $z + 2\pi i$, $z - 2\pi i$에서도 같은 값을 갖습니다. (1)은 그 가운데 무엇을 골라도 $0$이 아니기만 하면 초월수라고 말합니다.

## 증명

:::idea
에르미트–린데만 정리의 (2)에서 $\exp(z)$ 쪽이 대수적 수이면 $z$ 쪽이 초월수이다.
:::

:::hint
$x > 0$이면 $\exp(\iota(\ln x)) = \iota(x)$이다.
:::

:::proof
**(1)의 증명.** [[hermite-lindemann-theorem|에르미트–린데만 정리]]의 (2)에 의해 $z$와 $\exp(z)$ 가운데 적어도 하나는 초월수이다. $\exp(z)$는 대수적 수이므로 $z$가 초월수이다. 또 $w$가 $1$이 아닌 대수적 수이고 $\exp(z) = w$이면, $\exp(0) = 1 \ne w$이므로([[complex-exponential-function|복소 지수함수]]의 (3)) $z \ne 0$이고 앞의 말이 적용된다.

**(2)의 증명.** $\ln 1 = 0$은 대수적 수이다([[natural-logarithm|자연로그]]의 (1)). $x \ne 1$이라 하자. $\ln$은 단사이므로(자연로그의 (3)) $\ln x \ne \ln 1 = 0$이다. $z = \iota(\ln x)$로 두면 $z \ne 0$이고, 복소 지수함수의 (2)와 [[exponential-function|지수함수]]의 (1)에 의해
$$
\exp(z) = \iota(\exp(\ln x)) = \iota(x)
$$
이다. $\iota(x)$는 대수적 수이므로 (1)에 의해 $z$는 초월수이다. 곧 $\ln x$는 초월수이다.

**(3)의 증명.** $x$가 초월수이면 더 보일 것이 없고, 대수적 수이면 (2)에 의해 $\ln x$가 초월수이다.

**(4)의 증명.** (2)에 의해 $\ln x$는 초월수이므로 [[arithmetic-of-transcendental-numbers|초월수의 계산]]의 (1)의 (i)과 (ii)에서 나온다.
:::

## 예시와 반례

:::example[정수와 제곱근의 로그]
$n$이 $2$ 이상인 정수이면 $\ln n$은 초월수입니다. $\ln \sqrt{2}$도 (2)에 의해 초월수이고, 이것은 (4)에서 $\alpha = \frac{1}{2}$로 둔 $\frac{1}{2}\ln 2$와 같습니다. $\varphi_0 = \frac{1 + \sqrt{5}}{2}$는 $X^2 - X - 1$의 근이므로 $\ln \varphi_0$도 초월수입니다.
:::

:::example[exp(z) = 1 의 0 이 아닌 해]
$\exp(z) = 1$이고 $z \ne 0$이면 $z$는 (1)에 의해 초월수입니다. $w = 1$은 (1)의 뒷문장에서는 빠지지만 앞문장에는 들어갑니다. $\exp(2\pi i) = 1$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $2\pi i$는 초월수이고, $\pi$도 그렇습니다.
:::

:::counterexample[(2)로 답할 수 없는 로그의 비]
$\frac{\ln 3}{\ln 2}$은 무리수입니다. $3$과 $2$의 거듭제곱이 같을 수 없기 때문입니다([[arithmetic-of-irrational-numbers|무리수의 산술과 로그의 비]]의 (4)의 (ii)). 분자와 분모가 저마다 초월수라는 것은 (2)에서 나오지만, 초월수의 비가 초월수라는 법칙은 없습니다. 예를 들어 $\frac{\ln 4}{\ln 2} = 2$입니다. 그래서 이 항목의 진술만으로는 $\frac{\ln 3}{\ln 2}$이 초월수인지 알 수 없습니다. 대수적 수의 로그의 비는 겔폰트–슈나이더 정리가 다루는데, 이 강의는 그 정리를 증명하지 않습니다.
:::

## 확인 질문

:::check[$\ln x$가 $0$이 아닌 대수적 수인 실수 $x$가 있는가? 있다면 $x$는 어떤 수인가?]
있습니다. $x = e^{\sqrt{2}}$이면 $\ln x = \sqrt{2}$입니다. 이런 $x$는 (3)에 의해 모두 초월수입니다.
:::

:::check[$\ln 2 + \ln 3$과 $\ln 2 + \ln \frac{1}{2}$은 초월수인가?]
앞의 것은 $\ln 6$이므로([[laws-of-logarithm|로그의 성질]]의 (1)) 초월수이고, 뒤의 것은 $\ln 1 = 0$이므로 대수적 수입니다. 초월수 둘의 합은 값을 정리해 보기 전에는 알 수 없습니다. 양의 대수적 수의 로그끼리의 합은 곱의 로그이므로, 곱이 $1$이 아닐 때 정확히 초월수입니다.
:::
