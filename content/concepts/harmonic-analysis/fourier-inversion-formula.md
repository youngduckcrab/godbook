---
title: 푸리에 반전 공식
title_en: The Fourier Inversion Formula
aliases: [푸리에 역변환 공식, 푸리에 변환의 단사성, Fourier inversion formula, inverse Fourier transform]
kind: theorem
field: harmonic-analysis
msc: ["42A38"]
level: undergrad
summary: "함수와 그 푸리에 변환이 모두 알맞게 감소하면 변환에 진동을 곱해 적분하여 원래 함수를 되찾는다. 알맞게 감소하는 함수는 푸리에 변환으로 하나로 정해지고, 푸리에 변환은 급감소함수 전체에서 자기 자신으로 가는 전단사이다."
requires: [complex-number, complex-exponential-function, laws-of-exponential-function, convergence-of-complex-sequences, injective-surjective-bijective, even-and-odd-functions, uniform-convergence, improper-integral-of-complex-valued-function, limits-of-improper-integrals, function-of-moderate-decrease, rapidly-decreasing-function, fourier-transform, fourier-transform-symmetries, fourier-transform-of-rapidly-decreasing-functions, fourier-transform-of-gaussian, fourier-transform-examples, multiplication-formula-for-fourier-transform, convolution-on-the-line, gaussian-kernel]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "16장 Fourier transforms in L¹(ℝ^d), and Fourier inversion, Definition 16.1, Theorem 16.2 (p.95), 증명과 Example 16.3 (p.96); 15장 Fourier integrals: summability in norm, 식 (15.20) (p.91), 식 (15.22) (p.93); 14장 Fourier transforms: basic properties, Convolution facts 1번, 4번 (p.86)"
    checked: original
    note: "(2)는 출처 Theorem 16.2 의 (a)에서 d = 1 로 둔 것이다. 출처의 가정은 f 와 그 변환이 L¹ 에 든다는 것이고 이 항목은 둘이 알맞게 감소한다는 것이다. 정규화가 달라 출처의 식에는 1/(2π)^d 가 붙는다. 출처는 페예르 핵의 평균이 L¹ 에서 수렴한다는 것과 우세 수렴 정리로 증명하고, 이 항목은 가우스 핵의 고른 근사를 쓴다. (1)은 가우스 핵에 대한 출처 식 (15.20)이고, (3)은 식 (15.22)이다. 예시 '1/(1 + x²) 의 변환'은 출처 Example 16.3 의 푸아송 핵의 경우와 같은 방법이다. 예시 '합성곱의 결합법칙'의 등식은 출처 14장 Convolution facts 1번에 있다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Fourier/Inversion.lean, 머리글 (13–39), 정리 MeasureTheory.Integrable.fourierInv_fourier_eq (166), Continuous.fourierInv_fourier_eq (175); Mathlib/Analysis/Distribution/SchwartzSpace/Fourier.lean, 인스턴스 instFourierPair (133), instFourierInvPair (140)"
    checked: original
    note: "출처의 증명은 가우스 함수를 곱해 적분의 순서를 바꾸고, 곱한 함수를 1 로 보내는 것이다. (1)과 (2)의 증명은 같은 길이다. 급감소함수에서 변환과 역변환이 서로 역이라는 두 인스턴스가 (4)의 내용이다."
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line (p.76)"
    checked: original
    note: "출처는 푸리에 변환이 급감소함수의 모임에서 전단사인 선형사상이라는 것과 반전 공식을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 단사와 전단사는 [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 이상적분 $\int_{-\infty}^{\infty}$는 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]], 알맞게 감소한다는 것은 [[function-of-moderate-decrease|알맞게 감소하는 함수]], 급감소함수는 [[rapidly-decreasing-function|급감소함수]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform|푸리에 변환]], 합성곱 $f * g$는 [[convolution-on-the-line|ℝ 위의 합성곱]], $\mathsf{K}_t$는 [[gaussian-kernel|가우스 핵]]의 것이다. $f, g : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자.

