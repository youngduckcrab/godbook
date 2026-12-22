---
title: ℝ 위의 합성곱
title_en: Convolution on the Real Line
aliases: [실수 위의 합성곱, 합성곱의 푸리에 변환, convolution, convolution theorem]
kind: definition
field: harmonic-analysis
msc: ["42A85", "42A38"]
level: undergrad
summary: "알맞게 감소하는 두 함수의 합성곱을 f(x − y)g(y) 를 y 에 대해 적분한 것으로 정의한다. 합성곱은 다시 알맞게 감소하고, 그 푸리에 변환은 두 변환의 곱이며, 한쪽이 매끄러우면 합성곱도 매끄럽다."
requires: [complex-number, complex-field, modulus-of-complex-number, addition-law-of-complex-exponential, definition-of-pi, derivative-of-complex-valued-function, decay-of-fourier-coefficients, continuity-of-complex-operations, continuous-map, maps-into-a-product, continuous-function-on-a-rectangle, composition-of-continuous-maps, uniform-convergence, fundamental-theorem-for-complex-valued-functions, improper-integral-of-complex-valued-function, calculus-of-complex-valued-improper-integrals, limits-of-improper-integrals, swapping-improper-integrals, function-of-moderate-decrease, rapidly-decreasing-function, fourier-transform, fourier-transform-of-gaussian, fourier-transform-vanishes-at-infinity]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "14장 Fourier transforms: basic properties, Convolution 소절, Definition 14.12, Theorem 14.13 (pp.85–86), Example 14.14 와 Convolution facts 1번, 2번 (p.86)"
    checked: original
    note: "정의와 (3)은 출처 Definition 14.12, Theorem 14.13 에서 d = 1 로 둔 것이다. 출처는 L¹ 함수로 진술하고, 합성곱의 L¹ 노름이 두 노름의 곱 이하라는 것을 함께 적으며, 증명은 원 위의 정리(Theorem 1.11)와 같다고 한다. 이 항목은 알맞게 감소하는 함수로 진술하고, 합성곱이 알맞게 감소한다는 것과 그 상수를 (1)에 두었다. (3)의 증명에서는 적분 하나를 닫힌구간으로 잘라 순서를 바꾼 뒤 극한을 취한다. (2)는 출처 1번에 있다. 출처 1번은 결합법칙도 적는다. 출처 Example 14.14 의 뒤 문장은 합성곱이 함수를 매끄럽게 한다고 설명한다. (4)와 (5)가 그런 종류의 사실이고, 예시 '뾰족한 점이 사라지는 합성곱'도 같은 발상이다. Example 14.14 자신은 1_{[−1/2,1/2]} 의 자기 자신과의 합성곱이 연속인 삼각형 모양 함수가 되는 예이다."
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line (p.75)"
    checked: original
    note: "출처는 합성곱의 변환이 변환의 곱이라는 식을 성질 목록에 증명 없이 적는다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Fourier/Convolution.lean, 정리 fourier_mul_convolution_eq (126), 정의 convolution (152), 정리 convolution_apply (186)"
    checked: original
    note: "fourier_mul_convolution_eq 는 적분가능한 두 함수에 대한 (3)의 식이다. 출처는 급감소함수의 합성곱을 변환의 곱을 거꾸로 변환한 것으로 만들고, convolution_apply 에서 그것이 적분으로 정한 합성곱과 같음을 보인다. (5)의 앞부분, 곧 급감소함수의 합성곱이 급감소한다는 것이 여기서 나온다. 이 항목은 (5)를 적분의 어림으로 직접 보인다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 연속미분가능과 도함수는 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]], $k$번 연속미분가능과 $f^{(k)}$는 [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 알맞게 감소한다는 것과 그 상수는 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 급감소함수는 [[rapidly-decreasing-function|급감소함수]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform|푸리에 변환]]의 것이다.

**합성곱.** $f, g : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자. 실수 $x$에서의 값이
$$
(f * g)(x) = \int_{-\infty}^{\infty} f(x - y)\,g(y)\,dy
$$
인 함수 $f * g : \mathbb{R} \to \mathbb{C}$를 $f$와 $g$의 **합성곱**(convolution)이라 한다. 아래 (1)에 의해 이 이상적분은 모든 실수 $x$에서 수렴한다. 실함수 $u : \mathbb{R} \to \mathbb{R}$가 알맞게 감소하면 $f * u$는 $f * (\iota \circ u)$를 뜻하고, $u$가 왼쪽에 있을 때도 같다. 같은 글자 $*$를 산술함수의 디리클레 곱이나 경로의 이음에도 쓰지만, 두 함수가 알맞게 감소하는 함수일 때는 이 항목의 뜻이다.

