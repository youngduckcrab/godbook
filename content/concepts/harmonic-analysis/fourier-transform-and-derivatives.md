---
title: 미분과 곱셈의 맞바꿈
title_en: The Fourier Transform Exchanges Differentiation and Multiplication
aliases: [도함수의 푸리에 변환, 푸리에 변환의 미분, Fourier transform of a derivative, derivative of the Fourier transform]
kind: theorem
field: harmonic-analysis
msc: ["42A38", "26A24"]
level: undergrad
summary: "연속미분가능한 f 와 f′ 이 알맞게 감소하면 f′ 의 푸리에 변환은 f 의 푸리에 변환에 2πiξ 를 곱한 것이다. f 와 xf(x) 가 알맞게 감소하면 f 의 푸리에 변환은 연속미분가능하고 그 도함수는 −2πixf(x) 의 푸리에 변환이다."
requires: [complex-number, complex-exponential-function, derivative-of-complex-valued-function, function-of-moderate-decrease, fourier-transform, calculus-of-complex-valued-improper-integrals, maps-into-a-product, continuous-function-on-a-rectangle, composition-of-continuous-maps, continuity-of-complex-operations, fundamental-theorem-for-complex-valued-functions, swapping-improper-integrals]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Smoothness and decay, Theorem 14.10 (pp.83–84); 16장 Fourier transforms in L¹(ℝ^d), and Fourier inversion, Table 16.1 (p.96)"
    checked: original
    note: "출처 (a)는 콤팩트 받침을 갖는 연속미분가능한 함수(더 일반으로 W^{1,1})에서 도함수의 변환을 부분적분으로 구하고, (b)는 (1 + |x|)f(x) 가 적분가능할 때 변환이 연속미분가능하다는 것을 차분몫과 우세 수렴 정리로 증명한다. 이 항목의 (1)은 부분적분이라는 같은 길이고, (2)는 다른 길이다. 도함수의 후보를 적분한 뒤 적분의 순서를 바꾸고 미적분의 기본정리를 쓴다. 가정도 이상적분에 맞추어 알맞게 감소하는 함수로 바꾸었다. 반례 '(2)의 가정이 깨지고 변환이 한 점에서 미분가능하지 않은 함수'와 예시 '1/(1 + x²) 의 도함수의 변환'의 함수 1/(1 + x²) 은 d = 1 일 때 Table 16.1 의 푸아송 함수의 상수배이고, 출처는 그 변환을 exp(−|ξ|) 로 적는다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Fourier/FourierTransformDeriv.lean, 정리 hasDerivAt_fourier (766), deriv_fourier (786), fourier_deriv (794)"
    checked: original
    note: "출처의 fourier_deriv 는 f 와 f′ 이 적분가능하면 (1)의 식이 성립한다는 것이고, deriv_fourier 는 f 와 xf(x) 가 적분가능하면 (2)의 식이 성립한다는 것이다. 식의 상수는 이 항목과 같다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. 함수 $\mathbb{R} \to \mathbb{C}$의 연속미분가능과 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이고, 알맞게 감소한다는 것은 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 푸리에 변환 $\mathsf{F}f$와 괄호 안에 식을 적는 기호는 [[fourier-transform|푸리에 변환]]의 것이다. $f : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자.

