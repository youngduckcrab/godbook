---
title: 푸리에 변환
title_en: The Fourier Transform
aliases: [푸리에 적분, 실수 전체 위의 함수의 푸리에 변환, Fourier transform, Fourier integral]
kind: definition
field: harmonic-analysis
msc: ["42A38"]
level: undergrad
summary: "알맞게 감소하는 함수 f 와 실수 ξ 에 대하여 f(x) 에 exp(−2πixξ) 를 곱해 실수 전체에서 적분한 값을 ξ 의 함수로 본 것을 f 의 푸리에 변환이라 한다. 이 이상적분은 절대수렴하고, 푸리에 변환은 |f| 의 적분으로 눌리는 연속함수이며 f 에 대해 선형이다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, definition-of-pi, function-of-moderate-decrease, improper-integral-of-complex-valued-function, continuous-map, fourier-coefficients, derivative-of-complex-valued-function, addition-law-of-complex-exponential, maps-into-a-product, continuous-function-on-a-rectangle, composition-of-continuous-maps, continuity-of-complex-operations, swapping-improper-integrals]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Definition 14.1 (p.79), Theorem 14.2 (p.80), Example 14.8 의 2번 (p.81)"
    checked: original
    note: "출처는 ℝ^d 의 L¹ 함수에 대해 exp(−iξx) 를 곱한 르베그 적분으로 정의한다. 이 항목의 𝖥f(ξ) 는 d = 1 일 때 출처의 변환의 2πξ 에서의 값이다. 이 항목은 알맞게 감소하는 함수에서만 이상적분으로 정의한다. (1)의 어림, (2)의 연속, (3)의 선형성은 출처 Theorem 14.2 에 있다. 출처는 고르게 연속이라는 것까지 진술하고 우세 수렴 정리로 증명한다. (3)의 두 변환의 차의 어림은 출처의 f_m → f in L¹ 이면 변환이 L^∞ 에서 수렴한다는 줄과 같은 내용이다. 확인 질문 'f 가 실숫값 함수이면 푸리에 변환의 값도 실수인가?'의 함수는 Example 14.8 의 2번의 함수 (1 − |x|)1_{[−1,1]}(x) 를 1 만큼 옮긴 것이다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2절 Riemann's Integral Representation (1859), 식 (2.2) (p.5)"
    checked: original
    note: "출처의 정의가 이 항목과 같은 정규화이다. 지수에 2π 가 들어 있다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Fourier/FourierTransform.lean, 정리 norm_fourierIntegral_le_integral_norm (99–103), fourierIntegral_continuous (162–171)"
    checked: original
    note: "출처도 지수에 2π 를 넣은 변환을 기본으로 둔다. 적은 두 정리는 일반적인 꼴의 푸리에 적분이 절댓값의 적분으로 눌리고, 적분가능한 함수에서 연속이라는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 알맞게 감소한다는 것과 그 상수는 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 이상적분 $\int_{-\infty}^{\infty}$와 절대수렴은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 것이다. $\mathbb{R}$와 $\mathbb{C}$에는 보통의 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다.

**푸리에 변환.** $f : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자. 실수 $\xi$에서의 값이
$$
\begin{aligned}
&\mathsf{F}f(\xi) \\
&\quad = \int_{-\infty}^{\infty} f(x) \exp(-2\pi i x \xi)\,dx
\end{aligned}
$$
인 함수 $\mathsf{F}f : \mathbb{R} \to \mathbb{C}$를 $f$의 **푸리에 변환**(Fourier transform)이라 한다. 아래 (1)에 의해 이 이상적분은 모든 실수 $\xi$에서 수렴한다. 식으로 정한 함수의 푸리에 변환은 $\mathsf{F}\bigl(\exp(-\pi x^2)\bigr)(\xi)$처럼 식을 괄호 안에 적어 나타내고, 이때 $x$는 변환하는 함수의 변수이다. 실함수 $g : \mathbb{R} \to \mathbb{R}$가 알맞게 감소하면 $\mathsf{F}g$는 $\mathsf{F}(\iota \circ g)$를 뜻한다. 알맞게 감소하지 않는 함수에는 이 기호를 쓰지 않는다.