다음이 성립한다. 아래에서 $f$, $f_1$, $f_2$, $g$는 알맞게 감소하는 함수이고, $f$의 상수는 $A$, $g$의 상수는 $B$이며, $w$는 복소수이다.

1. (수렴과 감소) 모든 실수 $x$에서, $y$에서의 값이 $f(x - y)\,g(y)$인 함수는 상수 $AB$로 알맞게 감소한다. $f * g$는 연속이고
   $$
   |(f * g)(x)| \le \frac{4\pi A B}{1 + x^2}
   $$
   이다. 곧 $f * g$는 상수 $4\pi A B$로 알맞게 감소한다.
2. (교환법칙과 선형성) $f * g = g * f$이다. 또 $(f_1 + f_2) * g = f_1 * g + f_2 * g$이고 $(wf) * g = w(f * g)$이다.
3. (**변환은 곱이 된다**) 모든 실수 $\xi$에서
   $$
   \mathsf{F}(f * g)(\xi) = \mathsf{F}f(\xi)\,\mathsf{F}g(\xi)
   $$
   이다. 특히 ($\xi = 0$)
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} (f * g)(x)\,dx \\
   &\quad = \int_{-\infty}^{\infty} f(x)\,dx \int_{-\infty}^{\infty} g(x)\,dx
   \end{aligned}
   $$
   이다.
4. (미분) $f$가 연속미분가능하고 $f'$도 알맞게 감소하면, $f * g$는 연속미분가능하고 $(f * g)' = f' * g$이다.
5. (급감소함수의 합성곱) $f$와 $g$가 급감소함수이면 $f * g$도 급감소함수이고, 모든 자연수 $k$에서 $(f * g)^{(k)} = f^{(k)} * g$이다.
:::

:::english
Complex numbers, the operations of the field $\mathbb{C}$, the function $\iota$ and the convention of writing a real number where a complex number is expected, the modulus, and the number $\pi$ are those of their entries. Continuity, continuous differentiability and derivatives of complex-valued functions of a real variable, $k$ times continuous differentiability and $f^{(k)}$, the improper integral $\int_{-\infty}^{\infty}$, moderate decrease and its constant, rapidly decreasing functions, and the Fourier transform $\mathsf{F}f$ are those of the corresponding entries.

**Convolution.** Let $f, g : \mathbb{R} \to \mathbb{C}$ be functions of moderate decrease. The function $f * g : \mathbb{R} \to \mathbb{C}$ whose value at a real number $x$ is
$$
(f * g)(x) = \int_{-\infty}^{\infty} f(x - y)\,g(y)\,dy
$$
is called the **convolution** of $f$ and $g$. By (1) below this improper integral converges for every real $x$. If a real function $u : \mathbb{R} \to \mathbb{R}$ is of moderate decrease, $f * u$ means $f * (\iota \circ u)$, and likewise when $u$ stands on the left. The same symbol $*$ is used for the Dirichlet convolution of arithmetic functions and for the concatenation of paths; between two functions of moderate decrease it has the meaning of this entry.

The following hold. Here $f$, $f_1$, $f_2$, $g$ are functions of moderate decrease, $f$ with constant $A$ and $g$ with constant $B$, and $w$ is a complex number.

1. (Convergence and decrease) For every real $x$ the function whose value at $y$ is $f(x - y)\,g(y)$ is of moderate decrease with constant $AB$. The function $f * g$ is continuous and
   $$
   |(f * g)(x)| \le \frac{4\pi A B}{1 + x^2};
   $$
   that is, $f * g$ is of moderate decrease with constant $4\pi A B$.
