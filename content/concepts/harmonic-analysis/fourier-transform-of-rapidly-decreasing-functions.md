---
title: 급감소함수의 푸리에 변환
title_en: The Fourier Transform of a Rapidly Decreasing Function
aliases: [푸리에 변환은 급감소함수를 급감소함수로 보낸다, 슈바르츠 함수의 푸리에 변환, Fourier transform on Schwartz functions, Fourier transform preserves the Schwartz class]
kind: theorem
field: harmonic-analysis
msc: ["42A38", "46F05"]
level: undergrad
summary: "급감소함수의 푸리에 변환은 다시 급감소함수이다. j계 도함수의 변환은 (2πiξ)^j 를 곱한 것이고, 변환의 k계 도함수는 (−2πix)^k 를 곱한 함수의 변환이며, 두 식을 합치면 변환의 모든 도함수에 ξ 의 거듭제곱을 곱한 것이 하나의 적분으로 눌린다."
requires: [complex-number, modulus-of-complex-number, power-of-a-complex-number, decay-of-fourier-coefficients, rapidly-decreasing-function, fourier-transform, fourier-transform-and-derivatives]
proof: full
sources:
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line (p.76)"
    checked: original
    note: "출처는 f 가 슈바르츠 함수인 것과 그 푸리에 변환이 슈바르츠 함수인 것이 같다고 증명 없이 적는다. 이 항목은 앞에서 뒤로 가는 방향만 진술하고 증명한다. 거꾸로 가는 방향에는 반전 공식이 필요하다."
  - ref: laugesen-harmonic-analysis
    loc: "17장 Fourier transforms in L²(ℝ^d), Theorem 17.1 의 증명 가운데 Inversion 부분 (p.98)"
    checked: original
    note: "출처는 콤팩트 받침을 갖는 매끄러운 함수의 변환이 무한대에서 빨리 감소한다는 것을 Theorem 14.11 을 되풀이해 얻는다고 적는다. (2)의 부등식에서 k = 0 인 경우가 같은 논법이다."
  - ref: mathlib4-fourier-gamma
    loc: "Mathlib/Analysis/Fourier/FourierTransformDeriv.lean, 정리 iteratedDeriv_fourier (807), fourier_iteratedDeriv (823), one_add_pow_mul_norm_fourier_le (843), one_add_sq_mul_norm_fourier_le (859); Mathlib/Analysis/Distribution/SchwartzSpace/Fourier.lean, 정의 fourierTransformCLM (54)"
    checked: original
    note: "출처의 앞의 두 정리는 유한 번 미분할 때의 가정으로 (1)의 두 식을 준다. one_add_pow_mul_norm_fourier_le 는 도함수의 적분으로 변환의 감소를 어림하며, (2)의 부등식에서 k = 0 인 경우와 같은 종류이다. one_add_sq_mul_norm_fourier_le 는 2계 도함수까지 쓰는 경우이고, 예시 '2계 도함수로 변환의 크기를 어림하기'와 같은 상수 1/(4π²) 이 나온다. fourierTransformCLM 은 푸리에 변환을 슈바르츠 공간에서 자기 자신으로 가는 연속 선형사상으로 만든 것이고, 값이 다시 슈바르츠 함수라는 것이 (3)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 절댓값은 [[modulus-of-complex-number]], 복소수의 거듭제곱은 [[power-of-a-complex-number]]의 것이다. $k$번 연속미분가능하다는 것과 $k$계 도함수는 [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 머리에서 정한 것이고, 급감소함수는 [[rapidly-decreasing-function|급감소함수]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform|푸리에 변환]]의 것이다. 급감소함수는 알맞게 감소하므로 푸리에 변환이 정해진다.

$f : \mathbb{R} \to \mathbb{C}$가 급감소함수라 하고, $0$ 이상인 정수 $k$에 대하여 $x$에서의 값이
$$
f_{[k]}(x) = (-2\pi i x)^k f(x)
$$
인 함수를 $f_{[k]}$라 하자($f_{[0]} = f$). $f_{[k]}$는 급감소함수이다. 다음이 $0$ 이상인 모든 정수 $j$, $k$와 모든 실수 $\xi$에서 성립한다.

