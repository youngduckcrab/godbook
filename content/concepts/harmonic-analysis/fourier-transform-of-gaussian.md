---
title: 가우스 함수의 푸리에 변환
title_en: The Fourier Transform of a Gaussian
aliases: [가우시안의 푸리에 변환, exp(−πx²) 의 푸리에 변환, 자기 자신이 푸리에 변환인 함수, Fourier transform of a Gaussian, self-dual Gaussian]
kind: theorem
field: harmonic-analysis
msc: ["42A38", "33B10"]
level: undergrad
summary: "양수 t 에 대하여 exp(−πtx²) 의 푸리에 변환은 1/√t 에 exp(−πξ²/t) 를 곱한 것이다. t = 1 이면 함수와 변환이 같다. 변환이 만족하는 미분방정식 y′ = −2πξy 와 가우스 적분으로 증명한다."
requires: [complex-number, complex-exponential-function, square-root-exists, definition-of-pi, fourier-transform, rapidly-decreasing-function, derivative-of-complex-valued-function, fourier-transform-and-derivatives, gaussian-integral, improper-integral-of-complex-valued-function, fourier-transform-symmetries]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Example 14.8 의 4번 (pp.81–82), Table 14.1 (p.82)"
    checked: original
    note: "출처는 exp(−x²/2) 의 변환 g 가 g′(ξ) = −ξg(ξ) 를 만족한다는 것을 적분 안의 미분과 부분적분으로 얻고, g(0) 의 값과 함께 미분방정식을 푼다. 이 항목은 (2)를 같은 길로 증명하고 (1)은 크기 바꾸기로 얻는다. 적분 안의 미분과 부분적분은 앞 항목의 두 식으로 대신했다. 상수가 다른 것은 정규화가 다르기 때문이다. 예시 '지수가 −x²/2 인 함수의 변환'은 출처의 4번과 같은 함수이고, 거기서 η 로 적은 식이 출처의 식이다."
  - ref: gelbart-miller-riemann-zeta
    loc: "2.1절 Mellin Transforms of Theta Functions, 첫 문단 (p.6)"
    checked: original
    note: "출처는 exp(−πx²t) 의 변환이 (1)의 식이라는 것을 증명 없이 적고, 이것을 푸아송 합 공식에 넣는다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/SpecialFunctions/Gaussian/FourierTransform.lean, 정리 fourier_gaussian_pi (227), fourier_gaussian_pi' (207)"
    checked: original
    note: "출처의 fourier_gaussian_pi 는 실수부가 양수인 복소수 b 에서의 식이고, b = t 가 양수이면 (1)이다. fourier_gaussian_pi' 는 지수에 일차항이 더 있는 꼴이며, 그 일차항의 계수가 순허수이면 (3)이다. 출처는 직사각형 경로 위의 복소적분으로 증명하므로 길이 다르다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 제곱근 $\sqrt{t}$는 [[square-root-exists|제곱근의 존재]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 푸리에 변환 $\mathsf{F}$와 괄호 안에 식을 적는 기호는 [[fourier-transform|푸리에 변환]]의 것이다. $t$를 양의 실수라 하자. $x$에서의 값이 $\exp(-\pi t x^2)$인 함수 $\mathbb{R} \to \mathbb{C}$는 [[rapidly-decreasing-function|급감소함수]]의 (4)에 의해 급감소하고, 따라서 알맞게 감소한다. 다음이 모든 실수 $\xi$에서 성립한다.

1. (변환)
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(-\pi t x^2)\bigr)(\xi) \\
   &\quad = \frac{1}{\sqrt{t}}\exp\Bigl(-\frac{\pi\xi^2}{t}\Bigr)
   \end{aligned}
   $$
   이다. 특히 ($\xi = 0$) $\int_{-\infty}^{\infty} \exp(-\pi t x^2)\,dx = \frac{1}{\sqrt{t}}$이다.
