---
title: 푸리에 변환의 곱셈 공식
title_en: The Multiplication Formula for the Fourier Transform
aliases: [푸리에 변환의 자기수반성, multiplication formula, self-adjointness of the Fourier transform]
kind: theorem
field: harmonic-analysis
msc: ["42A38"]
level: undergrad
summary: "알맞게 감소하는 두 함수 f, g 에 대하여 f 와 g 의 변환을 곱한 것의 적분은 f 의 변환과 g 를 곱한 것의 적분과 같다. 두 이상적분의 순서를 바꾸어 증명한다."
requires: [complex-number, complex-exponential-function, modulus-of-complex-number, addition-law-of-complex-exponential, derivative-of-complex-valued-function, continuity-of-complex-operations, maps-into-a-product, continuous-function-on-a-rectangle, composition-of-continuous-maps, improper-integral-of-complex-valued-function, swapping-improper-integrals, function-of-moderate-decrease, fourier-transform, fourier-transform-symmetries, fourier-transform-of-gaussian, fourier-transform-examples]
proof: full
sources:
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Distribution/SchwartzSpace/Fourier.lean, 정리 integral_fourier_mul_eq (245); Mathlib/Analysis/Fourier/FourierTransform.lean, 정리 integral_fourierIntegral_smul_eq_flip (245)"
    checked: original
    note: "integral_fourier_mul_eq 는 급감소함수에 대한 (1)의 등식이다. integral_fourierIntegral_smul_eq_flip 은 적분가능한 두 함수에 대한 꼴이고, 두 적분의 순서를 바꾸어 증명한다. (1)의 증명은 같은 길이다. 이 항목은 알맞게 감소하는 함수로 진술하고, 순서 바꾸기는 이 강의의 정리로 한다."
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Convolution 소절의 Convolution facts 4번 (p.86); 17장 Fourier transforms in L²(ℝ^d), Theorem 17.1 의 증명 (p.98); Assignment 3, Problem 18 (p.157)"
    checked: original
    note: "출처의 4번은 P(x) 가 적분가능한 함수 Q 의 진동 적분일 때 P 와 f 의 합성곱을 Q 와 f 의 변환의 곱의 적분으로 쓰는 식 (14.2)이다. (2)에서 g = Q 로 두고 g 의 변환과 f 를 합성곱으로 읽으면 같은 내용이고, 증명도 순서 바꾸기이다. Problem 18 은 L² 위의 푸리에 변환의 수반을 묻는다. Theorem 17.1 의 증명도 f(x)exp(−iξx) 에 f 의 변환과 가우스 함수를 곱한 것의 두 적분의 순서를 푸비니 정리로 바꾼다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 알맞게 감소한다는 것과 그 상수는 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform|푸리에 변환]]의 것이다. $f, g : \mathbb{R} \to \mathbb{C}$가 각각 상수 $A$, $B$로 알맞게 감소한다고 하자.

1. (**곱셈 공식**) $f\,\mathsf{F}g$와 $\mathsf{F}f\,g$는 둘 다 상수 $\pi A B$로 알맞게 감소하고
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} f(x)\,\mathsf{F}g(x)\,dx \\
   &\quad = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,g(\xi)\,d\xi
   \end{aligned}
   $$
   이다.
2. (진동을 곱한 꼴) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,g(\xi)\exp(2\pi i x\xi)\,d\xi \\
   &\quad = \int_{-\infty}^{\infty} f(y)\,\mathsf{F}g(y - x)\,dy
   \end{aligned}
   $$
   이고, 두 이상적분은 절대수렴한다.
:::

:::english
Complex numbers, $i$ and the complex exponential function $\exp$ are those of their entries. The improper integral $\int_{-\infty}^{\infty}$ is that of the entry on improper integrals of complex-valued functions; moderate decrease and its constant are those of the entry on functions of moderate decrease; the Fourier transform $\mathsf{F}f$ is that of the entry on the Fourier transform. Let $f, g : \mathbb{R} \to \mathbb{C}$ be of moderate decrease with constants $A$ and $B$ respectively.

1. (**Multiplication formula**) Both $f\,\mathsf{F}g$ and $\mathsf{F}f\,g$ are of moderate decrease with constant $\pi A B$, and
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} f(x)\,\mathsf{F}g(x)\,dx \\
   &\quad = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,g(\xi)\,d\xi.
   \end{aligned}
   $$