1. (가우스 함수를 곱한 꼴) 모든 양의 실수 $t$와 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(f * \mathsf{K}_t)(x) \\
   &\quad = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\exp(2\pi i x\xi) \\
   &\qquad\qquad \cdot \exp(-\pi t\xi^2)\,d\xi
   \end{aligned}
   $$
   이고, 오른쪽의 이상적분은 절대수렴한다.
2. (**반전 공식**) $\mathsf{F}f$도 알맞게 감소하면 모든 실수 $x$에서
   $$
   f(x) = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\exp(2\pi i x\xi)\,d\xi
   $$
   이다. 곧 $\mathsf{F}(\mathsf{F}f)(x) = f(-x)$이다.
3. (변환이 함수를 정한다) $\mathsf{F}f = \mathsf{F}g$이면 $f = g$이다. 특히 $\mathsf{F}f$가 영함수이면 $f$는 영함수이다. 여기서는 $\mathsf{F}f$가 알맞게 감소한다고 가정하지 않는다.
4. (급감소함수) $h$를 $\mathsf{F}h$로 보내는 함수는 급감소함수 전체의 집합에서 자기 자신으로 가는 전단사이다. 급감소함수 $g$에 대하여 $\mathsf{F}h = g$인 급감소함수 $h$는
   $$
   \begin{aligned}
   h(x) &= \mathsf{F}g(-x) \\
   &= \int_{-\infty}^{\infty} g(\xi)\exp(2\pi i x\xi)\,d\xi
   \end{aligned}
   $$
   로 정한 것이다. 또 급감소함수에 $\mathsf{F}$를 네 번 쓰면 자기 자신이 된다.
5. (곱의 변환) $\mathsf{F}f$와 $\mathsf{F}g$도 알맞게 감소하면 $\mathsf{F}(fg) = \mathsf{F}f * \mathsf{F}g$이다.
:::

:::english
Complex numbers, $i$, the complex exponential function $\exp$, and injections and bijections are those of their entries. The improper integral $\int_{-\infty}^{\infty}$, moderate decrease, rapidly decreasing functions, the Fourier transform $\mathsf{F}f$, the convolution $f * g$, and the Gauss kernel $\mathsf{K}_t$ are those of the corresponding entries. Let $f, g : \mathbb{R} \to \mathbb{C}$ be functions of moderate decrease.

1. (With a Gaussian factor) For every positive real $t$ and every real $x$,
   $$
   \begin{aligned}
   &(f * \mathsf{K}_t)(x) \\
   &\quad = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\exp(2\pi i x\xi) \\
   &\qquad\qquad \cdot \exp(-\pi t\xi^2)\,d\xi,
   \end{aligned}
   $$
   and the improper integral on the right converges absolutely.
2. (**Inversion formula**) If $\mathsf{F}f$ is also of moderate decrease, then for every real $x$
   $$
   f(x) = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\exp(2\pi i x\xi)\,d\xi.
   $$
   That is, $\mathsf{F}(\mathsf{F}f)(x) = f(-x)$.
3. (The transform determines the function) If $\mathsf{F}f = \mathsf{F}g$ then $f = g$. In particular, if $\mathsf{F}f$ is the zero function then so is $f$. Here $\mathsf{F}f$ is not assumed to be of moderate decrease.
4. (Rapidly decreasing functions) The function sending $h$ to $\mathsf{F}h$ is a bijection from the set of all rapidly decreasing functions to itself. For a rapidly decreasing function $g$, the rapidly decreasing function $h$ with $\mathsf{F}h = g$ is given by
   $$
   \begin{aligned}
   h(x) &= \mathsf{F}g(-x) \\
   &= \int_{-\infty}^{\infty} g(\xi)\exp(2\pi i x\xi)\,d\xi.
   \end{aligned}
   $$
   Moreover, applying $\mathsf{F}$ four times to a rapidly decreasing function gives the function itself.