2. ($t = 1$) $\mathsf{F}\bigl(\exp(-\pi x^2)\bigr)(\xi) = \exp(-\pi\xi^2)$이다. 곧 $\exp(-\pi x^2)$은 자기 자신의 푸리에 변환이다.
3. (진동을 곱한 것) 실수 $a$에 대하여
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(2\pi i a x)\exp(-\pi t x^2)\bigr)(\xi) \\
   &\quad = \frac{1}{\sqrt{t}}\exp\Bigl(-\frac{\pi(\xi - a)^2}{t}\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers, $i$, the complex exponential function $\exp$, the square root $\sqrt{t}$ and the number $\pi$ are those of their entries. The Fourier transform $\mathsf{F}$ and the notation with a formula in parentheses are those of the entry on the Fourier transform. Let $t$ be a positive real number. By (4) of the entry on rapidly decreasing functions, the function $\mathbb{R} \to \mathbb{C}$ with value $\exp(-\pi t x^2)$ at $x$ is rapidly decreasing, hence of moderate decrease. The following hold for every real $\xi$.

1. (The transform)
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(-\pi t x^2)\bigr)(\xi) \\
   &\quad = \frac{1}{\sqrt{t}}\exp\Bigl(-\frac{\pi\xi^2}{t}\Bigr).
   \end{aligned}
   $$
   In particular ($\xi = 0$) $\int_{-\infty}^{\infty} \exp(-\pi t x^2)\,dx = \frac{1}{\sqrt{t}}$.
2. ($t = 1$) $\mathsf{F}\bigl(\exp(-\pi x^2)\bigr)(\xi) = \exp(-\pi\xi^2)$. That is, $\exp(-\pi x^2)$ is its own Fourier transform.
3. (Multiplied by an oscillation) For a real number $a$,
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(\exp(2\pi i a x)\exp(-\pi t x^2)\bigr)(\xi) \\
   &\quad = \frac{1}{\sqrt{t}}\exp\Bigl(-\frac{\pi(\xi - a)^2}{t}\Bigr).
   \end{aligned}
   $$
:::

## 직관

$G(x) = \exp(-\pi x^2)$은 $G' = -2\pi x\,G$를 만족합니다. 이 방정식에는 미분과 $x$를 곱하는 것이 하나씩 들어 있습니다. 푸리에 변환은 미분을 곱셈으로, 곱셈을 미분으로 바꾸므로, 방정식을 변환해도 같은 꼴의 방정식이 나옵니다. 같은 방정식을 만족하고 $0$에서의 값이 같은 두 함수는 같으므로 $G$의 변환은 $G$입니다. $0$에서의 값이 같다는 것은 $\int_{-\infty}^{\infty} \exp(-\pi x^2)\,dx = 1$이라는 가우스 적분의 값입니다. 지수에 $\pi$를 넣어 둔 것은 이 값을 $1$로 맞추기 위해서입니다.

$t$가 크면 $\exp(-\pi t x^2)$은 좁고 뾰족하며 그 변환은 낮고 넓게 퍼집니다. $t$가 $0$에 가까우면 거꾸로입니다. $t$와 $1/t$이 자리를 바꾸는 이 식을 정수마다의 값으로 더하면 세타 함수의 변환식이 됩니다.

## 증명

:::idea
$t = 1$일 때 변환 $y$가 $y' = -2\pi\xi y$를 만족하는 것을 보이고, $y(\xi)\exp(\pi\xi^2)$이 상수임을 도함수로 확인한다. 나머지는 크기 바꾸기와 진동을 곱하는 규칙이다.
:::

:::hint
$y'$을 구할 때 나오는 $-2\pi i x\,G(x)$를 $G'(x)$로 나타내 봅니다.
:::