2. (Commutativity and linearity) $f * g = g * f$. Moreover $(f_1 + f_2) * g = f_1 * g + f_2 * g$ and $(wf) * g = w(f * g)$.
3. (**The transform becomes a product**) For every real $\xi$,
   $$
   \mathsf{F}(f * g)(\xi) = \mathsf{F}f(\xi)\,\mathsf{F}g(\xi).
   $$
   In particular (with $\xi = 0$),
   $$
   \begin{aligned}
   &\int_{-\infty}^{\infty} (f * g)(x)\,dx \\
   &\quad = \int_{-\infty}^{\infty} f(x)\,dx \int_{-\infty}^{\infty} g(x)\,dx.
   \end{aligned}
   $$
4. (Differentiation) If $f$ is continuously differentiable and $f'$ is also of moderate decrease, then $f * g$ is continuously differentiable and $(f * g)' = f' * g$.
5. (Convolution of rapidly decreasing functions) If $f$ and $g$ are rapidly decreasing, then so is $f * g$, and $(f * g)^{(k)} = f^{(k)} * g$ for every natural number $k$.
:::

## 직관

$g$가 $0$ 이상이고 적분이 $1$이면 $(f * g)(x)$는 $x$ 둘레의 $f$의 값을 $g$의 무게로 평균한 것입니다. $y$만큼 떨어진 곳의 값 $f(x - y)$에 무게 $g(y)$를 곱해 모두 더하기 때문입니다. $g$가 $0$ 가까이에 몰려 있으면 평균은 $f(x)$와 비슷하고, 넓게 퍼져 있으면 $f$의 요철이 많이 지워집니다. 평균을 내면 함수가 매끄러워진다는 것이 (4)와 (5)에 나타납니다. (4)에서는 $f$만 미분가능하면 되고 $g$에는 미분을 요구하지 않습니다.

두 급수나 다항식을 곱할 때 지수의 합이 같은 항을 모으는 것과 닮았습니다. $f(x - y)g(y)$에서 두 변수의 합은 늘 $x$입니다. 진동 $\exp(-2\pi i x\xi)$는 $x$를 두 수의 합으로 나누면 곱으로 갈라지므로, 합성곱을 변환하면 두 적분의 곱이 됩니다. 이것이 (3)입니다.

(1)의 까닭은 이렇습니다. $x$가 $0$에서 멀면 $x - y$와 $y$가 둘 다 $0$에 가까울 수는 없으므로 $f(x - y)$와 $g(y)$ 가운데 하나는 작습니다.

## 증명

:::idea
(1)은 $1 + x^2$을 $x - y$와 $y$의 식으로 누른다. (3)은 $x$의 적분을 $[-n, n]$으로 자르면 순서를 바꿀 수 있다는 것과, 잘린 안쪽 적분이 $\mathsf{F}f(\xi)$로 간다는 것을 쓴다. (4)는 $f' * g$를 적분해 $f * g$를 되찾는다.
:::

:::hint
(3)에서 절댓값 $|f(x - y)g(y)|$는 $x$만의 함수와 $y$만의 함수의 곱으로 누르기 어렵습니다. 그래서 두 이상적분의 순서를 바로 바꾸지 않고 한쪽을 먼저 닫힌구간으로 자릅니다.
:::

:::proof
$(x, y)$에서의 값이 $f(x - y)$인 함수 $\mathbb{R} \times \mathbb{R} \to \mathbb{C}$는 값이 $x - y$인 연속함수와 $f$의 합성이고, 값이 $g(y)$인 함수는 사영과 $g$의 합성이다. 따라서 $(x, y)$에서의 값이 $f(x - y)\,g(y)$인 함수는 연속이다([[maps-into-a-product]]의 (1), [[continuous-function-on-a-rectangle]]의 (2), [[composition-of-continuous-maps|연속함수의 합성]]의 (1), [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)). 아래에서 두 변수의 함수의 연속은 모두 이렇게 확인한다.