다음이 성립한다. 아래에서 $f$, $g$는 알맞게 감소하는 함수 $\mathbb{R} \to \mathbb{C}$이고, $f$의 상수는 $A$이며, $w$는 복소수, $\xi$는 실수이다.

1. (수렴과 유계) $x$에서의 값이 $f(x)\exp(-2\pi i x\xi)$인 함수는 상수 $A$로 알맞게 감소하고, 그 절댓값의 $x$에서의 값은 $|f(x)|$이다. 따라서 $\mathsf{F}f(\xi)$를 정하는 이상적분은 절대수렴하고
   $$
   |\mathsf{F}f(\xi)| \le \int_{-\infty}^{\infty} |f(x)|\,dx \le \pi A
   $$
   이다.
2. (연속) $\mathsf{F}f : \mathbb{R} \to \mathbb{C}$는 연속이다.
3. (선형성) $\mathsf{F}(f + g) = \mathsf{F}f + \mathsf{F}g$이고 $\mathsf{F}(wf) = w\,\mathsf{F}f$이다. 또
   $$
   \begin{aligned}
   &|\mathsf{F}f(\xi) - \mathsf{F}g(\xi)| \\
   &\quad \le \int_{-\infty}^{\infty} |f(x) - g(x)|\,dx
   \end{aligned}
   $$
   이다.
4. ($0$에서의 값) $\mathsf{F}f(0) = \int_{-\infty}^{\infty} f(x)\,dx$이다.
:::

:::english
Complex numbers, $i$, the operations of the field $\mathbb{C}$, the map $\iota$, the convention for writing real numbers in place of complex ones, moduli, the complex exponential function $\exp$ and the number $\pi$ are those of their entries. Moderate decrease and its constant are those of the entry on functions of moderate decrease, and the improper integral $\int_{-\infty}^{\infty}$ and absolute convergence those of the entry on the improper integral of a complex-valued function. $\mathbb{R}$ and $\mathbb{C}$ carry their usual metrics, and continuity is that of the entry on continuous maps between topological spaces.

**The Fourier transform.** Let $f : \mathbb{R} \to \mathbb{C}$ be a function of moderate decrease. The function $\mathsf{F}f : \mathbb{R} \to \mathbb{C}$ whose value at a real number $\xi$ is
$$
\begin{aligned}
&\mathsf{F}f(\xi) \\
&\quad = \int_{-\infty}^{\infty} f(x) \exp(-2\pi i x \xi)\,dx
\end{aligned}
$$
is called the **Fourier transform** of $f$. By (1) below this improper integral converges for every real $\xi$. The Fourier transform of a function given by a formula is denoted by writing the formula in parentheses, as in $\mathsf{F}\bigl(\exp(-\pi x^2)\bigr)(\xi)$, where $x$ is the variable of the function being transformed. If a real-valued function $g : \mathbb{R} \to \mathbb{R}$ is of moderate decrease, $\mathsf{F}g$ means $\mathsf{F}(\iota \circ g)$. The symbol is not used for functions that are not of moderate decrease.

The following hold. Here $f$, $g$ are functions $\mathbb{R} \to \mathbb{C}$ of moderate decrease, $A$ is the constant of $f$, $w$ is a complex number and $\xi$ is a real number.

1. (Convergence and boundedness) The function with value $f(x)\exp(-2\pi i x\xi)$ at $x$ is of moderate decrease with constant $A$, and the value of its modulus at $x$ is $|f(x)|$. Hence the improper integral defining $\mathsf{F}f(\xi)$ converges absolutely, and
   $$
   |\mathsf{F}f(\xi)| \le \int_{-\infty}^{\infty} |f(x)|\,dx \le \pi A.
   $$