5. (Transform of a product) If $\mathsf{F}f$ and $\mathsf{F}g$ are also of moderate decrease, then $\mathsf{F}(fg) = \mathsf{F}f * \mathsf{F}g$.
:::

## 직관

$\mathsf{F}f(\xi)$는 $f$에 진동 $\exp(2\pi i x\xi)$가 얼마나 들어 있는지를 잰 수입니다. (2)는 그 양만큼의 진동을 모든 $\xi$에 걸쳐 모으면 $f$가 되돌아온다는 뜻입니다. 변환과 되돌리는 식은 지수의 부호만 다릅니다.

$\mathsf{F}f$의 정의를 넣고 적분의 순서를 바꾸면 $\int_{-\infty}^{\infty} \exp(2\pi i(x - y)\xi)\,d\xi$가 나오는데, 이 적분은 수렴하지 않습니다. 그래서 $\exp(-\pi t\xi^2)$을 먼저 곱해 둡니다. 그러면 순서를 바꿀 수 있고, 안쪽 적분은 가우스 핵 $\mathsf{K}_t$가 되어 전체는 $f$를 $x$ 둘레에서 평균한 값이 됩니다. 이것이 (1)입니다. $t$를 $0$으로 보내면 왼쪽은 $f(x)$로 가고 오른쪽에서는 곱해 둔 함수가 사라집니다.

(2)의 가정은 오른쪽의 극한에서만 쓰입니다. 왼쪽의 극한에는 필요하지 않으므로, 변환이 같으면 함수가 같다는 (3)은 가정 없이 나옵니다.

## 증명

:::idea
(1)은 곱셈 공식에서 $g$를 가우스 함수로 둔 것이다. $t = 1/n$으로 두고 $n$을 보내면 (2)와 (3)이 나온다. (4)와 (5)는 (2)를 두 번 쓰는 계산이다.
:::

:::proof
**(1).** $\gamma(\xi) = \exp(-\pi t\xi^2)$으로 두면 $\gamma$는 급감소하고 $\mathsf{F}\gamma = \mathsf{K}_t$이다([[gaussian-kernel|가우스 핵]]의 (1)의 (ii)). [[multiplication-formula-for-fourier-transform|푸리에 변환의 곱셈 공식]]의 (2)에서 $g = \gamma$로 두면 오른쪽의 이상적분은 절대수렴하고 그 값은
$$
\int_{-\infty}^{\infty} f(y)\,\mathsf{K}_t(y - x)\,dy
$$
이다. $\mathsf{K}_t$는 [[even-and-odd-functions|짝함수]]이므로 $\mathsf{K}_t(y - x) = \mathsf{K}_t(x - y)$이고, 이 적분은 $(\mathsf{K}_t * f)(x)$이다. [[convolution-on-the-line|ℝ 위의 합성곱]]의 (2)에 의해 이것은 $(f * \mathsf{K}_t)(x)$이다.