1. (도함수의 변환과 변환의 도함수)
   - (i) $\mathsf{F}(f^{(j)})(\xi) = (2\pi i\xi)^j\,\mathsf{F}f(\xi)$이다.
   - (ii) $k \ge 1$이면 $\mathsf{F}f$는 $k$번 연속미분가능하고, $(\mathsf{F}f)^{(k)} = \mathsf{F}(f_{[k]})$이다. $k = 0$일 때도 이 식은 성립한다.
2. (합친 식)
   $$
   \begin{aligned}
   &(2\pi i\xi)^j\,(\mathsf{F}f)^{(k)}(\xi) \\
   &\quad = \mathsf{F}\bigl((f_{[k]})^{(j)}\bigr)(\xi)
   \end{aligned}
   $$
   이고, 따라서
   $$
   \begin{aligned}
   &|\xi|^j\,|(\mathsf{F}f)^{(k)}(\xi)| \\
   &\quad \le (2\pi)^{-j}\int_{-\infty}^{\infty} \bigl|(f_{[k]})^{(j)}(x)\bigr|\,dx
   \end{aligned}
   $$
   이다.
3. (**급감소**) $\mathsf{F}f$는 급감소함수이다. 특히 $\mathsf{F}f$는 알맞게 감소한다.
:::

:::english
Complex numbers, $i$, moduli and powers of complex numbers are those of their entries. That a function is $k$ times continuously differentiable, and its $k$-th derivative, are as defined at the head of the entry on decay of Fourier coefficients and smoothness; rapidly decreasing functions and the Fourier transform $\mathsf{F}f$ are those of their entries. A rapidly decreasing function is of moderate decrease, so its Fourier transform is defined.

Let $f : \mathbb{R} \to \mathbb{C}$ be a rapidly decreasing function, and for an integer $k \ge 0$ let $f_{[k]}$ be the function whose value at $x$ is
$$
f_{[k]}(x) = (-2\pi i x)^k f(x)
$$
(so $f_{[0]} = f$). The function $f_{[k]}$ is rapidly decreasing. The following hold for all integers $j, k \ge 0$ and every real $\xi$.

1. (Transforms of derivatives and derivatives of transforms)
   - (i) $\mathsf{F}(f^{(j)})(\xi) = (2\pi i\xi)^j\,\mathsf{F}f(\xi)$.
   - (ii) If $k \ge 1$ then $\mathsf{F}f$ is $k$ times continuously differentiable and $(\mathsf{F}f)^{(k)} = \mathsf{F}(f_{[k]})$. The formula also holds for $k = 0$.
2. (Combined formula)
   $$
   \begin{aligned}
   &(2\pi i\xi)^j\,(\mathsf{F}f)^{(k)}(\xi) \\
   &\quad = \mathsf{F}\bigl((f_{[k]})^{(j)}\bigr)(\xi),
   \end{aligned}
   $$
   and hence
   $$
   \begin{aligned}
   &|\xi|^j\,|(\mathsf{F}f)^{(k)}(\xi)| \\
   &\quad \le (2\pi)^{-j}\int_{-\infty}^{\infty} \bigl|(f_{[k]})^{(j)}(x)\bigr|\,dx.
   \end{aligned}
   $$
3. (**Rapid decrease**) $\mathsf{F}f$ is a rapidly decreasing function. In particular $\mathsf{F}f$ is of moderate decrease.
:::

## 직관