2. (Continuity) $\mathsf{F}f : \mathbb{R} \to \mathbb{C}$ is continuous.
3. (Linearity) $\mathsf{F}(f + g) = \mathsf{F}f + \mathsf{F}g$ and $\mathsf{F}(wf) = w\,\mathsf{F}f$. Moreover
   $$
   \begin{aligned}
   &|\mathsf{F}f(\xi) - \mathsf{F}g(\xi)| \\
   &\quad \le \int_{-\infty}^{\infty} |f(x) - g(x)|\,dx.
   \end{aligned}
   $$
4. (Value at $0$) $\mathsf{F}f(0) = \int_{-\infty}^{\infty} f(x)\,dx$.
:::

## 직관

[[fourier-coefficients|푸리에 계수]]는 $2\pi$-주기함수에 $\exp(-inx)$를 곱해 한 주기에서 적분한 수입니다. 주기가 없는 함수에서는 어떤 진동수를 특별히 고를 까닭이 없으므로 모든 실수 $\xi$에 대해 $\exp(-2\pi i x\xi)$를 곱하고, 한 주기 대신 실수 전체에서 적분합니다. $f$ 안에 $\exp(2\pi i x\xi)$와 박자가 맞는 부분이 많으면 곱이 한쪽으로 모여 적분이 커지고, 박자가 맞지 않으면 곱이 돌면서 서로 지워집니다.

지수에 $2\pi$를 넣으면 $\xi$는 $x$가 $1$만큼 늘 때 $\exp(2\pi i x\xi)$가 도는 바퀴 수가 됩니다. $2\pi$를 넣지 않는 책에서는 같은 변환을 $2\pi\xi$라는 눈금으로 읽습니다. 책을 옮겨 다닐 때 식 앞의 상수와 지수의 상수가 달라 보이는 것은 이 눈금 때문입니다.

$|\exp(-2\pi i x\xi)| = 1$이므로 곱해도 크기는 바뀌지 않습니다. 그래서 $\xi$가 무엇이든 같은 함수 $|f|$가 적분을 누르고, (1)의 어림과 (2)의 연속이 모두 여기서 나옵니다. 다만 $\mathsf{F}f$가 연속이고 유계라는 것까지만 말할 수 있고, $\mathsf{F}f$를 실수 전체에서 다시 적분할 수 있는지는 $f$에 따라 다릅니다.

## 증명

:::idea
$\exp(-2\pi i x\xi)$의 절댓값이 $1$이라는 것으로 (1)을 얻고, 모든 $\xi$에서 통하는 누르는 함수 $A/(1 + x^2)$이 있으므로 매개변수에 대한 연속 정리로 (2)를 얻는다.
:::

:::proof
**(1).** $x$에서의 값이 $\exp(-2\pi i x\xi)$인 함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)과 (1)에 의해 연속이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 절댓값이 늘 $1$이다. [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (ii)에서 $C = 1$로 두면 곱은 상수 $A$로 알맞게 감소한다. [[modulus-of-complex-number]]의 (3)에 의해 $|f(x)\exp(-2\pi i x\xi)| = |f(x)|$이다. 그 항목의 (1)의 (i)이 나머지를 준다.

**(2).** $K(\xi, x) = f(x)\exp(-2\pi i x\xi)$로 정한 $K : \mathbb{R} \times \mathbb{R} \to \mathbb{C}$를 생각한다. $(\xi, x)$에서의 값이 $f(x)$인 함수는 사영과 $f$의 합성이고, $\exp(-2\pi i x\xi)$인 함수는 $(\xi, x)$에서의 값이 $x\xi$인 연속함수와, 실수 $s$에서의 값이 $\exp(-2\pi i s)$인 연속함수의 합성이다([[maps-into-a-product]]의 (1), [[continuous-function-on-a-rectangle]]의 (2), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)). 따라서 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 $K$는 연속이다. $|K(\xi, x)| \le A/(1 + x^2)$이고 오른쪽의 이상적분은 수렴하므로, [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (3)에 의해 $\mathsf{F}f$는 연속이다.

**(3).** $f + g$와 $wf$는 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (i)에 의해 알맞게 감소하므로 푸리에 변환이 정해진다. 두 등식은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)에서 나온다. 따라서 $\mathsf{F}f - \mathsf{F}g = \mathsf{F}(f + (-1)g)$이고, 여기에 (1)을 쓰면 부등식이 나온다.