**(2).** $\mathsf{F}f$의 상수를 $B$라 하자. $x$를 고정하고 $p(\xi) = \mathsf{F}f(\xi)\exp(2\pi i x\xi)$, $p_n(\xi) = p(\xi)\exp(-\pi\xi^2/n)$으로 두자. 모든 자연수 $n$에서 $|p_n(\xi)| \le |p(\xi)| \le \frac{B}{1 + \xi^2}$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $0 \le 1 - \exp(-s) \le s$($s \ge 0$)이므로, $M > 0$이고 $|\xi| \le M$이면
$$
|p_n(\xi) - p(\xi)| \le \frac{\pi M^2 B}{n}
$$
이다. 따라서 $(p_n)$은 모든 닫힌구간 위에서 $p$로 고르게 수렴하고([[uniform-convergence|고른 수렴]]의 (4)), [[limits-of-improper-integrals|이상적분과 극한의 순서]]의 (2)에 의해 $\int_{-\infty}^{\infty} p_n$은 $\int_{-\infty}^{\infty} p$로 수렴한다. (1)에 의해 $\int_{-\infty}^{\infty} p_n = (f * \mathsf{K}_{1/n})(x)$이고, 이것은 [[gaussian-kernel|가우스 핵]]의 (3)의 (ii)에 의해 $f(x)$로 수렴한다. 극한은 하나뿐이므로([[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)) $f(x) = \int_{-\infty}^{\infty} p$이다. $x$ 자리에 $-x$를 넣으면 $f(-x) = \mathsf{F}(\mathsf{F}f)(x)$이다.

**(3).** $h = f - g$는 알맞게 감소하고 $\mathsf{F}h = \mathsf{F}f - \mathsf{F}g$는 영함수이다([[fourier-transform|푸리에 변환]]의 (3)). (1)에 의해 모든 $n$과 $x$에서 $(h * \mathsf{K}_{1/n})(x) = 0$이고, [[gaussian-kernel|가우스 핵]]의 (3)의 (ii)에 의해 $h(x) = 0$이다. $g$를 영함수로 두면 뒷부분이다.

**(4).** [[fourier-transform-of-rapidly-decreasing-functions|급감소함수의 푸리에 변환]]의 (3)에 의해 $\mathsf{F}$는 급감소함수를 급감소함수로 보낸다. (3)에 의해 이 함수는 단사이다. $g$가 급감소함수라 하고 $h(x) = \mathsf{F}g(-x)$로 두자. $h$는 급감소하고([[rapidly-decreasing-function|급감소함수]]의 (2)), [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (4)와 (2)의 둘째 식에 의해
$$
\mathsf{F}h(\xi) = \mathsf{F}(\mathsf{F}g)(-\xi) = g(\xi)
$$
이다. 따라서 전사이다. 급감소함수 $h$에 $\mathsf{F}$를 두 번 쓰면 $h(-x)$이므로, 네 번 쓰면 $h(x)$이다.

**(5).** $r = \mathsf{F}f * \mathsf{F}g$로 두자. $r$은 알맞게 감소하고, [[convolution-on-the-line|ℝ 위의 합성곱]]의 (3)과 (2)의 둘째 식에 의해
$$
\begin{aligned}
\mathsf{F}r(x) &= \mathsf{F}(\mathsf{F}f)(x)\,\mathsf{F}(\mathsf{F}g)(x) \\
&= f(-x)\,g(-x)
\end{aligned}
$$
이다. $fg$는 알맞게 감소하므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (ii)) $\mathsf{F}r$도 알맞게 감소한다. $r$에 (2)의 둘째 식을 쓰고, 위의 식에 [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (4)를 쓰면
$$
r(-\xi) = \mathsf{F}(\mathsf{F}r)(\xi) = \mathsf{F}(fg)(-\xi)
$$
이다. $\xi$는 임의의 실수이므로 $r = \mathsf{F}(fg)$이다.
:::

## 예시와 반례

:::example[1/(1 + x²) 의 변환]
$t > 0$이고 $u(x) = \exp(-2\pi t|x|)$라 합시다. [[fourier-transform-examples|푸리에 변환의 예]]의 (1), (2)에 의해 $\mathsf{F}u(\xi) = \frac{t}{\pi(t^2 + \xi^2)}$이고 이 함수는 알맞게 감소합니다. (2)를 $u$에 쓰면
$$
\begin{aligned}
&\mathsf{F}\Bigl(\frac{t}{\pi(t^2 + x^2)}\Bigr)(\xi) \\
&\quad = u(-\xi) = \exp(-2\pi t|\xi|)
\end{aligned}
$$
입니다. $t = 1$로 두고 $\pi$를 곱하면 $\frac{1}{1 + x^2}$의 변환은 $\pi\exp(-2\pi|\xi|)$입니다. 정의대로 계산하려면 $\frac{\exp(-2\pi i x\xi)}{1 + x^2}$을 적분해야 하지만, 거꾸로 가는 변환을 알고 있어서 적분하지 않고 답을 얻었습니다.
:::

:::example[두 가우스 핵의 합성곱]
$s, t > 0$이라 합시다. [[convolution-on-the-line|ℝ 위의 합성곱]]의 (3)과 [[gaussian-kernel|가우스 핵]]의 (1)의 (ii)에 의해 $\mathsf{K}_s * \mathsf{K}_t$의 변환은 $\exp(-\pi s\xi^2)\exp(-\pi t\xi^2) = \exp(-\pi(s + t)\xi^2)$이고, 이것은 $\mathsf{K}_{s+t}$의 변환입니다. (3)에 의해 $\mathsf{K}_s * \mathsf{K}_t = \mathsf{K}_{s+t}$입니다.
:::

:::example[합성곱의 결합법칙]
$f$, $g$, $h$가 알맞게 감소하면 $(f * g) * h$와 $f * (g * h)$의 변환은 둘 다 $\mathsf{F}f\,\mathsf{F}g\,\mathsf{F}h$입니다. (3)에 의해 두 함수는 같습니다. 이때 $\mathsf{F}f$, $\mathsf{F}g$, $\mathsf{F}h$가 알맞게 감소하는지는 묻지 않아도 됩니다.
:::

:::counterexample[(2)의 가정을 만족하지 않는 함수]
[[fourier-transform-examples|푸리에 변환의 예]]의 (4)의 함수 $f$는 알맞게 감소하지만 $\mathsf{F}f$는 그렇지 않습니다. 이 $f$에는 (2)를 쓸 수 없습니다. 그래도 (1)과 (3)은 쓸 수 있으므로 $f$는 $\mathsf{F}f$로 정해지고, 모든 $x$에서 $f(x)$는 $t = 1/n$으로 둔 (1)의 오른쪽의 극한입니다.
:::

:::counterexample[변환을 두 번 해도 자기 자신이 되지 않는 함수]
$f(x) = x\exp(-\pi x^2)$이면 (2)에 의해 $\mathsf{F}(\mathsf{F}f)(x) = f(-x) = -f(x)$입니다. 두 번 변환해서 자기 자신이 되는 급감소함수는 정확히 짝함수인 급감소함수입니다.
:::

## 확인 질문

:::check[영함수가 아닌 급감소함수 f 의 변환이 cf 이면 c 는 어떤 복소수인가?]
$\mathsf{F}f = cf$이면 $\mathsf{F}$를 네 번 쓴 결과는 $c^4 f$이고 (4)에 의해 이것은 $f$입니다. $f$가 영함수가 아니므로 $c^4 = 1$이고, $c$는 $1$, $-1$, $i$, $-i$ 가운데 하나입니다. $\exp(-\pi x^2)$에서는 [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (2)에 의해 $c = 1$, $x\exp(-\pi x^2)$에서는 [[fourier-transform-examples|푸리에 변환의 예]]의 (3)에 의해 $c = -i$입니다.
:::

:::check[(2)에 x = 0 을 넣으면 무엇이 되는가?]
$f(0) = \int_{-\infty}^{\infty} \mathsf{F}f(\xi)\,d\xi$입니다. 함수의 $0$에서의 값이 변환 전체의 적분입니다. $\mathsf{F}f(0) = \int_{-\infty}^{\infty} f$와 짝을 이루는 식이고, 이번에는 $\mathsf{F}f$가 알맞게 감소한다는 가정이 필요합니다.
:::

:::check[(1)의 왼쪽은 f 의 변환과 무엇의 곱을 되돌린 것인가?]
$f * \mathsf{K}_t$의 변환은 $\mathsf{F}f(\xi)\exp(-\pi t\xi^2)$이고 이 함수는 $\mathsf{F}f$가 유계이므로 늘 알맞게 감소합니다. 따라서 (1)은 $f * \mathsf{K}_t$에 (2)를 쓴 식과 같습니다. 다만 (2)의 증명이 (1)을 쓰므로, 증명의 순서는 거꾸로입니다.
:::