[[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]에 따르면 $f$를 미분하는 것은 변환에 $\xi$를 곱하는 것이고, $f$에 $x$를 곱하는 것은 변환을 미분하는 것입니다. 급감소함수는 미분과 $x$ 곱하기를 몇 번이든 할 수 있는 함수이므로, 변환 쪽에서도 $\xi$ 곱하기와 미분을 몇 번이든 할 수 있습니다. 두 성질이 서로 자리만 바꾸기 때문에 급감소한다는 성질 전체가 그대로 남습니다.

알맞게 감소하는 함수만 다룰 때에는 변환을 다시 적분할 수 있는지가 늘 문제가 됩니다. 급감소함수에서는 (3) 덕분에 그 걱정이 사라지고, 변환을 다시 변환하는 일이 언제나 뜻을 가집니다.

(2)의 부등식은 급감소한다는 말을 수로 바꾼 것입니다. $\xi$의 거듭제곱을 몇 번 곱하고 변환을 몇 번 미분하든, 그 크기는 $f$로 계산하는 적분 하나로 눌립니다.

## 증명

:::idea
한 번 미분할 때의 두 식을 귀납으로 되풀이한다. 급감소함수의 도함수와 $x$를 곱한 함수가 다시 급감소하므로 가정은 늘 성립한다. (3)은 (2)의 오른쪽이 $\xi$에 따르지 않는다는 것이다.
:::

:::proof
$f_{[k]}(x) = (-2\pi i)^k x^k f(x)$이므로 [[rapidly-decreasing-function|급감소함수]]의 (3)의 (ii)와 (2)에 의해 $f_{[k]}$는 급감소한다. 그 항목의 (1)에 의해 급감소함수의 모든 도함수는 급감소하고, 급감소함수와 그것에 $x$를 곱한 함수는 알맞게 감소한다. 그래서 아래에서 [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 가정은 늘 성립한다.

**(1).** (i) $j$에 대한 귀납이다. $j = 0$이면 $(2\pi i\xi)^0 = 1$이므로 분명하다. $j$에서 참이라 하자. $f^{(j)}$의 도함수는 $f^{(j+1)}$이므로 [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (1)에 의해
$$
\begin{aligned}
&\mathsf{F}(f^{(j+1)})(\xi) = 2\pi i\xi\,\mathsf{F}(f^{(j)})(\xi) \\
&\quad = (2\pi i\xi)^{j+1}\,\mathsf{F}f(\xi)
\end{aligned}
$$
이다.

(ii) $k = 0$이면 $f_{[0]} = f$이므로 분명하다. $k \ge 1$일 때, "모든 급감소함수 $f$에 대하여 (ii)가 성립한다"를 $k$에 대한 귀납으로 보인다. $k = 1$이면 [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (2)와, $1$번 연속미분가능하다는 것이 연속미분가능하다는 것과 같다는 [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (1)의 (i)이다. $k$에서 참이라 하자. $f$가 급감소하면 $\mathsf{F}f$는 연속미분가능하고 $(\mathsf{F}f)' = \mathsf{F}(f_{[1]})$이다. $f_{[1]}$은 급감소하므로 귀납 가정에 의해 $\mathsf{F}(f_{[1]})$은 $k$번 연속미분가능하고 그 $k$계 도함수는 $(-2\pi i x)^k f_{[1]}(x) = f_{[k+1]}(x)$의 변환이다. [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (1)의 (ii)에 의해 $\mathsf{F}f$는 $k + 1$번 연속미분가능하고
$$
\begin{aligned}
(\mathsf{F}f)^{(k+1)} &= \bigl((\mathsf{F}f)'\bigr)^{(k)} \\
&= \mathsf{F}(f_{[k+1]})
\end{aligned}
$$
이다.

**(2).** (1)의 (ii)에 의해 $(\mathsf{F}f)^{(k)} = \mathsf{F}(f_{[k]})$이고, 급감소함수 $f_{[k]}$에 (1)의 (i)을 쓰면 첫 식이 나온다. $|2\pi i\xi|^j = (2\pi)^j|\xi|^j$이므로 [[fourier-transform|푸리에 변환]]의 (1)의 어림을 $(f_{[k]})^{(j)}$에 쓰고 $(2\pi)^j$로 나누면 부등식이 나온다.

**(3).** (1)의 (ii)에 의해 $\mathsf{F}f$는 모든 자연수 $k$에서 $k$번 연속미분가능하다. (2)의 부등식의 오른쪽은 $\xi$에 따르지 않는 실수이므로 $|\xi^j(\mathsf{F}f)^{(k)}(\xi)|$는 유계이다. 이것이 급감소함수의 정의이고, [[rapidly-decreasing-function|급감소함수]]의 (1)의 (ii)에 의해 $\mathsf{F}f$는 알맞게 감소한다.
:::

## 예시와 반례

:::example[2계 도함수로 변환의 크기를 어림하기]
$f$가 급감소함수이면 (2)에서 $k = 0$, $j = 2$로 두어 $\xi \ne 0$일 때
$$
|\mathsf{F}f(\xi)| \le \frac{1}{4\pi^2\xi^2}\int_{-\infty}^{\infty} |f''(x)|\,dx
$$
를 얻습니다. $j$를 키우면 더 빨리 작아지는 어림이 되지만, 적분 $\int |f^{(j)}|$도 $j$에 따라 달라지므로 주어진 $\xi$에서 어느 $j$가 가장 좋은지는 $f$에 따라 다릅니다.
:::

:::example[적분값을 변환의 도함수로 읽기]
(1)의 (ii)에 $\xi = 0$을 넣으면 $(\mathsf{F}f)^{(k)}(0) = (-2\pi i)^k\int_{-\infty}^{\infty} x^k f(x)\,dx$입니다. 예를 들어 $k = 2$이면 $\int_{-\infty}^{\infty} x^2 f(x)\,dx = -\frac{(\mathsf{F}f)''(0)}{4\pi^2}$입니다. $x$의 거듭제곱을 곱한 적분들이 모두 $\mathsf{F}f$의 $0$에서의 도함수에 들어 있습니다.
:::

:::counterexample[세 번째 미분부터 같은 방법을 쓸 수 없는 함수: (1 + x²) 의 −2 제곱]
$f(x) = \frac{1}{(1 + x^2)^2}$은 상수 $1$로 알맞게 감소하고 $|xf(x)| \le \frac{1}{1 + x^2}$, $|x^2f(x)| \le \frac{1}{1 + x^2}$이므로 $xf(x)$와 $x^2f(x)$도 알맞게 감소합니다. 그래서 $\mathsf{F}f$를 두 번까지는 [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]으로 미분할 수 있습니다. 그러나 $x^3f(x)$의 이상적분은 $x \ge 1$에서 $x^3f(x) \ge \frac{1}{4x}$이므로 절대수렴하지 않고, 세 번째부터는 이 방법을 쓸 수 없습니다. 급감소한다는 가정은 이런 한계가 없도록 하는 조건입니다.
:::

## 확인 질문

:::check[급감소함수 f 에 변환을 두 번 할 수 있는가?]
할 수 있습니다. (3)에 의해 $\mathsf{F}f$가 급감소하므로 $\mathsf{F}(\mathsf{F}f)$가 정해지고, 이것도 급감소합니다.
:::

:::check[f 를 먼저 j 번 미분하고 그다음에 (−2πix)^k 를 곱한 함수의 변환은 무엇인가?]
$(2\pi i\xi)^j\,\mathsf{F}f(\xi)$의 $k$계 도함수입니다. $f^{(j)}$에 (1)의 (ii)를 쓰고 그다음에 (1)의 (i)을 쓰면 됩니다. (2)의 식과는 곱셈과 미분의 순서가 다릅니다. $j = k = 1$이면 (2)의 왼쪽은 $2\pi i\xi\,(\mathsf{F}f)'(\xi)$이고 여기서는 $\bigl(2\pi i\xi\,\mathsf{F}f(\xi)\bigr)'$이므로, 둘은 $2\pi i\,\mathsf{F}f(\xi)$만큼 다릅니다.
:::