1. (도함수의 변환) $f$가 연속미분가능하고 $f'$도 알맞게 감소하면, 모든 실수 $\xi$에서
   $$
   \mathsf{F}(f')(\xi) = 2\pi i\xi\,\mathsf{F}f(\xi)
   $$
   이다.
2. (변환의 도함수) $x$에서의 값이 $xf(x)$인 함수도 알맞게 감소하면, $\mathsf{F}f$는 연속미분가능하고 모든 실수 $\xi$에서
   $$
   (\mathsf{F}f)'(\xi) = \mathsf{F}\bigl(-2\pi i x f(x)\bigr)(\xi)
   $$
   이다.
:::

:::english
Complex numbers, $i$ and the complex exponential function $\exp$ are those of their entries. Continuous differentiability and derivatives of functions $\mathbb{R} \to \mathbb{C}$ are those of the entry on differentiation of complex-valued functions of a real variable; moderate decrease is that of the entry on functions of moderate decrease; the Fourier transform $\mathsf{F}f$ and the notation with a formula in parentheses are those of the entry on the Fourier transform. Let $f : \mathbb{R} \to \mathbb{C}$ be a function of moderate decrease.

1. (Transform of the derivative) If $f$ is continuously differentiable and $f'$ is also of moderate decrease, then for every real $\xi$
   $$
   \mathsf{F}(f')(\xi) = 2\pi i\xi\,\mathsf{F}f(\xi).
   $$
2. (Derivative of the transform) If the function with value $xf(x)$ at $x$ is also of moderate decrease, then $\mathsf{F}f$ is continuously differentiable and for every real $\xi$
   $$
   (\mathsf{F}f)'(\xi) = \mathsf{F}\bigl(-2\pi i x f(x)\bigr)(\xi).
   $$
:::

## 직관

$\exp(2\pi i x\xi)$를 $x$로 미분하면 $2\pi i\xi$가 앞에 나옵니다. 함수가 이런 진동들로 이루어져 있다면, 미분은 진동수 $\xi$인 성분을 $2\pi i\xi$배 하는 일입니다. (1)이 그 말이고, 미분이라는 해석적인 연산이 변환 뒤에는 곱셈이라는 대수적인 연산이 됩니다. 미분방정식을 푸리에 변환으로 다룰 때 쓰는 것이 이 사실입니다.

(2)는 거꾸로 된 관계입니다. $\exp(-2\pi i x\xi)$를 $\xi$로 미분하면 $-2\pi i x$가 나오므로, 적분 안에서 미분해도 된다면 식이 바로 나옵니다. 적분 안에서 미분해도 되는지를 정하는 것이 $xf(x)$가 알맞게 감소한다는 가정입니다. $f$가 멀리서 빨리 작아질수록 변환은 매끄러워지고, 이것은 $f$가 매끄러울수록 변환이 빨리 작아진다는 것과 짝을 이룹니다.

## 증명

:::idea
(1)은 부분적분이고 끝값은 $f$가 양 끝에서 $0$으로 가므로 사라진다. (2)는 오른쪽 후보를 $0$에서 $\xi$까지 적분해, 적분의 순서를 바꾸면 $\mathsf{F}f(\xi) - \mathsf{F}f(0)$이 나온다는 것을 보인다.
:::

:::hint
(2)에서 $x$를 고정하고 $s$에서의 값이 $f(x)\exp(-2\pi i x s)$인 함수를 $s$로 미분해 봅니다.
:::

:::proof
**(1).** $\xi$를 고정하고 $u(x) = \exp(-2\pi i x\xi)$로 두자. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)에 의해 $u$는 연속미분가능하고 $u'(x) = -2\pi i\xi\,u(x)$이다. $|u(x)f(x)| = |f(x)|$이고 $f$의 두 끝값은 $0$이므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (4)) $uf$의 두 끝값도 $0$이다. $u'f$의 이상적분은 [[fourier-transform|푸리에 변환]]의 (1)에 의해 수렴한다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (5)에 의해
$$
\begin{aligned}
\mathsf{F}(f')(\xi) &= \int_{-\infty}^{\infty} u f' \\
&= 0 - 0 - \int_{-\infty}^{\infty} u' f \\
&= 2\pi i\xi\,\mathsf{F}f(\xi)
\end{aligned}
$$
이다.

**(2).** $g(x) = -2\pi i x f(x)$로 두자. $g$는 알맞게 감소하므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (i)) $\mathsf{F}g$가 정해지고, [[fourier-transform|푸리에 변환]]의 (2)에 의해 연속이다. $g$의 상수를 $B$라 하고 $K(s, x) = g(x)\exp(-2\pi i x s)$로 두자. $(s, x)$에서의 값이 $g(x)$인 함수와 $\exp(-2\pi i x s)$인 함수는 연속함수의 합성이므로([[maps-into-a-product]]의 (1), [[continuous-function-on-a-rectangle]]의 (2), [[composition-of-continuous-maps|연속함수의 합성]]의 (1)) $K$는 $\mathbb{R} \times \mathbb{R}$에서 연속이고([[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)) $|K(s, x)| \le B/(1 + x^2)$이다.

$x$를 고정하면 $s$에서의 값이 $f(x)\exp(-2\pi i x s)$인 함수의 도함수의 값은 $-2\pi i x f(x)\exp(-2\pi i x s) = K(s, x)$이다. 따라서 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)에 의해 모든 실수 $\alpha < \beta$에서
$$
\begin{aligned}
&\int_\alpha^\beta K(s, x)\,ds \\
&\quad = f(x)\exp(-2\pi i x\beta) \\
&\qquad - f(x)\exp(-2\pi i x\alpha)
\end{aligned}
$$
이다. [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (1)을 $I = [\alpha, \beta]$, $J = \mathbb{R}$에 쓰면
$$
\begin{aligned}
&\int_\alpha^\beta \mathsf{F}g(s)\,ds \\
&\quad = \int_{-\infty}^{\infty} \Bigl(\int_\alpha^\beta K(s, x)\,ds\Bigr)\,dx \\
&\quad = \mathsf{F}f(\beta) - \mathsf{F}f(\alpha)
\end{aligned}
$$
이다. $\xi > 0$이면 $\alpha = 0$, $\beta = \xi$로, $\xi < 0$이면 $\alpha = \xi$, $\beta = 0$으로 두고 방향 있는 적분으로 쓰면, $\xi = 0$일 때까지 포함해 모든 실수 $\xi$에서
$$
\mathsf{F}f(\xi) = \mathsf{F}f(0) + \int_0^\xi \mathsf{F}g(s)\,ds
$$
이다. $\mathsf{F}g$가 연속이므로 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (2)에 의해 오른쪽은 $\xi$의 함수로서 연속미분가능하고 도함수는 $\mathsf{F}g$이다.
:::

## 예시와 반례

:::example[도함수의 적분이 0 이라는 것을 다시 보기]
(1)에 $\xi = 0$을 넣으면 $\int_{-\infty}^{\infty} f' = 0$입니다. 이것은 $f$의 두 끝값이 $0$이라는 것과 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에서도 나옵니다. 예를 들어 $f(x) = \frac{1}{1 + x^2}$이면 $f'(x) = \frac{-2x}{(1 + x^2)^2}$이고 홀함수이므로 적분이 $0$입니다.
:::

:::example[1/(1 + x²) 의 도함수의 변환]
$f(x) = \frac{1}{1 + x^2}$은 연속미분가능하고 $|2x| \le 1 + x^2$이므로 $|f'(x)| \le \frac{1}{1 + x^2}$입니다. 따라서 (1)에 의해 모든 실수 $\xi$에서 $\mathsf{F}(f')(\xi) = 2\pi i\xi\,\mathsf{F}f(\xi)$이고, $|\mathsf{F}(f')(\xi)| \le \pi$이므로 $\xi \ne 0$이면 $|\mathsf{F}f(\xi)| \le \frac{1}{2|\xi|}$입니다. $\mathsf{F}f$를 계산하지 않고도 멀리서 작아진다는 것을 알 수 있습니다.
:::

:::counterexample[(2)의 가정이 깨지고 변환이 한 점에서 미분가능하지 않은 함수]
$f(x) = \frac{1}{1 + x^2}$은 알맞게 감소하지만 $xf(x)$는 알맞게 감소하지 않으므로 (2)를 쓸 수 없습니다. 실제로 $\mathsf{F}f$는 $0$에서 미분가능하지 않습니다. $f$가 짝함수이므로 $\mathsf{F}f(\xi)$는 $f(x)\cos(2\pi x\xi)$의 이상적분이고, $\xi > 0$이면
$$
\begin{aligned}
&\frac{\mathsf{F}f(0) - \mathsf{F}f(\xi)}{\xi} \\
&\quad = \int_{-\infty}^{\infty} \frac{1 - \cos(2\pi x\xi)}{\xi(1 + x^2)}\,dx \\
&\quad = \int_{-\infty}^{\infty} \frac{1 - \cos(2\pi y)}{\xi^2 + y^2}\,dy
\end{aligned}
$$
입니다(마지막은 $y = x\xi$). $\xi \le 1$이면 이 값은 양수 $c = \int_{-\infty}^{\infty} \frac{1 - \cos(2\pi y)}{1 + y^2}\,dy$ 이상입니다. $\mathsf{F}f$도 짝함수이므로 $0$에서 미분가능하다면 도함수의 값은 $0$이어야 하는데, 위의 몫이 $c$ 이상이라는 것과 어긋납니다.
:::

## 확인 질문

:::check[f 가 연속미분가능하고 f 와 f′ 과 f″ 이 모두 알맞게 감소하면 f″ 의 변환은 무엇인가?]
$-4\pi^2\xi^2\,\mathsf{F}f(\xi)$입니다. $f'$이 연속미분가능하다면 (1)을 $f'$에 쓰고 다시 $f$에 써서 $(2\pi i\xi)^2 = -4\pi^2\xi^2$이 곱해집니다.
:::

:::check[f 와 xf(x) 가 알맞게 감소하면 변환의 0 에서의 도함수는 무엇인가?]
$-2\pi i\int_{-\infty}^{\infty} xf(x)\,dx$입니다. (2)에 $\xi = 0$을 넣은 것입니다. 예를 들어 $f$가 짝함수이면 $xf(x)$가 홀함수여서 이 값은 $0$입니다.
:::