**(4).** $\exp(0) = 1$이므로 $\xi = 0$을 넣으면 된다.
:::

## 예시와 반례

:::example[누르는 상수로 푸리에 변환의 크기를 어림하는 예]
$f(x) = \frac{1}{1 + x^2}$은 상수 $1$로 알맞게 감소합니다. (4)에 의해 $\mathsf{F}f(0) = \pi$이고, (1)에 의해 모든 $\xi$에서 $|\mathsf{F}f(\xi)| \le \pi$입니다. 이 함수에서는 (1)의 어림이 $\xi = 0$에서 등호가 됩니다. $f$의 값이 모두 $0$ 이상이면 언제나 $|\mathsf{F}f(\xi)| \le \mathsf{F}f(0)$입니다.
:::

:::example[두 함수가 가까우면 푸리에 변환도 가깝다는 것을 수로 보는 예]
$f(x) = \exp(-\pi x^2)$이고 $g(x) = \exp(-\pi x^2) + \frac{\varepsilon}{1 + x^2}$($\varepsilon > 0$)이라 합시다. (3)에 의해 모든 $\xi$에서 $|\mathsf{F}f(\xi) - \mathsf{F}g(\xi)| \le \pi\varepsilon$입니다. 오른쪽이 $\xi$에 따르지 않으므로 $\varepsilon$이 작으면 두 푸리에 변환은 실수 전체에서 고르게 가깝습니다.
:::

:::counterexample[값이 1 인 상수함수에는 이 정의를 쓸 수 없다]
$f(x) = 1$이면 $f(x)\exp(-2\pi i x\xi)$의 이상적분은 어떤 실수 $\xi$에서도 수렴하지 않습니다. $\xi = 0$이면 $\int_{-R}^{R} 1\,dx = 2R$입니다. $\xi \ne 0$이면 $d > 0$에서 $\int_0^d \exp(-2\pi i x\xi)\,dx = \frac{1 - \exp(-2\pi i d\xi)}{2\pi i\xi}$이고, $d = n/|\xi|$($n$은 자연수)이면 $0$, $d = (n + \frac{1}{2})/|\xi|$이면 $\frac{1}{\pi i\xi}$이므로 $d$를 크게 해도 한 수로 모이지 않습니다. 절댓값이 유계라는 것만으로는 부족하고, 멀리서 작아지는 조건이 필요합니다.
:::

## 확인 질문

:::check[영함수의 푸리에 변환은 무엇인가?]
영함수입니다. $A = 0$으로 잡으면 (1)이 $|\mathsf{F}f(\xi)| \le 0$을 줍니다.
:::

:::check[f 가 실숫값 함수이면 푸리에 변환의 값도 실수인가?]
그렇지 않을 수 있습니다. $0 \le x \le 2$에서 $f(x) = 1 - |x - 1|$이고 그 밖에서 $f(x) = 0$인 함수를 봅시다. 연속이고 $[0, 2]$ 밖에서 $0$이므로 알맞게 감소합니다. $\exp(-\pi i x/2) = \cos(\pi x/2) - i\sin(\pi x/2)$이므로 $\mathsf{F}f(1/4)$의 허수부는 $-\int_0^2 f(x)\sin(\pi x/2)\,dx$입니다. $0 < x < 2$에서 $f(x)$와 $\sin(\pi x/2)$가 모두 양수이므로 이 값은 음수이고, $\mathsf{F}f(1/4)$은 실수가 아닙니다.
:::