2. (With an oscillation) For every real $x$,
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,g(\xi)\exp(2\pi i x\xi)\,d\xi \\
   &\quad = \int_{-\infty}^{\infty} f(y)\,\mathsf{F}g(y - x)\,dy,
   \end{aligned}
   $$
   and both improper integrals converge absolutely.
:::

## 직관

$\exp(-2\pi i x\xi)$는 $x$와 $\xi$의 자리를 바꾸어도 그대로입니다. 그래서 $f(x)g(\xi)\exp(-2\pi i x\xi)$를 두 변수로 적분할 때 $\xi$를 먼저 적분하면 $g$의 변환이, $x$를 먼저 적분하면 $f$의 변환이 나옵니다. (1)은 두 계산의 답이 같다는 말입니다. $f$와 $g$가 모두 멀리서 작으므로 순서를 바꾸어도 됩니다.

이 공식의 쓸모는 변환을 한 함수에서 다른 함수로 옮기는 데 있습니다. $\mathsf{F}f$를 잘 모르더라도 $g$를 변환을 아는 함수로 고르면, $\mathsf{F}f$가 든 적분을 $f$가 든 적분으로 바꿀 수 있습니다. $\mathsf{F}f$ 자신은 알맞게 감소하지 않을 수도 있지만, $g$를 곱해 두었으므로 적분은 늘 수렴합니다.

(2)는 $g$에 진동 $\exp(2\pi i x\xi)$를 곱해 (1)에 넣은 것입니다. 진동을 곱하면 변환이 $x$만큼 옮겨지므로 오른쪽에 $\mathsf{F}g(y - x)$가 나타납니다.

## 증명

:::idea
$f(x)g(\xi)\exp(-2\pi i x\xi)$의 절댓값은 $x$만의 함수와 $\xi$만의 함수의 곱으로 눌린다. 그래서 두 이상적분의 순서를 바꿀 수 있다.
:::

:::proof
**(1).** [[fourier-transform|푸리에 변환]]의 (1), (2)에 의해 $\mathsf{F}g$는 연속이고 $|\mathsf{F}g| \le \pi B$이다. 따라서 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (ii)에 의해 $f\,\mathsf{F}g$는 상수 $\pi B \cdot A$로 알맞게 감소한다. $f$와 $g$를 바꾸면 $\mathsf{F}f\,g$도 상수 $\pi A B$로 알맞게 감소한다.