**(1).** [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (4)에 의해 $|f| \le A$이므로
$$
|f(x - y)\,g(y)| \le \frac{AB}{1 + y^2}
$$
이다. 따라서 첫 주장이 성립하고, 이상적분은 절대수렴한다. 오른쪽은 $x$에 따르지 않으므로 [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (3)에 의해 $f * g$는 연속이다.

$x = (x - y) + y$이므로 $x^2 \le 2(x - y)^2 + 2y^2$이고
$$
\begin{aligned}
1 + x^2 &\le 2\bigl(1 + (x - y)^2\bigr) \\
&\qquad + 2(1 + y^2)
\end{aligned}
$$
이다. 양쪽을 $(1 + (x - y)^2)(1 + y^2)$으로 나누고 $f$와 $g$의 어림을 쓰면
$$
\begin{aligned}
&(1 + x^2)\,|f(x - y)\,g(y)| \\
&\quad \le \frac{(1 + x^2)AB}{(1 + (x - y)^2)(1 + y^2)} \\
&\quad \le \frac{2AB}{1 + y^2} + \frac{2AB}{1 + (x - y)^2}
\end{aligned}
$$
이다. $y$에 대해 적분하면, 오른쪽의 두 적분은 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (1)의 (i)과 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)에 의해 각각 $2\pi AB$이다. 따라서 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (i)에 의해 $(1 + x^2)\,|(f * g)(x)| \le 4\pi A B$이다.

**(2).** [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)를 $m = -1$, $k = x$로 쓰면
$$
\begin{aligned}
&\int_{-\infty}^{\infty} f(x - y)\,g(y)\,dy \\
&\quad = \int_{-\infty}^{\infty} f(s)\,g(x - s)\,ds
\end{aligned}
$$
이고 오른쪽은 $(g * f)(x)$이다. 선형성은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5)이다.

**(3).** $\xi$를 고정하고 $\varphi(x) = f(x)\exp(-2\pi i x\xi)$, $\psi(y) = g(y)\exp(-2\pi i y\xi)$로 두자. $\varphi$와 $\psi$는 [[fourier-transform|푸리에 변환]]의 (1)에 의해 상수 $A$, $B$로 알맞게 감소하고, $\int_{-\infty}^{\infty}\varphi = \mathsf{F}f(\xi)$, $\int_{-\infty}^{\infty}\psi = \mathsf{F}g(\xi)$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
&f(x - y)\,g(y)\exp(-2\pi i x\xi) \\
&\quad = \varphi(x - y)\,\psi(y)
\end{aligned}
$$
이다. 이것은 $(x, y)$의 연속함수이고 절댓값은 $AB/(1 + y^2)$ 이하이므로, 자연수 $n$마다 [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (1)을 $I = [-n, n]$, $J = \mathbb{R}$에 쓸 수 있다. 그 결과는
$$
\begin{gathered}
\int_{-n}^{n} (f * g)(x)\exp(-2\pi i x\xi)\,dx \\
= \int_{-\infty}^{\infty} \psi(y)\,H_n(y)\,dy, \\
H_n(y) = \int_{-n}^{n} \varphi(x - y)\,dx = \int_{-n-y}^{n-y} \varphi
\end{gathered}
$$
이고($H_n$의 둘째 식은 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (3)의 일차 치환이다), $\psi H_n$은 연속이다. 이제 $n$을 보낸다.

$|H_n(y)| \le \int_{-\infty}^{\infty}|\varphi| \le \pi A$이므로 모든 $n$과 $y$에서
$$
|\psi(y)\,H_n(y)| \le \frac{\pi A B}{1 + y^2}
$$
이다. 또 $M > 0$이고 $|y| \le M < n$이면 $-n - y \le -(n - M)$이고 $n - M \le n - y$이므로 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (1)의 (ii)에 의해
$$
|H_n(y) - \mathsf{F}f(\xi)| \le \frac{2A}{n - M}
$$
이다. $|\psi| \le B$이므로 $(\psi H_n)$은 $[-M, M]$ 위에서 $\mathsf{F}f(\xi)\,\psi$로 고르게 수렴한다([[uniform-convergence|고른 수렴]]의 (4)). 모든 닫힌구간은 이런 $[-M, M]$에 들어 있으므로 [[limits-of-improper-integrals|이상적분과 극한의 순서]]의 가정이 성립하고, 그 항목의 (2)에 의해
$$
\begin{aligned}
&\lim_{n \to \infty} \int_{-\infty}^{\infty} \psi(y)\,H_n(y)\,dy \\
&\quad = \mathsf{F}f(\xi)\int_{-\infty}^{\infty} \psi = \mathsf{F}f(\xi)\,\mathsf{F}g(\xi)
\end{aligned}
$$
이다. 한편 $f * g$는 (1)에 의해 알맞게 감소하므로, $\int_{-n}^{n} (f * g)(x)\exp(-2\pi i x\xi)\,dx$는 $\mathsf{F}(f * g)(\xi)$로 수렴한다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (4)의 (ii)). 두 극한이 같다. $\xi = 0$일 때의 식은 [[fourier-transform|푸리에 변환]]의 (4)이다.