:::proof
**(2).** $G(x) = \exp(-\pi x^2)$, $y = \mathsf{F}G$로 두자. $G$는 급감소하므로 $G'$과 $xG(x)$도 알맞게 감소하고([[rapidly-decreasing-function|급감소함수]]의 (1)의 (ii)), [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (6), (8)에 의해 $G'(x) = -2\pi x\,G(x)$이다. [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (2), [[fourier-transform|푸리에 변환]]의 (3), 다시 맞바꿈의 (1)을 차례로 쓰면 $y$는 연속미분가능하고
$$
\begin{aligned}
y'(\xi) &= \mathsf{F}\bigl(-2\pi i x\,G(x)\bigr)(\xi) \\
&= i\,\mathsf{F}(G')(\xi) \\
&= i \cdot 2\pi i\xi\,y(\xi) = -2\pi\xi\,y(\xi)
\end{aligned}
$$
이다. $z(\xi) = y(\xi)\exp(\pi\xi^2)$으로 두면 곱의 법칙(미분 항목의 (5))에 의해
$$
\begin{aligned}
z'(\xi) &= -2\pi\xi\,y(\xi)\exp(\pi\xi^2) \\
&\qquad + y(\xi) \cdot 2\pi\xi\exp(\pi\xi^2) \\
&= 0
\end{aligned}
$$
이므로 미분 항목의 (7)에 의해 $z$는 상수함수이다. [[fourier-transform|푸리에 변환]]의 (4)와 [[gaussian-integral|가우스 적분]]의 (5)에서 $\lambda = \pi$로 둔 것에 의해
$$
\begin{aligned}
z(0) &= y(0) = \int_{-\infty}^{\infty} \exp(-\pi x^2)\,dx \\
&= \sqrt{\pi/\pi} = 1
\end{aligned}
$$
이다(가우스 적분 항목의 양 끝이 이상인 적분은 $0$에서 나눈 두 이상적분의 합이고, [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)과 (2)에 의해 여기의 이상적분과 같다). 따라서 $y(\xi) = \exp(\pi\xi^2)^{-1} = \exp(-\pi\xi^2)$이다.

**(1).** $\exp(-\pi t x^2) = G(\sqrt{t}\,x)$이다. [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (3)에서 $m = \sqrt{t}$로 두면 변환은 $\frac{1}{\sqrt{t}}\,\mathsf{F}G\bigl(\xi/\sqrt{t}\bigr)$이고, (2)에 의해 $\frac{1}{\sqrt{t}}\exp(-\pi\xi^2/t)$이다. $\xi = 0$을 넣으면 적분의 값이 나온다.

**(3).** 같은 항목의 (2)를 $f(x) = \exp(-\pi t x^2)$에 쓰면 (1)의 $\xi$ 자리에 $\xi - a$가 들어간다.
:::

## 예시와 반례

:::example[t = 4 일 때의 폭과 높이]
$f(x) = \exp(-4\pi x^2)$의 변환은 $\frac{1}{2}\exp(-\pi\xi^2/4)$입니다. $f$의 값이 $\exp(-\pi)$로 줄어드는 곳은 $x = \pm\frac{1}{2}$이고, 변환이 $0$에서의 값의 $\exp(-\pi)$배로 줄어드는 곳은 $\xi = \pm 2$입니다. 두 폭 $\frac{1}{2}$과 $2$는 서로 역수입니다.
:::

:::example[지수가 −x²/2 인 함수의 변환]
$t = \frac{1}{2\pi}$로 두면 $\exp(-x^2/2)$의 변환은 $\sqrt{2\pi}\exp(-2\pi^2\xi^2)$입니다. $2\pi\xi = \eta$로 쓰면 $\sqrt{2\pi}\exp(-\eta^2/2)$이 되어, 지수에 $2\pi$를 넣지 않는 정규화에서 흔히 보는 식과 맞습니다.
:::

:::counterexample[exp(−πtx²) 가운데 자기 자신이 변환인 것은 t = 1 일 때뿐이다]
$t \ne 1$이면 $\exp(-\pi t x^2)$은 자기 자신의 변환이 아닙니다. $\xi = 0$에서 함수의 값은 $1$이고 변환의 값은 $1/\sqrt{t} \ne 1$이기 때문입니다. 상수배로 고칠 수도 없습니다. 변환이 $\exp(-\pi t\xi^2)$의 상수배라면 $1/t = t$여야 하고, 양수 $t$에서는 $t = 1$뿐입니다.
:::

## 확인 질문

:::check[가우스 함수의 변환을 한 번 더 변환하면 무엇인가?]
처음 함수로 돌아옵니다. $\exp(-\pi t x^2)$의 변환은 $\frac{1}{\sqrt{t}}\exp(-\pi\xi^2/t)$이고, 이것에 (1)을 $1/t$로 쓰면 $\frac{1}{\sqrt{t}} \cdot \sqrt{t}\exp(-\pi t x^2) = \exp(-\pi t x^2)$입니다.
:::

:::check[exp(−π(x − 3)²) 의 푸리에 변환은 무엇인가?]
$\exp(-6\pi i\xi)\exp(-\pi\xi^2)$입니다. [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (1)에서 $a = 3$으로 둔 것입니다. 절댓값은 옮기기 전과 같은 $\exp(-\pi\xi^2)$입니다.
:::