$K(x, \xi) = f(x)\,g(\xi)\exp(-2\pi i x\xi)$로 정한 $K : \mathbb{R} \times \mathbb{R} \to \mathbb{C}$를 생각한다. $(x, \xi)$에서의 값이 $f(x)$, $g(\xi)$인 함수는 사영과 $f$, $g$의 합성이고, $\exp(-2\pi i x\xi)$인 함수는 값이 $x\xi$인 연속함수와, 실수 $s$에서의 값이 $\exp(-2\pi i s)$인 연속함수의 합성이다([[maps-into-a-product]]의 (1), [[continuous-function-on-a-rectangle]]의 (2), [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)과 (1), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)). 따라서 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 $K$는 연속이다. [[modulus-of-complex-number]]의 (3)과 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해
$$
|K(x, \xi)| \le \frac{A}{1 + x^2} \cdot \frac{B}{1 + \xi^2}
$$
이고, 오른쪽의 두 인자는 $0$ 이상이며 그 이상적분은 수렴한다([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (1)의 (i)). [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (2)를 $I = J = \mathbb{R}$에 쓰면
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \Bigl(\int_{-\infty}^{\infty} K(x, \xi)\,d\xi\Bigr)\,dx \\
&\quad = \int_{-\infty}^{\infty} \Bigl(\int_{-\infty}^{\infty} K(x, \xi)\,dx\Bigr)\,d\xi
\end{aligned}
$$
이다. [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)에 의해 왼쪽의 안쪽 적분은 $f(x)\,\mathsf{F}g(x)$이고, 오른쪽의 안쪽 적분은 $g(\xi)\,\mathsf{F}f(\xi)$이다.

**(2).** $x$를 고정하고 $h(\xi) = \exp(2\pi i x\xi)\,g(\xi)$로 두자. $h$는 상수 $B$로 알맞게 감소하고([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (ii)), [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (2)에 의해 $\mathsf{F}h(y) = \mathsf{F}g(y - x)$이다. $f$와 $h$에 (1)을 쓰면 등식이 나온다. 두 피적분함수는 (1)에 의해 알맞게 감소하므로 이상적분은 절대수렴한다.
:::

## 예시와 반례

:::example[두 가우스 함수로 양쪽을 계산하기]
$t > 0$이고 $f(x) = \exp(-\pi x^2)$, $g(x) = \exp(-\pi t x^2)$이라 합시다. [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (1)에 의해 $\mathsf{F}g(x) = \frac{1}{\sqrt{t}}\exp(-\pi x^2/t)$이므로 (1)의 왼쪽은
$$
\begin{aligned}
&\frac{1}{\sqrt{t}}\int_{-\infty}^{\infty} \exp\Bigl(-\pi\Bigl(1 + \frac{1}{t}\Bigr)x^2\Bigr)\,dx \\
&\quad = \frac{1}{\sqrt{t}}\Bigl(1 + \frac{1}{t}\Bigr)^{-1/2} \\
&\quad = \frac{1}{\sqrt{t + 1}}
\end{aligned}
$$
입니다. $\mathsf{F}f = f$이므로 오른쪽은 $\int_{-\infty}^{\infty} \exp(-\pi(1 + t)\xi^2)\,d\xi = \frac{1}{\sqrt{1 + t}}$입니다. 두 값이 같습니다.
:::

:::example[모르는 적분을 다른 적분으로 바꾸기]
$t > 0$이고 $f(x) = \exp(-2\pi|x|)$, $g(x) = \exp(-\pi t x^2)$이라 합시다. [[fourier-transform-examples|푸리에 변환의 예]]의 (1)에 의해 $\mathsf{F}f(\xi) = \frac{1}{\pi(1 + \xi^2)}$이므로 (1)은
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \frac{\exp(-\pi t\xi^2)}{\pi(1 + \xi^2)}\,d\xi \\
&\quad = \frac{1}{\sqrt{t}}\int_{-\infty}^{\infty} \exp(-2\pi|x|) \\
&\qquad\qquad \cdot \exp\Bigl(-\frac{\pi x^2}{t}\Bigr)\,dx
\end{aligned}
$$
가 됩니다. 왼쪽의 분수함수가 오른쪽에서는 지수함수로 바뀌었습니다. $\exp(-2\pi|x|)$는 $x \ne 0$에서 $1$보다 작으므로 오른쪽은 $\frac{1}{\sqrt{t}} \cdot \sqrt{t} = 1$보다 작고, 왼쪽의 값도 $1$보다 작다는 것을 바로 읽을 수 있습니다.
:::

:::counterexample[두 함수를 모두 변환하면 적분이 달라지는 예]
(1)은 변환을 한쪽에서 다른 쪽으로 옮기는 식이지, 두 함수에 한꺼번에 변환을 붙이는 식이 아닙니다. $f(x) = g(x) = x\exp(-\pi x^2)$이라 합시다. [[fourier-transform-examples|푸리에 변환의 예]]의 (3)에 의해 $\mathsf{F}f(\xi) = -i\xi\exp(-\pi\xi^2)$이므로
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,\mathsf{F}g(\xi)\,d\xi \\
&\quad = -\int_{-\infty}^{\infty} \xi^2\exp(-2\pi\xi^2)\,d\xi
\end{aligned}
$$
은 음수입니다. 그러나 $\int_{-\infty}^{\infty} f(x)g(x)\,dx = \int_{-\infty}^{\infty} x^2\exp(-2\pi x^2)\,dx$는 양수입니다.
:::

## 확인 질문

:::check[(2)에서 x = 0 으로 두면 무엇이 나오는가?]
$\exp(0) = 1$이고 $\mathsf{F}g(y - 0) = \mathsf{F}g(y)$이므로 (1)이 나옵니다. 증명은 (1)에서 (2)로 가지만, 진술로는 (2)가 (1)을 포함합니다.
:::

:::check[g 를 값이 1 인 상수함수로 두고 (2)를 쓸 수 있는가?]
쓸 수 없습니다. 상수함수 $1$은 알맞게 감소하지 않고, 푸리에 변환도 정해지지 않습니다. 그 대신 $g(\xi) = \exp(-\pi t\xi^2)$을 쓰면 $t$가 작을 때 넓은 범위에서 $1$에 가까우면서 (1)과 (2)의 가정을 만족합니다.
:::