**(4).** $f'$의 상수를 $A'$이라 하면 $|f'(s - y)\,g(y)| \le A'B/(1 + y^2)$이다. $y$를 고정하면 $s$에서의 값이 $f(s - y)$인 함수의 도함수의 값은 $f'(s - y)$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (6)). 실수 $\alpha < \beta$에 대하여 [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (1)과 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1)을 쓰면
$$
\begin{aligned}
&\int_\alpha^\beta (f' * g)(s)\,ds \\
&\quad = \int_{-\infty}^{\infty} \Bigl(\int_\alpha^\beta f'(s - y)\,ds\Bigr) \\
&\qquad\qquad \cdot g(y)\,dy \\
&\quad = \int_{-\infty}^{\infty} \bigl(f(\beta - y) - f(\alpha - y)\bigr) \\
&\qquad\qquad \cdot g(y)\,dy \\
&\quad = (f * g)(\beta) - (f * g)(\alpha)
\end{aligned}
$$
이다. $f' * g$는 (1)에 의해 연속이므로, $G(x) = \int_0^x (f' * g)$로 정한 $G$는 연속미분가능하고 $G' = f' * g$이며, $\alpha < \beta$에서 $G(\beta) - G(\alpha) = \int_\alpha^\beta (f' * g)$이다(같은 항목의 (2)). 따라서 $f * g - G$는 상수함수이고, $f * g$는 연속미분가능하며 도함수는 $f' * g$이다.

**(5).** $k$에 대한 귀납으로 "$f * g$는 $k$번 연속미분가능하고 $(f * g)^{(k)} = f^{(k)} * g$이다"를 모든 급감소함수 $f$에 대해 보인다. $k = 1$이면 (4)와 [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (1)의 (i)이다. $k$에서 참이라 하자. $f'$은 급감소하므로([[rapidly-decreasing-function|급감소함수]]의 (1)의 (i)) $(f * g)' = f' * g$는 $k$번 연속미분가능하고 그 $k$계 도함수는 $(f')^{(k)} * g = f^{(k+1)} * g$이다. [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (1)의 (ii)에 의해 $k + 1$에서도 참이다.

이제 $n$과 $k$를 $0$ 이상인 정수라 하고 $u = f^{(k)}$로 두자. $p(s) = |s|^n|u(s)|$와 $q(s) = |s|^n|g(s)|$는 [[rapidly-decreasing-function|급감소함수]]의 (1)의 (ii)에 의해 알맞게 감소한다. $|x|$는 $2|x - y|$와 $2|y|$ 가운데 큰 것 이하이므로 $|x|^n \le 2^n(|x - y|^n + |y|^n)$이고
$$
\begin{aligned}
&|x|^n\,|(u * g)(x)| \\
&\quad \le 2^n\int_{-\infty}^{\infty} p(x - y)\,|g(y)|\,dy \\
&\qquad + 2^n\int_{-\infty}^{\infty} |u(x - y)|\,q(y)\,dy
\end{aligned}
$$
이다. 오른쪽의 두 적분은 $p$와 $|g|$, $|u|$와 $q$의 합성곱이므로 (1)에 의해 $x$의 함수로서 유계이다. 따라서 $|x^n(f * g)^{(k)}(x)|$는 유계이고, $f * g$는 급감소함수이다.
:::

## 예시와 반례

:::example[두 가우스 함수의 합성곱]
$f(x) = g(x) = \exp(-\pi x^2)$이라 합시다. $(x - y)^2 + y^2 = \frac{x^2}{2} + 2\bigl(y - \frac{x}{2}\bigr)^2$이므로
$$
\begin{aligned}
&(f * g)(x) \\
&\quad = \exp\Bigl(-\frac{\pi x^2}{2}\Bigr) \\
&\qquad \cdot \int_{-\infty}^{\infty} \exp\Bigl(-2\pi\Bigl(y - \frac{x}{2}\Bigr)^2\Bigr)\,dy \\
&\quad = \frac{1}{\sqrt{2}}\exp\Bigl(-\frac{\pi x^2}{2}\Bigr)
\end{aligned}
$$
입니다. [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (1)에 의해 이 함수의 변환은 $\exp(-2\pi\xi^2)$이고, 이것은 $\mathsf{F}f(\xi)\,\mathsf{F}g(\xi) = \exp(-\pi\xi^2)^2$과 같습니다. 합성곱은 원래 함수보다 낮고 넓습니다.
:::

:::example[뾰족한 점이 사라지는 합성곱]
$f(x) = \exp(-2\pi|x|)$은 $0$에서 미분가능하지 않습니다. $x \ge 0$일 때 $y < 0$, $0 \le y \le x$, $x < y$로 나누어 적분하면 세 부분은 차례로 $\frac{1}{4\pi}\exp(-2\pi x)$, $x\exp(-2\pi x)$, $\frac{1}{4\pi}\exp(-2\pi x)$이고, $f * f$는 짝함수이므로 모든 $x$에서
$$
\begin{aligned}
&(f * f)(x) \\
&\quad = \Bigl(|x| + \frac{1}{2\pi}\Bigr)\exp(-2\pi|x|)
\end{aligned}
$$
입니다. $x \ne 0$에서 도함수의 값은 $-2\pi x\exp(-2\pi|x|)$이고, 이 식은 $0$에서도 맞습니다. $f$가 (4)의 가정을 만족하지 않는데도 $f * f$는 연속미분가능합니다.
:::

:::counterexample[상수함수를 넣어 멀리서 작아지지 않는 예]
$f$가 알맞게 감소하고 $g$ 자리에 값이 $1$인 상수함수를 넣으면 $\int_{-\infty}^{\infty} f(x - y)\,dy = \int_{-\infty}^{\infty} f$로 적분은 수렴하지만, 값은 $x$에 따르지 않는 상수입니다. $\int_{-\infty}^{\infty} f \ne 0$이면 이 함수는 알맞게 감소하지 않습니다. (1)에는 두 함수가 모두 작아진다는 가정이 필요합니다.
:::

:::counterexample[한쪽만 급감소하면 합성곱이 급감소하지 않는 예]
$f(x) = \frac{1}{1 + x^2}$, $g(x) = \exp(-\pi x^2)$이고 $c = \int_{-1}^{1} g$라 합시다. $|y| \le 1$이면 $|x - y| \le |x| + 1$이고 $f$와 $g$의 값은 양수이므로
$$
(f * g)(x) \ge \frac{c}{1 + (|x| + 1)^2}
$$
입니다. $c > 0$이므로 $|x|^3(f * g)(x)$는 유계가 아니고, $f * g$는 급감소함수가 아닙니다. (5)에는 두 함수가 모두 급감소한다는 가정이 있습니다.
:::

## 확인 질문

:::check[모든 알맞게 감소하는 f 에서 f ∗ g = f 가 되는 알맞게 감소하는 함수 g 가 있는가?]
없습니다. 그런 $g$가 있다면 $f(x) = \exp(-\pi x^2)$일 때 (3)에 의해 $\exp(-\pi\xi^2)\,\mathsf{F}g(\xi) = \exp(-\pi\xi^2)$이고, 모든 $\xi$에서 $\mathsf{F}g(\xi) = 1$입니다. 그러나 [[fourier-transform-vanishes-at-infinity|푸리에 변환은 무한대에서 0 으로 간다]]의 (2)에 의해 그럴 수 없습니다. $f * g$가 $f$에 가까워지게 하는 $g$는 찾을 수 있지만, 정확히 $f$가 되게 하는 $g$는 없습니다.
:::

:::check[f 의 적분이 0 이면 f ∗ g 의 적분은 얼마인가?]
$0$입니다. (3)의 $\xi = 0$인 경우에 의해 $f * g$의 적분은 두 적분의 곱입니다. $f * g$ 자신이 영함수라는 뜻은 아닙니다. 예컨대 $f$를 $\exp(-\pi x^2)$의 도함수, $g(x) = \exp(-\pi x^2)$으로 두면 (4)와 위의 '두 가우스 함수의 합성곱'에 의해 $(f * g)(x) = -\frac{\pi x}{\sqrt{2}}\exp(-\pi x^2/2)$입니다.
:::
